import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Pelatihan Lembaga Jasa Keuangan (LJK)",
  description: "Solusi pengembangan kompetensi bank, BPD, BPR, multifinance, asuransi, dana pensiun, fintech dan pasar modal.",
  canonicalPath: "/industri",
});

const industries = [
  ["Bank Umum & Syariah", "Manajemen risiko, treasury, kredit, kepatuhan, digital banking dan tata kelola syariah."],
  ["BPD", "Pengembangan bisnis daerah, kredit produktif, layanan, tata kelola dan pengendalian internal."],
  ["BPR & BPRS", "Analisis kredit, kualitas aset, APU PPT, tata kelola dan operasional."],
  ["Multifinance", "Underwriting, collection, pembiayaan, manajemen risiko dan pelindungan konsumen."],
  ["Asuransi & Reasuransi", "Underwriting, klaim, risiko, tata kelola, pengendalian internal dan pelaporan."],
  ["DPLK & DPPK", "Tata kelola dana pensiun, investasi, risiko, administrasi peserta dan layanan."],
  ["Fintech & LPBBTI", "Risiko teknologi, keamanan siber, data pribadi, fraud dan pelindungan konsumen."],
  ["Pasar Modal", "Kepatuhan, pengendalian internal, risiko operasional dan keamanan informasi."],
  ["Penjaminan, Pergadaian & LJK Lainnya", "Manajemen risiko, kepatuhan, tata kelola, layanan dan pengembangan kompetensi."],
] as const;

export default function IndustryPage() {
  return <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <p className="text-sm font-semibold text-[var(--text-secondary)]">Financial Services Learning &amp; Development</p>
    <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--text-primary)]">Solusi pengembangan kompetensi untuk industri jasa keuangan</h1>
    <p className="mt-4 max-w-3xl text-[var(--text-secondary)]">Pilih industri Anda. Tim RTI Institute dapat mendiskusikan kebutuhan pelatihan, studi kasus, kurikulum khusus dan rencana pengembangan kompetensi sesuai profil institusi. Topik berikut adalah area konsultasi dan bukan klaim bahwa seluruh kelas telah tersedia.</p>
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{industries.map(([name, description]) => <article key={name} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-5">
      <h2 className="text-lg font-semibold text-[var(--text-primary)]">{name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{description}</p>
      <Link href="/request-tema" className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#1B4B8A] dark:text-[#E2C78E] hover:underline">Ajukan kebutuhan pelatihan</Link>
    </article>)}</div>
    <div className="mt-10 flex flex-wrap gap-4"><Link href="/program" className="rounded-lg bg-[#211537] px-5 py-3 font-semibold text-white">Eksplorasi katalog program</Link><Link href="/tna?tab=rfq" className="rounded-lg border border-[var(--border-subtle)] px-5 py-3 font-semibold">Ajukan TNA / proposal</Link></div>
  </main>;
}
