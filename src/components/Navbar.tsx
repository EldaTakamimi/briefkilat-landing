import { useState } from 'react';
import { motion } from 'framer-motion';
import { Command, Menu, X } from 'lucide-react';
import { BRIEF_CONFIG } from '../data/briefkilatData';

const NAV_LINKS = [
  { label: 'Simulasi Live', href: '#simulasi-live' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Alur Kerja', href: '#alur-kerja' },
  { label: 'Tim', href: '#tim' },
];

export function BriefKilatEmblem() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <motion.span
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className="relative inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.15] bg-[#0F1012] shadow-[0_0_16px_rgba(94,106,210,0.35)]"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M6 16.5L16.5 6M9.5 18.5L18.5 9.5M6 10.5L10.5 6"
            stroke="#F7F8F8"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </motion.span>
      <span className="font-display text-[15px] font-semibold tracking-[-0.03em] text-[#F7F8F8]">
        {BRIEF_CONFIG.brandName}
      </span>
    </span>
  );
}

interface NavbarProps {
  onOpenCommandMenu: () => void;
}

export function Navbar({ onOpenCommandMenu }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#08090A]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Animated emblem + wordmark + pulsing emerald v2.0 LIVE badge */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#top"
            className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6AD2]"
            aria-label="BriefKilat Beranda"
          >
            <BriefKilatEmblem />
          </a>

          <span className="hidden xs:inline-flex sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300 whitespace-nowrap shrink-0">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span>v2.0 LIVE</span>
          </span>
        </div>

        {/* Center: Smooth-scroll links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#8A8F98]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F7F8F8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6AD2]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: ⌘K pill + magnetic high-contrast primary button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandMenu}
            aria-label="Buka Command Menu"
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#8A8F98] transition-colors duration-150 hover:border-white/[0.16] hover:bg-white/[0.08] hover:text-[#F7F8F8] focus-visible:outline-2 focus-visible:outline-[#5E6AD2]"
          >
            <Command className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
            <span>K</span>
          </button>

          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            href={BRIEF_CONFIG.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-full bg-[#F7F8F8] px-4 py-1.5 text-[13px] font-semibold text-[#08090A] shadow-[0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.8)] transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Coba Aplikasi ↗
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-[#F7F8F8] transition-colors hover:bg-white/[0.08] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/[0.08] bg-[#08090A]/95 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Navigasi seluler">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#8A8F98] hover:bg-white/[0.05] hover:text-[#F7F8F8]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommandMenu();
              }}
              className="mt-1 flex min-h-11 items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 text-sm font-medium text-[#F7F8F8]"
            >
              <span>Buka Command Menu</span>
              <span className="font-mono text-xs text-[#8A8F98]">⌘K</span>
            </button>
            <a
              href={BRIEF_CONFIG.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-full bg-[#F7F8F8] px-4 py-2.5 text-sm font-semibold text-[#08090A] hover:bg-white"
            >
              Coba Aplikasi ↗
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
