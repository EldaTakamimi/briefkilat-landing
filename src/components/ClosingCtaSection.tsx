import { ArrowUpRight } from 'lucide-react';
import { BRIEF_CONFIG } from '../data/briefkilatData';

export function ClosingCtaSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0F172A] px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-wide text-[#F59E0B]">
                Simulasi Langsung di Browser
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Uji simulasi briefing doorstop sebelum wartawan datang menghampiri.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Susun Message House, uji durasi soundbite 10–22 detik, dan buka Mode Saku langsung
                dari perangkat ponsel tanpa instalasi tambahan.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={BRIEF_CONFIG.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-[#F59E0B] px-6 py-4 text-base font-bold text-[#0F172A] shadow-sm transition-colors duration-150 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Buka Aplikasi BriefKilat</span>
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
