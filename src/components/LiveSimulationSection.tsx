import { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Lock, Moon, Pause, Play, ShieldAlert, Sun } from 'lucide-react';
import { useLanguage } from '../i18n/translations';

const AUTO_ADVANCE_MS = 4000;
const VOICE_BAR_HEIGHTS = [14, 24, 34, 20, 38, 28, 16];

export function LiveSimulationSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(!prefersReducedMotion);
  const [isHoverPaused, setIsHoverPaused] = useState<boolean>(false);
  const [pocketDaylight, setPocketDaylight] = useState<boolean>(false);
  const [drillSeconds, setDrillSeconds] = useState<number>(15.0);
  const [waCopied, setWaCopied] = useState<boolean>(false);

  const stages = t.simulation.stages;
  const activeStage = stages[activeStageIdx];
  const facts = t.hero.phoneMockup.facts;
  const redLineText = t.hero.phoneMockup.redLineText;

  // Pause auto-play if user enables reduced motion
  useEffect(() => {
    if (prefersReducedMotion) {
      setIsAutoPlaying(false);
    }
  }, [prefersReducedMotion]);

  // Auto-advance every 4.0s
  useEffect(() => {
    if (!isAutoPlaying || isHoverPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % 4);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHoverPaused, prefersReducedMotion]);

  // Live countdown ticker when Stage 04 (drill) is active
  useEffect(() => {
    if (activeStageIdx !== 3) {
      setDrillSeconds(15.0);
      return;
    }
    if (prefersReducedMotion) {
      setDrillSeconds(12.4);
      return;
    }
    setDrillSeconds(15.0);
    const interval = window.setInterval(() => {
      setDrillSeconds((prev) => {
        if (prev <= 0.1) return 15.0;
        return Number((prev - 0.1).toFixed(1));
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [activeStageIdx, prefersReducedMotion]);

  // Flip pocket daylight contrast briefly during Stage 03 auto-play
  useEffect(() => {
    if (activeStageIdx !== 2 || !isAutoPlaying || isHoverPaused || prefersReducedMotion) return;
    const flipTimer = window.setTimeout(() => {
      setPocketDaylight(true);
    }, 1500);
    return () => window.clearTimeout(flipTimer);
  }, [activeStageIdx, isAutoPlaying, isHoverPaused, prefersReducedMotion]);

  const handleSelectStage = (idx: number) => {
    setActiveStageIdx(idx);
    if (idx === 2) setPocketDaylight(false);
  };

  const handleCopySimulationBrief = async () => {
    const content = [
      `${t.hero.phoneMockup.issueCode} (${t.hero.phoneMockup.statusReady}) — ${t.hero.phoneMockup.topicTitle}`,
      '',
      `01. ${facts[0]}`,
      `02. ${facts[1]}`,
      `03. ${facts[2]}`,
      '',
      `${t.hero.phoneMockup.redLineLabel}: ${redLineText}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(content);
    } catch {
      // Clipboard fallback ignored
    }
    setWaCopied(true);
    window.setTimeout(() => setWaCopied(false), 2000);
  };

  const drillProgress = drillSeconds / 15.0;
  const drillStrokeColor =
    drillSeconds <= 3 ? '#EF4444' : drillSeconds <= 7 ? '#F59E0B' : '#5E6AD2';
  const circumference = 2 * Math.PI * 36;

  return (
    <section
      id="simulasi"
      className="relative z-10 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Section Header + Auto-Play Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl min-w-0">
            <p className="text-xs font-semibold tracking-wide text-[#5E6AD2]">
              {t.simulation.kicker}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[#F7F8F8] sm:text-4xl">
              {t.simulation.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
              {t.simulation.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-mono text-[#6B7280] tabular-nums">
              {isAutoPlaying && !isHoverPaused ? t.simulation.autoLabel : t.simulation.manualLabel}
            </span>
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.08] bg-[#15171A] px-3.5 py-2 text-xs font-medium text-[#F7F8F8] transition-colors hover:border-white/[0.16] hover:bg-[#1C1E22]"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#9CA3AF]" strokeWidth={1.5} />
                  <span>{t.simulation.pause}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
                  <span>{t.simulation.play}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Rotating 1.5px Conic-Gradient Laser Border Beam Wrapper */}
        <div
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          className="relative mt-10 overflow-hidden rounded-[18px] p-[1.5px] shadow-[0_28px_80px_-20px_rgba(0,0,0,0.92)]"
        >
          {/* Rotating Conic Laser Border */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 top-1/2 h-[220%] w-[220%] ${
              prefersReducedMotion ? '' : 'animate-conic-beam-slow'
            }`}
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(94,106,210,0.95) 65deg, rgba(16,185,129,0.85) 130deg, transparent 210deg)',
            }}
          />

          <div className="relative z-10 overflow-hidden rounded-[16.5px] bg-[#0F1012]">
            {/* Stage Navigation Bar */}
            <LayoutGroup>
              <div className="border-b border-white/[0.08] bg-[#0F1012] p-2.5 sm:p-3">
                <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
                  {stages.map((stage, idx) => {
                    const isActive = idx === activeStageIdx;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => handleSelectStage(idx)}
                        className={`relative flex min-h-[44px] min-w-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                          isActive ? 'text-[#F7F8F8]' : 'text-[#9CA3AF] hover:text-[#F7F8F8]'
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="simStagePill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="obsidian-surface-2 absolute inset-0 rounded-xl"
                          />
                        )}
                        <span
                          className={`relative z-10 font-mono text-xs font-semibold tabular-nums shrink-0 ${
                            isActive ? 'text-[#5E6AD2]' : 'text-[#6B7280]'
                          }`}
                        >
                          {stage.index}
                        </span>
                        <span className="relative z-10 min-w-0 text-xs font-medium leading-snug sm:text-sm">
                          {stage.tabLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live 4.0s Progress Sweep */}
                <div className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.05]">
                  <motion.div
                    key={`${activeStageIdx}-${isAutoPlaying}-${isHoverPaused}`}
                    initial={{ width: '0%' }}
                    animate={{
                      width:
                        isAutoPlaying && !isHoverPaused && !prefersReducedMotion
                          ? '100%'
                          : `${(activeStageIdx + 1) * 25}%`,
                    }}
                    transition={{
                      duration:
                        isAutoPlaying && !isHoverPaused && !prefersReducedMotion
                          ? AUTO_ADVANCE_MS / 1000
                          : 0.28,
                      ease: 'linear',
                    }}
                    className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#10B981]"
                  />
                </div>
              </div>
            </LayoutGroup>

            {/* Active Stage Viewport */}
            <div className="p-5 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
                >
                  {/* Left Narrative */}
                  <div className="min-w-0 lg:col-span-5">
                    <span className="font-mono text-xs font-semibold text-[#5E6AD2] tabular-nums">
                      {activeStage.index} / 04
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-[#F7F8F8] sm:text-2xl">
                      {activeStage.headline}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                      {activeStage.description}
                    </p>
                  </div>

                  {/* Right Visual App Stage */}
                  <div className="min-w-0 lg:col-span-7">
                    {/* STAGE 1: Input 30 Detik — Sequential spring pop-in + Red Line lock */}
                    {activeStage.id === 'facts' && (
                      <div className="obsidian-surface-2 rounded-2xl p-4 sm:p-6 space-y-3">
                        {facts.map((fact, i) => {
                          const length = fact.length;
                          const pct = Math.min(100, Math.round((length / 80) * 100));
                          return (
                            <motion.div
                              key={i}
                              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{
                                type: 'spring',
                                stiffness: 380,
                                damping: 28,
                                delay: i * 0.1,
                              }}
                              className="rounded-xl border border-white/[0.08] bg-[#08090A]/80 p-3.5"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-start gap-2.5 min-w-0">
                                  <span className="font-mono text-xs font-semibold text-[#10B981] tabular-nums mt-0.5 shrink-0">
                                    0{i + 1}
                                  </span>
                                  <p className="min-w-0 text-xs leading-relaxed text-[#F7F8F8] sm:text-sm">
                                    {fact}
                                  </p>
                                </div>
                                <span className="font-mono text-[11px] text-[#10B981] tabular-nums shrink-0">
                                  {length} {activeStage.charUnit}
                                </span>
                              </div>
                              <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                                  className="h-full rounded-full bg-[#10B981]"
                                />
                              </div>
                            </motion.div>
                          );
                        })}

                        <motion.div
                          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 26, delay: 0.34 }}
                          style={{
                            backgroundColor: 'rgba(239, 68, 68, 0.12)',
                            borderColor: 'rgba(239, 68, 68, 0.35)',
                          }}
                          className="rounded-xl border p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#EF4444]">
                              <ShieldAlert className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                              <span>{t.hero.phoneMockup.redLineLabel}</span>
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#EF4444]">
                              <Lock className="h-3 w-3" strokeWidth={1.75} />
                              <span>{t.hero.phoneMockup.lockedLabel}</span>
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#F7F8F8] sm:text-sm">
                            {redLineText}
                          </p>
                        </motion.div>
                      </div>
                    )}

                    {/* STAGE 2: Jebakan Masuk — Curved Animated SVG Circuit Beam into Pivot & Facts 01/02 */}
                    {activeStage.id === 'pivot' && (
                      <div className="obsidian-surface-2 rounded-2xl p-4 sm:p-6">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
                          {/* Incoming Trap Alert Card */}
                          <div className="md:col-span-5">
                            <div
                              style={{
                                backgroundColor: 'rgba(245, 158, 11, 0.12)',
                                borderColor: 'rgba(245, 158, 11, 0.35)',
                              }}
                              className="rounded-xl border p-3.5"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-mono text-[#F59E0B]">
                                <span>{activeStage.reporterLabel}</span>
                                <span>{activeStage.trapType}</span>
                              </div>
                              <p className="mt-2 text-xs leading-relaxed text-[#F7F8F8]">
                                {activeStage.reporterPrompt}
                              </p>
                            </div>
                          </div>

                          {/* Animated Curved SVG Circuit Beam */}
                          <div className="flex items-center justify-center md:col-span-2" aria-hidden="true">
                            <svg
                              viewBox="0 0 120 48"
                              className="h-10 w-24 rotate-90 md:h-12 md:w-full md:rotate-0"
                              fill="none"
                            >
                              <path
                                d="M 4 24 C 38 6, 82 42, 116 24"
                                stroke="rgba(255,255,255,0.12)"
                                strokeWidth="2"
                              />
                              <motion.path
                                d="M 4 24 C 38 6, 82 42, 116 24"
                                stroke="url(#simBeamGradient)"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeDasharray="34 90"
                                animate={
                                  prefersReducedMotion
                                    ? undefined
                                    : { strokeDashoffset: [124, 0] }
                                }
                                transition={{
                                  duration: 1.5,
                                  repeat: Infinity,
                                  ease: 'linear',
                                }}
                              />
                              <defs>
                                <linearGradient id="simBeamGradient" x1="0" y1="0" x2="120" y2="0">
                                  <stop offset="0%" stopColor="#F59E0B" />
                                  <stop offset="55%" stopColor="#5E6AD2" />
                                  <stop offset="100%" stopColor="#10B981" />
                                </linearGradient>
                              </defs>
                            </svg>
                          </div>

                          {/* Safe Pivot Formula + Illuminated Fact 01 & Fact 02 */}
                          <div className="space-y-2.5 md:col-span-5">
                            <div className="rounded-xl border border-[#5E6AD2]/45 bg-[#5E6AD2]/[0.12] p-3">
                              <span className="font-mono text-[10px] font-semibold text-[#5E6AD2]">
                                {activeStage.bridgeLabel}
                              </span>
                              <p className="mt-1 text-xs leading-relaxed text-[#F7F8F8]">
                                {activeStage.bridgeText}
                              </p>
                            </div>

                            <div
                              style={{
                                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                                borderColor: 'rgba(16, 185, 129, 0.35)',
                              }}
                              className="rounded-xl border p-3 space-y-2"
                            >
                              <span className="font-mono text-[10px] font-semibold text-[#10B981]">
                                {activeStage.targetFactsLabel}
                              </span>
                              {activeStage.targetFacts.map((safeFact, fIdx) => (
                                <div key={fIdx} className="flex items-start gap-2 text-xs text-[#F7F8F8]">
                                  <span className="font-mono font-bold text-[#10B981] tabular-nums shrink-0">
                                    0{fIdx + 1}
                                  </span>
                                  <span className="min-w-0 leading-snug">{safeFact}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STAGE 3: Contekan 5 Detik — Obsidian / Daylight Flip */}
                    {activeStage.id === 'pocket' && (
                      <div className="obsidian-surface-2 rounded-2xl p-4 sm:p-6">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#9CA3AF]">
                            {activeStage.scanNote}
                          </span>
                          <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#08090A] p-1">
                            <button
                              type="button"
                              onClick={() => setPocketDaylight(false)}
                              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                                !pocketDaylight
                                  ? 'bg-[#1C1E22] text-[#F7F8F8]'
                                  : 'text-[#6B7280] hover:text-[#F7F8F8]'
                              }`}
                            >
                              <Moon className="h-3.5 w-3.5" strokeWidth={1.5} />
                              <span>{activeStage.obsidianLabel}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setPocketDaylight(true)}
                              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                                pocketDaylight
                                  ? 'bg-[#F7F8F8] text-[#08090A]'
                                  : 'text-[#6B7280] hover:text-[#F7F8F8]'
                              }`}
                            >
                              <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />
                              <span>{activeStage.daylightLabel}</span>
                            </button>
                          </div>
                        </div>

                        <div
                          className={`rounded-xl border p-5 transition-colors duration-300 ${
                            pocketDaylight
                              ? 'border-neutral-300 bg-white text-[#08090A]'
                              : 'border-white/[0.10] bg-[#08090A] text-[#F7F8F8]'
                          }`}
                        >
                          <div className="space-y-3">
                            {facts.map((fact, idx) => (
                              <div key={idx} className="flex items-start gap-3">
                                <span
                                  className={`font-mono text-sm font-bold tabular-nums shrink-0 ${
                                    pocketDaylight ? 'text-[#059669]' : 'text-[#10B981]'
                                  }`}
                                >
                                  0{idx + 1}
                                </span>
                                <p className="min-w-0 text-sm font-semibold leading-snug sm:text-base">
                                  {fact}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STAGE 4: Latihan 15 Detik — Circular SVG Countdown + 7-Bar Voice-Wave Equalizer */}
                    {activeStage.id === 'drill' && (
                      <div className="obsidian-surface-2 rounded-2xl p-4 sm:p-6">
                        <div className="flex flex-col items-center gap-6 sm:flex-row">
                          <div className="flex flex-col items-center gap-3 shrink-0">
                            <div className="relative flex h-28 w-28 items-center justify-center">
                              <svg viewBox="0 0 88 88" className="h-28 w-28 -rotate-90">
                                <circle
                                  cx="44"
                                  cy="44"
                                  r="36"
                                  fill="none"
                                  stroke="rgba(255,255,255,0.08)"
                                  strokeWidth="5"
                                />
                                <circle
                                  cx="44"
                                  cy="44"
                                  r="36"
                                  fill="none"
                                  stroke={drillStrokeColor}
                                  strokeWidth="5"
                                  strokeLinecap="round"
                                  strokeDasharray={circumference}
                                  strokeDashoffset={circumference * (1 - drillProgress)}
                                  className="transition-all duration-100"
                                />
                              </svg>
                              <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="font-mono text-lg font-bold text-[#F7F8F8] tabular-nums">
                                  {drillSeconds.toFixed(1)}s
                                </span>
                                <span className="text-[10px] text-[#6B7280]">
                                  {activeStage.timerLabel}
                                </span>
                              </div>
                            </div>

                            {/* 7-Bar Animated Voice-Wave Equalizer */}
                            <div className="flex flex-col items-center gap-1.5">
                              <div
                                className="flex h-10 items-end gap-1"
                                aria-label={activeStage.voiceEqualizerLabel}
                              >
                                {VOICE_BAR_HEIGHTS.map((peak, bIdx) => (
                                  <motion.span
                                    key={bIdx}
                                    animate={
                                      prefersReducedMotion
                                        ? { height: peak * 0.6 }
                                        : {
                                            height: [8, peak, 10, peak * 0.75, 8],
                                          }
                                    }
                                    transition={{
                                      duration: 1.15,
                                      delay: bIdx * 0.11,
                                      repeat: Infinity,
                                      ease: 'easeInOut',
                                    }}
                                    className="w-1.5 rounded-full bg-gradient-to-t from-[#5E6AD2] to-[#10B981]"
                                  />
                                ))}
                              </div>
                              <span className="text-[10px] font-mono text-[#9CA3AF]">
                                {activeStage.voiceEqualizerLabel}
                              </span>
                            </div>
                          </div>

                          <div className="min-w-0 flex-1 space-y-3">
                            <div className="rounded-xl border border-white/[0.08] bg-[#08090A]/80 p-3.5">
                              <p className="text-xs leading-relaxed text-[#F7F8F8] sm:text-sm">
                                {activeStage.curveballPrompt}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <span className="text-xs text-[#9CA3AF]">{activeStage.waLabel}</span>
                              <button
                                type="button"
                                onClick={handleCopySimulationBrief}
                                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F7F8F8] px-3.5 py-2 text-xs font-semibold text-[#08090A] transition-colors hover:bg-white"
                              >
                                {waCopied ? (
                                  <>
                                    <Check className="h-3.5 w-3.5 text-[#059669]" strokeWidth={2} />
                                    <span>{activeStage.waCopiedBtn}</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                                    <span>{activeStage.waCopyBtn}</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
