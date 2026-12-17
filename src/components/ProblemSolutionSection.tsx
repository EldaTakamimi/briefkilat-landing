import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, FileWarning, ShieldCheck, XCircle } from 'lucide-react';
import { useLanguage } from '../i18n/translations';

const CARD_EASE = [0.16, 1, 0.3, 1] as const;

export function ProblemSolutionSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: CARD_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5E6AD2]">
            {t.comparison.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F7F8F8] sm:text-4xl">
            {t.comparison.title}
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            {t.comparison.subtitle}
          </p>
        </motion.div>

        {/* Two-Column Comparison */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Before Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: CARD_EASE }}
            className="obsidian-surface-1 flex flex-col justify-between rounded-2xl p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#EF4444]/30 bg-[#EF4444]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#FCA5A5]">
                  <FileWarning className="h-3.5 w-3.5 text-[#EF4444]" strokeWidth={1.5} />
                  {t.comparison.beforeTag}
                </span>
                <span className="font-mono text-xs text-[#6B7280]">12 PDF / WA</span>
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#F7F8F8]">
                {t.comparison.beforeTitle}
              </h3>

              <ul className="mt-5 space-y-3.5">
                {t.comparison.beforeItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#9CA3AF]">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]/85" strokeWidth={1.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Blurred Chaotic Text Snippet Preview */}
            <div
              aria-hidden="true"
              className="mt-6 rounded-xl border border-white/[0.06] bg-[#08090A]/80 p-3.5 font-mono text-[11px] leading-relaxed text-[#6B7280]"
            >
              <p className="line-clamp-2 opacity-60 blur-[0.4px]">
                FWD: Draft Klarifikasi Rev.7 (FINAL_FINAL) — Mohon baca paragraf 4 halaman 9 terkait estimasi...
              </p>
            </div>
          </motion.div>

          {/* With BriefKilat Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: CARD_EASE }}
            className="obsidian-surface-1 relative flex flex-col justify-between overflow-hidden rounded-2xl border-[#10B981]/25 p-6 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-[#10B981]/10 blur-3xl"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#10B981]/30 bg-[#10B981]/12 px-2.5 py-1 font-mono text-[11px] font-medium text-[#10B981]">
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                  {t.comparison.afterTag}
                </span>
                <span className="font-mono text-xs text-[#10B981] tabular-nums">5s SCAN</span>
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#F7F8F8]">
                {t.comparison.afterTitle}
              </h3>

              <ul className="mt-5 space-y-3.5">
                {t.comparison.afterItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#F7F8F8]/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" strokeWidth={1.6} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Crisp Structured Token Preview */}
            <div className="relative z-10 mt-6 grid grid-cols-3 gap-2 rounded-xl border border-[#10B981]/20 bg-[#08090A]/80 p-3 text-center font-mono text-[11px]">
              <div className="rounded-lg bg-[#15171A] px-2 py-1.5 text-[#10B981]">3 Facts</div>
              <div className="rounded-lg bg-[#15171A] px-2 py-1.5 text-[#EF4444]">1 Red Line</div>
              <div className="rounded-lg bg-[#15171A] px-2 py-1.5 text-[#A5B4FC]">4 Pivots</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
