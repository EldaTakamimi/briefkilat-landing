import { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  Lock,
  Moon,
  Pause,
  Play,
  ShieldCheck,
  Sun,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../i18n/translations';

const STAGE_EASE = [0.16, 1, 0.3, 1] as const;

export function LiveSimulationSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [pocketContrast, setPocketContrast] = useState<'obsidian' | 'daylight'>('daylight');
  const [drillSeconds, setDrillSeconds] = useState(15.0);
  const [waCopied, setWaCopied] = useState(false);

  // Auto-advance stages every 4.0 seconds when playing & motion is allowed
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 4);
    }, 4000);
    return () => window.clearInterval(id);
  }, [isPlaying, prefersReducedMotion]);

  // Animate 15s countdown cleanly while on Stage 4 (index 3)
  useEffect(() => {
    if (activeIndex !== 3) {
      setDrillSeconds(15.0);
      return;
    }
    if (prefersReducedMotion) {
      setDrillSeconds(11.4);
      return;
    }
    const id = window.setInterval(() => {
      setDrillSeconds((prev) => (prev <= 1.2 ? 15.0 : Number((prev - 0.1).toFixed(1))));
    }, 100);
    return () => window.clearInterval(id);
  }, [activeIndex, prefersReducedMotion]);

  const activeStage = t.simulation.stages[activeIndex];
  const progressRatio = Math.max(0, Math.min(1, drillSeconds / 15));
  const ringCircumference = 2 * Math.PI * 34;

  const handleSelectStage = (idx: number) => {
    setActiveIndex(idx);
    setIsPlaying(false);
  };

  const handleCopySimWa = async () => {
    const pm = t.hero.phoneMockup;
    const payload = [
      `[${pm.issueCode}] ${pm.topicTitle}`,
      ...pm.facts.map((f, i) => `${i + 1}. ${f}`),
      `${pm.redLineLabel}: ${pm.redLineText}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      // ignore clipboard denial in non-HTTPS contexts
    }
    setWaCopied(true);
    window.setTimeout(() => setWaCopied(false), 2000);
  };

  return (
    <section id="simulasi" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: STAGE_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#10B981]">
            {t.simulation.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F7F8F8] sm:text-4xl">
            {t.simulation.title}
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            {t.simulation.subtitle}
          </p>
        </motion.div>

        {/* Rotating Laser Conic Border Container */}
        <div className="relative mt-12 rounded-[26px] p-[1.5px] overflow-hidden shadow-[0_24px_72px_-20px_rgba(0,0,0,0.9)]">
          <span
            aria-hidden="true"
            className="animate-conic-beam-slow pointer-events-none absolute left-1/2 top-1/2 h-[220%] w-[220%]"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(94,106,210,0.65) 60deg, rgba(16,185,129,0.55) 120deg, transparent 190deg)',
            }}
          />

          <div className="obsidian-surface-1 relative z-10 rounded-[24.5px] p-4 sm:p-7 lg:p-8">
            {/* Top Controls: 4 Stage Tabs + Play/Pause */}
            <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-center lg:justify-between">
              <LayoutGroup id="simulation-tabs">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {t.simulation.stages.map((stage, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => handleSelectStage(idx)}
                        className={`relative flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                          isActive
                            ? 'text-[#F7F8F8]'
                            : 'text-[#9CA3AF] hover:bg-white/[0.04] hover:text-[#F7F8F8]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="simStagePill"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 rounded-xl border border-white/[0.14] bg-[#1C1E22]"
                          />
                        )}
                        <span className="relative z-10 font-mono text-[11px] text-[#5E6AD2] tabular-nums shrink-0">
                          {stage.index}
                        </span>
                        <span className="relative z-10 truncate">{stage.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span className="font-mono text-[11px] text-[#6B7280]">
                  {isPlaying && !prefersReducedMotion
                    ? t.simulation.autoLabel
                    : t.simulation.manualLabel}
                </span>

                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#15171A] px-3 py-1.5 text-xs font-medium text-[#F7F8F8] transition-colors hover:border-white/[0.2] hover:bg-[#1C1E22]"
                >
                  {isPlaying && !prefersReducedMotion ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#F59E0B]" strokeWidth={1.6} />
                      <span>{t.simulation.pause}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.6} />
                      <span>{t.simulation.play}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Stage Content Grid */}
            <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left Narrative Column */}
              <div className="min-w-0 lg:col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`narrative-${activeStage.id}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: STAGE_EASE }}
                  >
                    <span className="inline-flex items-center gap-2 rounded-md border border-[#5E6AD2]/30 bg-[#5E6AD2]/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#A5B4FC]">
                      STAGE {activeStage.index}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F7F8F8]">
                      {activeStage.headline}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                      {activeStage.description}
                    </p>

                    {/* Stage Progress Bar Dots */}
                    <div className="mt-6 flex items-center gap-2">
                      {t.simulation.stages.map((st, idx) => (
                        <button
                          key={st.id}
                          type="button"
                          aria-label={st.tabLabel}
                          onClick={() => handleSelectStage(idx)}
                          className={`h-1.5 rounded-full transition-all ${
                            idx === activeIndex
                              ? 'w-8 bg-[#10B981]'
                              : 'w-2.5 bg-white/[0.15] hover:bg-white/[0.3]'
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Interactive Canvas Column */}
              <div className="min-w-0 lg:col-span-7">
                <div className="obsidian-surface-2 min-h-[340px] rounded-2xl p-4 sm:p-6">
                  <AnimatePresence mode="wait">
                    {/* STAGE 01: 30-SEC INPUT & CHAR METERS */}
                    {activeIndex === 0 && (
                      <motion.div
                        key="stage-facts"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                        transition={{ duration: 0.25, ease: STAGE_EASE }}
                        className="space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono text-[#9CA3AF]">
                            {t.hero.phoneMockup.factsLabel}
                          </span>
                          <span className="rounded border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-0.5 font-mono text-[10px] text-[#10B981]">
                            {t.simulation.stages[0].optimalBadge}
                          </span>
                        </div>

                        {t.hero.phoneMockup.facts.map((fact, idx) => {
                          const len = Math.min(80, fact.length);
                          const pct = Math.round((len / 80) * 100);
                          return (
                            <motion.div
                              key={fact}
                              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: idx * 0.08, duration: 0.25 }}
                              className="rounded-xl border border-white/[0.08] bg-[#08090A]/85 p-3"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <p className="text-xs leading-relaxed text-[#F7F8F8] sm:text-sm">
                                  <span className="mr-2 font-mono text-[#10B981]">0{idx + 1}</span>
                                  {fact}
                                </p>
                                <span className="shrink-0 font-mono text-[11px] text-[#9CA3AF] tabular-nums">
                                  {fact.length} {t.simulation.stages[0].charUnit}
                                </span>
                              </div>
                              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                                  className="h-full rounded-full bg-gradient-to-r from-[#5E6AD2] to-[#10B981]"
                                />
                              </div>
                            </motion.div>
                          );
                        })}

                        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/10 p-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Lock className="h-4 w-4 shrink-0 text-[#EF4444]" strokeWidth={1.6} />
                            <p className="truncate text-xs font-medium text-[#FCA5A5]">
                              {t.hero.phoneMockup.redLineText}
                            </p>
                          </div>
                          <span className="shrink-0 font-mono text-[10px] uppercase text-[#EF4444]">
                            {t.hero.phoneMockup.lockedLabel}
                          </span>
                        </div>
                      </motion.div>
                    )}

                    {/* STAGE 02: INCOMING TRAP & SVG CIRCUIT BEAM */}
                    {activeIndex === 1 && (
                      <motion.div
                        key="stage-pivot"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                        transition={{ duration: 0.25, ease: STAGE_EASE }}
                        className="space-y-3"
                      >
                        {/* Reporter Trap Card */}
                        <div className="rounded-xl border border-[#F59E0B]/35 bg-[#F59E0B]/10 p-3.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#F59E0B]">
                              <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.6} />
                              {t.simulation.stages[1].reporterLabel}
                            </span>
                            <span className="font-mono text-[10px] text-[#FCD34D]">
                              {t.simulation.stages[1].trapType}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs italic leading-relaxed text-[#F7F8F8] sm:text-sm">
                            {t.simulation.stages[1].reporterPrompt}
                          </p>
                        </div>

                        {/* Animated SVG Circuit Beam Connecting Trap -> Bridge */}
                        <div className="relative flex h-11 items-center justify-center overflow-hidden">
                          <svg
                            viewBox="0 0 320 44"
                            className="h-full w-full max-w-[320px]"
                            aria-hidden="true"
                          >
                            <path
                              d="M 40 4 C 120 4, 200 40, 280 40"
                              fill="none"
                              stroke="rgba(255,255,255,0.12)"
                              strokeWidth="1.5"
                            />
                            {!prefersReducedMotion ? (
                              <motion.path
                                d="M 40 4 C 120 4, 200 40, 280 40"
                                fill="none"
                                stroke="#10B981"
                                strokeWidth="2.5"
                                strokeDasharray="38 220"
                                initial={{ strokeDashoffset: 258 }}
                                animate={{ strokeDashoffset: 0 }}
                                transition={{
                                  duration: 1.4,
                                  repeat: Infinity,
                                  ease: 'linear',
                                }}
                              />
                            ) : (
                              <path
                                d="M 40 4 C 120 4, 200 40, 280 40"
                                fill="none"
                                stroke="#10B981"
                                strokeWidth="2"
                              />
                            )}
                          </svg>
                        </div>

                        {/* Bridge + Safe Facts */}
                        <div className="rounded-xl border border-[#5E6AD2]/35 bg-[#5E6AD2]/10 p-3.5">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#A5B4FC]">
                            {t.simulation.stages[1].bridgeLabel}
                          </p>
                          <p className="mt-1 text-xs font-medium leading-relaxed text-[#F7F8F8] sm:text-sm">
                            {t.simulation.stages[1].bridgeText}
                          </p>
                        </div>

                        <div className="space-y-2 pt-1">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#10B981]">
                            {t.simulation.stages[1].targetFactsLabel}
                          </p>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {t.simulation.stages[1].targetFacts.map((safeFact, idx) => (
                              <div
                                key={safeFact}
                                className="flex items-start gap-2 rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 p-2.5 text-xs text-[#F7F8F8]"
                              >
                                <ShieldCheck
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]"
                                  strokeWidth={1.6}
                                />
                                <span>
                                  <strong className="mr-1 font-mono text-[#10B981]">0{idx + 1}</strong>
                                  {safeFact}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* STAGE 03: POCKET CARD OBSIDIAN / DAYLIGHT FLIP */}
                    {activeIndex === 2 && (
                      <motion.div
                        key="stage-pocket"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                        transition={{ duration: 0.25, ease: STAGE_EASE }}
                        className="space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-[#9CA3AF]">
                            {t.simulation.stages[2].scanNote}
                          </span>

                          <div className="inline-flex rounded-lg border border-white/[0.1] bg-[#08090A] p-0.5">
                            <button
                              type="button"
                              onClick={() => setPocketContrast('obsidian')}
                              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2.5 text-[11px] font-medium transition-colors ${
                                pocketContrast === 'obsidian'
                                  ? 'bg-[#1C1E22] text-[#F7F8F8]'
                                  : 'text-[#9CA3AF] hover:text-[#F7F8F8]'
                              }`}
                            >
                              <Moon className="h-3 w-3" strokeWidth={1.5} />
                              <span>{t.simulation.stages[2].obsidianLabel}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setPocketContrast('daylight')}
                              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2.5 text-[11px] font-medium transition-colors ${
                                pocketContrast === 'daylight'
                                  ? 'bg-[#F7F8F8] text-[#08090A]'
                                  : 'text-[#9CA3AF] hover:text-[#F7F8F8]'
                              }`}
                            >
                              <Sun className="h-3 w-3" strokeWidth={1.5} />
                              <span>{t.simulation.stages[2].daylightLabel}</span>
                            </button>
                          </div>
                        </div>

                        <motion.div
                          layout
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className={`rounded-2xl border p-4 sm:p-5 transition-colors duration-300 ${
                            pocketContrast === 'daylight'
                              ? 'border-black/15 bg-[#F7F8F8] text-[#08090A] shadow-xl'
                              : 'border-white/[0.1] bg-[#08090A] text-[#F7F8F8]'
                          }`}
                        >
                          <div className="mb-3 flex items-center justify-between border-b border-current/10 pb-2">
                            <span className="font-mono text-xs font-bold tracking-wider">
                              {t.hero.phoneMockup.issueCode}
                            </span>
                            <span
                              className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                                pocketContrast === 'daylight'
                                  ? 'bg-[#065F46] text-white'
                                  : 'bg-[#10B981]/15 text-[#10B981]'
                              }`}
                            >
                              5s POCKET VIEW
                            </span>
                          </div>

                          <ul className="space-y-2 text-xs font-semibold leading-snug sm:text-sm">
                            {t.hero.phoneMockup.facts.map((fact, idx) => (
                              <li key={fact} className="flex items-start gap-2">
                                <span
                                  className={`font-mono ${
                                    pocketContrast === 'daylight' ? 'text-[#047857]' : 'text-[#10B981]'
                                  }`}
                                >
                                  0{idx + 1}.
                                </span>
                                <span>{fact}</span>
                              </li>
                            ))}
                          </ul>

                          <div
                            className={`mt-3 rounded-lg border px-3 py-2 text-xs font-semibold ${
                              pocketContrast === 'daylight'
                                ? 'border-[#DC2626] bg-[#FEE2E2] text-[#991B1B]'
                                : 'border-[#EF4444]/40 bg-[#EF4444]/12 text-[#FCA5A5]'
                            }`}
                          >
                            NO: {t.hero.phoneMockup.redLineText}
                          </div>
                        </motion.div>
                      </motion.div>
                    )}

                    {/* STAGE 04: 15-SECOND DRILL + VOICE EQUALIZER + WA EXPORT */}
                    {activeIndex === 3 && (
                      <motion.div
                        key="stage-drill"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                        transition={{ duration: 0.25, ease: STAGE_EASE }}
                        className="space-y-4"
                      >
                        <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#08090A]/90 p-4 sm:flex-row">
                          {/* Circular 15s Timer */}
                          <div className="flex items-center gap-4">
                            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                              <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
                                <circle
                                  cx="40"
                                  cy="40"
                                  r="34"
                                  fill="none"
                                  stroke="rgba(255,255,255,0.08)"
                                  strokeWidth="5"
                                />
                                <circle
                                  cx="40"
                                  cy="40"
                                  r="34"
                                  fill="none"
                                  stroke={drillSeconds <= 4 ? '#EF4444' : '#10B981'}
                                  strokeWidth="5"
                                  strokeLinecap="round"
                                  strokeDasharray={ringCircumference}
                                  strokeDashoffset={ringCircumference * (1 - progressRatio)}
                                />
                              </svg>
                              <span className="absolute font-mono text-sm font-bold text-[#F7F8F8] tabular-nums">
                                {drillSeconds.toFixed(1)}s
                              </span>
                            </div>

                            <div>
                              <p className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                                {t.simulation.stages[3].timerLabel}
                              </p>
                              <div className="mt-1.5 flex items-center gap-2">
                                <Volume2 className="h-4 w-4 text-[#10B981]" strokeWidth={1.6} />
                                <span className="text-xs font-medium text-[#F7F8F8]">
                                  {t.simulation.stages[3].voiceEqualizerLabel}
                                </span>
                              </div>

                              {/* 7-Bar Equalizer */}
                              <div className="mt-2.5 flex h-5 items-end gap-1" aria-hidden="true">
                                {[0.55, 0.9, 0.45, 1, 0.7, 0.85, 0.5].map((heightRatio, barIdx) => (
                                  <motion.span
                                    key={barIdx}
                                    animate={
                                      prefersReducedMotion
                                        ? { height: `${Math.round(heightRatio * 18)}px` }
                                        : {
                                            height: [
                                              `${Math.round(heightRatio * 8)}px`,
                                              `${Math.round(heightRatio * 20)}px`,
                                              `${Math.round(heightRatio * 10)}px`,
                                            ],
                                          }
                                    }
                                    transition={{
                                      duration: 0.7 + barIdx * 0.08,
                                      repeat: Infinity,
                                      ease: 'easeInOut',
                                    }}
                                    className="w-1.5 rounded-full bg-gradient-to-t from-[#5E6AD2] to-[#10B981]"
                                  />
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="w-full rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 p-3 sm:max-w-[230px]">
                            <p className="text-xs italic leading-relaxed text-[#FDE68A]">
                              {t.simulation.stages[3].curveballPrompt}
                            </p>
                          </div>
                        </div>

                        {/* WhatsApp Export Action Row */}
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#08090A]/80 px-4 py-3">
                          <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                            <ArrowRight className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.6} />
                            <span>{t.simulation.stages[3].waLabel}</span>
                          </div>

                          <button
                            type="button"
                            onClick={handleCopySimWa}
                            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                              waCopied
                                ? 'border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]'
                                : 'border-white/[0.12] bg-[#15171A] text-[#F7F8F8] hover:bg-[#1C1E22]'
                            }`}
                          >
                            {waCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                                <span>{t.simulation.stages[3].waCopiedBtn}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" strokeWidth={1.6} />
                                <span>{t.simulation.stages[3].waCopyBtn}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
