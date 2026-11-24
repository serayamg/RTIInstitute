"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Cpu,
  GraduationCap,
  Landmark,
  MapPin,
  MessageCircle,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { buildWhatsAppUrl } from "@/lib/utils";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Landmark,
  Scale,
  Building2,
  Briefcase,
  ShieldCheck,
  Cpu,
  Users,
  Building,
  MapPin,
  GraduationCap,
};

export interface SegmentTileDTO {
  slug: string;
  nameId: string;
  icon: string;
  examplesText: string;
  dominantNeeds: string;
  status: string;
}

export function CatalogReleaseNotice() {
  const { settings, locale } = useApp();
  const isEn = locale === "en";
  if (!settings.promoBanner.active) return null;

  return (
    <section aria-label={isEn ? "2027 Catalog Release" : "Pengumuman Katalog 2027"} className="pt-8 sm:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--card-bg)] shadow-xs">
          {/* Formal left vertical brass accent bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#0B1F3A] via-[#A8843E] to-[#0B1F3A]"
          />

          <div className="flex flex-col gap-4 py-4 pl-5 pr-5 sm:flex-row sm:items-center sm:justify-between sm:pl-6 sm:pr-6">
            <div className="flex items-start gap-3.5 sm:items-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#E2C78E] dark:bg-[#D4B474]/15 dark:text-[#E2C78E]">
                <CalendarCheck2 className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#856426] dark:text-[#E2C78E]">
                    {isEn ? "CATALOG RELEASE · 2027 EDITION" : "PEMBARUAN KATALOG · EDISI 2027"}
                  </span>
                  <span className="hidden h-3 w-px bg-[var(--border-strong)] sm:inline-block" />
                  <span className="hidden text-[11px] font-semibold text-[#1B4B8A] dark:text-[#93C5FD] sm:inline">
                    {isEn ? "Ready for Annual RBB & TNA Planning" : "Siap Perencanaan RBB & TNA Tahunan"}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)] sm:text-[13.5px]">
                  {isEn ? settings.promoBanner.textEn : settings.promoBanner.textId}
                </p>
              </div>
            </div>

            <Link
              href={settings.promoBanner.ctaHref}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#0B1F3A] bg-[var(--surface)] px-4.5 text-xs font-bold text-[#0B1F3A] transition hover:bg-[#0B1F3A] hover:text-white dark:border-[#D4B474]/60 dark:text-[#E2C78E] dark:hover:bg-[#D4B474] dark:hover:text-[#071528]"
            >
              {isEn ? "View Pricing & Partnerships" : settings.promoBanner.ctaLabelId}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SegmentTilesSection({ segments }: { segments: SegmentTileDTO[] }) {
  const { selectedSegment, setSelectedSegment, locale } = useApp();
  const isEn = locale === "en";

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#A8843E]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#1B4B8A] dark:text-[#D4B474]">
                {isEn ? "Solutions by Institutional Profile" : "Solusi Berdasarkan Profil Institusi"}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl lg:text-[34px]">
              {isEn
                ? segments.length >= 10
                  ? "Curated Programs for 10 Financial Services Segments"
                  : "Curated Programs by Financial Services Segment"
                : segments.length >= 10
                  ? "Kurasi Program untuk 10 Segmen Jasa Keuangan"
                  : "Kurasi Program Berdasarkan Segmen Jasa Keuangan"}
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-[var(--text-secondary)]">
              {isEn
                ? "Select your institution type to view curated curricula, regulatory references, and recommended packages."
                : "Klik segmen institusi Anda untuk langsung membuka kurikulum, regulasi, dan rekomendasi paket."}
            </p>
          </div>
          {selectedSegment && (
            <button
              type="button"
              onClick={() => setSelectedSegment(null)}
              className="self-start rounded-lg border border-[var(--border-strong)] bg-[var(--card-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface)] sm:self-auto"
            >
              Reset preferensi segmen
            </button>
          )}
        </div>

        <div
          className={`mt-8 grid gap-3.5 ${
            segments.length <= 2
              ? "sm:grid-cols-2"
              : segments.length <= 4
                ? "sm:grid-cols-2 lg:grid-cols-4"
                : "sm:grid-cols-2 lg:grid-cols-5"
          }`}
        >
          {segments.map((seg) => {
            const Icon = ICON_MAP[seg.icon] ?? Landmark;
            const active = selectedSegment === seg.slug;
            return (
              <div key={seg.slug}>
                <Link
                  href={`/solusi/${seg.slug}`}
                  onClick={() => setSelectedSegment(seg.slug)}
                  className={`group rti-card rti-card-hover relative flex h-full flex-col overflow-hidden p-5 ${
                    active ? "border-[#0B1F3A] ring-1 ring-[#0B1F3A]/30 dark:border-[#D4B474]" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#0B1F3A] transition-opacity dark:bg-[#D4B474] ${
                      active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  />

                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                        active
                          ? "border-[#0B1F3A] bg-[#0B1F3A] text-white"
                          : "border-[var(--border-subtle)] bg-[var(--surface)] text-[#0B1F3A] group-hover:border-[#0B1F3A] group-hover:bg-[#0B1F3A] group-hover:text-white dark:text-[#E2C78E]"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-[#0B1F3A] dark:group-hover:text-[#E2C78E]" />
                  </div>

                  <h3 className="mt-4 font-sans text-[14px] font-bold leading-snug text-[var(--text-primary)] group-hover:text-[var(--royal)]">
                    {seg.nameId}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                    {seg.dominantNeeds}
                  </p>
                  {seg.status === "DRAFT" && (
                    <span className="mt-3 inline-flex w-fit rounded border border-[var(--border-subtle)] bg-[var(--surface)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                      Kurikulum khusus segera hadir
                    </span>
                  )}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  const { settings, setCartOpen, locale } = useApp();
  const isEn = locale === "en";
  const waUrl = buildWhatsAppUrl(
    settings.contact.whatsappNumber,
    isEn
      ? `Hello ${settings.brand.name} Team, we would like to schedule a 30-minute consultation for our 2027 training plan.`
      : `Halo Tim ${settings.brand.name}, kami dari Divisi HRD/L&D ingin menjadwalkan konsultasi 30 menit untuk perencanaan pelatihan 2027.`
  );

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#D4B474]/30 p-8 text-white shadow-xl rti-hex-grid sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#A8843E] via-[#E2C78E] to-[#A8843E]"
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#E2C78E]" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#E2C78E]">
                  {settings.brand.brandPromise}
                </span>
              </div>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                {isEn
                  ? "Discuss Your Institution's 2027 Human Capital & RBB Training Plan"
                  : "Diskusikan Rencana Pengembangan SDM & RBB 2027 Institusi Anda"}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200/90 sm:text-[15px]">
                {isEn
                  ? "Our learning consultants are ready to assist with in-house syllabi, flagship programs, and Annual Learning Partnership calendars aligned with business targets and OJK regulations."
                  : "Tim konsultan pembelajaran kami siap membantu penyusunan silabus in-house, program flagship, hingga rancangan Annual Learning Partnership yang selaras dengan target bisnis dan ketentuan OJK."}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#E2C78E] px-6 text-sm font-bold text-[#071528] transition hover:bg-white"
                >
                  {isEn ? "Request Official Proposal" : "Ajukan Permintaan Penawaran"}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/kontak"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/25 bg-white/[0.06] px-5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/12"
                >
                  {isEn ? "Schedule 30-Min Consultation" : "Jadwalkan Konsultasi 30 Menit"}
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#2DD4BF]/35 bg-[#0F766E] px-5 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  {settings.contact.consultationPhoneDisplay}
                </a>
              </div>
            </div>

            {/* Formal Corporate HRD & Procurement Service Desk Specification with Editorial Visual */}
            <div className="overflow-hidden rounded-xl border border-white/15 bg-white/[0.05] backdrop-blur-xs lg:col-span-5">
              <div className="relative h-32 w-full overflow-hidden border-b border-white/15">
                <Image
                  src="/brand/banking-advisory.jpg"
                  alt="Materi workbook, kertas kerja dan konsultasi pelatihan HRD perbankan"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/35 to-transparent" />
                <p className="absolute bottom-3 left-5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#E2C78E]">
                  HRD, L&amp;D &amp; PROCUREMENT DESK
                </p>
              </div>
              <div className="p-5">
                <ul className="space-y-3 text-xs text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E2C78E]" />
                    <span>
                      <strong className="text-white">Proposal &lt; 24 Jam Kerja</strong> — silabus 25 elemen, CV trainer &amp; estimasi awal.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E2C78E]" />
                    <span>
                      <strong className="text-white">Kustomisasi TNA &amp; OJK</strong> — studi kasus disesuaikan profil risiko bank.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E2C78E]" />
                    <span>
                      <strong className="text-white">Laporan Evaluasi Audit-Ready</strong> — pre/post-test, workbook &amp; sertifikat resmi.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
