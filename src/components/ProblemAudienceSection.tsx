import { Check, FileWarning, Smartphone, Users } from 'lucide-react';
import { TARGET_PERSONAS } from '../data/briefkilatData';

export function ProblemAudienceSection() {
  return (
    <section id="masalah" className="border-b border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#0F172A]">
            Tantangan di Lapangan
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl">
            Dokumen panjang di grup WhatsApp tidak dirancang untuk momen doorstop.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Dokumen briefing humas berbentuk file panjang di grup WhatsApp sulit dibaca cepat saat
            berjalan menuju kerumunan wartawan, sehingga berisiko memicu salah kutip (
            <em className="italic text-slate-800">slip of the tongue</em>) ketika mikrofon mulai
            diarahkan.
          </p>
        </div>

        {/* Contrast comparison: WhatsApp PDF chaos vs BriefKilat clarity */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <FileWarning className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  Kebiasaan Lama: File Briefing Panjang
                </h3>
                <p className="text-xs text-slate-500">Lampiran PDF &amp; pesan beruntun di grup chat</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                <span>Harus mengunduh dokumen dan melakukan zoom berulang kali di layar ponsel sambil berjalan.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                <span>Poin larangan (Red Lines) tenggelam di tengah paragraf latar belakang yang terlalu panjang.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                <span>Jawaban mudah melantur melewati durasi kutipan media dan memicu risiko salah kutip.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#0F172A] bg-[#0F172A] p-6 text-white sm:p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F59E0B] text-[#0F172A]">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Pendekatan BriefKilat: Siap Baca di Koridor
                </h3>
                <p className="text-xs text-slate-300">Tautan ringan · Layar kontras tinggi</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-200">
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>Pesan utama dan tiga bukti data tampil langsung dalam satu layar tanpa menggulir halaman panjang.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>Peringatan Red Lines terpisah jelas agar juru bicara tidak tergelincir menjawab topik sensitif.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>Kalimat jembatan dan estimasi durasi 10–22 detik membantu menghasilkan soundbite yang tepat sasaran.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Target Pengguna Sasaran */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5">
            <Users className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
            <h3 className="font-display text-xl font-bold text-[#0F172A]">
              Dirancang Khusus untuk Garda Terdepan Komunikasi Publik
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TARGET_PERSONAS.map((persona, index) => (
              <div
                key={persona.title}
                className="rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-slate-300"
              >
                <p className="font-mono text-xs font-semibold tabular-nums text-amber-700">
                  0{index + 1}
                </p>
                <h4 className="mt-2 font-display text-base font-bold text-[#0F172A]">
                  {persona.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {persona.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
