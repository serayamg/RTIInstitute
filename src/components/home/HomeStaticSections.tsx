import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2 } from "lucide-react";

export function FactualStatsSection({
  stats,
}: {
  stats: { academies: number; programs: number; flagships: number; pathways: number; levels: number };
}) {
  const items = [
    { value: stats.academies, label: "Academy Spesialis", sub: "Cakupan menyeluruh fungsi perbankan" },
    { value: stats.programs, label: "Program Katalog 2027", sub: "Silabus terstruktur 25 elemen" },
    { value: stats.flagships, label: "Program Flagship", sub: "Learning journey 4 tahap" },
    { value: stats.pathways, label: "Learning Pathway", sub: "Peta jenjang karier & jabatan" },
    { value: stats.levels, label: "Level Kompetensi", sub: "Basic hingga Executive" },
  ];

  return (
    <section className="py-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl border border-[#D4B474]/30 px-6 py-8 text-white shadow-md rti-hex-grid sm:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#A8843E] via-[#E2C78E] to-[#A8843E]"
          />
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-white/12">
            {items.map((item) => (
              <div
                key={item.label}
                className="flex flex-col lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="font-editorial text-3xl font-semibold leading-none text-[#E2C78E] tabular-nums sm:text-[40px]">
                  {item.value}
                </p>
                <p className="mt-2.5 text-[13px] font-bold tracking-tight text-white">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[11.5px] leading-snug text-slate-300/85">
                  {item.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export interface HotTopicCardDTO {
  no: number;
  slug: string;
  titleId: string;
  whyNowId: string;
  programCount: number;
  regulations: Array<{ code: string }>;
}

export function HotTopicsSection({ topics }: { topics: HotTopicCardDTO[] }) {
  return (
    <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-muted)]/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#A8843E]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#1B4B8A] dark:text-[#D4B474]">
                8 Agenda Regulasi &amp; Strategis 2027
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl lg:text-[34px]">
              Prioritas Kepatuhan OJK, Bank Indonesia &amp; Industri
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-[var(--text-secondary)]">
              8 fokus strategis 2027 yang langsung terhubung ke program pelatihan RBB Anda.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((ht, idx) => (
            <Link
              key={ht.slug}
              href={`/topik/${ht.slug}`}
              className={`group rti-card rti-card-hover relative flex flex-col overflow-hidden ${
                idx === 0
                  ? "border-[#0B1F3A] text-white rti-hex-grid sm:col-span-2"
                  : "p-5"
              }`}
            >
              {idx === 0 && (
                <div className="relative h-36 w-full overflow-hidden border-b border-white/15">
                  <Image
                    src="/brand/digital-banking-ai.jpg"
                    alt="Arsitektur tata kelola dan transformasi perbankan 2027"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/45 to-transparent" />
                  <div className="absolute inset-x-5 bottom-3 flex items-center justify-between gap-2">
                    <span className="rounded border border-[#D4B474]/45 bg-[#0B1F3A]/80 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#E2C78E] backdrop-blur-xs">
                      PRIORITAS UTAMA · TOPIK 01
                    </span>
                    <span className="rounded bg-white/15 px-2.5 py-0.5 tabular-nums text-[11px] font-bold text-white backdrop-blur-xs">
                      {ht.programCount} program
                    </span>
                  </div>
                </div>
              )}

              <div className={idx === 0 ? "flex flex-1 flex-col p-5" : "flex flex-1 flex-col"}>
                {idx !== 0 && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded border border-[var(--border-subtle)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0B1F3A] dark:text-[#E2C78E]">
                      TOPIK {String(ht.no).padStart(2, "0")}
                    </span>
                    <span className="tabular-nums text-[11px] font-semibold text-[var(--text-secondary)]">
                      {ht.programCount} program
                    </span>
                  </div>
                )}

                <h3
                  className={`${idx === 0 ? "font-editorial text-xl font-semibold text-white sm:text-2xl" : "mt-3.5 font-sans text-[14.5px] font-bold text-[var(--text-primary)] group-hover:text-[var(--royal)]"} leading-snug`}
                >
                  {ht.titleId}
                </h3>

                <p
                  className={`mt-2 flex-1 text-xs leading-relaxed ${
                    idx === 0
                      ? "line-clamp-2 text-slate-200/85"
                      : "line-clamp-2 text-[var(--text-secondary)]"
                  }`}
                >
                  {ht.whyNowId}
                </p>

                <div
                  className={`mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 ${
                    idx === 0 ? "border-white/15" : "border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {ht.regulations.slice(0, 2).map((r) => (
                      <span
                        key={r.code}
                        className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          idx === 0
                            ? "border border-white/15 bg-white/10 text-white"
                            : "border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {r.code}
                      </span>
                    ))}
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${
                      idx === 0 ? "text-[#E2C78E]" : "text-[#0B1F3A] dark:text-[#E2C78E]"
                    }`}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnershipLadderSection() {
  const stages = [
    {
      step: "01",
      tag: "Kebutuhan Taktis",
      title: "Pelatihan Individual & Tematik",
      desc: "Menjawab kebutuhan mendesak divisi melalui kelas in-house, publik, atau online dengan struktur investasi transparan.",
      outcome: "Implementasi cepat per unit kerja",
    },
    {
      step: "02",
      tag: "Efisiensi 6–21%",
      title: "Kontrak Kompetensi Tahunan",
      desc: "Annual Learning Partnership (12–60+ kredit) untuk kepastian anggaran RBB, satu perjanjian induk, dan kalender 12 bulan.",
      outcome: "Optimalisasi anggaran L&D tahunan",
      featured: true,
    },
    {
      step: "03",
      tag: "Evaluasi Terukur",
      title: "Pendampingan Implementasi",
      desc: "Review deliverable unit, coaching manajerial, dan evaluasi dampak 30-60-90 hari pasca-pelatihan.",
      outcome: "Peningkatan KPI & retensi kompetensi",
    },
    {
      step: "04",
      tag: "Mitra Strategis",
      title: "Konsultasi & Corporate Academy",
      desc: "Integrasi pelatihan + advisory RBB, ICOFR, CRMS, AI Governance, hingga perancangan Corporate University internal.",
      outcome: "Transformasi kapabilitas institusi",
    },
  ];

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#A8843E]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#1B4B8A] dark:text-[#D4B474]">
                Model Kemitraan Divisi HRD &amp; L&amp;D
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl lg:text-[34px]">
              Skema Kemitraan Berjenjang Sesuai Maturitas Institusi
            </h2>
          </div>
          <Link
            href="/harga#kemitraan"
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B1F3A] px-5 text-xs font-semibold text-white transition hover:bg-[#1B4B8A] dark:bg-[#D4B474] dark:text-[#071528]"
          >
            Simulasi Paket Kemitraan
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stages.map((st, idx) => (
            <div
              key={st.step}
              className={`rti-card rti-card-hover relative flex flex-col overflow-hidden p-5 ${
                st.featured ? "border-[#0B1F3A] dark:border-[#D4B474]" : ""
              }`}
            >
              {st.featured && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#0B1F3A] dark:bg-[#D4B474]"
                />
              )}
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#856426] dark:text-[#E2C78E]">
                  TAHAP {st.step}
                </span>
                <span className="rounded border border-[var(--border-subtle)] bg-[var(--surface)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[var(--text-primary)]">
                  {st.tag}
                </span>
              </div>

              {/* Compact Visual Step Height Indicator */}
              <div className="mt-4 flex h-10 items-end gap-1.5 rounded-lg bg-[var(--surface)] px-3 pb-2 pt-2">
                {[0, 1, 2, 3].map((bar) => (
                  <div
                    key={bar}
                    className={`flex-1 rounded-t-xs transition-all ${
                      bar <= idx ? "bg-[#0B1F3A] dark:bg-[#D4B474]" : "bg-[var(--border-subtle)]"
                    }`}
                    style={{ height: `${30 + bar * 22}%` }}
                  />
                ))}
              </div>

              <h3 className="mt-4 font-sans text-[15px] font-bold leading-snug text-[var(--text-primary)]">
                {st.title}
              </h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {st.desc}
              </p>

              <div className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-[11px] font-semibold text-[#1B4B8A] dark:text-[#D4B474]">
                {st.outcome}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VerifiedProofSection({
  proofs,
}: {
  proofs: Array<{ id: string; type: string; title: string; contentJson: Record<string, string> }>;
}) {
  if (proofs.length === 0) return null;

  const docRefs = ["DOC-GRC-01", "DOC-ALCO-02", "DOC-IMP-03"];

  return (
    <section className="border-t border-[var(--border-subtle)] bg-[var(--surface-muted)]/55 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[var(--border-subtle)] pb-6">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[2px] w-6 bg-[#A8843E]" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#1B4B8A] dark:text-[#D4B474]">
              Tata Kelola Mutu &amp; Keluaran Pelatihan
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl lg:text-[34px]">
            Deliverable Terstandar untuk Pertanggungjawaban HRD
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Setiap peserta dan unit kerja memperoleh kertas kerja aplikatif, workbook terstruktur, serta action plan 30-60-90 hari. Logo &amp; testimoni klien hanya dipublikasikan setelah verifikasi tertulis.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {proofs.map((item, idx) => (
            <div
              key={item.id}
              className="rti-card rti-card-hover flex flex-col overflow-hidden p-6"
            >
              {/* Formal Corporate Document Specimen */}
              <div className="mb-5 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--card-bg)] px-3.5 py-2 text-[10px] font-bold">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[#0B1F3A] dark:text-[#E2C78E]">
                    <FileCheck2 className="h-3.5 w-3.5 text-[#856426] dark:text-[#E2C78E]" />
                    {docRefs[idx] ?? `DOC-RTI-0${idx + 1}`}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--teal)]">
                    <CheckCircle2 className="h-3 w-3" /> Terverifikasi
                  </span>
                </div>

                <div className="p-4">
                  {idx === 0 && (
                    <div className="space-y-2">
                      <div className="grid grid-cols-3 gap-1.5 text-[9.5px] font-bold">
                        <span className="rounded border border-[var(--border-subtle)] bg-[var(--card-bg)] px-2 py-1 text-[#0B1F3A] dark:text-white">
                          Risk ID
                        </span>
                        <span className="rounded border border-[var(--border-subtle)] bg-[var(--card-bg)] px-2 py-1 text-[var(--text-secondary)]">
                          Control Matrix
                        </span>
                        <span className="rounded border border-[var(--teal)]/25 bg-[var(--teal)]/10 px-2 py-1 text-[var(--teal)]">
                          ToD / ToE
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-12 rounded-xs bg-[#0B1F3A]/25 dark:bg-white/25" />
                        <span className="h-2 flex-1 rounded-xs bg-[var(--border-subtle)]" />
                        <span className="h-2 w-8 rounded-xs bg-[var(--teal)]/45" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-12 rounded-xs bg-[#0B1F3A]/15 dark:bg-white/15" />
                        <span className="h-2 w-3/5 rounded-xs bg-[var(--border-subtle)]" />
                        <span className="h-2 w-10 rounded-xs bg-[#A8843E]/55" />
                      </div>
                    </div>
                  )}
                  {idx === 1 && (
                    <div className="flex h-14 items-end gap-2.5 border-b border-[var(--border-subtle)] px-1 pb-1">
                      <div className="h-5 flex-1 rounded-t-xs bg-[#0B1F3A]/20 dark:bg-white/20" />
                      <div className="h-8 flex-1 rounded-t-xs bg-[#1B4B8A]/50" />
                      <div className="h-10 flex-1 rounded-t-xs bg-[#1B4B8A]/80" />
                      <div className="h-13 flex-1 rounded-t-xs bg-[#0B1F3A] dark:bg-[#D4B474]" />
                    </div>
                  )}
                  {idx >= 2 && (
                    <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold">
                      <div className="rounded border border-[var(--border-subtle)] bg-[var(--card-bg)] py-2 text-[#0B1F3A] dark:text-white">
                        Hari 30
                        <span className="mt-0.5 block text-[8.5px] font-medium text-[var(--text-secondary)]">
                          Quick Wins
                        </span>
                      </div>
                      <div className="rounded border border-[var(--border-subtle)] bg-[var(--card-bg)] py-2 text-[#1B4B8A] dark:text-[#93C5FD]">
                        Hari 60
                        <span className="mt-0.5 block text-[8.5px] font-medium text-[var(--text-secondary)]">
                          Rollout
                        </span>
                      </div>
                      <div className="rounded border border-[#A8843E]/35 bg-[#A8843E]/10 py-2 text-[#73551D] dark:text-[#E2C78E]">
                        Hari 90
                        <span className="mt-0.5 block text-[8.5px] font-medium">
                          Impact Review
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#856426] dark:text-[#E2C78E]">
                {item.contentJson.category || "Deliverable"}
              </span>
              <h3 className="mt-2 font-sans text-[15.5px] font-bold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.contentJson.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
