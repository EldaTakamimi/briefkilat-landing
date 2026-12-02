import { Mail } from 'lucide-react';
import { BRIEF_CONFIG, TEAM_MEMBERS } from '../data/briefkilatData';
import { BriefKilatLogo } from './Navbar';

export function FooterSection() {
  return (
    <footer id="tim" className="border-t border-slate-200 bg-slate-50 pt-14 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Institutional credit and contact */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-10 lg:flex-row lg:items-start">
          <div className="max-w-2xl">
            <BriefKilatLogo />
            <p className="mt-4 text-sm leading-relaxed font-medium text-slate-700 sm:text-base">
              Dikembangkan oleh Kelompok {BRIEF_CONFIG.groupNumber} —{' '}
              {BRIEF_CONFIG.universityInfo}
            </p>
          </div>

          <div className="shrink-0">
            <p className="text-xs font-semibold text-slate-500">Kontak Email Kelompok</p>
            <a
              href={`mailto:${BRIEF_CONFIG.contactEmail}`}
              className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] transition-colors hover:text-amber-700 hover:underline focus-visible:outline-2 focus-visible:outline-[#0F172A]"
            >
              <Mail className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              <span>{BRIEF_CONFIG.contactEmail}</span>
            </a>
          </div>
        </div>

        {/* Team roster */}
        <div className="py-10">
          <h2 className="font-display text-base font-bold text-[#0F172A]">
            Profil Tim Pengembang
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.role}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <p className="text-xs font-semibold text-amber-700">{member.role}</p>
                <p className="mt-2 font-display text-sm font-bold text-[#0F172A]">
                  {member.name}
                </p>
                <p className="mt-1 font-mono text-xs tabular-nums text-slate-500">
                  NIM: {member.nim}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quiet bottom line */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 BriefKilat · Humas &amp; Komunikasi Digital FIS UNJ.</p>
          <div className="flex items-center gap-5">
            <a href="#masalah" className="hover:text-[#0F172A]">
              Masalah
            </a>
            <a href="#fitur" className="hover:text-[#0F172A]">
              Fitur
            </a>
            <a href="#cara-kerja" className="hover:text-[#0F172A]">
              Cara Kerja
            </a>
            <a
              href={BRIEF_CONFIG.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0F172A] hover:underline"
            >
              Buka Aplikasi
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
