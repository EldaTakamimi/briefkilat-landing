import { useReducedMotion } from 'framer-motion';
import { useLanguage } from '../i18n/translations';

export function KineticMarqueeStrip() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const row1Items = [...t.marquee.row1, ...t.marquee.row1];
  const row2Items = [...t.marquee.row2, ...t.marquee.row2];

  return (
    <section
      aria-label="Key PR pivot patterns and speed metrics"
      className="relative z-10 border-y border-white/[0.06] bg-[#08090A]/65 py-6 backdrop-blur-sm"
    >
      <div className="marquee-mask marquee-track mx-auto max-w-[1440px] space-y-3 overflow-hidden">
        {/* Row 1: Scrolls Left (32s linear infinite, pauses on hover) */}
        <div
          className={`flex w-max gap-3 ${
            prefersReducedMotion ? 'flex-wrap justify-center px-4' : 'animate-marquee-left'
          }`}
        >
          {(prefersReducedMotion ? t.marquee.row1 : row1Items).map((label, idx) => (
            <span
              key={`r1-${idx}`}
              aria-hidden={!prefersReducedMotion && idx >= t.marquee.row1.length ? true : undefined}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0F1012]/90 px-3.5 py-2 text-xs font-medium text-[#F7F8F8] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B] shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </span>
          ))}
        </div>

        {/* Row 2: Scrolls Right (36s linear infinite, pauses on hover) */}
        <div
          className={`flex w-max gap-3 ${
            prefersReducedMotion ? 'flex-wrap justify-center px-4' : 'animate-marquee-right'
          }`}
        >
          {(prefersReducedMotion ? t.marquee.row2 : row2Items).map((label, idx) => (
            <span
              key={`r2-${idx}`}
              aria-hidden={!prefersReducedMotion && idx >= t.marquee.row2.length ? true : undefined}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/[0.08] bg-[#15171A]/90 px-3.5 py-2 font-mono text-xs font-medium text-[#9CA3AF] tabular-nums whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
