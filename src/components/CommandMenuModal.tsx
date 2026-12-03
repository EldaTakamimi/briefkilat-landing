import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Compass, Copy, Globe, Search, X } from 'lucide-react';
import { BRIEF_CONFIG } from '../data/briefkilatData';
import { LANGUAGE_OPTIONS, useLanguage } from '../i18n/translations';

interface CommandMenuModalProps {
  open: boolean;
  onClose: () => void;
}

export function CommandMenuModal({ open, onClose }: CommandMenuModalProps) {
  const { lang, setLang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  const normalized = query.trim().toLowerCase();

  const sectionItems = [
    { id: '#overview', label: t.nav.overview },
    { id: '#simulasi', label: t.nav.simulation },
    { id: '#fitur', label: t.nav.features },
    { id: '#alur', label: t.nav.workflow },
    { id: '#tim', label: t.nav.team },
  ].filter((item) => item.label.toLowerCase().includes(normalized));

  const filteredLanguages = LANGUAGE_OPTIONS.filter(
    (opt) =>
      opt.nativeLabel.toLowerCase().includes(normalized) ||
      opt.shortCode.toLowerCase().includes(normalized)
  );

  const showCopyAction =
    t.commandMenu.copyWaAction.toLowerCase().includes(normalized) || normalized === '';
  const showOpenAction =
    t.commandMenu.openAppAction.toLowerCase().includes(normalized) || normalized === '';

  const handleJump = (href: string) => {
    onClose();
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopySample = async () => {
    const m = t.hero.phoneMockup;
    const text = [
      `${m.issueCode} (${m.statusReady}) — ${m.topicTitle}`,
      '',
      `01. ${m.facts[0]}`,
      `02. ${m.facts[1]}`,
      `03. ${m.facts[2]}`,
      '',
      `${m.redLineLabel}: ${m.redLineText}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback ignored
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const hasResults =
    sectionItems.length > 0 || filteredLanguages.length > 0 || showCopyAction || showOpenAction;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="obsidian-surface-3 relative z-10 w-full max-w-lg overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 text-[#6B7280] shrink-0" strokeWidth={1.5} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.commandMenu.placeholder}
                className="w-full bg-transparent text-sm text-[#F7F8F8] placeholder-[#6B7280] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#6B7280] hover:bg-white/[0.06] hover:text-[#F7F8F8]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-2.5 space-y-4">
              {!hasResults && (
                <p className="py-8 text-center text-xs text-[#6B7280]">{t.commandMenu.empty}</p>
              )}

              {sectionItems.length > 0 && (
                <div>
                  <p className="px-2.5 pb-1.5 text-[11px] font-medium text-[#6B7280]">
                    {t.commandMenu.navigateGroup}
                  </p>
                  <div className="space-y-1">
                    {sectionItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleJump(item.id)}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#9CA3AF] transition-colors hover:bg-white/[0.06] hover:text-[#F7F8F8]"
                      >
                        <Compass className="h-3.5 w-3.5 text-[#5E6AD2] shrink-0" strokeWidth={1.5} />
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {(showCopyAction || showOpenAction) && (
                <div>
                  <p className="px-2.5 pb-1.5 text-[11px] font-medium text-[#6B7280]">
                    {t.commandMenu.actionsGroup}
                  </p>
                  <div className="space-y-1">
                    {showCopyAction && (
                      <button
                        type="button"
                        onClick={handleCopySample}
                        className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#F7F8F8] transition-colors hover:bg-white/[0.06]"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          {copied ? (
                            <Check className="h-3.5 w-3.5 text-[#10B981] shrink-0" strokeWidth={1.75} />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-[#9CA3AF] shrink-0" strokeWidth={1.5} />
                          )}
                          <span className="truncate">
                            {copied ? t.commandMenu.copyWaSuccess : t.commandMenu.copyWaAction}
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
                        className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#F7F8F8] transition-colors hover:bg-white/[0.06]"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#10B981] shrink-0" strokeWidth={1.5} />
                          <span className="truncate">{t.commandMenu.openAppAction}</span>
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {filteredLanguages.length > 0 && (
                <div>
                  <p className="px-2.5 pb-1.5 text-[11px] font-medium text-[#6B7280]">
                    {t.commandMenu.languageGroup}
                  </p>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                    {filteredLanguages.map((opt) => {
                      const active = opt.code === lang;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => {
                            setLang(opt.code);
                            onClose();
                          }}
                          className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                            active
                              ? 'bg-[#5E6AD2]/20 text-[#F7F8F8] font-medium'
                              : 'text-[#9CA3AF] hover:bg-white/[0.06] hover:text-[#F7F8F8]'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <Globe className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                            <span className="truncate">{opt.nativeLabel}</span>
                          </span>
                          <span className="font-mono text-[10px] text-[#6B7280] tabular-nums">
                            {opt.shortCode}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0F1012] px-4 py-2 text-[11px] font-mono text-[#6B7280]">
              <span>{BRIEF_CONFIG.brandName}</span>
              <span>{t.commandMenu.escLabel}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
