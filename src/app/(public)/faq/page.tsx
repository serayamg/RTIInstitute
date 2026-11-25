import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { getHomePageData } from "@/lib/catalog/queries";
import { getSiteSettings } from "@/lib/cms/settings";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, type FaqSchemaItem } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Pertanyaan Umum Pelatihan Perbankan & Pengadaan Training",
  description: "Informasi katalog, kustomisasi in-house training, proses penawaran, kemitraan tahunan, evaluasi dan privasi RTI Institute.",
  canonicalPath: "/faq",
});

function getHomeFaqs(stats: { academies: number; programs: number; flagships: number; pathways: number }): FaqSchemaItem[] {
  return [
  {
    question: "Program pelatihan perbankan apa saja yang tersedia di RTI Institute?",
    answer:
      `RTI Institute menyediakan ${stats.academies} Academy spesialis, ${stats.programs} program terstruktur, ${stats.flagships} Program Flagship, dan ${stats.pathways} Learning Pathway mencakup GRC, Kepatuhan OJK & BI, Digital Banking & AI, Cybersecurity, Credit, Treasury, Sharia Banking, Operations, CX, hingga Leadership.`,
  },
  {
    question: "Apakah pelatihan bisa diselenggarakan secara In-House dan dikustomisasi sesuai studi kasus bank?",
    answer:
      "Ya. Seluruh program dapat dijalankan secara In-House (kapasitas standar 25–30 peserta per kelas), Online/Live Virtual, Hybrid, maupun Kelas Publik. Materi, studi kasus, dan deliverables disesuaikan dengan profil risiko, segmen institusi (Bank Umum, BPD, Bank Syariah, BPR, Multifinance/LJK), serta target RBB Anda.",
  },
  {
    question: "Berapa lama proses pengajuan proposal, silabus, dan estimasi biaya untuk HRD/Procurement?",
    answer:
      "Setelah Anda mengirimkan kebutuhan melalui halaman TNA/RFQ, Request Tema Kustom, atau WhatsApp resmi, tim konsultan kami menyiapkan draft silabus 25 elemen, opsi trainer praktisi, dan estimasi awal dalam waktu kurang dari 24 jam kerja (target penawaran resmi 3 hari kerja).",
  },
  {
    question: "Bagaimana mekanisme efisiensi anggaran dengan Annual Learning Partnership?",
    answer:
      "Untuk institusi yang merencanakan 12 kelas atau lebih dalam satu tahun anggaran, skema Annual Learning Partnership (12 hingga 60+ Learning Credits) memberikan efisiensi anggaran sekitar 6–21% dibanding tarif per kelas, satu kontrak induk, kalender pembelajaran 12 bulan, serta pelaporan evaluasi terpusat.",
  },
  {
    question: "Apa saja yang termasuk dalam biaya pelatihan in-house dan laporan evaluasi yang diterima HRD?",
    answer:
      "Biaya standar mencakup trainer praktisi perbankan, kustomisasi materi & studi kasus, modul digital & workbook/template kerja, pre-test & post-test (evaluasi Kirkpatrick Level 1–2), sertifikat resmi, serta laporan pelaksanaan dan rekomendasi tindak lanjut untuk pertanggungjawaban HRD.",
  },
  {
    question: "Bagaimana kepatuhan tata kelola data dan privasi klien di RTI Institute?",
    answer:
      "Seluruh pengajuan konsultasi, TNA, dan permintaan penawaran dikelola sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) dengan pencatatan persetujuan eksplisit, kontrol akses berbasis peran, dan jalur kontak Pejabat Pelindungan Data Pribadi (DPO).",
  },
];
}


export default async function FaqPage() {
  const [home, settings, requestHeaders] = await Promise.all([getHomePageData(), getSiteSettings(), headers()]);
  const faqs = getHomeFaqs(home.stats);
  const siteUrl = resolveSiteUrl(settings);
  return (
    <section className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <JsonLd data={[buildFaqJsonLd(faqs), buildBreadcrumbJsonLd(siteUrl, [{name:"Beranda",path:"/"},{name:"Pertanyaan Umum",path:"/faq"}])]} nonce={requestHeaders.get("x-nonce") ?? undefined} />
      <Link href="/" className="text-sm font-semibold text-[var(--royal)] hover:underline">Beranda</Link>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">Pertanyaan umum</h1>
      <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">Informasi untuk tim HRD, L&amp;D dan procurement dalam merencanakan pelatihan institusi.</p>
      <div className="mt-8 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
        {faqs.map(faq => <details key={faq.question} className="py-5"><summary className="cursor-pointer text-base font-semibold text-[var(--text-primary)]">{faq.question}</summary><p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">{faq.answer}</p></details>)}
      </div>
      <Link href="/kontak#quick-inquiry" className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-[#211537] px-6 font-semibold text-white dark:bg-[#E2C78E] dark:text-[#211537]">Konsultasikan kebutuhan Anda</Link>
    </section>
  );
}
