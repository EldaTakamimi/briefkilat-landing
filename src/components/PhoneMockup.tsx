import { useEffect, useState } from 'react';
import {
  AlertOctagon,
  Clock,
  MessageSquareQuote,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { DOORSTOP_SCENARIOS } from '../data/briefkilatData';

type PhoneTab = 'saku' | 'bridging' | 'redlines';

export function PhoneMockup() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<PhoneTab>('saku');
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(16);

  const scenario = DOORSTOP_SCENARIOS[scenarioIndex];
  const targetDuration = scenario.durationSeconds;

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev >= targetDuration) {
          setIsPlaying(false);
          return targetDuration;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying, targetDuration]);

  const handleSelectScenario = (index: number) => {
    setScenarioIndex(index);
    setIsPlaying(false);
    setElapsed(DOORSTOP_SCENARIOS[index].durationSeconds);
  };

  const handleToggleSimulation = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    setElapsed(0);
    setIsPlaying(true);
  };

  const handleResetSimulation = () => {
    setIsPlaying(false);
    setElapsed(targetDuration);
  };

  const progressPercent = Math.min(100, Math.round((elapsed / targetDuration) * 100));

  return (
    <div className="mx-auto w-full max-w-[380px]">
      {/* Scenario switcher outside phone frame */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-500">
          Pratinjau Mode Saku
        </span>
        <div
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
          role="group"
          aria-label="Pilih skenario briefing"
        >
          {DOORSTOP_SCENARIOS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectScenario(idx)}
              className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0F172A] ${
                scenarioIndex === idx
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Device Frame */}
      <div className="rounded-[2.25rem] border border-slate-800 bg-[#0F172A] p-3 text-white shadow-xl">
        {/* Inner high-contrast Corridor Mode screen */}
        <div className="overflow-hidden rounded-[1.65rem] border border-slate-800 bg-[#0F172A]">
          {/* Phone status header */}
          <div className="flex items-center justify-between border-b border-slate-800 px-4 pt-3 pb-2.5">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="font-display font-bold text-white">BriefKilat</span>
              <span aria-hidden="true">·</span>
              <span>Mode Saku</span>
            </div>
            <span className="font-mono text-[11px] font-semibold tabular-nums text-amber-400">
              SIAP 60D
            </span>
          </div>

          {/* Segmented screen mode switcher */}
          <div className="px-4 pt-3">
            <div
              className="grid grid-cols-3 gap-1 rounded-xl bg-slate-900 p-1 ring-1 ring-slate-800"
              role="tablist"
              aria-label="Bagian materi Mode Saku"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'saku'}
                onClick={() => setActiveTab('saku')}
                className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  activeTab === 'saku'
                    ? 'bg-[#F59E0B] text-[#0F172A]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Pesan Utama
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'bridging'}
                onClick={() => setActiveTab('bridging')}
                className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  activeTab === 'bridging'
                    ? 'bg-[#F59E0B] text-[#0F172A]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Bridging
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'redlines'}
                onClick={() => setActiveTab('redlines')}
                className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  activeTab === 'redlines'
                    ? 'bg-[#F59E0B] text-[#0F172A]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Red Lines
              </button>
            </div>
          </div>

          {/* Dynamic Screen Content */}
          <div className="space-y-3.5 p-4">
            {activeTab === 'saku' && (
              <>
                <div className="rounded-2xl border border-slate-700/80 bg-slate-900/90 p-3.5">
                  <p className="text-[11px] font-semibold tracking-wide text-amber-400">
                    Pesan Utama (Baca Sekilas)
                  </p>
                  <p className="mt-1.5 text-[15px] leading-snug font-semibold tracking-[0.01em] text-white">
                    “{scenario.coreMessage}”
                  </p>
                </div>

                {/* Red Lines compact alert visible directly in Mode Saku */}
                <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                    <ShieldAlert className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                    <span>Peringatan Red Lines</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-amber-100/95">
                    {scenario.redLines[0]}
                  </p>
                </div>
              </>
            )}

            {activeTab === 'bridging' && (
              <div className="space-y-3">
                <div className="rounded-2xl border border-slate-700/80 bg-slate-900/90 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
                    <MessageSquareQuote className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                    <span>Pertanyaan Jebakan Wartawan</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">
                    “{scenario.trapQuestion}”
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-500/35 bg-slate-900 p-3.5">
                  <p className="text-[11px] font-semibold text-amber-400">
                    Kalimat Jembatan &amp; Soundbite
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed font-medium text-white">
                    {scenario.bridgePhrase} {scenario.soundbiteQuote}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'redlines' && (
              <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                  <AlertOctagon className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span>Daftar Topik Terlarang (Red Lines)</span>
                </div>
                <ul className="mt-2.5 space-y-2">
                  {scenario.redLines.map((rule, idx) => (
                    <li
                      key={rule}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-100"
                    >
                      <span className="font-mono text-[11px] font-bold tabular-nums text-amber-400">
                        0{idx + 1}.
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Indikator Soundbite 16 Detik - Always anchored at bottom of Mode Saku */}
            <div className="rounded-2xl border border-slate-700/80 bg-slate-900 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-white">
                    Indikator Soundbite {targetDuration} Detik
                  </span>
                </div>
                <span className="font-mono text-sm font-bold tabular-nums text-[#F59E0B]">
                  {String(elapsed).padStart(2, '0')}s / {targetDuration}s
                </span>
              </div>

              {/* Progress meter */}
              <div
                className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800"
                role="progressbar"
                aria-valuenow={elapsed}
                aria-valuemin={0}
                aria-valuemax={targetDuration}
                aria-label="Durasi bicara soundbite"
              >
                <div
                  className="h-full rounded-full bg-[#F59E0B] transition-[width] duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] tabular-nums text-slate-400">
                  {scenario.wordCount} kata · Zona ideal 10–22 dtk
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleToggleSimulation}
                    className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                        <span>Jeda</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                        <span>Simulasi</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetSimulation}
                    aria-label="Reset indikator soundbite"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-800 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
