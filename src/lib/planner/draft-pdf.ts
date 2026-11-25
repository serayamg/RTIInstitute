// Minimal dependency-free PDF writer for text-only indicative proposals.
const ascii=(s:string)=>s.normalize("NFKD").replace(/[^\x20-\x7e]/g," ");
const literal=(s:string)=>ascii(s).replace(/([\\()])/g,"\\$1");
function wrap(s:string,width=84){const words=ascii(s).split(/\s+/);const out:string[]=[];let line="";for(const w of words){if(line.length+w.length+1>width&&line){out.push(line);line="";}if(w.length>width){for(let i=0;i<w.length;i+=width)out.push(w.slice(i,i+width));}else line+=(line?" ":"")+w;}if(line)out.push(line);return out;}
export function buildDraftPdf(input:string[]):string {
  const lines=input.flatMap(s=>[...wrap(s),""]);const chunks:string[][]=[];for(let i=0;i<lines.length;i+=46)chunks.push(lines.slice(i,i+46));if(!chunks.length)chunks.push([]);
  const objects:string[]=["<< /Type /Catalog /Pages 2 0 R >>","", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"];
  const pages:number[]=[];
  const cover="0.13 0.08 0.22 rg 0 0 595 842 re f\n0.83 0.64 0.31 rg 50 690 495 4 re f\nBT /F1 25 Tf 1 1 1 rg 50 730 Td (RTI INSTITUTE) Tj 0 -100 Td (PROPOSAL PELATIHAN) Tj /F1 12 Tf 0 -35 Td (DRAFT INDIKATIF - BUKAN PENAWARAN RESMI) Tj 0 -25 Td (Annual Learning and Competency Development) Tj ET";
  const addPage=(stream:string)=>{const page=objects.length+1;pages.push(page);objects.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents "+(page+1)+" 0 R >>","<< /Length "+stream.length+" >>\nstream\n"+stream+"\nendstream");};
  addPage(cover);
  chunks.forEach((chunk,i)=>{const stream="0.13 0.08 0.22 rg 40 782 515 36 re f\nBT /F1 14 Tf 1 1 1 rg 50 795 Td (RTI Institute - Draft Proposal) Tj ET\nBT /F1 10 Tf 0 0 0 rg 50 755 Td 14 TL "+chunk.map((l,j)=>(j?"T* ":"")+"("+literal(l)+") Tj").join("\n")+" ET\nBT /F1 9 Tf 50 30 Td (Draft | "+(i+2)+") Tj ET";addPage(stream);});
  objects[1]="<< /Type /Pages /Count "+pages.length+" /Kids ["+pages.map(p=>p+" 0 R").join(" ")+"] >>";
  let pdf="%PDF-1.4\n";const offsets=[0];objects.forEach((o,i)=>{offsets.push(pdf.length);pdf+=(i+1)+" 0 obj\n"+o+"\nendobj\n";});const xref=pdf.length;pdf+="xref\n0 "+offsets.length+"\n0000000000 65535 f \n"+offsets.slice(1).map(n=>String(n).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n";return pdf;
}
