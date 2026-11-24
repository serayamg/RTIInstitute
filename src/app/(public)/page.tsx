import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, GraduationCap, ShieldCheck, Users } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { getHomePageData } from "@/lib/catalog/queries";
import { getSiteSettings } from "@/lib/cms/settings";
import { getServerLocale } from "@/lib/i18n/locale";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo/metadata";
import { buildFaqJsonLd, buildItemListJsonLd, type FaqSchemaItem } from "@/lib/seo/structured-data";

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

export async function generateMetadata(): Promise<Metadata> {
  const [home, settings] = await Promise.all([getHomePageData(), getSiteSettings()]);
  return buildPageMetadata({
    title:
      home.seoTitle?.replace(/\b306\b/g, String(home.stats.programs)) ||
      "Training Perbankan & In-House Training Bank",
    description:
      home.seoDescription?.replace(/\b306\b/g, String(home.stats.programs)) ||
      `Training perbankan, in-house training bank dan pengembangan kompetensi berbasis regulasi OJK/BI. ${home.stats.programs} program dan Annual Learning Partnership.`,
    canonicalPath: "/",
    brandName: settings.brand.name,
  });
}


const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#D4B474] px-6 py-3 text-sm font-bold text-[#10243D] transition hover:bg-[#E5C991] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";
const secondary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-current px-6 py-3 text-sm font-semibold transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4";
const section = "mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10";
const heading = "text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl";

