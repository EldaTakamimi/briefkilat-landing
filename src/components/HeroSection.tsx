import { MouseEvent, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  Check,
  Command,
  Copy,
  Lock,
  ShieldAlert,
  Timer,
  Unlock,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../i18n/translations';
import { MagneticCtaButton } from './MagneticCtaButton';

interface HeroSectionProps {
  onOpenCommandMenu: () => void;
}

const HERO_CONTAINER_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const HERO_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function HeroSection({ onOpenCommandMenu }: HeroSectionProps) {
  const { t, isCJK } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const phoneStageRef = useRef<HTMLDivElement>(null);

  const [selectedFactIndex, setSelectedFactIndex] = useState<number>(0);
  const [redLineLocked, setRedLineLocked] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  // Cursor 3D tilt for the iPhone mockup (±7deg)
  const rawTiltX = useMotionValue(4);
  const rawTiltY = useMotionValue(-7);
  const tiltX = useSpring(rawTiltX, { stiffness: 220, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 220, damping: 24 });

  // Scroll-tied parallax for the phone & 3 surrounding satellites
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const phoneScrollY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const phoneScrollScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.03]);
  const sat1ScrollY = useTransform(scrollYProgress, [0, 1], [-20, 30]);
  const sat2ScrollY = useTransform(scrollYProgress, [0, 1], [25, -35]);
  const sat3ScrollY = useTransform(scrollYProgress, [0, 1], [-15, 25]);

  const handlePhoneMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !phoneStageRef.current) return;
    const rect = phoneStageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(px * 14); // ±7deg
    rawTiltX.set(-py * 14); // ±7deg
  };

  const handlePhoneMouseLeave = () => {
    rawTiltX.set(3);
    rawTiltY.set(-6);
  };

  const mockup = t.hero.phoneMockup;

  const handleCopyBrief = async () => {
    const formatted = [
      `${mockup.issueCode} (${mockup.statusReady}) — ${mockup.topicTitle}`,
      '',
      `${mockup.factsLabel}:`,
      `01. ${mockup.facts[0]}`,
      `02. ${mockup.facts[1]}`,
      `03. ${mockup.facts[2]}`,
      '',
      `${mockup.redLineLabel}:`,
      mockup.redLineText,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // Clipboard fallback ignored
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  // Split headline to apply specular sweep across key phrase ("5 Detik" / "5 Seconds" / "5 секунд" / "5秒")
  const renderHeadlineWithSpecular = () => {
    const phrase = t.hero.highlightPhrase;
    const full = t.hero.headline;
    const idx = full.indexOf(phrase);
    if (idx === -1) return full;

    const before = full.slice(0, idx);
    const after = full.slice(idx + phrase.length);

    return (
      <>
        {before}
        <span className="relative inline-block overflow-hidden rounded-sm align-bottom text-white">
          <span className="relative z-10 bg-gradient-to-b from-white via-[#F7F8F8] to-[#5E6AD2]/85 bg-clip-text text-transparent">
            {phrase}
          </span>
          {!prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              initial={{ x: '-120%' }}
              animate={{ x: '220%' }}
              transition={{
                duration: 2.2,
                delay: 0.7,
                repeat: Infinity,
                repeatDelay: 4.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />
          )}
        </span>
        {after}
      </>
    );
  };

  return (
    <section
      ref={heroRef}
      id="overview"
      className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Pitch Column with Masked Kinetic Entrance */}
          <motion.div
            variants={HERO_CONTAINER_VARIANTS}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            className="min-w-0 lg:col-span-7"
          >
            <motion.div variants={HERO_ITEM_VARIANTS} className="overflow-hidden">
              <p className="mb-4 text-sm font-medium text-[#9CA3AF]">
                {t.hero.tagline}
              </p>
            </motion.div>

            <motion.div variants={HERO_ITEM_VARIANTS} className="overflow-hidden">
              <h1
                style={{
                  fontSize: 'clamp(2rem, 4.6vw, 4rem)',
                  lineHeight: isCJK ? 1.22 : 1.12,
                }}
                className="font-display font-bold tracking-[-0.035em] text-balance bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-transparent"
              >
                {renderHeadlineWithSpecular()}
              </h1>
            </motion.div>

            <motion.p
              variants={HERO_ITEM_VARIANTS}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg"
            >
              {t.hero.subheadline}
            </motion.p>

            {/* Magnetic Conic-Beam CTA + Secondary Controls */}
            <motion.div
              variants={HERO_ITEM_VARIANTS}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticCtaButton label={t.hero.primaryCta} />

              <a
                href="#simulasi"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-white/[0.10] bg-[#15171A]/85 px-5 py-2.5 text-sm font-medium text-[#F7F8F8] backdrop-blur-md transition-colors hover:border-white/[0.20] hover:bg-[#1C1E22] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E6AD2]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDown className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} />
              </a>

              <button
                type="button"
                onClick={onOpenCommandMenu}
                aria-label="Open Command Menu"
                className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-white/[0.08] bg-[#0F1012]/90 px-3.5 py-2.5 text-xs font-mono text-[#9CA3AF] transition-colors hover:border-white/[0.18] hover:text-[#F7F8F8]"
              >
                <Command className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>K</span>
              </button>
            </motion.div>

            <motion.p
              variants={HERO_ITEM_VARIANTS}
              className="mt-6 text-xs font-medium text-[#6B7280]"
            >
              {t.hero.metaLine}
            </motion.p>
          </motion.div>

          {/* Right Column: 3D Cursor-Tilt iPhone Mockup + 3 Orbiting Parallax Satellites */}
          <div className="relative min-w-0 lg:col-span-5">
            <div
              ref={phoneStageRef}
              onMouseMove={handlePhoneMouseMove}
              onMouseLeave={handlePhoneMouseLeave}
              style={{ perspective: '1300px' }}
              className="relative mx-auto max-w-[390px] sm:py-4"
            >
              {/* Aura glow behind device */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full opacity-70 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(94, 106, 210, 0.28), rgba(16, 185, 129, 0.08) 55%, transparent 75%)',
                }}
              />

              {/* 3D Tilt & Scroll-Driven Interactive iPhone Frame */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotateX: tiltX,
                        rotateY: tiltY,
                        y: phoneScrollY,
                        scale: phoneScrollScale,
                        transformStyle: 'preserve-3d',
                      }
                }
                className="obsidian-surface-3 relative rounded-[32px] p-4 sm:p-5"
              >
                {/* Simulated iPhone Dynamic Island Notch */}
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-[#9CA3AF] tabular-nums">
                    {mockup.issueCode} · {mockup.headerTag}
                  </span>
                  <span
                    style={{
                      backgroundColor: 'rgba(16, 185, 129, 0.12)',
                      borderColor: 'rgba(16, 185, 129, 0.30)',
                    }}
                    className="rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold text-[#10B981]"
                  >
                    {mockup.statusReady}
                  </span>
                </div>

                {/* Topic Heading */}
                <div className="border-t border-white/[0.08] pt-3">
                  <p className="text-[11px] font-medium text-[#6B7280]">{mockup.factsLabel}</p>
                  <h2 className="mt-1 font-display text-base font-semibold text-[#F7F8F8] sm:text-lg">
                    {mockup.topicTitle}
                  </h2>
                </div>

                {/* Interactive 3 Key Facts */}
                <div className="mt-3 space-y-2">
                  {mockup.facts.map((fact, idx) => {
                    const isActive = selectedFactIndex === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedFactIndex(idx)}
                        className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${
                          isActive
                            ? 'border-[#10B981]/40 bg-[#10B981]/[0.10]'
                            : 'border-white/[0.08] bg-[#15171A] hover:border-white/[0.16]'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums shrink-0 mt-0.5 ${
                            isActive ? 'text-[#10B981]' : 'text-[#6B7280]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="min-w-0 text-xs leading-relaxed text-[#F7F8F8] sm:text-[13px]">
                          {fact}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Crimson Red Line Vault */}
                <div
                  style={{
                    backgroundColor: 'rgba(239, 68, 68, 0.12)',
                    borderColor: redLineLocked
                      ? 'rgba(239, 68, 68, 0.35)'
                      : 'rgba(245, 158, 11, 0.45)',
                  }}
                  className="mt-3 rounded-xl border p-3 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#EF4444]">
                      <ShieldAlert className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                      <span>{mockup.redLineLabel}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => setRedLineLocked((prev) => !prev)}
                      className="inline-flex items-center gap-1 rounded-md border border-white/[0.10] bg-[#08090A]/70 px-2 py-1 text-[10px] font-medium text-[#F7F8F8] transition-colors hover:bg-[#08090A]"
                    >
                      {redLineLocked ? (
                        <>
                          <Lock className="h-3 w-3 text-[#EF4444]" strokeWidth={1.5} />
                          <span>{mockup.lockedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Unlock className="h-3 w-3 text-[#F59E0B]" strokeWidth={1.5} />
                          <span>{mockup.unlockedLabel}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#F7F8F8]/95">
                    {mockup.redLineText}
                  </p>
                </div>

                {/* Quick Copy WhatsApp Footer */}
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="mt-3.5 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-white/[0.10] bg-[#15171A] px-4 py-2 text-xs font-medium text-[#F7F8F8] transition-colors hover:border-white/[0.18] hover:bg-[#1C1E22]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.75} />
                      <span className="text-[#10B981]">{mockup.copiedBrief}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" strokeWidth={1.5} />
                      <span>{mockup.copyBrief}</span>
                    </>
                  )}
                </button>
              </motion.div>

              {/* Satellite 1: Top-Left (Parallax + Gentle Float) */}
              <motion.div
                style={prefersReducedMotion ? undefined : { y: sat1ScrollY }}
                className="mt-4 flex flex-wrap justify-center gap-2 sm:mt-0 sm:block"
              >
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#15171A]/85 px-3 py-2 text-xs font-medium text-[#F7F8F8] shadow-2xl backdrop-blur-xl sm:absolute sm:-left-10 sm:top-10 sm:z-20"
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    {!prefersReducedMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                  </span>
                  <Zap className="h-3.5 w-3.5 text-[#10B981] shrink-0" strokeWidth={1.5} />
                  <span className="whitespace-nowrap">{t.hero.satellites.topLeft}</span>
                </motion.div>

                {/* Satellite 2: Middle-Right */}
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: sat2ScrollY }}
                  animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
                  transition={{ duration: 5.2, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#15171A]/85 px-3 py-2 text-xs font-medium text-[#F7F8F8] shadow-2xl backdrop-blur-xl sm:absolute sm:-right-9 sm:top-1/2 sm:z-20"
                >
                  <ShieldAlert className="h-3.5 w-3.5 text-[#EF4444] shrink-0" strokeWidth={1.5} />
                  <span className="whitespace-nowrap">{t.hero.satellites.middleRight}</span>
                </motion.div>

                {/* Satellite 3: Bottom-Left */}
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: sat3ScrollY }}
                  animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                  transition={{ duration: 4.8, delay: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#15171A]/85 px-3 py-2 text-xs font-medium text-[#F7F8F8] shadow-2xl backdrop-blur-xl sm:absolute sm:-left-8 sm:bottom-14 sm:z-20"
                >
                  <Timer className="h-3.5 w-3.5 text-[#F59E0B] shrink-0" strokeWidth={1.5} />
                  <span className="whitespace-nowrap">{t.hero.satellites.bottomLeft}</span>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
