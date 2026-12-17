import { MouseEvent, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Check,
  Copy,
  Lock,
  Play,
  ShieldAlert,
  Sparkles,
  Timer,
  Unlock,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../i18n/translations';
import { MagneticCtaButton } from './MagneticCtaButton';

const HERO_EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [redLineLocked, setRedLineLocked] = useState(true);
  const [copiedPhoneBrief, setCopiedPhoneBrief] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const phoneScrollY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const satTopY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const satMidY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const satBotY = useTransform(scrollYProgress, [0, 1], [0, -44]);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const handleStageMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 9);
    rawRotateX.set(-py * 7);
  };

  const handleStageLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const headlineParts = useMemo(() => {
    const phrase = t.hero.highlightPhrase;
    const idx = t.hero.headline.indexOf(phrase);
    if (!phrase || idx === -1) {
      return { before: t.hero.headline, highlight: '', after: '' };
    }
    return {
      before: t.hero.headline.slice(0, idx),
      highlight: phrase,
      after: t.hero.headline.slice(idx + phrase.length),
    };
  }, [t.hero.headline, t.hero.highlightPhrase]);

  const handleCopyPhoneBrief = async () => {
    const pm = t.hero.phoneMockup;
    const formatted = [
      `[${pm.issueCode}] ${pm.topicTitle} (${pm.statusReady})`,
      '',
      `${pm.factsLabel}:`,
      ...pm.facts.map((fact, idx) => `${idx + 1}. ${fact}`),
      '',
      `${pm.redLineLabel}: ${pm.redLineText}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // Clipboard fallback skipped silently in sandboxed previews
    }
    setCopiedPhoneBrief(true);
    window.setTimeout(() => setCopiedPhoneBrief(false), 2200);
  };

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative overflow-x-clip pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: HERO_EASE }}
          className="min-w-0 lg:col-span-7"
        >
          {/* Quiet Unboxed Text Eyebrow */}
          <div className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#9CA3AF]">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E6AD2]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              {t.hero.eyebrow}
            </span>
            <span aria-hidden="true" className="text-white/20">
              /
            </span>
            <span className="text-[#9CA3AF]">{t.hero.tagline}</span>
          </div>

          <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.038em]">
            <span className="bg-gradient-to-b from-[#F7F8F8] via-[#F7F8F8] to-[#9CA3AF] bg-clip-text text-transparent">
              {headlineParts.before}
            </span>
            {headlineParts.highlight && (
              <span className="relative inline-block whitespace-nowrap">
                <span className="bg-gradient-to-r from-[#F7F8F8] via-[#A5B4FC] to-[#10B981] bg-clip-text text-transparent">
                  {headlineParts.highlight}
                </span>
                {!prefersReducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: '-110%', opacity: 0 }}
                    animate={{ x: '130%', opacity: [0, 0.9, 0] }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      repeatDelay: 3.4,
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent blur-[2px]"
                  />
                )}
              </span>
            )}
            <span className="bg-gradient-to-b from-[#F7F8F8] via-[#F7F8F8] to-[#9CA3AF] bg-clip-text text-transparent">
              {headlineParts.after}
            </span>
          </h1>

          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#9CA3AF] sm:text-[17px]">
            {t.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticCtaButton label={t.hero.primaryCta} />

            <a
              href="#simulasi"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-white/[0.1] bg-[#15171A]/90 px-4 py-2.5 text-sm font-medium text-[#F7F8F8] transition-colors hover:border-white/[0.2] hover:bg-[#1C1E22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E6AD2]"
            >
              <Play className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.75} />
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>

          <p className="mt-5 font-mono text-xs tracking-tight text-[#6B7280]">
            {t.hero.metaLine}
          </p>
        </motion.div>

        {/* Right 3D Device Stage Column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: HERO_EASE }}
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          className="relative mx-auto w-full max-w-[430px] lg:col-span-5"
          style={{ perspective: 1100 }}
        >
          {/* Ambient Backplate Aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-[40px] opacity-60 blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(94, 106, 210, 0.28), rgba(16, 185, 129, 0.12) 48%, transparent 72%)',
            }}
          />

          {/* Parallax Floating Satellite Indicators (Desktop & Tablet) */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: satTopY }}
            className="obsidian-surface-2 pointer-events-none absolute -top-4 -left-4 z-20 hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#F7F8F8] md:flex"
          >
            <Zap className="h-3.5 w-3.5 text-[#5E6AD2]" strokeWidth={1.6} />
            <span className="whitespace-nowrap">{t.hero.satellites.topLeft}</span>
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { y: satMidY }}
            className="obsidian-surface-2 pointer-events-none absolute top-1/3 -right-5 z-20 hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#F7F8F8] md:flex"
          >
            <ShieldAlert className="h-3.5 w-3.5 text-[#EF4444]" strokeWidth={1.6} />
            <span className="whitespace-nowrap">{t.hero.satellites.middleRight}</span>
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { y: satBotY }}
            className="obsidian-surface-2 pointer-events-none absolute -bottom-4 -left-3 z-20 hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#F7F8F8] md:flex"
          >
            <Timer className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.6} />
            <span className="whitespace-nowrap">{t.hero.satellites.bottomLeft}</span>
          </motion.div>

          {/* 3D Tilting iPhone Mockup */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    y: phoneScrollY,
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="obsidian-surface-3 relative z-10 rounded-[30px] p-3.5 sm:p-4"
          >
            <div className="rounded-[22px] border border-white/[0.08] bg-[#08090A] p-4 sm:p-5">
              {/* Dynamic Island Bar */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-[#15171A] px-3 py-1">
                  <span className="relative flex h-2 w-2">
                    {!prefersReducedMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#F7F8F8] tabular-nums">
                    {t.hero.phoneMockup.issueCode}
                  </span>
                </div>

                <span className="rounded-md border border-[#10B981]/30 bg-[#10B981]/12 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#10B981]">
                  {t.hero.phoneMockup.statusReady}
                </span>
              </div>

              {/* Topic Title */}
              <div className="mb-4 border-b border-white/[0.07] pb-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5E6AD2]">
                  {t.hero.phoneMockup.headerTag}
                </p>
                <h2 className="mt-1 font-display text-base font-semibold tracking-tight text-[#F7F8F8] sm:text-[17px]">
                  {t.hero.phoneMockup.topicTitle}
                </h2>
              </div>

              {/* 3 Key Facts */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-medium text-[#9CA3AF]">
                  <span>{t.hero.phoneMockup.factsLabel}</span>
                  <Sparkles className="h-3.5 w-3.5 text-[#5E6AD2]" strokeWidth={1.5} />
                </div>

                {t.hero.phoneMockup.facts.map((fact, idx) => (
                  <div
                    key={fact}
                    className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-[#0F1012] p-2.5"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#10B981]/30 bg-[#10B981]/12 font-mono text-[10px] font-semibold text-[#10B981] tabular-nums">
                      0{idx + 1}
                    </span>
                    <p className="text-xs leading-relaxed text-[#F7F8F8]">{fact}</p>
                  </div>
                ))}
              </div>

              {/* Red Line Vault */}
              <div className="mt-3.5 rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/10 p-3">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-[#EF4444]">
                    {t.hero.phoneMockup.redLineLabel}
                  </span>

                  <button
                    type="button"
                    onClick={() => setRedLineLocked((prev) => !prev)}
                    className="inline-flex min-h-[28px] items-center gap-1 rounded-md border border-[#EF4444]/35 bg-[#08090A]/60 px-2 py-0.5 font-mono text-[10px] text-[#F7F8F8] transition-colors hover:bg-[#08090A]"
                  >
                    {redLineLocked ? (
                      <Lock className="h-3 w-3 text-[#EF4444]" strokeWidth={1.6} />
                    ) : (
                      <Unlock className="h-3 w-3 text-[#F59E0B]" strokeWidth={1.6} />
                    )}
                    <span>
                      {redLineLocked
                        ? t.hero.phoneMockup.lockedLabel
                        : t.hero.phoneMockup.unlockedLabel}
                    </span>
                  </button>
                </div>

                <p
                  className={`text-xs leading-relaxed transition-opacity ${
                    redLineLocked ? 'text-[#FCA5A5]' : 'text-[#F7F8F8]'
                  }`}
                >
                  {t.hero.phoneMockup.redLineText}
                </p>
              </div>

              {/* Copy Brief Button */}
              <button
                type="button"
                onClick={handleCopyPhoneBrief}
                className={`mt-3.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition-all active:scale-[0.98] ${
                  copiedPhoneBrief
                    ? 'border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]'
                    : 'border-white/[0.1] bg-[#15171A] text-[#F7F8F8] hover:border-white/[0.2] hover:bg-[#1C1E22]'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copiedPhoneBrief ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                      <span>{t.hero.phoneMockup.copiedBrief}</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" strokeWidth={1.6} />
                      <span>{t.hero.phoneMockup.copyBrief}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
