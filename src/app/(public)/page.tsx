import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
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
  { href: "/program", title: "Program Pelatihan", description: "Temukan program sesuai fungsi dan jenjang kompetensi." },
  { href: "/solusi-hrd-bank", title: "Solusi Institusi", description: "Rancang in-house training dan pengembangan SDM bank." },
  { href: "/insight", title: "Insight & Resources", description: "Referensi regulasi dan alat bantu perencanaan HRD." },
];

export default function HomePage() {
  return (
    <>
      {/* Intentional fixed landing structure: CMS content remains on its dedicated public pages. */}
      <section className="overflow-hidden bg-[#211537] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-10">
          <div>
            <p className="text-sm font-semibold tracking-wide text-[#E2C78E]">Strategic Learning Partner</p>
            <h1 className="mt-5 max-w-xl text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.12] tracking-tight">Pelatihan Perbankan. Kompetensi yang Berdampak.</h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-200 sm:text-lg">In-house training dan pengembangan SDM untuk bank serta lembaga jasa keuangan Indonesia.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/kontak#quick-inquiry" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#E2C78E] px-6 py-3 text-sm font-bold text-[#211537] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4">Konsultasi Pelatihan <ArrowRight size={18} aria-hidden /></Link>
              <Link href="/program" className="inline-flex min-h-12 items-center gap-2 px-1 text-sm font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">Lihat Program <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#392B51]">
            <Image src="/brand/hero-banking-team.jpg" alt="Ilustrasi tim profesional perbankan berdiskusi" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <section aria-label="Jelajahi RTI Institute" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">Apa yang Anda butuhkan?</h2>
        <div className="mt-7 grid gap-0 divide-y divide-[var(--border-subtle)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {paths.map((item, i) => (
            <Link key={item.href} href={item.href} className={`group block py-5 focus-visible:outline-2 focus-visible:outline-offset-4 md:py-2 ${i === 0 ? "md:pr-8" : i === 2 ? "md:pl-8" : "md:px-8"}`}>
              <h3 className="flex items-center justify-between gap-3 text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--royal)]">{item.title}<ArrowRight size={18} className="shrink-0 text-[var(--royal)]" aria-hidden /></h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section aria-label="Tentang dan konsultasi" className="border-y border-[var(--border-subtle)] bg-[var(--surface-muted)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Mitra pengembangan kompetensi institusi Anda</h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">Kurikulum sesuai kebutuhan, kurasi praktisi dan evaluasi pembelajaran.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-[var(--royal)]">
            <Link href="/training-perbankan" className="hover:underline">Tentang layanan</Link>
            <Link href="/trust-center" className="hover:underline">Trust Center</Link>
            <Link href="/faq" className="hover:underline">FAQ</Link>
          </div>
        </div>
      </section>
    </>
  );
}
