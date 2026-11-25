import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ClipboardList, CalendarDays, FileText } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { getHomePageData } from "@/lib/catalog/queries";
import { getSiteSettings } from "@/lib/cms/settings";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo/metadata";
import { buildItemListJsonLd } from "@/lib/seo/structured-data";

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


const section = "mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-20 lg:px-10";
const eyebrow = "text-xs font-semibold uppercase tracking-widest text-[#876124] dark:text-[#E2C78E]";
const heading = "mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl";
const description = "mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]";
const link = "inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--royal)] hover:underline dark:text-[#E2C78E] focus-visible:outline-2 focus-visible:outline-offset-4";
const goldButton = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#E2C78E] px-5 py-3 font-bold text-[#211537] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default async function HomePage() {
  const [home, settings, requestHeaders] = await Promise.all([getHomePageData(), getSiteSettings(), headers()]);
  const siteUrl = resolveSiteUrl(settings);
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const active = (name: string) => home.blocks === null || home.blocks.some(block => block.blockType === name);
  const featuredAcademies = active("ACADEMY_CAROUSEL") ? home.academies.slice(0, 6) : [];
  const featuredFlagships = active("FLAGSHIP_CAROUSEL") ? home.flagships.slice(0, 3) : [];
  const academiesJsonLd = buildItemListJsonLd({
    siteUrl, name: "Pilihan Academy Pelatihan Perbankan RTI Institute",
    description: "Pilihan Academy dari katalog RTI Institute.", path: "/",
    items: featuredAcademies.map(ac => ({ name: ac.nameId, url: `/academy/${ac.slug}`, description: ac.focusId })),
  });
  const tools = [
    { title: "HRD Training Planner", description: "Petakan kebutuhan dan susun kalender pembelajaran.", icon: CalendarDays, href: "/hrd-planner" },
    { title: "Budget Calculator", description: "Bandingkan skema investasi pelatihan.", icon: ClipboardList, href: "/harga#kalkulator-breakeven" },
    { title: "Permintaan proposal", description: "Ajukan program dan kebutuhan institusi.", icon: FileText, href: "/tna?tab=rfq" },
  ];
  return <>
    {featuredAcademies.length > 0 && <JsonLd data={academiesJsonLd} nonce={nonce}/>}
    {/* 1 — editorial hero, intentionally not a carousel */}
    <section className="bg-[#211537] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E2C78E]">Strategic Learning Partner</p>
          <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl xl:text-6xl">Membangun kompetensi perbankan. Mendorong kinerja institusi.</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">Mitra pengembangan SDM bank dan jasa keuangan, melalui pelatihan berbasis kebutuhan bisnis, regulasi dan praktik.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5"><Link href="/kontak#quick-inquiry" className={goldButton}>Konsultasikan kebutuhan <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link><Link href="/program" className="inline-flex min-h-11 items-center gap-2 font-semibold text-white hover:underline">Eksplorasi program <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link></div>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl lg:aspect-[4/3]">
          <Image src="/brand/hero-banking-team.jpg" alt="Ilustrasi tim profesional perbankan berdiskusi" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover"/>
        </div>
      </div>
    </section>
    {/* 2 — factual catalog scope */}
    {active("FACTUAL_STATS") && <section aria-label="Cakupan katalog" className="border-b border-[var(--border-subtle)]">
      <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-[var(--border-subtle)] px-3 py-8 sm:px-8 sm:py-11">
        {[{n:home.stats.academies,label:"Academy"},{n:home.stats.programs,label:"Program pelatihan"},{n:home.stats.pathways,label:"Learning pathway"}].map(({n,label})=><div key={label} className="px-2 text-center"><p className="text-3xl font-semibold tabular-nums text-[var(--text-primary)] sm:text-5xl">{n}</p><p className="mt-2 text-xs text-[var(--text-secondary)] sm:text-sm">{label}</p></div>)}
      </div>
    </section>}
    {/* 3 — one discovery section, no duplicate institution cards */}
    <section className={section}>
      <p className={eyebrow}>Solusi kompetensi</p><h2 className={heading}>Apa kebutuhan institusi Anda?</h2>
      <p className={description}>Temukan pelatihan yang sesuai dengan fungsi kerja dan prioritas bisnis bank Anda.</p>
      {featuredAcademies.length>0 && <div className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{featuredAcademies.map(ac=><Link key={ac.code} href={`/academy/${ac.slug}`} className="group flex min-h-16 items-center justify-between gap-3 border-t border-[var(--border-subtle)] py-4 text-base font-semibold text-[var(--text-primary)] hover:underline"><span>{ac.nameId}</span><ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[#987044]"/></Link>)}</div>}
      <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2"><Link href="/training-perbankan" className={link}>Semua solusi pelatihan <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link>{active("SEGMENT_TILES") && <Link href="/solusi-hrd-bank" className={link}>Solusi institusi</Link>}</div>
    </section>
    {/* 4 — three actual published flagship programs */}
    {featuredFlagships.length>0 && <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-muted)]"><div className={section}>
      <p className={eyebrow}>Flagship programs</p><h2 className={heading}>Program strategis pilihan</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">{featuredFlagships.map((f,i)=><article key={f.code} className="flex flex-col border-t-2 border-[#D4A34F] bg-[var(--card-bg)] p-5 sm:p-6"><p className="text-xs font-semibold text-[var(--text-secondary)]">0{i+1} · {f.durationLabel}</p><h3 className="mt-4 text-lg font-semibold leading-snug text-[var(--text-primary)]">{f.titleId}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-2">{f.taglineId}</p><Link href={`/flagship/${f.slug}`} className={link+" mt-4"}>Detail program <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link></article>)}</div>
      <Link href="/flagship" className={link+" mt-6"}>Lihat seluruh program unggulan <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link>
    </div></section>}
    {/* 5 — compact HRD toolkit, not the full application */}
    <section className={section}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div><p className={eyebrow}>HRD solutions</p><h2 className={heading}>Rencanakan pelatihan dengan lebih mudah.</h2><p className={description}>Dari pemetaan kebutuhan hingga pengajuan proposal, dalam satu alur yang praktis.</p><Link href="/hrd-planner" className={link+" mt-5"}>Susun rencana pelatihan <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link></div>
        <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] px-5 sm:px-7">{tools.map(({title,description,icon:Icon,href})=><Link key={href} href={href} className="flex items-center gap-4 py-5 hover:underline"><Icon className="h-6 w-6 shrink-0 text-[#987044]" aria-hidden="true"/><span className="flex-1"><span className="block font-semibold text-[var(--text-primary)]">{title}</span><span className="mt-1 block text-sm text-[var(--text-secondary)]">{description}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-[#987044]" aria-hidden="true"/></Link>)}</div>
      </div>
    </section>
    {/* 6 — evidence is published in Trust Center, never invented */}
    {active("VERIFIED_PROOF") && <section className="border-t border-[var(--border-subtle)]"><div className={section}>
      <div className="grid gap-8 lg:grid-cols-2"><div><p className={eyebrow}>Experience &amp; trust</p><h2 className={heading}>Pengalaman. Kompetensi. Hasil.</h2><p className={description}>Pendekatan pelatihan yang menghubungkan kebutuhan institusi dengan praktik kerja.</p><Link href="/trust-center" className={link+" mt-5"}>Standar mutu &amp; Trust Center <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link></div>
      <div className="grid content-center gap-4">{["Praktisi perbankan dan kurikulum yang relevan","Studi kasus dan praktik implementasi","Evaluasi pembelajaran dan deliverables","Pendampingan sesuai kebutuhan institusi"].map(t=><p key={t} className="flex items-center gap-3 text-base text-[var(--text-primary)]"><CheckCircle2 className="h-5 w-5 shrink-0 text-[#987044]" aria-hidden="true"/>{t}</p>)}</div></div>
      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-4"><Link href="/trainer" className={link}>Trainer</Link>{active("HOT_TOPICS")&&<Link href="/insight" className={link}>Banking Insights</Link>}{active("PARTNERSHIP_LADDER")&&<Link href="/harga#kemitraan" className={link}>Annual Learning Partnership</Link>}<Link href="/training-perbankan#faq" className={link}>Pertanyaan umum</Link></div>
    </div></section>}
    {/* 7 — one closing conversion objective */}
    <section className="bg-[#211537] text-white"><div className="mx-auto max-w-5xl px-5 py-14 text-center sm:px-8 sm:py-20"><p className="text-xs font-semibold uppercase tracking-widest text-[#E2C78E]">Let's work together</p><h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">Bangun kompetensi institusi Anda bersama kami.</h2><p className="mt-4 text-base text-slate-200">Mulai dengan kebutuhan pelatihan, kalender dan anggaran Anda.</p><Link href="/tna?tab=rfq" className={goldButton+" mt-8"}>Dapatkan proposal pelatihan <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link></div></section>
  </>;
}
