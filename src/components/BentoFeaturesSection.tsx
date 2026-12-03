import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Lock, Moon, RotateCcw, ShieldAlert, Sun, Unlock } from 'lucide-react';
import { useLanguage } from '../i18n/translations';
import { SpotlightTile } from './SpotlightTile';

export function BentoFeaturesSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [shieldLocked, setShieldLocked] = useState<boolean>(true);
  const [selectedTrapIdx, setSelectedTrapIdx] = useState<number>(0);
  const [daylightPreview, setDaylightPreview] = useState<boolean>(false);
  const [miniTimerRunning, setMiniTimerRunning] = useState<boolean>(false);
  const [miniSeconds, setMiniSeconds] = useState<number>(15);

  useEffect(() => {
    if (!miniTimerRunning) return;
    const id = window.setInterval(() => {
      setMiniSeconds((prev) => {
        if (prev <= 1) {
          setMiniTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [miniTimerRunning]);

  const activeTrap = t.bento.card2.traps[selectedTrapIdx] ?? t.bento.card2.traps[0];
  const miniProgress = miniSeconds / 15;
  const miniCircumference = 2 * Math.PI * 20;
  const miniRingColor = miniSeconds <= 3 ? '#EF4444' : miniSeconds <= 7 ? '#F59E0B' : '#5E6AD2';

  return (
    <section
      id="fitur"
      className="relative z-10 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#5E6AD2]">
            {t.bento.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[#F7F8F8] sm:text-4xl">
            {t.bento.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            {t.bento.subtitle}
          </p>
        </div>

        {/* Interactive 3D Tilt + Spotlight Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: 3 Key Facts & 1 Red Line (7 cols) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <SpotlightTile
              spotlightColor="rgba(16, 185, 129, 0.16)"
              borderGlowColor="rgba(16, 185, 129, 0.65)"
              className="p-6 sm:p-8"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#10B981] tabular-nums">
                    01
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F7F8F8] sm:text-2xl">
                    {t.bento.card1.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                    {t.bento.card1.description}
                  </p>
                </div>

                {/* Live Interactive Fact Badges + Red Line Shield Toggle */}
                <div className="space-y-2.5 rounded-xl border border-white/[0.08] bg-[#08090A]/80 p-4">
                  {[0, 1].map((factIdx) => (
                    <div
                      key={factIdx}
                      className="flex items-start gap-2.5 text-xs text-[#F7F8F8] sm:text-sm"
                    >
                      <span className="relative mt-0.5 inline-flex items-center gap-1.5 font-mono font-semibold text-[#10B981] tabular-nums shrink-0">
                        <span className="relative flex h-2 w-2">
                          {!prefersReducedMotion && (
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-50" />
                          )}
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                        </span>
                        <span>0{factIdx + 1}</span>
                      </span>
                      <span className="min-w-0 text-[#F7F8F8]/95">
                        {t.hero.phoneMockup.facts[factIdx]}
                      </span>
                    </div>
                  ))}

                  <div
                    style={{
                      backgroundColor: 'rgba(239, 68, 68, 0.12)',
                      borderColor: shieldLocked
                        ? 'rgba(239, 68, 68, 0.35)'
                        : 'rgba(245, 158, 11, 0.45)',
                    }}
                    className="mt-3 rounded-lg border p-3 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#EF4444]">
                        <ShieldAlert className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                        <span>
                          {shieldLocked
                            ? t.bento.card1.shieldStatusLocked
                            : t.bento.card1.shieldStatusOpen}
                        </span>
                      </span>

                      <button
                        type="button"
                        onClick={() => setShieldLocked((prev) => !prev)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/[0.12] bg-[#15171A] px-2.5 py-1 text-[11px] font-medium text-[#F7F8F8] transition-colors hover:bg-[#1C1E22]"
                      >
                        {shieldLocked ? (
                          <Lock className="h-3 w-3 text-[#EF4444]" strokeWidth={1.5} />
                        ) : (
                          <Unlock className="h-3 w-3 text-[#F59E0B]" strokeWidth={1.5} />
                        )}
                        <span>{t.bento.card1.toggleBtn}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightTile>
          </motion.div>

          {/* Card 2: Unscripted Trap Pivot Router (5 cols) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <SpotlightTile
              spotlightColor="rgba(245, 158, 11, 0.15)"
              borderGlowColor="rgba(245, 158, 11, 0.60)"
              className="p-6 sm:p-8"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#F59E0B] tabular-nums">
                    02
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F7F8F8] sm:text-2xl">
                    {t.bento.card2.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                    {t.bento.card2.description}
                  </p>
                </div>

                <div className="space-y-3">
                  {/* 4 Clickable Trap Pills */}
                  <div className="grid grid-cols-2 gap-2">
                    {t.bento.card2.traps.map((trap, idx) => {
                      const active = idx === selectedTrapIdx;
                      return (
                        <button
                          key={trap.id}
                          type="button"
                          onClick={() => setSelectedTrapIdx(idx)}
                          className={`min-h-[44px] min-w-0 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#F59E0B]/45 bg-[#F59E0B]/15 text-[#F7F8F8]'
                              : 'border-white/[0.08] bg-[#15171A] text-[#9CA3AF] hover:text-[#F7F8F8]'
                          }`}
                        >
                          <span className="block break-words">{trap.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Morphing Mini Pivot Preview */}
                  <div className="min-h-[92px] rounded-xl border border-white/[0.08] bg-[#08090A]/80 p-3.5">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTrap.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                      >
                        <p className="text-xs leading-relaxed text-[#F7F8F8]">
                          {activeTrap.bridge}
                        </p>
                        <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#10B981]">
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                          <span>{t.bento.card2.routedToLabel}</span>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </SpotlightTile>
          </motion.div>

          {/* Card 3: Pocket Mode & 15-Second Drill (12 cols architectural feature bar) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0 lg:col-span-12"
          >
            <SpotlightTile
              spotlightColor="rgba(94, 106, 210, 0.18)"
              borderGlowColor="rgba(94, 106, 210, 0.65)"
              className="p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-6">
                  <span className="font-mono text-xs font-semibold text-[#5E6AD2] tabular-nums">
                    03
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F7F8F8] sm:text-2xl">
                    {t.bento.card3.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                    {t.bento.card3.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                  {/* Contrast Polarity Mini-Control */}
                  <div
                    className={`rounded-xl border p-4 transition-colors duration-200 ${
                      daylightPreview
                        ? 'border-neutral-300 bg-white text-[#08090A]'
                        : 'border-white/[0.08] bg-[#08090A] text-[#F7F8F8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold">
                        {daylightPreview
                          ? t.bento.card3.contrastLight
                          : t.bento.card3.contrastDark}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDaylightPreview((prev) => !prev)}
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                          daylightPreview
                            ? 'border-neutral-300 bg-neutral-100 text-[#08090A]'
                            : 'border-white/[0.12] bg-[#15171A] text-[#F7F8F8]'
                        }`}
                        aria-label="Toggle contrast preview"
                      >
                        {daylightPreview ? (
                          <Sun className="h-4 w-4" strokeWidth={1.5} />
                        ) : (
                          <Moon className="h-4 w-4" strokeWidth={1.5} />
                        )}
                      </button>
                    </div>
                    <p
                      className={`mt-3 text-xs leading-relaxed ${
                        daylightPreview ? 'text-neutral-700' : 'text-[#9CA3AF]'
                      }`}
                    >
                      {t.hero.phoneMockup.facts[0]}
                    </p>
                  </div>

                  {/* Live Mini Circular SVG Ring Timer */}
                  <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#08090A] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#9CA3AF]">
                        {t.bento.card3.drillPreview}
                      </span>

                      <div className="relative flex h-12 w-12 items-center justify-center shrink-0">
                        <svg viewBox="0 0 48 48" className="h-12 w-12 -rotate-90">
                          <circle
                            cx="24"
                            cy="24"
                            r="20"
                            fill="none"
                            stroke="rgba(255,255,255,0.08)"
                            strokeWidth="3.5"
                          />
                          <circle
                            cx="24"
                            cy="24"
                            r="20"
                            fill="none"
                            stroke={miniRingColor}
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeDasharray={miniCircumference}
                            strokeDashoffset={miniCircumference * (1 - miniProgress)}
                            className="transition-all duration-300"
                          />
                        </svg>
                        <span
                          className={`absolute font-mono text-xs font-bold tabular-nums ${
                            miniSeconds <= 3 ? 'text-[#EF4444]' : 'text-[#F7F8F8]'
                          }`}
                        >
                          {miniSeconds}s
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (miniSeconds === 0) setMiniSeconds(15);
                          setMiniTimerRunning((prev) => !prev);
                        }}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-lg bg-[#5E6AD2] px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                      >
                        {t.bento.card3.startDrill}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMiniTimerRunning(false);
                          setMiniSeconds(15);
                        }}
                        aria-label={t.bento.card3.resetDrill}
                        className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-white/[0.10] bg-[#15171A] px-2.5 text-[#9CA3AF] hover:text-[#F7F8F8]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightTile>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
