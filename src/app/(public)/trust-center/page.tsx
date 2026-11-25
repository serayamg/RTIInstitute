import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db/prisma";
import { z } from "zod";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Trust Center & Vendor Due Diligence Training Perbankan",
  description: "Informasi tata kelola mutu, kurasi trainer, perlindungan data, dan dokumen pengadaan untuk HRD serta procurement bank.",
  canonicalPath: "/trust-center",
});

const sections = [
  { title: "Kualifikasi associate trainer", text: "Tinjau standar kompetensi dan proses kurasi fasilitator. Profil kandidat diberikan kepada klien sesuai kebutuhan dan izin publikasi.", href: "/trainer", label: "Lihat standar trainer" },
  { title: "Kurikulum & hasil pembelajaran", text: "Tinjau silabus program, metode pembelajaran dan keluaran yang direncanakan. Ruang lingkup akhir mengikuti penawaran yang disepakati.", href: "/program", label: "Lihat katalog program" },
  { title: "Dokumen pengadaan", text: "Akses dokumen katalog yang tersedia dan ajukan permintaan dokumen legalitas, profil kandidat, atau referensi melalui tim konsultasi.", href: "/dokumen", label: "Lihat dokumen" },
  { title: "Pelindungan data pribadi", text: "Pelajari kebijakan pemrosesan data untuk konsultasi dan layanan, termasuk kanal kontak dan hak subjek data.", href: "/privasi", label: "Baca kebijakan privasi" },
  { title: "Identitas penyelenggara", text: "Tinjau informasi perusahaan dan hubungi kanal resmi untuk konfirmasi administrasi vendor.", href: "/tentang", label: "Tentang RTI Institute" },
  { title: "Penawaran resmi & persetujuan", text: "Sampaikan kebutuhan, anggaran, dan persyaratan procurement untuk mendapatkan ruang lingkup dan penawaran yang dapat ditinjau institusi.", href: "/tna?tab=rfq", label: "Ajukan RFQ resmi" },
];

const proofSchema = z.object({ summary: z.string().trim().min(1).max(2000) });
export default async function TrustCenterPage() {
  const approved = await prisma.verifiedSocialProof.findMany({
    where: { isVerified: true, clientApproved: true, deletedAt: null, type: { in: ["TESTIMONIAL", "DELIVERABLE_PREVIEW"] } },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    take: 30,
    select: { id: true, title: true, type: true, contentJson: true },
  });
  const evidence = approved.flatMap(item => {
    const parsed = proofSchema.safeParse(item.contentJson);
    return parsed.success ? [{ id: item.id, title: item.title, type: item.type, summary: parsed.data.summary }] : [];
  });
  const examples = evidence.filter(item => item.type === "DELIVERABLE_PREVIEW");
  const testimonials = evidence.filter(item => item.type === "TESTIMONIAL");
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-wider text-[var(--royal)]">HRD & Procurement</p>
      <h1 className="mt-3 text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">Trust Center</h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-[var(--text-secondary)]">Informasi untuk membantu institusi melakukan due diligence sebelum memilih mitra pembelajaran. Identitas trainer, testimoni, logo dan referensi klien hanya boleh dipublikasikan setelah verifikasi dan persetujuan yang sesuai.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((item) => (
          <article key={item.href} className="rti-card flex flex-col p-6">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">{item.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">{item.text}</p>
            <Link href={item.href} className="mt-5 text-sm font-semibold text-[var(--royal)] underline">{item.label}</Link>
          </article>
        ))}
      </div>
      <section className="mt-12 border-t border-[var(--border-subtle)] pt-8" aria-labelledby="client-evidence">
        <h2 id="client-evidence" className="text-2xl font-bold">Pengalaman dan bukti pembelajaran</h2>
        <p className="mt-2 max-w-3xl text-sm text-[var(--text-secondary)]">Referensi klien ditampilkan hanya setelah verifikasi dan persetujuan publikasi. Contoh keluaran adalah ilustrasi jenis dokumen, bukan bukti keberhasilan proyek klien.</p>
        {testimonials.length > 0 ? <div className="mt-5 grid gap-4 md:grid-cols-2">{testimonials.map(item => <article key={item.id} className="rti-card p-5"><h3 className="font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{item.summary}</p></article>)}</div> : <p className="mt-4 text-sm">Referensi proyek dan profil trainer dapat diminta melalui proses due diligence, sesuai izin pengungkapan.</p>}
        {examples.length > 0 && <><h3 className="mt-8 text-lg font-semibold">Contoh deliverables</h3><div className="mt-4 grid gap-4 md:grid-cols-3">{examples.map(item => <article key={item.id} className="rti-card p-5"><h4 className="font-semibold">{item.title}</h4><p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{item.summary}</p></article>)}</div></>}
      </section>
      <section className="mt-10 border-t border-[var(--border-subtle)] pt-8">
        <h2 className="text-2xl font-bold">Checklist pengadaan dan pengukuran dampak</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div><h3 className="font-semibold">Procurement readiness</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--text-secondary)]"><li>Identitas badan usaha dan dokumen legal yang diminta</li><li>Silabus, kualifikasi trainer dan ruang lingkup</li><li>Penawaran, jadwal, pembatalan dan ketentuan pembayaran</li><li>Referensi yang memiliki izin pengungkapan</li></ul><Link href="/dokumen" className="mt-4 inline-block font-semibold underline">Pusat dokumen</Link></div>
          <div><h3 className="font-semibold">Learning impact framework</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--text-secondary)]"><li>Pre-test dan post-test: perubahan skor pada peserta berpasangan</li><li>Partisipasi dan evaluasi peserta: cakupan serta kepuasan</li><li>Action plan: tindak lanjut penerapan di unit kerja</li><li>Laporan agregat berdasarkan ruang lingkup dan data yang tersedia</li></ul><p className="mt-3 text-xs text-[var(--text-secondary)]">Kerangka pengukuran, bukan klaim hasil aktual. Integrasi TrainLive belum dinyatakan aktif.</p></div>
        </div>
      </section>
      <div className="mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-muted)] p-6">
        <h2 className="text-xl font-bold">Membutuhkan bukti atau dokumen tambahan?</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">Sampaikan kebutuhan verifikasi institusi Anda. Ketersediaan dan hak pengungkapan dokumen akan dikonfirmasi oleh tim RTI Institute.</p>
        <Link href="/kontak#quick-inquiry" className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#0B1F3A] px-5 text-sm font-bold text-white dark:bg-[#D4B474] dark:text-[#071528]">Hubungi tim konsultasi</Link>
      </div>
    </div>
  );
}
