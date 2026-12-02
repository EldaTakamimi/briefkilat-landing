import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BRIEF_CONFIG } from '../data/briefkilatData';
import { PhoneMockup } from './PhoneMockup';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy & Primary CTA */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-slate-500">
              <span>Aplikasi Web Mobile-First</span>
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              <span>Kesiapan Wawancara Cegat</span>
            </p>

            <h1 className="mt-4 max-w-2xl font-display text-[2.25rem] leading-[1.12] font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.35rem]">
              Siapkan Juru Bicara Hadapi Wawancara Cegat Tanpa Panik.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              <strong className="font-semibold text-[#0F172A]">BriefKilat</strong> — Kuasai
              Pertanyaan Jebakan, Amankan Pesan Kunci dalam 60 Detik.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BRIEF_CONFIG.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3.5 text-base font-bold text-[#0F172A] shadow-sm transition-colors duration-150 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
              >
                <span>Coba Aplikasi Sekarang</span>
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href="#cara-kerja"
                className="inline-flex min-h-12 items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
              >
                <span>Lihat 3 Langkah Kerja</span>
                <ArrowRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </a>
            </div>

            {/* Clean unboxed metrics strip */}
            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-7 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-slate-500">Waktu Persiapan Briefing</dt>
                <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0F172A]">
                  60 Detik
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Rentang Soundbite Ideal</dt>
                <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0F172A]">
                  10–22 Detik
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Akses Lokasi Lapangan</dt>
                <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0F172A]">
                  Browser HP
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Interactive Mobile UI Mockup */}
          <div className="lg:col-span-5">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
