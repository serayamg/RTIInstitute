import { requireAdminPermission } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { csvCell } from "@/lib/planner/annual-plan";
export async function GET() {
  try { const session=await requireAdminPermission("crm:manage");
    const rows=await prisma.publicLeadSubmission.findMany({where:{lead:{deletedAt:null},consent:{revokedAt:null}},orderBy:{createdAt:"desc"},take:5000,select:{referenceCode:true,kind:true,createdAt:true,lead:{select:{stage:true,score:true,ownerId:true}}}});
    await prisma.auditLog.create({data:{actorId:session.userId,action:"PROSPECT_SUMMARY_EXPORTED",entityType:"LEAD",afterJson:{count:rows.length}}});
    const csv=[["Reference","Kind","Created","Stage","Score","Assigned"],...rows.map(r=>[r.referenceCode,r.kind,r.createdAt.toISOString(),r.lead.stage,r.lead.score,r.lead.ownerId?"Yes":"No"])].map(row=>row.map(csvCell).join(",")).join("\r\n");
    return new Response("\uFEFF"+csv,{headers:{"Content-Type":"text/csv; charset=utf-8","Content-Disposition":"attachment; filename=rti-prospect-summary.csv","Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
  } catch {return new Response("Akses ditolak atau ekspor belum tersedia",{status:403});}
}
