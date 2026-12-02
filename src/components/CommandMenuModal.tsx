import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  Play,
  Search,
  ShieldAlert,
  Timer,
  Users,
  X,
} from 'lucide-react';
import { BRIEF_CONFIG, SimStageIndex } from '../data/briefkilatData';

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  icon: typeof Play;
  keywords: string;
  run: () => void;
}

interface CommandMenuModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToStage: (stage: SimStageIndex) => void;
}

export function CommandMenuModal({
  open,
  onClose,
  onJumpToStage,
}: CommandMenuModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: 'open-app',
        label: 'Buka Aplikasi BriefKilat (Vercel)',
        hint: '↗ Tab Baru',
        icon: ArrowUpRight,
        keywords: 'buka aplikasi briefkilat vercel coba sekarang',
        run: () => {
          window.open(BRIEF_CONFIG.appUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'play-saku',
        label: 'Putar Simulasi Mode Saku',
        hint: 'Tahap 03',
        icon: Play,
        keywords: 'putar simulasi mode saku 5 detik contekan',
        run: () => {
          onJumpToStage(2);
          onClose();
          document.getElementById('simulasi-live')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'test-trap',
        label: 'Uji Jurus Anti-Jebakan',
        hint: 'Tahap 02',
        icon: ShieldAlert,
        keywords: 'uji jurus anti jebakan pivot wartawan',
        run: () => {
          onJumpToStage(1);
          onClose();
          document.getElementById('simulasi-live')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'test-timer',
        label: 'Jalankan Latihan 15 Detik di Mobil',
        hint: 'Tahap 04',
        icon: Timer,
        keywords: 'latihan timer 15 detik mobil simulasi',
        run: () => {
          onJumpToStage(3);
          onClose();
          document.getElementById('simulasi-live')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'jump-features',
        label: 'Lompat ke Spotlight Bento Fitur',
        hint: '#fitur',
        icon: Compass,
        keywords: 'fitur bento spotlight keunggulan',
        run: () => {
          onClose();
          document.getElementById('fitur')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'view-team',
        label: 'Lihat Tim Kelompok 6 UNJ',
        hint: '#tim',
        icon: Users,
        keywords: 'lihat tim kelompok 6 unj anggota nim',
        run: () => {
          onClose();
          document.getElementById('tim')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
    ],
    [onClose, onJumpToStage]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, onClose, open, selectedIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[14vh] backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Command Menu BriefKilat"
        >
          <motion.div
            key="cmd-panel"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] border-t-white/[0.22] bg-[#0F1012] shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 text-[#8A8F98]" strokeWidth={1.5} aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari aksi: Buka Aplikasi, Mode Saku, Anti-Jebakan, Tim UNJ..."
                className="w-full bg-transparent text-sm text-[#F7F8F8] placeholder-[#8A8F98] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Command Menu"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] text-[#8A8F98] hover:bg-white/[0.06] hover:text-[#F7F8F8]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-xs text-[#8A8F98]">
                  Tidak ada perintah yang cocok dengan “{query}”.
                </div>
              ) : (
                <div className="space-y-1">
                  {filtered.map((item, idx) => {
                    const Icon = item.icon;
                    const active = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={item.run}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          active
                            ? 'bg-white/[0.08] text-[#F7F8F8]'
                            : 'text-[#8A8F98] hover:bg-white/[0.05] hover:text-[#F7F8F8]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              active ? 'text-[#5E6AD2]' : 'text-[#8A8F98]'
                            }`}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span className="truncate text-[13px] font-medium">
                            {item.label}
                          </span>
                        </div>
                        <span className="shrink-0 rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#8A8F98]">
                          {item.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#08090A]/60 px-4 py-2.5 font-mono text-[10px] text-[#8A8F98]">
              <span>↑ ↓ Pilih · Enter Jalankan</span>
              <span>Esc Tutup</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
