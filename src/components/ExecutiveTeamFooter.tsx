import { motion } from 'framer-motion';
import { BRIEF_CONFIG, TEAM_MEMBERS } from '../data/briefkilatData';
import { BriefKilatEmblem } from './Navbar';

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function ExecutiveTeamFooter() {
  return (
    <footer id="tim" className="bg-[#08090A] pt-16 pb-12 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Executive Team Roster */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#5E6AD2]">
              KELOMPOK {BRIEF_CONFIG.groupNumber} · UNIVERSITAS NEGERI JAKARTA
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em] text-[#F7F8F8] sm:text-4xl">
              Tim Pengembang BriefKilat.
            </h2>
          </div>
          <span className="inline-flex w-fit items-center rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-xs font-medium tabular-nums text-[#8A8F98]">
            {TEAM_MEMBERS.length} Anggota Tim
          </span>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.nim}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -3 }}
              className="linear-card group flex flex-col justify-between rounded-2xl border border-white/[0.08] border-t-white/[0.15] p-5 transition-colors duration-200 hover:border-[#5E6AD2]/45 hover:shadow-[0_12px_36px_rgba(94,106,210,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#5E6AD2]/35 bg-[#5E6AD2]/15 font-mono text-xs font-semibold text-[#F7F8F8] shadow-[0_0_16px_rgba(94,106,210,0.22)] shrink-0 transition-shadow group-hover:shadow-[0_0_22px_rgba(94,106,210,0.45)]"
                    aria-hidden="true"
                  >
                    {getInitials(member.name)}
                  </span>
                  <span className="inline-flex items-center rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-[#8A8F98]">
                    {member.nim}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-[15px] leading-snug font-semibold tracking-[-0.02em] text-[#F7F8F8]">
                  {member.name}
                </h3>
              </div>

              <div className="mt-3.5 border-t border-white/[0.08] pt-3">
                <span className="inline-flex items-center rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-[#8A8F98]">
                  {member.role}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Finale Glowing Curved Horizon CTA Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="linear-card relative mt-18 overflow-hidden rounded-3xl border border-white/[0.08] border-t-white/[0.18] px-6 py-14 sm:px-12 sm:py-18"
        >
          {/* Curved Linear-style Horizon Glow (#5E6AD2 + subtle amber aurora) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[140%] -translate-x-1/2 rounded-[100%] border-b border-[#5E6AD2]/40 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(94,106,210,0.32),rgba(245,158,11,0.06)_55%,transparent_80%)] blur-xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 h-[1px] w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#5E6AD2]/80 to-transparent"
          />

          <div className="relative flex flex-col items-center text-center">
            <span className="inline-flex items-center rounded-full border border-[#5E6AD2]/40 bg-[#5E6AD2]/10 px-3.5 py-1 font-mono text-[11px] font-medium text-[#C7CCFF]">
              SIAP PAKAI DI BROWSER HP
            </span>
            <h2 className="mt-5 max-w-2xl bg-gradient-to-b from-white via-white to-white/60 bg-clip-text font-display text-3xl font-bold tracking-[-0.04em] text-transparent sm:text-5xl">
              Siap tampil tenang di depan kamera?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#8A8F98] sm:text-base">
              Susun 3 fakta kunci, uji jurus anti-jebakan, dan jalankan latihan timer 15 detik
              langsung dari ponsel Anda sebelum turun menghadapi awak media.
            </p>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href={BRIEF_CONFIG.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer relative mt-8 inline-flex min-h-12 items-center justify-center overflow-hidden whitespace-nowrap shrink-0 rounded-full bg-[#F7F8F8] px-7 py-3.5 text-sm font-semibold text-[#08090A] shadow-[0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.8)] transition-colors duration-150 hover:bg-white after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-1/2 after:bg-gradient-to-r after:from-transparent after:via-white/80 after:to-transparent after:-translate-x-[140%] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="relative z-10">Buka Aplikasi BriefKilat ↗</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Official UNJ FISH Attribution Footer */}
        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/[0.08] pt-8 md:flex-row md:items-center">
          <div className="space-y-2.5">
            <BriefKilatEmblem />
            <p className="max-w-2xl text-xs leading-relaxed text-[#8A8F98] sm:text-sm">
              Dikembangkan oleh Kelompok {BRIEF_CONFIG.groupNumber} — {BRIEF_CONFIG.universityInfo}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#8A8F98]">
            <span>Kontak: {BRIEF_CONFIG.contactEmail}</span>
            <a href="#simulasi-live" className="hover:text-[#F7F8F8]">
              Simulasi Live
            </a>
            <a href="#fitur" className="hover:text-[#F7F8F8]">
              Fitur
            </a>
            <a
              href={BRIEF_CONFIG.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F7F8F8] hover:underline"
            >
              Buka Aplikasi ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
