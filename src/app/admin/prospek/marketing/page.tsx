import Link from "next/link";
import { requireAdminPagePermission } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";

import { gaReport, searchReport, reportingWindowStart } from "@/lib/analytics/google-reporting";

export const dynamic="force-dynamic";
export default async function MarketingPage(){
  await requireAdminPagePermission("crm:manage");
  const [ga,gsc,crm]=await Promise.all([gaReport(),searchReport(),prisma.lead.groupBy({by:["stage"],where:{deletedAt:null,publicSubmission:{isNot:null},createdAt:{gte:reportingWindowStart()}},_count:{_all:true}})]);
  return <section className="space-y-5"><Link href="/admin/prospek" className="underline">Kembali ke CRM</Link><h1 className="text-2xl font-bold">Executive Marketing Dashboard</h1><p className="text-sm">GA4: 28 hari hingga kemarin. Search Console: 28 hari hingga tiga hari lalu untuk latensi pelaporan. CRM: lead dibuat 28 hari terakhir, berdasarkan tahap saat ini. Tidak menyamakan event dengan kontrak.</p>{[{title:"Google Analytics 4",data:ga},{title:"Google Search Console",data:gsc}].map(({title,data})=><section key={title} className="rti-card p-5"><h2 className="font-bold">{title}</h2>{data.status==="ok"?<dl className="grid gap-3 sm:grid-cols-4">{Object.entries(data.metrics??{}).map(([key,value])=><div key={key}><dt>{key}</dt><dd className="text-xl font-bold">{value.toLocaleString("id-ID",{maximumFractionDigits:2})}</dd></div>)}</dl>:<p>{data.status==="not_configured"?"Belum dikonfigurasi":"API belum tersedia; periksa izin dan konfigurasi."}</p>}</section>)}<section className="rti-card p-5"><h2 className="font-bold">CRM funnel</h2><dl className="grid gap-3 sm:grid-cols-4">{crm.map(r=><div key={r.stage}><dt>{r.stage}</dt><dd className="text-xl font-bold">{r._count._all}</dd></div>)}</dl>{!crm.length&&<p>Belum ada prospek pada periode ini.</p>}</section></section>;
}
