import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { BRIEF_CONFIG } from '../data/briefkilatData';
import { LANGUAGE_OPTIONS, useLanguage } from '../i18n/translations';

export function LandingNavbar() {
  const { lang, setLang, t } = useLanguage();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentLangOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === lang) ?? LANGUAGE_OPTIONS[0];

  const navLinks = [
    { href: '#overview', label: t.nav.overview },
    { href: '#simulasi', label: t.nav.simulation },
    { href: '#fitur', label: t.nav.features },
    { href: '#alur', label: t.nav.workflow },
    { href: '#tim', label: t.nav.team },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#08090A]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#overview"
          className="font-display text-lg font-bold tracking-[-0.03em] text-[#F7F8F8] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6AD2]"
        >
          {BRIEF_CONFIG.brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#9CA3AF]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#F7F8F8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6AD2]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-label={t.nav.languageAria}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#15171A]/90 px-2.5 text-xs font-medium text-[#F7F8F8] transition-colors hover:border-white/[0.16] hover:bg-[#1C1E22] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E6AD2]"
            >
              <Globe className="h-3.5 w-3.5 text-[#9CA3AF]" strokeWidth={1.5} />
              <span className="font-mono tabular-nums">{currentLangOption.shortCode}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#6B7280] transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.5}
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  role="menu"
                  className="obsidian-surface-3 absolute right-0 mt-2 w-48 rounded-xl p-1.5 z-50"
                >
                  {LANGUAGE_OPTIONS.map((option) => {
                    const active = option.code === lang;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => {
                          setLang(option.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                          active
                            ? 'bg-white/[0.08] text-[#F7F8F8] font-medium'
                            : 'text-[#9CA3AF] hover:bg-white/[0.04] hover:text-[#F7F8F8]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-[11px] text-[#6B7280] tabular-nums shrink-0">
                            {option.shortCode}
                          </span>
                          <span className="truncate">{option.nativeLabel}</span>
                        </span>
                        {active && <Check className="h-3.5 w-3.5 text-[#10B981] shrink-0" strokeWidth={1.75} />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href={BRIEF_CONFIG.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#F7F8F8] px-4 text-xs font-semibold text-[#08090A] shadow-[0_1px_2px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all hover:bg-white active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E6AD2]"
          >
            <span>{t.nav.tryApp}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#15171A] text-[#F7F8F8] lg:hidden shrink-0"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0F1012]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-[1200px] flex-col gap-1 px-4 py-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#9CA3AF] transition-colors hover:bg-white/[0.04] hover:text-[#F7F8F8]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={BRIEF_CONFIG.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#F7F8F8] px-4 text-sm font-semibold text-[#08090A] hover:bg-white"
              >
                <span>{t.nav.tryApp}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
