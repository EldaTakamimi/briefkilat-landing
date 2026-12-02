import { MouseEvent, ReactNode, useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from 'framer-motion';
import {
  AlertOctagon,
  Layers,
  Moon,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Sun,
  Timer,
} from 'lucide-react';
import {
  SIM_KEY_FACTS,
  SIM_RED_LINE,
  TRAP_PATTERNS,
} from '../data/briefkilatData';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

function SpotlightCard({ children, className = '', delay = 0 }: SpotlightCardProps) {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const spotlightBg = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(94, 106, 210, 0.14), transparent 80%)`;
  const spotlightBorder = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(94, 106, 210, 0.35), transparent 80%)`;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-400);
    mouseY.set(-400);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`linear-card group relative overflow-hidden rounded-2xl border border-white/[0.08] border-t-white/[0.15] p-6 sm:p-8 ${className}`}
    >
      {/* Mouse-tracking radial border glow */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBorder }}
        className="pointer-events-none absolute -inset-[1px] rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {/* Inner card surface to mask inner border glow cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1px] rounded-[15px] bg-[#0F1012]"
      />
      {/* Mouse-tracking radial spotlight fill */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </motion.article>
  );
}

export function SpotlightBentoSection() {
  const [selectedTrap, setSelectedTrap] = useState(0);
  const [cueDark, setCueDark] = useState(true);
  const [miniSeconds, setMiniSeconds] = useState(15);
  const [miniRunning, setMiniRunning] = useState(false);

  useEffect(() => {
    if (!miniRunning) return;
    const timer = window.setInterval(() => {
      setMiniSeconds((prev) => {
        if (prev <= 1) {
          setMiniRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [miniRunning]);

  const miniRadius = 24;
  const miniCircumference = 2 * Math.PI * miniRadius;
  const miniOffset = miniCircumference * (1 - miniSeconds / 15);

  return (
    <section
      id="fitur"
      className="border-b border-white/[0.08] bg-[#08090A] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#5E6AD2]">
            3 FITUR UNGGULAN
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em] text-[#F7F8F8] sm:text-4xl">
            Dirancang untuk kecepatan eksekutif di lapangan.
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Card 1 (Large Span): Contekan 3 Fakta & 1 Pantangan */}
          <SpotlightCard className="lg:col-span-7" delay={0}>
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[#10B981]">
                  <Layers className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-medium tabular-nums text-[#8A8F98]">
                  01 · MESSAGE HOUSE
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.025em] text-[#F7F8F8]">
                Contekan 3 Fakta &amp; 1 Pantangan
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8A8F98] sm:text-[15px]">
                Merangkum inti isu menjadi tiga jangkar ingatan singkat dan satu batas larangan
                keras agar eksekutif tidak salah kutip di depan kamera.
              </p>
            </div>

            <div className="mt-7 space-y-3 rounded-xl border border-white/[0.08] bg-[#08090A]/80 p-4">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {SIM_KEY_FACTS.map((fact) => (
                  <motion.div
                    key={fact.num}
                    whileHover={{ y: -2 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className="rounded-lg border border-[#10B981]/25 bg-[#10B981]/[0.06] p-3"
                  >
                    <span className="font-mono text-[10px] font-semibold tabular-nums text-[#10B981]">
                      {fact.num}
                    </span>
                    <p className="mt-1 text-[11.5px] leading-snug font-medium text-[#F7F8F8]">
                      {fact.text}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#EF4444]/40 bg-[#EF4444]/[0.1] px-3 py-2 shadow-[0_0_24px_rgba(239,68,68,0.14)]">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EF4444] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EF4444]" />
                  </span>
                  <AlertOctagon className="h-3.5 w-3.5 text-[#EF4444]" strokeWidth={1.5} />
                  <span className="font-mono text-[10px] font-bold tracking-wider text-rose-200">
                    JANGAN SEBUT
                  </span>
                </div>
                <span className="text-[11.5px] font-medium text-rose-100">
                  {SIM_RED_LINE}
                </span>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2 (Medium Span): Jurus Anti-Jebakan Tak Terduga */}
          <SpotlightCard className="lg:col-span-5" delay={0.08}>
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[#F59E0B]">
                  <ShieldAlert className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-medium tabular-nums text-[#8A8F98]">
                  02 · PIVOT MATRIX
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.025em] text-[#F7F8F8]">
                Jurus Anti-Jebakan Tak Terduga
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8A8F98] sm:text-[15px]">
                Menyediakan empat pola pembelok jawaban otomatis untuk menghadapi pertanyaan
                spekulasi, menyalahkan, angka mentah, maupun pancingan luar topik.
              </p>
            </div>

            <div className="mt-7 space-y-3 rounded-xl border border-white/[0.08] bg-[#08090A]/80 p-4">
              <div className="flex flex-wrap gap-1.5">
                {TRAP_PATTERNS.map((trap, idx) => {
                  const active = selectedTrap === idx;
                  return (
                    <button
                      key={trap.id}
                      type="button"
                      onClick={() => setSelectedTrap(idx)}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        active
                          ? 'bg-[#F59E0B] text-[#08090A]'
                          : 'border border-white/[0.08] bg-white/[0.03] text-[#8A8F98] hover:text-[#F7F8F8]'
                      }`}
                    >
                      {trap.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={TRAP_PATTERNS[selectedTrap].id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-3"
                >
                  <p className="font-mono text-[10px] font-semibold text-[#F59E0B]">
                    KALIMAT JEMBATAN ({TRAP_PATTERNS[selectedTrap].label.toUpperCase()})
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#F7F8F8]">
                    “{TRAP_PATTERNS[selectedTrap].pivotBridge}”
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </SpotlightCard>

          {/* Card 3 (Full-Width Bottom): Mode Saku & Latihan 15 Detik */}
          <SpotlightCard className="lg:col-span-12" delay={0.14}>
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[#5E6AD2]">
                    <Timer className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#8A8F98]">
                    03 · MODE SAKU &amp; LATIHAN 15 DETIK
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.025em] text-[#F7F8F8] sm:text-2xl">
                  Mode Saku &amp; Latihan 15 Detik
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#8A8F98] sm:text-[15px]">
                  Menghadirkan layar baca cepat kontras tinggi serta simulasi timer di perjalanan
                  agar juru bicara siap merespons tekanan wartawan tanpa menghafal.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
                {/* Live Mini SVG Ring Timer */}
                <div className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#08090A]/80 p-4">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                    <svg className="h-16 w-16 -rotate-90" viewBox="0 0 60 60">
                      <circle
                        cx="30"
                        cy="30"
                        r={miniRadius}
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="4"
                      />
                      <circle
                        cx="30"
                        cy="30"
                        r={miniRadius}
                        fill="none"
                        stroke="#5E6AD2"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={miniCircumference}
                        strokeDashoffset={miniOffset}
                        className="transition-[stroke-dashoffset] duration-300 ease-out"
                      />
                    </svg>
                    <span className="absolute font-mono text-xs font-bold tabular-nums text-[#F7F8F8]">
                      {miniSeconds}s
                    </span>
                  </div>

                  <div className="flex-1">
                    <p className="font-mono text-[10px] text-[#8A8F98]">LATIHAN DI MOBIL</p>
                    <p className="mt-0.5 text-xs font-medium text-[#F7F8F8]">
                      Start 15s Drill
                    </p>
                    <div className="mt-2.5 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          if (miniRunning) {
                            setMiniRunning(false);
                            return;
                          }
                          if (miniSeconds === 0) setMiniSeconds(15);
                          setMiniRunning(true);
                        }}
                        className="inline-flex items-center gap-1 rounded-md bg-[#F7F8F8] px-2.5 py-1 text-[11px] font-medium text-[#08090A] hover:bg-white"
                      >
                        {miniRunning ? (
                          <>
                            <Pause className="h-3 w-3" strokeWidth={1.5} />
                            <span>Jeda</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3" strokeWidth={1.5} />
                            <span>{miniSeconds === 0 ? 'Ulangi' : 'Start 15s'}</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMiniRunning(false);
                          setMiniSeconds(15);
                        }}
                        aria-label="Reset mini timer"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.04] text-[#8A8F98] hover:text-[#F7F8F8]"
                      >
                        <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Obsidian Dark / Daylight High-Contrast Cue-Card Toggle */}
                <div
                  className={`flex flex-col justify-between rounded-xl border p-4 transition-colors duration-200 ${
                    cueDark
                      ? 'border-white/[0.08] bg-[#08090A]/80 text-[#F7F8F8]'
                      : 'border-white bg-[#F7F8F8] text-[#08090A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-medium ${
                        cueDark ? 'text-[#8A8F98]' : 'text-[#52525B]'
                      }`}
                    >
                      {cueDark ? 'OBSIDIAN DARK' : 'DAYLIGHT CONTRAST'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCueDark((prev) => !prev)}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] font-medium transition-colors ${
                        cueDark
                          ? 'border border-white/[0.12] bg-white/[0.06] text-[#F7F8F8] hover:bg-white/[0.12]'
                          : 'border border-black/10 bg-black/5 text-[#08090A] hover:bg-black/10'
                      }`}
                    >
                      {cueDark ? (
                        <>
                          <Sun className="h-3 w-3" strokeWidth={1.5} />
                          <span>Daylight</span>
                        </>
                      ) : (
                        <>
                          <Moon className="h-3 w-3" strokeWidth={1.5} />
                          <span>Obsidian</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-3 text-xs leading-snug font-semibold">
                    “Layanan pulih 100% pukul 08.00 WIB &amp; seluruh data pengguna aman
                    terenkripsi.”
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
