import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
export const metadata: Metadata = buildPageMetadata({
 title:"Banking Learning Outlook 2027 — Kalender & Prioritas Kompetensi Bank",
 description:"Panduan perencanaan kompetensi SDM bank 2027: TNA berbasis RBB, prioritas risiko, kredit, digital, kalender kuartalan dan evaluasi pelatihan.",
 canonicalPath:"/insight/banking-learning-outlook-2027",
});
const quarters=[
 {q:"Q1",title:"Selaraskan kebutuhan dengan sasaran bisnis",focus:"TNA, RBB, sales dan service, penguatan kepatuhan dasar.",output:"Peta kompetensi dan prioritas kelas yang disetujui."},
 {q:"Q2",title:"Perkuat risiko, kredit dan kontrol",focus:"Manajemen risiko, analisis kredit, penilaian agunan, audit dan ICOFR.",output:"Workbook, simulasi kasus dan rencana tindak lanjut."},
 {q:"Q3",title:"Perkuat daya saing dan resiliensi",focus:"Digital banking, AI governance, cybersecurity, BCM dan climate risk.",output:"Prioritas perbaikan proses dan latihan lintas fungsi."},
 {q:"Q4",title:"Evaluasi dampak dan susun siklus berikutnya",focus:"Leadership, evaluasi kompetensi, gap tersisa dan perencanaan tahun depan.",output:"Ringkasan capaian dan usulan TNA berikutnya."},
];
export default function BankingLearningOutlookPage(){
 return <article className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
 <Link href="/insight" className="text-sm font-semibold underline">Kembali ke Insights</Link>
 <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-[var(--royal)]">RTI Institute · Planning brief · 25 November 2026</p>
 <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Banking Learning Outlook 2027</h1>
 <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--text-secondary)]">Agenda perencanaan kompetensi bagi HRD, L&amp;D dan Corporate University bank. Gunakan panduan ini untuk menerjemahkan sasaran bisnis, risiko dan kebutuhan jabatan menjadi rencana pembelajaran tahunan.</p>
 <p className="mt-4 text-sm text-[var(--text-secondary)]">Panduan ini merupakan rekomendasi perencanaan, bukan prakiraan ekonomi atau daftar kewajiban hukum. Sesuaikan dengan RBB, kalender pelaporan, dan ketentuan yang berlaku pada institusi Anda.</p>
 <section className="mt-10"><h2 className="text-2xl font-semibold">Contoh kalender kompetensi empat kuartal</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{quarters.map(row=><div key={row.q} className="rti-card p-5"><p className="text-sm font-bold text-[var(--royal)]">{row.q}</p><h3 className="mt-2 text-lg font-semibold">{row.title}</h3><p className="mt-2 text-sm leading-relaxed">{row.focus}</p><p className="mt-3 text-sm text-[var(--text-secondary)]">Target keluaran: {row.output}</p></div>)}</div></section>
 <section className="mt-10"><h2 className="text-2xl font-semibold">Checklist HRD sebelum mengunci anggaran</h2><ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-relaxed text-[var(--text-secondary)]"><li>Identifikasi sasaran bisnis, temuan audit, kebutuhan regulasi dan gap kompetensi.</li><li>Prioritaskan berdasarkan risiko, urgensi dan manfaat bagi unit kerja.</li><li>Petakan peserta, level kompetensi, metode dan kebutuhan batch.</li><li>Validasi estimasi harga, biaya tambahan dan kalender operasional.</li><li>Sepakati indikator sebelum kelas, setelah kelas dan tindak lanjut penerapan.</li></ol></section>
 <section className="mt-10"><h2 className="text-2xl font-semibold">Referensi dan alat bantu</h2><p className="mt-3 text-sm text-[var(--text-secondary)]">Periksa dasar regulasi pada sumber resmi sebelum menetapkan kewajiban atau frekuensi pelatihan. Gunakan katalog dan alat bantu RTI untuk merancang solusi, bukan sebagai pengganti ketentuan resmi.</p><div className="mt-4 flex flex-wrap gap-5"><a href="https://www.ojk.go.id/" className="underline">OJK</a><a href="https://www.bi.go.id/" className="underline">Bank Indonesia</a><Link href="/regulasi" className="underline">Radar regulasi</Link><Link href="/kalender" className="underline">Kalender katalog</Link><Link href="/dokumen" className="underline">Template &amp; dokumen</Link></div></section>
 <section className="mt-10 rounded-xl bg-[#211537] p-6 text-white sm:p-9"><h2 className="text-2xl font-semibold">Susun rencana untuk institusi Anda</h2><p className="mt-3 text-sm text-slate-200">Pilih program melalui HRD Planner atau minta proposal yang disesuaikan.</p><div className="mt-5 flex flex-wrap gap-4"><Link href="/hrd-planner" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#E2C78E] px-5 font-bold text-[#211537]">Buka HRD Planner <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link><Link href="/tna?tab=rfq" className="inline-flex min-h-12 items-center underline">Ajukan proposal</Link></div></section>
 </article>;
}
