"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export interface AcademySlideDTO {
  code: string;
  no: number;
  slug: string;
  nameId: string;
  shortName: string;
  colorHex: string;
  focusId: string;
  programCount: number;
}

export function AcademyCarousel({ academies }: { academies: AcademySlideDTO[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
    setActiveIdx((prev) => Math.max(0, Math.min(academies.length - 1, prev + direction)));
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="12 Academy Spesialis RTI Institute"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#A8843E]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#1B4B8A] dark:text-[#D4B474]">
                12 Academy Spesialis
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl lg:text-[34px]">
              Arsitektur Kurikulum Berdasarkan Fungsi Perbankan
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Setiap academy disusun untuk menjawab standar kompetensi unit kerja — mulai dari bisnis &amp; kredit, GRC, audit, treasury, hingga digital &amp; kepemimpinan.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 hidden font-mono text-xs font-semibold text-[var(--text-secondary)] tabular-nums sm:inline">
              {String(activeIdx + 1).padStart(2, "0")} / {String(academies.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Academy sebelumnya"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--card-bg)] text-[var(--text-primary)] transition hover:border-[#0B1F3A] hover:bg-[var(--surface)]"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Academy berikutnya"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--card-bg)] text-[var(--text-primary)] transition hover:border-[#0B1F3A] hover:bg-[var(--surface)]"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="rti-no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scroll-smooth"
        >
            {academies.map((ac, i) => (
              <article
                key={ac.code}
                onMouseEnter={() => setActiveIdx(i)}
                className="group rti-card rti-card-hover relative flex min-w-0 flex-[0_0_84%] snap-start flex-col overflow-hidden p-6 sm:flex-[0_0_46%] lg:flex-[0_0_31.8%]"
              >
                {/* Crisp 2px Academy Accent Top Bar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                  style={{ backgroundColor: ac.colorHex }}
                />

                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex h-8 items-center rounded-md px-2.5 font-mono text-[11px] font-bold tracking-wider text-white"
                      style={{ backgroundColor: ac.colorHex }}
                    >
                      {ac.code}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                      Academy {String(ac.no).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="tabular-nums rounded border border-[var(--border-subtle)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--text-primary)]">
                    {ac.programCount} program
                  </span>
                </div>

                <h3 className="mt-4 font-sans text-[16.5px] font-bold leading-snug text-[var(--text-primary)]">
                  <Link href={`/academy/${ac.slug}`} className="transition hover:text-[var(--royal)]">
                    {ac.nameId}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {ac.focusId}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <Link
                    href={`/academy/${ac.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)] transition group-hover:text-[var(--royal)]"
                  >
                    Detail Kurikulum
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href={`/program?academy=${ac.code}`}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)] transition hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white"
                  >
                    Lihat Program
                  </Link>
                </div>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}
