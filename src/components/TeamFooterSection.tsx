import { motion, useReducedMotion } from 'framer-motion';
import { Command } from 'lucide-react';
import { BRIEF_CONFIG, TEAM_MEMBERS } from '../data/briefkilatData';
import { useLanguage } from '../i18n/translations';
import { MagneticCtaButton } from './MagneticCtaButton';

interface TeamFooterSectionProps {
  onOpenCommandMenu: () => void;
}

const FOOTER_EASE = [0.16, 1, 0.3, 1] as const;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function TeamFooterSection({ onOpenCommandMenu }: TeamFooterSectionProps) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer id="tim" className="relative overflow-hidden border-t border-white/[0.06] pt-20 pb-14 sm:pt-28 sm:pb-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Team Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: FOOTER_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5E6AD2]">
            {t.team.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F7F8F8] sm:text-4xl">
            {t.team.title}
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            {t.team.subtitle}
          </p>
        </motion.div>

        {/* Team Member Cards (Name + Role ONLY, zero NIM numbers) */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: FOOTER_EASE }}
              className="obsidian-surface-1 flex items-center gap-3.5 rounded-2xl p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#5E6AD2]/35 bg-[#15171A] font-mono text-xs font-semibold text-[#A5B4FC]">
                {getInitials(member.name)}
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold text-[#F7F8F8]">
                  {member.name}
                </h3>
                <p className="mt-0.5 truncate text-xs text-[#9CA3AF]">{member.role}</p>
              </div>
            </motion.div>
          ))}

          {/* Group Identity Badge Tile */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.28, ease: FOOTER_EASE }}
            className="obsidian-surface-2 flex flex-col justify-center rounded-2xl border-[#5E6AD2]/25 p-4"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#10B981]">
              {t.team.groupLabel} · UNJ
            </span>
            <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
              {BRIEF_CONFIG.universityInfo}
            </p>
          </motion.div>
        </div>

        {/* Dramatic Curved Horizon Light Arc Finale */}
        <div className="relative mt-24 rounded-[28px] border border-white/[0.08] bg-[#0F1012]/90 px-6 py-14 text-center sm:px-10 sm:py-16 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_24px_64px_-16px_rgba(0,0,0,0.9)]">
          {/* Horizon Arc Light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[125%] -translate-x-1/2 rounded-[100%] border-b border-[#5E6AD2]/50 opacity-75 blur-[1px]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 100%, rgba(94,106,210,0.28) 0%, rgba(16,185,129,0.12) 40%, transparent 72%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-[#F7F8F8] sm:text-4xl">
              {t.finale.title}
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
              {t.finale.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticCtaButton label={t.finale.primaryCta} />

              <button
                type="button"
                onClick={onOpenCommandMenu}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-white/[0.1] bg-[#15171A] px-4 py-2.5 text-xs font-medium text-[#F7F8F8] transition-colors hover:border-white/[0.2] hover:bg-[#1C1E22]"
              >
                <Command className="h-3.5 w-3.5 text-[#9CA3AF]" strokeWidth={1.6} />
                <span>{t.finale.commandBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Attribution Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#6B7280] sm:flex-row">
          <span className="font-mono">{t.finale.footerNote}</span>
          <a
            href={BRIEF_CONFIG.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[#9CA3AF] transition-colors hover:text-[#F7F8F8]"
          >
            {BRIEF_CONFIG.appUrl}
          </a>
        </div>
      </div>
    </footer>
  );
}
