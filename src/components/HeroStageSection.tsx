import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  AlertOctagon,
  BatteryFull,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Signal,
  Wifi,
  Zap,
} from 'lucide-react';
import {
  BRIEF_CONFIG,
  SIM_KEY_FACTS,
  SIM_RED_LINE,
  SIM_STAGES,
  SimStageIndex,
} from '../data/briefkilatData';

const HERO_CONTAINER_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const HERO_ITEM_VARIANTS = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: 'blur(10px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

interface HeroStageSectionProps {
  activeStage: SimStageIndex;
  onSelectStage: (stage: SimStageIndex) => void;
  isAutoPlaying: boolean;
  onToggleAutoPlay: (force?: boolean) => void;
}

const AUDIO_BAR_HEIGHTS = [10, 22, 16, 28, 18, 24, 12, 26, 15, 20, 14, 24];

export function HeroStageSection({
  activeStage,
  onSelectStage,
  isAutoPlaying,
  onToggleAutoPlay,
}: HeroStageSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [countdown, setCountdown] = useState(15);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'center center'],
  });

  const stageRotateX = useTransform(scrollYProgress, [0, 1], [4, 0]);

  // Live 15-second circular countdown inside Stage 04
  useEffect(() => {
    if (activeStage !== 3) {
      setCountdown(15);
      return;
    }

    const tick = window.setInterval(() => {
      setCountdown((prev) => (prev <= 1 ? 15 : prev - 1));
    }, 1000);

    return () => window.clearInterval(tick);
  }, [activeStage]);

  const currentStageMeta = SIM_STAGES[activeStage];
  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - countdown / 15);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#08090A] pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Faint Perspective Hairline Grid Masked Radially */}
      <div
        className="obsidian-grid-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Ambient Hero Light Beam Reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -15%, rgba(94, 106, 210, 0.28), transparent)',
        }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Staggered Blur-to-Sharp Editorial Hero Copy */}
        <motion.div
          variants={HERO_CONTAINER_VARIANTS}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          {/* 1. Eyebrow Pill with Animated Shimmering Border Light */}
          <motion.div variants={HERO_ITEM_VARIANTS}>
            <div className="relative inline-flex overflow-hidden rounded-full p-[1px]">
              <motion.span
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0_290deg,#5E6AD2_330deg,transparent_360deg)]"
              />
              <span className="relative inline-flex items-center gap-2 rounded-full bg-[#0F1012] px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.04em] text-[#D0D4DC]">
                <span>PR EXECUTIVE BRIEFING SYSTEM</span>
                <span className="text-white/30" aria-hidden="true">
                  ·
                </span>
                <span>KELOMPOK 6 UNJ</span>
              </span>
            </div>
          </motion.div>

          {/* 2. Large Metallic Gradient Display Headline */}
          <motion.h1
            variants={HERO_ITEM_VARIANTS}
            className="mt-7 bg-gradient-to-b from-white via-white to-white/55 bg-clip-text font-display text-[2.5rem] leading-[1.06] font-bold tracking-[-0.04em] text-transparent sm:text-[3.75rem] lg:text-[4.35rem]"
          >
            Jangan Hafal Naskah. Kuasai Panggung Media dalam 5 Detik.
          </motion.h1>

          {/* 3. Subheadline */}
          <motion.p
            variants={HERO_ITEM_VARIANTS}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[#8A8F98] sm:text-lg"
          >
            BriefKilat mengubah dokumen briefing panjang dari grup WhatsApp menjadi contekan 3
            fakta kunci, pagar larangan (Red Lines), dan formula pivot instan untuk pertanyaan
            wartawan yang tidak terduga.
          </motion.p>

          {/* 4. Dual CTAs with Shimmer Sweep */}
          <motion.div
            variants={HERO_ITEM_VARIANTS}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={BRIEF_CONFIG.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer relative inline-flex min-h-12 items-center justify-center overflow-hidden whitespace-nowrap shrink-0 rounded-full bg-[#F7F8F8] px-7 py-3 text-sm font-semibold text-[#08090A] shadow-[0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.8)] transition-colors duration-150 hover:bg-white after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-1/2 after:bg-gradient-to-r after:from-transparent after:via-white/80 after:to-transparent after:-translate-x-[140%] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="relative z-10">Buka Aplikasi Sekarang ↗</span>
            </motion.a>

            <a
              href="#simulasi-live"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap shrink-0 rounded-full border border-white/[0.08] bg-white/[0.05] px-7 py-3 text-sm font-medium text-[#F7F8F8] backdrop-blur-md transition-colors duration-150 hover:border-white/[0.16] hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E6AD2]"
            >
              Lihat Simulasi Live ↓
            </a>
          </motion.div>
        </motion.div>

        {/* 3D Perspective Product Stage — Autonomous Live-Running Simulator */}
        <div
          id="simulasi-live"
          ref={stageRef}
          className="relative mt-14 sm:mt-18"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, rotateX: 4, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              style={{ rotateX: stageRotateX, transformPerspective: 1200 }}
              className="linear-card relative overflow-hidden rounded-3xl border border-white/[0.08] border-t-white/[0.16] shadow-[0_32px_100px_-20px_rgba(0,0,0,0.95)]"
            >
              {/* Top Telemetry Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0B0C0E]/90 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="font-mono text-xs font-medium tabular-nums text-[#8A8F98]">
                    BRF-01 · Gangguan Sistem Layanan Digital
                  </span>
                </div>

                {/* Auto-Play Telemetry Status & Toggle */}
                <div className="flex items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium text-[#D0D4DC]">
                    {isAutoPlaying ? (
                      <>
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </span>
                        <span>SIMULASI AKTIF · AUTO-PLAY</span>
                      </>
                    ) : (
                      <>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                        <span>KONTROL MANUAL</span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleAutoPlay()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-[#F7F8F8] transition-colors hover:bg-white/[0.1]"
                  >
                    {isAutoPlaying ? (
                      <>
                        <Pause className="h-3 w-3" strokeWidth={1.5} />
                        <span>Jeda</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 text-emerald-400" strokeWidth={1.5} />
                        <span>Lanjutkan Auto-Play</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 4-Stage Interactive Progress Tabs */}
              <div className="border-b border-white/[0.08] bg-[#0B0C0E]/60 px-4 py-3 sm:px-6">
                <div
                  className="no-scrollbar grid grid-cols-2 gap-2 lg:grid-cols-4"
                  role="tablist"
                  aria-label="Tahapan simulasi BriefKilat"
                >
                  {SIM_STAGES.map((stage) => {
                    const isActive = activeStage === stage.index;
                    return (
                      <button
                        key={stage.code}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onSelectStage(stage.index)}
                        className={`relative overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                          isActive
                            ? 'border-[#5E6AD2]/50 bg-[#5E6AD2]/10 text-[#F7F8F8]'
                            : 'border-white/[0.06] bg-white/[0.02] text-[#8A8F98] hover:border-white/[0.12] hover:text-[#F7F8F8]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold tabular-nums">
                            {stage.shortLabel}
                          </span>
                          {isActive && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#5E6AD2]" />
                          )}
                        </div>

                        {/* Animated 3.5s progress bar on active stage */}
                        <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.06]">
                          {isActive && isAutoPlaying && (
                            <motion.div
                              key={`progress-${activeStage}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 3.5, ease: 'linear' }}
                              style={{ transformOrigin: 'left' }}
                              className="h-full w-full bg-[#5E6AD2]"
                            />
                          )}
                          {isActive && !isAutoPlaying && (
                            <div className="h-full w-full bg-[#5E6AD2]/70" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Main Stage Split: Precision iPhone 16 Pro Frame + Flow Inspector */}
              <div className="grid grid-cols-1 items-center gap-8 p-5 sm:p-8 lg:grid-cols-12">
                {/* Left/Center: High-Precision iPhone 16 Pro Frame */}
                <div className="flex justify-center lg:col-span-5">
                  <div className="relative w-full max-w-[300px] rounded-[42px] border-[2px] border-white/[0.15] bg-[#060708] p-[8px] shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
                    <div className="relative flex h-[476px] flex-col overflow-hidden rounded-[34px] border border-white/[0.08] bg-[#0B0C0E]">
                      {/* iOS Status Bar + Dynamic Island */}
                      <div className="flex shrink-0 items-center justify-between px-5 pt-3 pb-2 text-[#F7F8F8]">
                        <span className="font-mono text-[10px] font-medium tabular-nums">
                          09:41
                        </span>
                        <div
                          className="h-[17px] w-[72px] rounded-full bg-[#16181D] ring-1 ring-white/10"
                          aria-hidden="true"
                        />
                        <div className="flex items-center gap-1" aria-hidden="true">
                          <Signal className="h-2.5 w-2.5" strokeWidth={1.5} />
                          <Wifi className="h-2.5 w-2.5" strokeWidth={1.5} />
                          <BatteryFull className="h-3 w-3" strokeWidth={1.5} />
                        </div>
                      </div>

                      {/* Dynamic Phone Viewport */}
                      <div className="flex-1 overflow-hidden px-3.5 py-2">
                        <AnimatePresence mode="wait">
                          {activeStage === 0 && (
                            <motion.div
                              key="phone-stage-0"
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.25 }}
                              className="flex h-full flex-col justify-between"
                            >
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="font-mono text-[9.5px] font-semibold text-[#5E6AD2]">
                                    BRF-01 · INPUT 30 DETIK
                                  </span>
                                  <span className="font-mono text-[9px] text-[#8A8F98]">
                                    1/4
                                  </span>
                                </div>

                                <div className="space-y-1.5 pt-1">
                                  {SIM_KEY_FACTS.map((fact, idx) => (
                                    <motion.div
                                      key={fact.num}
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{
                                        delay: idx * 0.28,
                                        duration: 0.3,
                                        ease: [0.16, 1, 0.3, 1],
                                      }}
                                      className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/[0.08] px-3 py-2"
                                    >
                                      <span className="font-mono text-[9px] font-semibold tabular-nums text-[#10B981]">
                                        FAKTA {fact.num}
                                      </span>
                                      <p className="mt-0.5 text-[11px] leading-snug font-medium text-[#F7F8F8]">
                                        {fact.text}
                                      </p>
                                    </motion.div>
                                  ))}
                                </div>
                              </div>

                              <motion.div
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.9, duration: 0.3 }}
                                className="rounded-xl border border-[#EF4444]/45 bg-[#EF4444]/[0.12] p-2.5 shadow-[0_0_24px_rgba(239,68,68,0.18)]"
                              >
                                <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold text-[#FCA5A5]">
                                  <AlertOctagon className="h-3 w-3 text-[#EF4444]" strokeWidth={1.5} />
                                  <span>JANGAN SEBUT (RED LINE)</span>
                                </div>
                                <p className="mt-1 text-[10.5px] leading-snug font-medium text-rose-100">
                                  {SIM_RED_LINE}
                                </p>
                              </motion.div>
                            </motion.div>
                          )}

                          {activeStage === 1 && (
                            <motion.div
                              key="phone-stage-1"
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.25 }}
                              className="flex h-full flex-col justify-between"
                            >
                              <div className="space-y-2.5">
                                <div className="flex items-center justify-between">
                                  <span className="font-mono text-[9.5px] font-semibold text-[#F59E0B]">
                                    JEBAKAN WARTAWAN MASUK
                                  </span>
                                  <span className="font-mono text-[9px] text-[#8A8F98]">
                                    2/4
                                  </span>
                                </div>

                                <motion.div
                                  initial={{ opacity: 0, y: -6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.25 }}
                                  className="rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/[0.12] p-2.5"
                                >
                                  <div className="flex items-center gap-1.5 font-mono text-[9px] font-semibold text-[#FCD34D]">
                                    <Zap className="h-3 w-3 text-[#F59E0B]" strokeWidth={1.5} />
                                    <span>JEBAKAN ANGKA BELUM PASTI</span>
                                  </div>
                                  <p className="mt-1 text-[11px] font-semibold text-white">
                                    “Berapa total kerugiannya?”
                                  </p>
                                </motion.div>

                                {/* Animated SVG Light-Beam Curve inside phone */}
                                <div className="flex justify-center py-0.5" aria-hidden="true">
                                  <svg width="180" height="36" viewBox="0 0 180 36" fill="none">
                                    <path
                                      d="M90 2 C90 18, 90 18, 90 34"
                                      stroke="rgba(255,255,255,0.1)"
                                      strokeWidth="1.5"
                                    />
                                    <motion.path
                                      d="M90 2 C90 18, 90 18, 90 34"
                                      stroke="#F59E0B"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      initial={{ pathLength: 0 }}
                                      animate={{ pathLength: 1 }}
                                      transition={{ duration: 0.7, ease: 'easeInOut' }}
                                    />
                                  </svg>
                                </div>

                                <div className="rounded-xl border border-[#5E6AD2]/40 bg-[#5E6AD2]/10 p-2.5">
                                  <p className="font-mono text-[9px] font-semibold text-[#C7CCFF]">
                                    PIVOT FORMULA OTOMATIS
                                  </p>
                                  <p className="mt-1 text-[10.5px] leading-snug text-[#F7F8F8]">
                                    “Audit nilai finansial masih berlangsung agar akurat. Yang pasti…”
                                  </p>
                                </div>

                                <div className="rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 p-2.5">
                                  <p className="font-mono text-[9px] font-semibold text-[#10B981]">
                                    KUNCI KE FAKTA 01 &amp; 02
                                  </p>
                                  <p className="mt-0.5 text-[10px] leading-snug text-[#F7F8F8]">
                                    Layanan pulih 100% &amp; saldo pengguna aman terenkripsi.
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}

                          {activeStage === 2 && (
                            <motion.div
                              key="phone-stage-2"
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.25 }}
                              className="flex h-full flex-col justify-between"
                            >
                              <div className="space-y-2.5">
                                <div className="flex items-center justify-between">
                                  <span className="font-mono text-[9.5px] font-semibold text-[#8A8F98]">
                                    MODE SAKU · 5 DETIK
                                  </span>
                                  <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/40 bg-[#10B981]/15 px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#10B981]">
                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
                                    <span>SIAP TEMPUR</span>
                                  </span>
                                </div>

                                <div className="space-y-2 pt-1">
                                  {SIM_KEY_FACTS.map((fact) => (
                                    <motion.div
                                      layoutId={`cue-fact-${fact.num}`}
                                      key={fact.num}
                                      className="rounded-xl border border-white/[0.14] bg-white/[0.06] p-3"
                                    >
                                      <p className="font-mono text-[8.5px] font-semibold text-[#10B981]">
                                        JANGKAR {fact.num}
                                      </p>
                                      <p className="mt-0.5 text-[12px] leading-snug font-bold text-white">
                                        {fact.text}
                                      </p>
                                    </motion.div>
                                  ))}
                                </div>
                              </div>

                              <div className="rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/15 px-3 py-2 text-center">
                                <p className="font-mono text-[9px] font-bold text-[#FCA5A5]">
                                  JANGAN SEBUT: {SIM_RED_LINE}
                                </p>
                              </div>
                            </motion.div>
                          )}

                          {activeStage === 3 && (
                            <motion.div
                              key="phone-stage-3"
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.25 }}
                              className="flex h-full flex-col justify-between"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-[9.5px] font-semibold text-[#5E6AD2]">
                                  LATIHAN 15 DETIK DI MOBIL
                                </span>
                                <span className="font-mono text-[9px] text-[#8A8F98]">
                                  4/4
                                </span>
                              </div>

                              {/* Live Animated Circular SVG Countdown Ring */}
                              <div className="flex flex-col items-center py-2">
                                <div className="relative flex h-24 w-24 items-center justify-center">
                                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 92 92">
                                    <circle
                                      cx="46"
                                      cy="46"
                                      r={ringRadius}
                                      fill="none"
                                      stroke="rgba(255,255,255,0.08)"
                                      strokeWidth="5"
                                    />
                                    <circle
                                      cx="46"
                                      cy="46"
                                      r={ringRadius}
                                      fill="none"
                                      stroke="#5E6AD2"
                                      strokeWidth="5"
                                      strokeLinecap="round"
                                      strokeDasharray={ringCircumference}
                                      strokeDashoffset={ringOffset}
                                      className="transition-[stroke-dashoffset] duration-300 ease-out"
                                    />
                                  </svg>
                                  <span className="absolute font-mono text-2xl font-bold tabular-nums text-white">
                                    {countdown}s
                                  </span>
                                </div>

                                {/* Animated Audio-Wave Bars */}
                                <div
                                  className="mt-4 flex h-8 items-center justify-center gap-1"
                                  aria-hidden="true"
                                >
                                  {AUDIO_BAR_HEIGHTS.map((maxH, idx) => (
                                    <motion.span
                                      key={idx}
                                      animate={{
                                        height: [6, maxH, 8, maxH * 0.7, 6],
                                      }}
                                      transition={{
                                        duration: 1.1,
                                        repeat: Infinity,
                                        delay: idx * 0.08,
                                        ease: 'easeInOut',
                                      }}
                                      className="w-1 rounded-full bg-[#5E6AD2]"
                                    />
                                  ))}
                                </div>
                                <p className="mt-2 font-mono text-[9.5px] text-[#8A8F98]">
                                  Merekam ritme latihan suara...
                                </p>
                              </div>

                              <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5">
                                <p className="font-mono text-[8.5px] text-[#F59E0B]">
                                  PERTANYAAN SIMULASI
                                </p>
                                <p className="mt-1 text-[10.5px] leading-snug text-[#F7F8F8]">
                                  “Apakah kompensasi otomatis cukup menutup kerugian nasabah?”
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* iOS Home Indicator */}
                      <div className="flex shrink-0 justify-center pt-1 pb-2" aria-hidden="true">
                        <div className="h-1 w-24 rounded-full bg-white/20" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Real-Time Telemetry & Flow Inspector Panel */}
                <div className="space-y-5 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                    <div>
                      <span className="font-mono text-[11px] font-medium text-[#5E6AD2]">
                        TAHAP {currentStageMeta.code} / 04
                      </span>
                      <h2 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#F7F8F8] sm:text-2xl">
                        {currentStageMeta.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectStage(0);
                        onToggleAutoPlay(true);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-[#8A8F98] transition-colors hover:bg-white/[0.08] hover:text-[#F7F8F8]"
                    >
                      <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
                      <span>Putar Ulang</span>
                    </button>
                  </div>

                  <p className="text-sm leading-relaxed text-[#8A8F98] sm:text-base">
                    {currentStageMeta.caption}
                  </p>

                  {/* Dynamic Inspector Cards synced to Stage */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div
                      className={`rounded-2xl border p-4 transition-colors ${
                        activeStage === 0 || activeStage === 2
                          ? 'border-[#10B981]/35 bg-[#10B981]/[0.06]'
                          : 'border-white/[0.08] bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#10B981]">
                        <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                        <span>3 JANGKAR FAKTA</span>
                      </div>
                      <ul className="mt-2.5 space-y-1.5 text-xs text-[#D0D4DC]">
                        {SIM_KEY_FACTS.map((f) => (
                          <li key={f.num} className="flex items-start gap-2">
                            <span className="font-mono tabular-nums text-[#10B981]">
                              {f.num}.
                            </span>
                            <span>{f.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`rounded-2xl border p-4 transition-colors ${
                        activeStage === 1
                          ? 'border-[#F59E0B]/40 bg-[#F59E0B]/[0.07]'
                          : 'border-white/[0.08] bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#F59E0B]">
                        <Zap className="h-4 w-4" strokeWidth={1.5} />
                        <span>PIVOT &amp; RED LINE</span>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#D0D4DC]">
                        Jebakan pertanyaan angka langsung diarahkan kembali ke pemulihan sistem
                        100% tanpa menyentuh nominal sebelum audit.
                      </p>
                      <div className="mt-3 rounded-lg border border-[#EF4444]/35 bg-[#EF4444]/10 px-2.5 py-1.5 font-mono text-[10px] text-rose-200">
                        RED LINE: {SIM_RED_LINE}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Fade Mask blending seamlessly into #08090A */}
              <div
                className="pointer-events-none h-8 w-full bg-gradient-to-b from-transparent to-[#08090A]"
                aria-hidden="true"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
