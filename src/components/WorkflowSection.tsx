import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../i18n/translations';
import { SpotlightTile } from './SpotlightTile';

export function WorkflowSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProgress, setActiveProgress] = useState<number>(prefersReducedMotion ? 1 : 0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.78', 'end 0.55'],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setActiveProgress(1);
      return;
    }
    return scrollYProgress.on('change', (latest) => {
      setActiveProgress(latest);
    });
  }, [scrollYProgress, prefersReducedMotion]);

  const nodeThresholds = [0.08, 0.42, 0.76];

  return (
    <section
      ref={sectionRef}
      id="alur"
      className="relative z-10 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#5E6AD2]">
            {t.workflow.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[#F7F8F8] sm:text-4xl">
            {t.workflow.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            {t.workflow.subtitle}
          </p>
        </div>

        {/* Scroll-Drawn Desktop Circuit Line Connecting Nodes 01 -> 02 -> 03 */}
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block px-[16.66%] pb-5"
          >
            <svg viewBox="0 0 800 32" className="h-8 w-full overflow-visible" fill="none">
              <defs>
                <linearGradient id="workflowCircuitGrad" x1="0" y1="0" x2="800" y2="0">
                  <stop offset="0%" stopColor="#5E6AD2" />
                  <stop offset="55%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
              {/* Base Hairline Track */}
              <path
                d="M 0 16 L 800 16"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="2"
                strokeDasharray="4 6"
              />
              {/* Scroll-Driven Progressive Beam */}
              {prefersReducedMotion ? (
                <path
                  d="M 0 16 L 800 16"
                  stroke="url(#workflowCircuitGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ) : (
                <motion.path
                  d="M 0 16 L 800 16"
                  stroke="url(#workflowCircuitGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{ pathLength }}
                />
              )}
              {/* 3 Circuit Anchor Nodes */}
              {[0, 400, 800].map((cx, i) => {
                const lit = activeProgress >= nodeThresholds[i];
                return (
                  <g key={cx}>
                    <motion.circle
                      cx={cx}
                      cy="16"
                      r="7"
                      fill={lit ? (i === 2 ? '#10B981' : '#5E6AD2') : '#15171A'}
                      stroke={lit ? '#F7F8F8' : 'rgba(255,255,255,0.2)'}
                      strokeWidth="2"
                      animate={{ scale: lit ? 1.2 : 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.workflow.steps.map((step, idx) => {
              const lit = activeProgress >= nodeThresholds[idx];
              return (
                <motion.div
                  key={step.number}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          scale: lit ? 1.015 : 0.985,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="min-w-0"
                >
                  <SpotlightTile
                    spotlightColor={
                      idx === 2 ? 'rgba(16, 185, 129, 0.16)' : 'rgba(94, 106, 210, 0.16)'
                    }
                    borderGlowColor={
                      lit
                        ? idx === 2
                          ? 'rgba(16, 185, 129, 0.7)'
                          : 'rgba(94, 106, 210, 0.75)'
                        : 'rgba(255, 255, 255, 0.12)'
                    }
                    className={`h-full p-6 sm:p-7 transition-shadow duration-300 ${
                      lit ? 'shadow-[0_0_32px_-8px_rgba(94,106,210,0.35)]' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4 text-xs font-mono tabular-nums">
                      <span
                        className={`font-semibold transition-colors ${
                          lit ? (idx === 2 ? 'text-[#10B981]' : 'text-[#5E6AD2]') : 'text-[#6B7280]'
                        }`}
                      >
                        {step.number}.
                      </span>
                      <span className="text-[#9CA3AF]">{step.timing}</span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-[#F7F8F8]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                      {step.description}
                    </p>
                  </SpotlightTile>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
