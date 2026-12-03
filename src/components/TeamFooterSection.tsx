import { motion, useReducedMotion } from 'framer-motion';
import { Command } from 'lucide-react';
import { BRIEF_CONFIG, TEAM_MEMBERS } from '../data/briefkilatData';
import { useLanguage } from '../i18n/translations';
import { MagneticCtaButton } from './MagneticCtaButton';
import { SpotlightTile } from './SpotlightTile';

interface TeamFooterSectionProps {
  onOpenCommandMenu: () => void;
}

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export function TeamFooterSection({ onOpenCommandMenu }: TeamFooterSectionProps) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Team Section — Name + Role ONLY, Zero NIM numbers */}
      <section
        id="tim"
        className="relative z-10 border-b border-white/[0.06] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl min-w-0">
              <p className="text-xs font-semibold tracking-wide text-[#5E6AD2]">
                {t.team.kicker}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[#F7F8F8] sm:text-4xl">
                {t.team.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                {t.team.subtitle}
              </p>
            </div>

            <div className="max-w-sm text-xs leading-relaxed text-[#6B7280] lg:text-right">
              <p className="font-mono font-medium text-[#9CA3AF]">
                {BRIEF_CONFIG.brandName} · {t.team.groupLabel}
              </p>
              <p className="mt-1">{BRIEF_CONFIG.universityInfo}</p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="min-w-0"
              >
                <SpotlightTile
                  spotlightColor="rgba(94, 106, 210, 0.16)"
                  borderGlowColor="rgba(94, 106, 210, 0.60)"
                  className="h-full p-5"
                >
                  <div className="flex items-start gap-3.5">
                    {/* Crisp Monogram Ring */}
                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-gradient-to-b from-[#5E6AD2]/25 to-[#10B981]/10 font-mono text-xs font-semibold text-[#F7F8F8] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                      {getInitials(member.name)}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-semibold leading-snug text-[#F7F8F8]">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                        {member.role}
                      </p>
                    </div>
                  </div>
                </SpotlightTile>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Curved Horizon Light Arc Finale */}
      <section className="relative z-10 overflow-hidden border-b border-white/[0.06] py-24 sm:py-32">
        {/* Dramatic Curved Horizon Glow + Specular Rim */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] overflow-hidden">
          <div
            className="absolute left-1/2 -bottom-[420px] h-[540px] w-[1400px] -translate-x-1/2 rounded-[100%]"
            style={{
              background:
                'radial-gradient(ellipse 65% 45% at 50% 10%, rgba(94, 106, 210, 0.36) 0%, rgba(16, 185, 129, 0.14) 40%, transparent 75%)',
              boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.22)',
              borderTop: '1px solid rgba(94, 106, 210, 0.45)',
            }}
          />
          <div
            className="absolute left-1/2 bottom-0 h-44 w-[820px] -translate-x-1/2 blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at 50% 100%, rgba(94, 106, 210, 0.34), rgba(16, 185, 129, 0.16) 50%, transparent 80%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 text-center sm:px-6">
          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] text-balance bg-gradient-to-b from-white via-white to-white/65 bg-clip-text text-transparent sm:text-5xl"
          >
            {t.finale.title}
          </motion.h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            {t.finale.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticCtaButton label={t.finale.primaryCta} />

            <button
              type="button"
              onClick={onOpenCommandMenu}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-white/[0.10] bg-[#15171A]/90 px-4 py-2.5 text-sm font-medium text-[#F7F8F8] backdrop-blur-md transition-colors hover:border-white/[0.20] hover:bg-[#1C1E22]"
            >
              <Command className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} />
              <span>{t.finale.commandBtn}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="relative z-10 bg-[#08090A]/80 py-8 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-semibold text-[#F7F8F8]">
              {BRIEF_CONFIG.brandName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.finale.footerNote}</span>
          </div>
          <p className="max-w-md leading-relaxed">{BRIEF_CONFIG.universityInfo}</p>
        </div>
      </footer>
    </>
  );
}