export default async function HomePage() {
  const [home, settings, requestHeaders, locale] = await Promise.all([getHomePageData(), getSiteSettings(), headers(), getServerLocale()]);
  const en = locale === "en";
  const siteUrl = resolveSiteUrl(settings);
  const faqs = getHomeFaqs(home.stats);
  const active = (type: string) => !home.blocks || home.blocks.some((b) => b.blockType === type);
  const featured = home.flagships.slice(0, 4);
  const academyList = buildItemListJsonLd({ siteUrl, name: "Academy pelatihan perbankan RTI Institute", description: "Bidang pengembangan kompetensi perbankan", path: "/", items: home.academies.map((a) => ({ name: a.nameId, url: "/academy/" + a.slug, description: a.focusId })) });
  const solutions = [
    { icon: Users, title: en ? "In-house training" : "In-House Training", desc: en ? "Tailored learning for your bank's roles and business needs." : "Materi dan studi kasus sesuai kebutuhan, SOP dan profil risiko institusi.", href: "/in-house-training-perbankan" },
    { icon: ShieldCheck, title: en ? "Regulatory training" : "Pelatihan Regulasi", desc: en ? "Explore training aligned to applicable regulatory requirements." : "Petakan kebutuhan kompetensi dan pelatihan sesuai ketentuan yang relevan.", href: "/regulasi" },
    { icon: GraduationCap, title: en ? "Corporate learning" : "Corporate Learning", desc: en ? "Plan annual learning and competency development across divisions." : "Susun rencana pengembangan SDM lintas divisi bersama HRD dan Corporate University.", href: "/solusi-hrd-bank" },
  ];
  return (
    <>
      <JsonLd data={[...(active("ACADEMY_CAROUSEL") ? [academyList] : []), ...(active("FINAL_CTA") ? [buildFaqJsonLd(faqs)] : [])]} nonce={requestHeaders.get("x-nonce") ?? undefined} />
      <section className="overflow-hidden bg-[#10243D] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:px-10">
          <div>
            <p className="text-sm font-semibold tracking-wide text-[#D4B474]">Banking Learning &amp; Advisory</p>
            <h1 className="mt-4 max-w-xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-[56px]">{en ? "Build capability. Strengthen banking performance." : "Pelatihan Perbankan yang Memperkuat Kinerja Institusi."}</h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-200 sm:text-lg">{en ? "In-house training and competency development tailored to your institution's business and regulatory needs." : "In-house training dan pengembangan kompetensi SDM bank yang disesuaikan dengan kebutuhan bisnis, regulasi dan target pembelajaran Anda."}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className={primary} href="/kontak#quick-inquiry">{en ? "Discuss your needs" : "Konsultasikan Kebutuhan"} <ArrowRight size={18} aria-hidden /></Link>
              <Link className={secondary} href="/program">{en ? "Explore programs" : "Jelajahi Program"}</Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#203B56]">
            <Image src="/brand/hero-banking-team.jpg" alt={en ? "Illustration of banking professionals collaborating" : "Ilustrasi profesional perbankan berdiskusi"} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      {active("FACTUAL_STATS") && <section aria-label="Katalog RTI Institute" className="border-b border-[var(--border-subtle)] bg-[var(--surface-muted)]">
        <div className="mx-auto grid max-w-5xl grid-cols-3 divide-x divide-[var(--border-subtle)] px-3 py-7 text-center sm:py-9">
          {[[home.stats.programs, en ? "Programs" : "Program"], [home.stats.academies, "Academy"], [home.stats.flagships, "Flagship"]].map(([value, label]) => <div key={label} className="px-2"><p className="text-3xl font-bold tabular-nums text-[var(--text-primary)] sm:text-4xl">{value}</p><p className="mt-1 text-sm text-[var(--text-secondary)]">{label}</p></div>)}
        </div>
      </section>}
      <section className={section}>
        <h2 className={heading}>{en ? "Solutions for your institution" : "Solusi untuk kebutuhan institusi Anda"}</h2>
        <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)]">{en ? "Choose the starting point that matches your learning priorities." : "Mulai dari kebutuhan utama tim HRD, L&D dan unit bisnis."}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {solutions.map(({icon: Icon, title, desc, href}) => <Link key={href} href={href} className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 transition hover:border-[var(--royal)] focus-visible:outline-2 focus-visible:outline-[var(--royal)] sm:p-8"><Icon size={30} className="text-[var(--royal)]" aria-hidden /><h3 className="mt-5 text-xl font-bold text-[var(--text-primary)]">{title}</h3><p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">{desc}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--royal)]">{en ? "Learn more" : "Pelajari solusi"} <ArrowRight size={16} aria-hidden /></span></Link>)}
        </div>
      </section>
      {active("FLAGSHIP_CAROUSEL") && featured.length > 0 && <section className="bg-[var(--surface-muted)]">
        <div className={section}>
          <div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className={heading}>{en ? "Featured banking programs" : "Program unggulan perbankan"}</h2><p className="mt-3 text-base text-[var(--text-secondary)]">{en ? "Explore selected learning journeys." : "Pilihan learning journey untuk kebutuhan strategis institusi."}</p></div><Link href="/flagship" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--royal)]">{en ? "All flagship programs" : "Semua flagship"} <ArrowRight size={16} aria-hidden /></Link></div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{featured.map((f) => <Link key={f.id} href={"/flagship/"+f.slug} className="flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 hover:border-[var(--royal)]"><p className="text-sm font-semibold text-[var(--royal)]">{f.academy.shortName}</p><h3 className="mt-3 text-lg font-bold leading-snug text-[var(--text-primary)]">{f.titleId}</h3><p className="mt-3 text-sm text-[var(--text-secondary)]">{f.durationLabel}</p><span className="mt-auto pt-6 text-sm font-semibold text-[var(--royal)]">{en ? "Program details" : "Detail program"} →</span></Link>)}</div>
          <Link href="/program" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--royal)]">{en ? "Browse full catalog" : "Jelajahi seluruh katalog"} <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </section>}
      <section className={section}>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div><h2 className={heading}>{en ? "Learning that translates into practice" : "Pembelajaran yang dapat diterapkan"}</h2><p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">{en ? "Discuss learning objectives, trainer qualifications and deliverables before selecting a program." : "Tinjau sasaran pembelajaran, kualifikasi trainer dan hasil yang diharapkan sebelum menentukan program."}</p><Link href="/trust-center" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--royal)]">Trust Center <ArrowRight size={16} aria-hidden /></Link></div>
          <div className="grid gap-4">{(en ? ["Curriculum adapted to institutional needs","Trainer qualification and selection process","Practical case studies and worksheets","Learning evaluation and follow-up"] : ["Kurikulum sesuai kebutuhan institusi","Standar dan kurasi trainer praktisi","Studi kasus dan kertas kerja aplikatif","Evaluasi pembelajaran dan tindak lanjut"]).map((item) => <div key={item} className="flex items-center gap-3 border-b border-[var(--border-subtle)] pb-4 text-base text-[var(--text-primary)]"><CheckCircle2 size={22} className="shrink-0 text-[var(--royal)]" aria-hidden />{item}</div>)}</div>
        </div>
      </section>
      {active("PARTNERSHIP_LADDER") && <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-muted)]"><div className={section}><div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center"><div className="max-w-2xl"><p className="text-sm font-semibold text-[var(--royal)]">Annual Learning Partnership</p><h2 className={heading+" mt-3"}>{en ? "Plan learning for the entire year" : "Rencanakan kompetensi sepanjang tahun"}</h2><p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">{en ? "Coordinate learning across teams with a flexible annual arrangement." : "Sederhanakan perencanaan kelas, anggaran dan evaluasi lintas unit kerja melalui kemitraan tahunan."}</p></div><Link href="/harga#kemitraan" className={secondary+" text-[var(--text-primary)]"}>{en ? "Explore partnership" : "Lihat skema kemitraan"} <ArrowRight size={18} aria-hidden /></Link></div></div></section>}
      <section className={section}>
        <h2 className={heading}>{en ? "Resources for HR and procurement" : "Referensi untuk HRD & Procurement"}</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{[
          ["/training-perbankan","Training Perbankan"], ["/hrd-planner","HRD Training Planner"], ["/insight","Insight & Resource Center"], ["/trainer","Standar Associate Trainer"], ["/dokumen","Dokumen & Katalog"], ["/kalender","Kalender Pelatihan"]
        ].map(([href,label]) => <Link key={href} href={href} className="flex min-h-12 items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--royal)]">{label}<ArrowRight size={16} aria-hidden /></Link>)}</div>
        {active("ACADEMY_CAROUSEL") && <details className="mt-5 rounded-lg border border-[var(--border-subtle)] p-4"><summary className="cursor-pointer text-base font-semibold text-[var(--text-primary)]">{en ? "Explore all academies" : "Lihat seluruh Academy"}</summary><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{home.academies.map(a => <Link className="text-sm font-semibold text-[var(--royal)] underline-offset-4 hover:underline" key={a.code} href={"/academy/"+a.slug}>{a.nameId}</Link>)}</div></details>}
        {active("SEGMENT_TILES") && <details className="mt-3 rounded-lg border border-[var(--border-subtle)] p-4"><summary className="cursor-pointer text-base font-semibold text-[var(--text-primary)]">{en ? "Solutions by institution" : "Solusi menurut jenis institusi"}</summary><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{home.segments.map(s => <Link className="text-sm font-semibold text-[var(--royal)] hover:underline" key={s.slug} href={"/solusi/"+s.slug}>{s.nameId}</Link>)}</div></details>}
        {active("HOT_TOPICS") && <details className="mt-3 rounded-lg border border-[var(--border-subtle)] p-4"><summary className="cursor-pointer text-base font-semibold text-[var(--text-primary)]">{en ? "Explore strategic topics" : "Topik strategis perbankan"}</summary><div className="mt-4 grid gap-3 sm:grid-cols-2">{home.hotTopics.map(t => <Link className="text-sm font-semibold text-[var(--royal)] hover:underline" key={t.slug} href={"/topik/"+t.slug}>{t.titleId}</Link>)}</div></details>}
      </section>
      {active("FINAL_CTA") && <>
        <section className="border-t border-[var(--border-subtle)]"><div className={section+" max-w-4xl"}><h2 className={heading}>{en ? "Frequently asked questions" : "Pertanyaan umum"}</h2><div className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">{faqs.map(f => <details key={f.question} className="py-4"><summary className="cursor-pointer text-base font-semibold text-[var(--text-primary)]">{f.question}</summary><p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">{f.answer}</p></details>)}</div></div></section>
        <section className="bg-[#10243D] text-white"><div className={section+" text-center"}><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{en ? "Let's plan your next training program" : "Mari rencanakan kebutuhan training Anda."}</h2><p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-200">{en ? "Discuss your needs with our team, or request a formal quotation." : "Diskusikan kebutuhan dan target kompetensi, atau ajukan permintaan penawaran resmi."}</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Link className={primary} href="/kontak#quick-inquiry">{en ? "Request consultation" : "Ajukan Konsultasi"}</Link><Link className={secondary} href="/tna?tab=rfq">{en ? "Request quotation" : "Ajukan RFQ"}</Link></div></div></section>
      </>}
    </>
  );
}
