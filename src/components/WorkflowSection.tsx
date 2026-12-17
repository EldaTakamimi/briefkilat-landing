import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Clock } from 'lucide-react';
import { useLanguage } from '../i18n/translations';

const WORKFLOW_EASE = [0.16, 1, 0.3, 1] as const;

export function WorkflowSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 55%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="alur" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: WORKFLOW_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#10B981]">
            {t.workflow.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F7F8F8] sm:text-4xl">
            {t.workflow.title}
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            {t.workflow.subtitle}
          </p>
        </motion.div>

        {/* Scroll-Drawn Circuit Timeline */}
        <div ref={containerRef} className="relative mt-14">
          {/* Desktop Horizontal SVG Path */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 16"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-9 left-[14%] hidden h-4 w-[72%] lg:block"
          >
            <defs>
              <linearGradient id="workflowCircuitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#5E6AD2" />
                <stop offset="50%" stopColor="#818CF8" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>
            <path
              d="M 0 8 L 1000 8"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {prefersReducedMotion ? (
              <path
                d="M 0 8 L 1000 8"
                fill="none"
                stroke="url(#workflowCircuitGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            ) : (
              <motion.path
                d="M 0 8 L 1000 8"
                fill="none"
                stroke="url(#workflowCircuitGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ pathLength: smoothProgress }}
              />
            )}
          </svg>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {t.workflow.steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: WORKFLOW_EASE }}
                className="obsidian-surface-1 relative flex flex-col rounded-2xl p-6"
              >
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#5E6AD2]/40 bg-[#15171A] font-mono text-sm font-bold text-[#F7F8F8] shadow-[0_0_24px_rgba(94,106,210,0.22)] tabular-nums">
                    {step.number}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#15171A] px-2.5 py-1 font-mono text-[11px] text-[#10B981] tabular-nums">
                    <Clock className="h-3 w-3" strokeWidth={1.5} />
                    {step.timing}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-[#F7F8F8]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
