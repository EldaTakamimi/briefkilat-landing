import { motion } from 'framer-motion';
import { Check, FileText, X } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/briefkilatData';

export function WorkflowComparisonSection() {
  return (
    <section
      id="alur-kerja"
      className="border-b border-white/[0.08] bg-[#08090A] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Problem vs. Solution Split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#5E6AD2]">
            MASALAH VS. SOLUSI
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em] text-[#F7F8F8] sm:text-4xl">
            Mengapa dokumen panjang di grup WhatsApp gagal saat kamera menyala.
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="linear-card rounded-2xl border border-white/[0.08] border-t-white/[0.15] p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#8A8F98]">
                <FileText className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="font-display text-base font-semibold text-[#F7F8F8] sm:text-lg">
                Dokumen WA Panjang
              </h3>
            </div>

            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#8A8F98]">
              <li className="flex items-start gap-2.5">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" strokeWidth={1.5} />
                <span>File berhalaman-halaman sulit dipindai cepat sambil berjalan menuju wartawan.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" strokeWidth={1.5} />
                <span>Eksekutif kaku menghafal paragraf panjang dan panik saat dicecar pertanyaan.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" strokeWidth={1.5} />
                <span>Batasan topik sensitif tenggelam di tengah naskah, memicu risiko salah kutip.</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="linear-card rounded-2xl border border-[#10B981]/30 border-t-[#10B981]/50 p-6 shadow-[0_0_40px_rgba(16,185,129,0.06)] sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#10B981]/35 bg-[#10B981]/15 text-[#10B981]">
                <Check className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="font-display text-base font-semibold text-[#F7F8F8] sm:text-lg">
                BriefKilat 5-Second Cue Card
              </h3>
            </div>

            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#D0D4DC]">
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" strokeWidth={1.5} />
                <span>Tiga jangkar fakta &amp; satu Red Line tampil kontras tinggi dalam 5 detik.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" strokeWidth={1.5} />
                <span>Empat jurus pembelok jawaban otomatis menetralisir jebakan di lokasi.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" strokeWidth={1.5} />
                <span>Timer latihan 15 detik di mobil melatih ketenangan sebelum kamera merekam.</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Animated Connecting Beam Timeline — Cara Kerja 3 Langkah */}
        <div className="mt-18">
          <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#5E6AD2]">
            CARA KERJA · 3 LANGKAH
          </p>

          <div className="relative mt-6">
            {/* Desktop Animated SVG Connecting Line + Continuously Traveling Luminous Pulse */}
            <div
              className="pointer-events-none absolute top-11 right-[16%] left-[16%] hidden md:block"
              aria-hidden="true"
            >
              <svg
                className="h-4 w-full overflow-visible"
                viewBox="0 0 800 16"
                preserveAspectRatio="none"
              >
                <line
                  x1="0"
                  y1="8"
                  x2="800"
                  y2="8"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.5"
                />
                <motion.line
                  x1="0"
                  y1="8"
                  x2="800"
                  y2="8"
                  stroke="#5E6AD2"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="90 710"
                  animate={{ strokeDashoffset: [90, -800] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                />
              </svg>
            </div>

            <ol className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              {WORKFLOW_STEPS.map((item, idx) => (
                <motion.li
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="linear-card flex flex-col justify-between rounded-2xl border border-white/[0.08] border-t-white/[0.15] p-6"
                >
                  <div>
                    <span className="inline-flex items-center rounded-md border border-[#5E6AD2]/40 bg-[#0F1012] px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-[#C7CCFF] shadow-[0_0_20px_rgba(94,106,210,0.2)]">
                      [{item.step}]
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-[#F7F8F8]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#8A8F98]">
                      {item.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
