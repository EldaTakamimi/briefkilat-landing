import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Globe, Hash, Search, X } from 'lucide-react';
import { BRIEF_CONFIG } from '../data/briefkilatData';
import { LANGUAGE_OPTIONS, useLanguage } from '../i18n/translations';

interface CommandMenuModalProps {
  open: boolean;
  onClose: () => void;
}

export function CommandMenuModal({ open, onClose }: CommandMenuModalProps) {
  const { lang, setLang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState('');
  const [copiedWa, setCopiedWa] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const sections = useMemo(
    () => [
      { id: '#overview', label: t.nav.overview },
      { id: '#simulasi', label: t.nav.simulation },
      { id: '#fitur', label: t.nav.features },
      { id: '#alur', label: t.nav.workflow },
      { id: '#tim', label: t.nav.team },
    ],
    [t]
  );

  const normalized = query.trim().toLowerCase();

  const filteredSections = sections.filter((s) =>
    s.label.toLowerCase().includes(normalized) || s.id.toLowerCase().includes(normalized)
  );

  const filteredLanguages = LANGUAGE_OPTIONS.filter(
    (opt) =>
      opt.nativeLabel.toLowerCase().includes(normalized) ||
      opt.shortCode.toLowerCase().includes(normalized)
  );

  const showCopyAction =
    !normalized ||
    t.commandMenu.copyWaAction.toLowerCase().includes(normalized) ||
    'whatsapp'.includes(normalized) ||
    'brf-01'.includes(normalized);

  const showOpenAction =
    !normalized ||
    t.commandMenu.openAppAction.toLowerCase().includes(normalized) ||
    'vercel'.includes(normalized);

  const hasAnyResult =
    filteredSections.length > 0 ||
    filteredLanguages.length > 0 ||
    showCopyAction ||
    showOpenAction;

  const handleJump = (href: string) => {
    onClose();
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleCopyWa = async () => {
    const pm = t.hero.phoneMockup;
    const formatted = [
      `[${pm.issueCode}] ${pm.topicTitle} (${pm.statusReady})`,
      ...pm.facts.map((fact, idx) => `${idx + 1}. ${fact}`),
      `${pm.redLineLabel}: ${pm.redLineText}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // ignore if clipboard blocked
    }
    setCopiedWa(true);
    window.setTimeout(() => setCopiedWa(false), 2000);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: -6 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="obsidian-surface-3 w-full max-w-lg overflow-hidden rounded-2xl"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[#9CA3AF]" strokeWidth={1.6} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.commandMenu.placeholder}
                className="w-full bg-transparent text-sm text-[#F7F8F8] placeholder-[#6B7280] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.commandMenu.escLabel}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-white/[0.06] hover:text-[#F7F8F8]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-2 space-y-3">
              {!hasAnyResult && (
                <p className="py-8 text-center text-xs text-[#6B7280]">{t.commandMenu.empty}</p>
              )}

              {/* Navigation Group */}
              {filteredSections.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                    {t.commandMenu.navigateGroup}
                  </p>
                  <div className="space-y-0.5">
                    {filteredSections.map((sec) => (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => handleJump(sec.id)}
                        className="flex min-h-[40px] w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium text-[#F7F8F8] transition-colors hover:bg-white/[0.06]"
                      >
                        <span className="flex items-center gap-2.5">
                          <Hash className="h-3.5 w-3.5 text-[#5E6AD2]" strokeWidth={1.6} />
                          <span>{sec.label}</span>
                        </span>
                        <span className="font-mono text-[11px] text-[#6B7280]">{sec.id}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions Group */}
              {(showCopyAction || showOpenAction) && (
                <div>
                  <p className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                    {t.commandMenu.actionsGroup}
                  </p>
                  <div className="space-y-0.5">
                    {showCopyAction && (
                      <button
                        type="button"
                        onClick={handleCopyWa}
                        className="flex min-h-[40px] w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium text-[#F7F8F8] transition-colors hover:bg-white/[0.06]"
                      >
                        <span className="flex items-center gap-2.5">
                          {copiedWa ? (
                            <Check className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.8} />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" strokeWidth={1.6} />
                          )}
                          <span>
                            {copiedWa ? t.commandMenu.copyWaSuccess : t.commandMenu.copyWaAction}
                          </span>
                        </span>
                      </button>
                    )}

                    {showOpenAction && (
                      <a
                        href={BRIEF_CONFIG.appUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className="flex min-h-[40px] w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium text-[#F7F8F8] transition-colors hover:bg-white/[0.06]"
                      >
                        <span className="flex items-center gap-2.5">
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.6} />
                          <span>{t.commandMenu.openAppAction}</span>
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Languages Group */}
              {filteredLanguages.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                    {t.commandMenu.languageGroup}
                  </p>
                  <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
                    {filteredLanguages.map((opt) => {
                      const active = opt.code === lang;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => setLang(opt.code)}
                          className={`flex min-h-[38px] items-center justify-between rounded-xl px-3 py-1.5 text-left text-xs transition-colors ${
                            active
                              ? 'bg-white/[0.08] font-semibold text-[#F7F8F8]'
                              : 'text-[#9CA3AF] hover:bg-white/[0.05] hover:text-[#F7F8F8]'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Globe className="h-3.5 w-3.5 text-[#5E6AD2]" strokeWidth={1.5} />
                            <span>{opt.nativeLabel}</span>
                          </span>
                          {active && <Check className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.8} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Key Hint */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#08090A]/60 px-4 py-2 font-mono text-[11px] text-[#6B7280]">
              <span>BriefKilat · {t.team.groupLabel} UNJ</span>
              <span>{t.commandMenu.escLabel}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
