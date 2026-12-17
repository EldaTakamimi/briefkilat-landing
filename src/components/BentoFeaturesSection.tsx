import { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Lock,
  Moon,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Sun,
  Timer,
  Unlock,
} from 'lucide-react';
import { useLanguage } from '../i18n/translations';
import { SpotlightTile } from './SpotlightTile';

const BENTO_EASE = [0.16, 1, 0.3, 1] as const;

export function BentoFeaturesSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [shieldLocked, setShieldLocked] = useState(true);
  const [selectedTrapIndex, setSelectedTrapIndex] = useState(0);
  const [daylightMode, setDaylightMode] = useState(false);
  const [miniDrillActive, setMiniDrillActive] = useState(false);
  const [miniSeconds, setMiniSeconds] = useState(15);

  useEffect(() => {
    if (!miniDrillActive) return;
    const id = window.setInterval(() => {
      setMiniSeconds((prev) => {
        if (prev <= 1) {
          setMiniDrillActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [miniDrillActive]);

  const activeTrap = t.bento.card2.traps[selectedTrapIndex] ?? t.bento.card2.traps[0];
  const miniCircumference = 2 * Math.PI * 22;
  const miniProgress = miniSeconds / 15;

  return (
    <section id="fitur" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: BENTO_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5E6AD2]">
            {t.bento.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F7F8F8] sm:text-4xl">
            {t.bento.title}
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            {t.bento.subtitle}
          </p>
        </motion.div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: 3 Facts & 1 Red Line Shield */}
          <SpotlightTile
            className="lg:col-span-5"
            accentColor="rgba(239, 68, 68, 0.18)"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/12 text-[#EF4444]">
                <ShieldAlert className="h-4 w-4" strokeWidth={1.6} />
              </span>
              <span className="font-mono text-[11px] text-[#9CA3AF]">01 / RED LINE</span>
            </div>

            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#F7F8F8]">
              {t.bento.card1.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
              {t.bento.card1.description}
            </p>

            {/* Interactive Shield Widget */}
            <div className="mt-6 flex-1 rounded-xl border border-white/[0.08] bg-[#08090A]/85 p-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold ${
                    shieldLocked ? 'text-[#EF4444]' : 'text-[#F59E0B]'
                  }`}
                >
                  {shieldLocked ? (
                    <Lock className="h-3.5 w-3.5" strokeWidth={1.6} />
                  ) : (
                    <Unlock className="h-3.5 w-3.5" strokeWidth={1.6} />
                  )}
                  {shieldLocked ? t.bento.card1.shieldStatusLocked : t.bento.card1.shieldStatusOpen}
                </span>

                <button
                  type="button"
                  onClick={() => setShieldLocked((prev) => !prev)}
                  className="inline-flex min-h-[34px] items-center rounded-lg border border-white/[0.12] bg-[#15171A] px-2.5 text-[11px] font-medium text-[#F7F8F8] transition-colors hover:bg-[#1C1E22]"
                >
                  {t.bento.card1.toggleBtn}
                </button>
              </div>

              <div
                className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed transition-colors ${
                  shieldLocked
                    ? 'border-[#EF4444]/35 bg-[#EF4444]/10 text-[#FCA5A5]'
                    : 'border-[#F59E0B]/35 bg-[#F59E0B]/10 text-[#FDE68A]'
                }`}
              >
                {t.hero.phoneMockup.redLineText}
              </div>
            </div>
          </SpotlightTile>

          {/* Card 2: Unscripted Trap Pivot Router */}
          <SpotlightTile
            className="lg:col-span-7"
            accentColor="rgba(94, 106, 210, 0.22)"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#5E6AD2]/35 bg-[#5E6AD2]/15 text-[#A5B4FC]">
                <Sparkles className="h-4 w-4" strokeWidth={1.6} />
              </span>
              <span className="font-mono text-[11px] text-[#9CA3AF]">02 / PIVOT ROUTER</span>
            </div>

            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#F7F8F8]">
              {t.bento.card2.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
              {t.bento.card2.description}
            </p>

            {/* 4 Clickable Trap Pills */}
            <div className="mt-6 flex-1 rounded-xl border border-white/[0.08] bg-[#08090A]/85 p-4">
              <LayoutGroup id="bento-traps">
                <div className="flex flex-wrap gap-2">
                  {t.bento.card2.traps.map((trap, idx) => {
                    const active = idx === selectedTrapIndex;
                    return (
                      <button
                        key={trap.id}
                        type="button"
                        onClick={() => setSelectedTrapIndex(idx)}
                        className={`relative min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'text-[#F7F8F8]'
                            : 'border border-white/[0.08] bg-[#15171A] text-[#9CA3AF] hover:text-[#F7F8F8]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="bentoTrapPill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg border border-[#5E6AD2]/60 bg-[#5E6AD2]/20"
                          />
                        )}
                        <span className="relative z-10">{trap.label}</span>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrap.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 p-3.5"
                >
                  <p className="text-xs font-medium leading-relaxed text-[#F7F8F8] sm:text-sm">
                    “{activeTrap.bridge}”
                  </p>
                  <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[11px] text-[#10B981]">
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                    <span>{t.bento.card2.routedToLabel}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </SpotlightTile>

          {/* Card 3: Pocket Mode Contrast & Live 15s Timer */}
          <SpotlightTile
            className="lg:col-span-12"
            accentColor="rgba(16, 185, 129, 0.2)"
          >
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/12 text-[#10B981]">
                    <Timer className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[11px] text-[#9CA3AF]">03 / POCKET & DRILL</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#F7F8F8]">
                  {t.bento.card3.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  {t.bento.card3.description}
                </p>

                <div className="mt-4 inline-flex rounded-lg border border-white/[0.1] bg-[#08090A] p-1">
                  <button
                    type="button"
                    onClick={() => setDaylightMode(false)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors ${
                      !daylightMode ? 'bg-[#1C1E22] text-[#F7F8F8]' : 'text-[#9CA3AF]'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{t.bento.card3.contrastDark}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDaylightMode(true)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors ${
                      daylightMode ? 'bg-[#F7F8F8] text-[#08090A]' : 'text-[#9CA3AF]'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{t.bento.card3.contrastLight}</span>
                  </button>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7">
                <div
                  className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition-colors sm:flex-row sm:items-center sm:p-5 ${
                    daylightMode
                      ? 'border-black/15 bg-[#F7F8F8] text-[#08090A]'
                      : 'border-white/[0.08] bg-[#08090A]/85 text-[#F7F8F8]'
                  }`}
                >
                  <div className="min-w-0 space-y-1.5">
                    <span
                      className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        daylightMode ? 'text-[#047857]' : 'text-[#10B981]'
                      }`}
                    >
                      {t.bento.card3.drillPreview}
                    </span>
                    <p className="text-xs font-semibold leading-snug sm:text-sm">
                      {t.hero.phoneMockup.facts[0]}
                    </p>
                  </div>

                  {/* Mini 15s Timer Ring + Controls */}
                  <div className="flex shrink-0 items-center gap-3">
                    <div className="relative flex h-14 w-14 items-center justify-center">
                      <svg viewBox="0 0 54 54" className="h-14 w-14 -rotate-90">
                        <circle
                          cx="27"
                          cy="27"
                          r="22"
                          fill="none"
                          stroke={daylightMode ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}
                          strokeWidth="4"
                        />
                        <circle
                          cx="27"
                          cy="27"
                          r="22"
                          fill="none"
                          stroke={miniSeconds <= 4 ? '#EF4444' : '#10B981'}
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray={miniCircumference}
                          strokeDashoffset={miniCircumference * (1 - miniProgress)}
                        />
                      </svg>
                      <span className="absolute font-mono text-xs font-bold tabular-nums">
                        {miniSeconds}s
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          if (miniSeconds === 0) setMiniSeconds(15);
                          setMiniDrillActive((prev) => !prev);
                        }}
                        className={`min-h-[34px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                          daylightMode
                            ? 'bg-[#08090A] text-[#F7F8F8] hover:bg-black/85'
                            : 'bg-[#F7F8F8] text-[#08090A] hover:bg-white'
                        }`}
                      >
                        {t.bento.card3.startDrill}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMiniDrillActive(false);
                          setMiniSeconds(15);
                        }}
                        className={`inline-flex min-h-[28px] items-center justify-center gap-1 rounded-md px-2 text-[11px] font-medium ${
                          daylightMode
                            ? 'text-[#4B5563] hover:bg-black/5'
                            : 'text-[#9CA3AF] hover:bg-white/[0.06]'
                        }`}
                      >
                        <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
                        <span>{t.bento.card3.resetDrill}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightTile>
        </div>
      </div>
    </section>
  );
}
