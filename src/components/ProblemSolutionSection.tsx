import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useLanguage } from '../i18n/translations';
import { SpotlightTile } from './SpotlightTile';

export function ProblemSolutionSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative z-10 border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#5E6AD2]">
            {t.comparison.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[#F7F8F8] sm:text-4xl">
            {t.comparison.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            {t.comparison.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Before BriefKilat */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0"
          >
            <SpotlightTile
              enable3DTilt={false}
              spotlightColor="rgba(239, 68, 68, 0.12)"
              borderGlowColor="rgba(239, 68, 68, 0.45)"
              className="h-full p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <span className="text-xs font-medium text-[#9CA3AF]">
                  {t.comparison.beforeTag}
                </span>
                <XCircle className="h-4 w-4 text-[#EF4444] shrink-0" strokeWidth={1.5} />
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold text-[#F7F8F8] sm:text-xl">
                {t.comparison.beforeTitle}
              </h3>

              <ul className="mt-5 space-y-4">
                {t.comparison.beforeItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#9CA3AF]">
                    <span className="font-mono text-xs text-[#EF4444] tabular-nums mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="min-w-0">{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightTile>
          </motion.div>

          {/* With BriefKilat */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0"
          >
            <SpotlightTile
              enable3DTilt={false}
              spotlightColor="rgba(16, 185, 129, 0.15)"
              borderGlowColor="rgba(16, 185, 129, 0.55)"
              className="h-full p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <span className="text-xs font-medium text-[#10B981]">
                  {t.comparison.afterTag}
                </span>
                <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0" strokeWidth={1.5} />
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold text-[#F7F8F8] sm:text-xl">
                {t.comparison.afterTitle}
              </h3>

              <ul className="mt-5 space-y-4">
                {t.comparison.afterItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#F7F8F8]/90">
                    <span className="font-mono text-xs text-[#10B981] tabular-nums mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="min-w-0">{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightTile>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
