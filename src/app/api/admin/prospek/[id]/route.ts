import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminPermission } from "@/lib/auth/session";
import { readJsonBody, requestSecurityResponse, requireSameOrigin } from "@/lib/auth/request-security";
import { prisma } from "@/lib/db/prisma";

const action = z.discriminatedUnion("action", [
  z.object({ action: z.literal("stage"), stage: z.enum([
    "NEW", "CONTACTED", "QUALIFIED", "QUOTE_SENT", "NEGOTIATION", "WON", "LOST", "DELIVERED", "RENEWAL_UPSELL",
  ]) }),
  z.object({ action: z.literal("requeue") }),
  z.object({ action: z.literal("claim") }),
  z.object({ action: z.literal("assign"), ownerId: z.uuid() }),
  z.object({ action: z.literal("followup"), due: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }),
  z.object({ action: z.literal("review_request") }),
  z.object({ action: z.literal("review_approve") }),
  z.object({ action: z.literal("withdraw") }),
]);

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    requireSameOrigin(request);
    const staff = await requireAdminPermission("crm:manage");
    const { id } = await context.params;
    if (!z.uuid().safeParse(id).success) return NextResponse.json({ error: "Prospek tidak ditemukan" }, { status: 404 });
    const parsed = action.safeParse(await readJsonBody(request, 2048));
    if (!parsed.success) return NextResponse.json({ error: "Pilihan tindakan tidak valid" }, { status: 400 });
    const fields = parsed.data;
    const status = await prisma.$transaction(async (tx) => {
      const submission = await tx.publicLeadSubmission.findFirst({
        where: { id, lead: { deletedAt: null } },
        select: { leadId: true, consentRecordId: true, consent: { select: { revokedAt: true } } },
      });
      if (!submission) return 404;
      if (["assign","followup","review_request","review_approve"].includes(fields.action) && submission.consent.revokedAt) return 409;
      if (fields.action === "assign") {
        if (staff.roleCode !== "SUPER_ADMIN") return 403;
        const owner = await tx.user.findFirst({where:{id:fields.ownerId,isActive:true,deletedAt:null,role:{code:{in:["SUPER_ADMIN","SALES_AM"]}}},select:{id:true}});
        if (!owner) return 409;
        await tx.lead.update({where:{id:submission.leadId},data:{ownerId:owner.id}});
      } else if (fields.action === "followup") {
        const due = new Date(fields.due+"T00:00:00+07:00");
        if (!Number.isFinite(due.getTime()) || new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit"}).format(due)!==fields.due) return 409;
      } else if (fields.action === "review_request" || fields.action === "review_approve") {
        const last = await tx.auditLog.findFirst({where:{entityType:"LEAD",entityId:submission.leadId,action:{in:["PROPOSAL_REVIEW_REQUESTED","PROPOSAL_SCOPE_APPROVED"]}},orderBy:[{createdAt:"desc"},{id:"desc"}],select:{action:true,actorId:true}});
        if (fields.action === "review_approve" && (staff.roleCode!=="SUPER_ADMIN" || last?.action!=="PROPOSAL_REVIEW_REQUESTED" || last.actorId===staff.userId)) return 409;
        if (fields.action === "review_request" && last?.action==="PROPOSAL_REVIEW_REQUESTED") return 409;
      } else if (fields.action === "claim") {
        if (submission.consent.revokedAt) return 409;
        const claimed = await tx.lead.updateMany({ where: { id: submission.leadId, ownerId: null, deletedAt: null }, data: { ownerId: staff.userId } });
        if (!claimed.count) return 409;
      } else if (fields.action === "stage") {
        await tx.lead.update({ where: { id: submission.leadId }, data: { stage: fields.stage } });
      } else if (fields.action === "withdraw") {
        const changed = await tx.consentRecord.updateMany({
          where: { id: submission.consentRecordId, revokedAt: null },
          data: { revokedAt: new Date() },
        });
        if (!changed.count) return 409;
        await tx.leadNotificationOutbox.updateMany({
          where: { leadId: submission.leadId, status: { in: ["PENDING", "SENDING", "DEAD"] } },
          data: { status: "DEAD", lastError: "consent_withdrawn", claimToken: null, leaseUntil: null },
        });
      } else {
        if (submission.consent.revokedAt) return 409;
        const updated = await tx.leadNotificationOutbox.updateMany({
          where: { leadId: submission.leadId, status: "DEAD", lastError: { not: "consent_withdrawn" } },
          data: { status: "PENDING", attempts: 0, nextAttemptAt: new Date(), lastError: null },
        });
        if (!updated.count) return 409;
      }
      await tx.auditLog.create({
        data: {
          actorId: staff.userId,
          action: fields.action === "assign" ? "PROSPECT_ASSIGNED" : fields.action === "followup" ? "PROSPECT_FOLLOWUP_SCHEDULED" : fields.action === "review_request" ? "PROPOSAL_REVIEW_REQUESTED" : fields.action === "review_approve" ? "PROPOSAL_SCOPE_APPROVED" : fields.action === "claim" ? "PROSPECT_CLAIMED" : fields.action === "stage" ? "PROSPECT_STAGE_CHANGED"
            : fields.action === "withdraw" ? "PROSPECT_CONSENT_WITHDRAWN" : "PROSPECT_NOTIFICATION_REQUEUED",
          entityType: "LEAD",
          entityId: submission.leadId,
          afterJson: fields.action === "stage" ? { stage: fields.stage } : fields.action === "assign" ? {ownerId:fields.ownerId} : fields.action === "followup" ? {due:fields.due} : undefined,
        },
      });
      return 200;
    }, { isolationLevel: "Serializable" });
    return status === 200 ? NextResponse.json({ ok: true })
      : NextResponse.json({ error: status === 404 ? "Prospek tidak ditemukan" : status === 403 ? "Akses ditolak" : "Tindakan tidak lagi tersedia" }, { status });
  } catch (error) {
    const rejected = requestSecurityResponse(error);
    if (rejected) return rejected;
    const status = error instanceof Error && error.message === "UNAUTHORIZED" ? 401
      : error instanceof Error && error.message === "FORBIDDEN" ? 403 : 503;
    return NextResponse.json({ error: status === 503 ? "Perubahan belum tersimpan. Coba lagi." : "Akses ditolak" }, { status });
  }
}
