import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, BookOpen, Compass, Sparkles } from "lucide-react";
import { getHomePageData } from "@/lib/catalog/queries";
import { getSiteSettings } from "@/lib/cms/settings";
import { buildPageMetadata } from "@/lib/seo/metadata";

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


const paths = [
  { href: "/program", title: "Program pelatihan", description: "Temukan program yang tepat.", icon: BookOpen },
  { href: "/solusi-hrd-bank", title: "Solusi institusi", description: "Rancang learning journey tim Anda.", icon: Compass },
  { href: "/insight", title: "Insight & resources", description: "Referensi untuk keputusan HRD.", icon: Sparkles },
];

export default function HomePage() {
  return (
    <div className="bg-[#faf9fc] text-[#211537] dark:bg-[#110f1d] dark:text-white">
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-36 -z-10 h-[36rem] w-[36rem] rounded-full bg-[#e8dcfb]/60 blur-3xl dark:bg-[#492475]/25" />
        <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:grid-cols-[1fr_0.92fr] lg:gap-14 lg:px-10 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#ede5fa] px-3.5 py-2 text-xs font-semibold text-[#57318c] dark:bg-[#35234e] dark:text-[#e4d2ff]"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#8254c7]"/> Strategic Learning Partner</p>
            <h1 className="mt-6 max-w-[19ch] font-sans text-[clamp(2.5rem,5.1vw,4.25rem)] font-bold leading-[1.05] tracking-[-0.055em] text-[#211537] dark:text-[#f9f5ff]">Pelatihan Perbankan. <span className="text-[#6943a4] dark:text-[#c8a8fb]">Kompetensi yang Berdampak.</span></h1>
            <p className="mt-5 max-w-[43ch] text-[16px] leading-relaxed text-[#655c72] sm:text-lg dark:text-[#c5bed1]">In-house training dan pengembangan SDM untuk bank serta lembaga jasa keuangan Indonesia.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/kontak#quick-inquiry" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#60349b] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#60349b]/15 transition-colors hover:bg-[#452476] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60349b] dark:bg-[#c8a8fb] dark:text-[#211537] dark:hover:bg-[#e0cafa]">Konsultasi Pelatihan <ArrowUpRight size={19} aria-hidden /></Link>
              <Link href="/program" className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-[#57318c] underline-offset-4 hover:underline dark:text-[#d7bfff]">Lihat program <ArrowRight size={17} aria-hidden /></Link>
            </div>
          </div>
          <div className="relative min-w-0 pb-3 pr-3 sm:pb-5 sm:pr-5">
            <div aria-hidden="true" className="absolute inset-x-3 bottom-0 top-5 rounded-[2rem] bg-[#e5d7f7] dark:bg-[#3a2657]" />
            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem] bg-[#e8e1ed] sm:aspect-[6/5] sm:rounded-[2rem]">
              <Image src="/brand/hero-banking-team.jpg" alt="Ilustrasi tim profesional perbankan berdiskusi" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-center" />
            </div>
            <div aria-hidden="true" className="absolute bottom-0 right-0 h-16 w-16 rounded-tl-3xl rounded-br-3xl bg-[#e5bb72] sm:h-20 sm:w-20" />
          </div>
        </div>
      </section>
      <section aria-label="Jelajahi RTI Institute" className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 sm:pb-16 lg:px-10">
        <h2 className="mb-5 font-sans text-xl font-semibold tracking-tight sm:text-2xl">Mulai dari kebutuhan Anda.</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {paths.map(({href,title,description,icon: Icon}) => (
            <Link key={href} href={href} className="group flex items-center gap-4 rounded-2xl border border-[#e8e3ee] bg-white p-4 transition-colors hover:border-[#bda1e8] hover:bg-[#f7f1ff] focus-visible:outline-2 focus-visible:outline-[#60349b] sm:p-5 dark:border-white/10 dark:bg-[#20192c] dark:hover:border-[#a781dc] dark:hover:bg-[#2a203a]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eee5fc] text-[#6943a4] dark:bg-[#36264f] dark:text-[#d9bfff]"><Icon size={22} strokeWidth={1.8} aria-hidden /></span>
              <div className="min-w-0 flex-1"><h3 className="text-[15px] font-semibold">{title}</h3><p className="mt-1 text-sm leading-snug text-[#655c72] dark:text-[#c5bed1]">{description}</p></div>
              <ArrowUpRight size={19} className="shrink-0 text-[#6943a4] transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 dark:text-[#d9bfff]" aria-hidden />
            </Link>
          ))}
        </div>
      </section>
      <section aria-label="Tentang dan konsultasi" className="border-t border-[#e8e3ee] dark:border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <p className="text-sm leading-relaxed text-[#655c72] dark:text-[#c5bed1]">Kurikulum relevan. Praktisi berpengalaman. Pembelajaran aplikatif.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-[#57318c] dark:text-[#d7bfff]">
            <Link href="/training-perbankan" className="inline-flex min-h-11 items-center hover:underline">Tentang layanan</Link>
            <Link href="/trust-center" className="inline-flex min-h-11 items-center hover:underline">Trust Center</Link>
            <Link href="/faq" className="inline-flex min-h-11 items-center hover:underline">FAQ</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
