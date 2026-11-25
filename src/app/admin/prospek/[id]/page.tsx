import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdminPagePermission } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { ProspectActions } from "@/components/admin/ProspectActions";

export default async function PublicLeadDetails({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdminPagePermission("crm:manage");
  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) notFound();
  const submission = await prisma.publicLeadSubmission.findFirst({
    where: { id, lead: { deletedAt: null } },
    select: {
      name: true, email: true, whatsapp: true, title: true, organization: true, referenceCode: true, kind: true,
      consent: { select: { policyVersion: true, consentedAt: true, revokedAt: true } },
      lead: {
        select: {
          id: true, needSummary: true, stage: true, score: true, ownerId: true, notification: { select: { status: true } },
          tnaSubmissions: { select: { kpiText: true, gapsJson: true, requestedPrograms: true } },
        },
      },
    },
  });
  if (!submission) notFound();
  await prisma.auditLog.create({
    data: { action: "PROSPECT_VIEWED", actorId: session.userId, entityType: "LEAD", entityId: submission.lead.id },
  });
  const { consent, lead } = submission;
  const [history, duplicates, staff] = await Promise.all([
    prisma.auditLog.findMany({where:{entityType:"LEAD",entityId:lead.id,action:{in:["PROSPECT_STAGE_CHANGED","PROSPECT_CLAIMED","PROSPECT_ASSIGNED","PROSPECT_FOLLOWUP_SCHEDULED","PROPOSAL_REVIEW_REQUESTED","PROPOSAL_SCOPE_APPROVED"]}},orderBy:[{createdAt:"desc"},{id:"desc"}],take:50,select:{id:true,action:true,createdAt:true,afterJson:true,actor:{select:{name:true}}}}),
    submission.email ? prisma.publicLeadSubmission.count({where:{id:{not:id},email:{equals:submission.email,mode:"insensitive"},lead:{deletedAt:null},consent:{revokedAt:null}}}) : Promise.resolve(0),
    session.roleCode==="SUPER_ADMIN" ? prisma.user.findMany({where:{isActive:true,deletedAt:null,role:{code:{in:["SUPER_ADMIN","SALES_AM"]}}},select:{id:true,name:true},orderBy:{name:"asc"}}) : Promise.resolve([]),
  ]);
  const sections = [
    ["Nama", submission.name], ["Jabatan", submission.title], ["Organisasi", submission.organization],
    ["Email", submission.email], ["WhatsApp", submission.whatsapp],
    ["Versi kebijakan", consent.policyVersion],
    ["Persetujuan dicatat", consent.consentedAt.toISOString()],
    ["Dicabut", consent.revokedAt?.toISOString() ?? "—"],
  ];
  return (
    <article className="space-y-4">
      <Link href="/admin/prospek" className="text-sm font-semibold text-[var(--royal)] underline">Kembali ke prospek</Link>
      <h1 className="break-all text-2xl font-bold">{submission.referenceCode}</h1>
      <p className="text-sm">Data kontak diberikan pemohon dan menunggu verifikasi staf.</p>
      <dl className="rti-card grid gap-3 p-5 sm:grid-cols-2">
        {sections.map(([label, value]) => (
          <div key={label} className="break-words">
            <dt className="text-sm font-semibold">{label}</dt>
            <dd className="text-sm">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-sm">Skor: {lead.score} · PIC: {lead.ownerId === session.userId ? "Anda" : lead.ownerId ? "Staf lain" : "Belum ditugaskan"}</p>
      <ProspectActions id={id} stage={lead.stage} canClaim={!lead.ownerId && !consent.revokedAt} staff={staff} canReview={!consent.revokedAt} canApprove={session.roleCode==="SUPER_ADMIN" && !consent.revokedAt}
        showRetry={lead.notification?.status === "DEAD" && !consent.revokedAt}
        allowWithdrawal={!consent.revokedAt}
      />
      <p className="text-sm">{lead.needSummary}</p>
      <p className="text-sm">Kandidat duplikasi email: {duplicates}. Verifikasi manual; tidak ada penggabungan otomatis.</p>
      <section className="rti-card p-4"><h2 className="font-bold">Pipeline &amp; review history</h2><ul className="space-y-2 mt-2 text-sm">{history.map(h=><li key={h.id}>{h.createdAt.toISOString().slice(0,16).replace("T"," ")} UTC · {h.action} · {h.actor?.name ?? "—"} {h.afterJson ? JSON.stringify(h.afterJson) : ""}</li>)}</ul>{!history.length && <p>Belum ada aktivitas.</p>}</section>
      {lead.tnaSubmissions.map((form, index) => (
        <details key={index} className="rti-card p-4">
          <summary className="cursor-pointer text-sm font-semibold">Detail formulir</summary>
          {form.kpiText && <p className="my-3 whitespace-pre-wrap text-sm">{form.kpiText}</p>}
          <pre className="mt-3 whitespace-pre-wrap break-words text-xs">
            {JSON.stringify({ kebutuhan: form.gapsJson, program: form.requestedPrograms }, null, 2)}
          </pre>
        </details>
      ))}
    </article>
  );
}
