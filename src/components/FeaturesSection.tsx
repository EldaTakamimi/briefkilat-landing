import { Eye, LayoutGrid, Timer } from 'lucide-react';

export function FeaturesSection() {
  return (
    <section id="fitur" className="border-b border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0F172A]">Fitur Utama</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl">
              Tiga perangkat inti untuk menjaga akurasi pernyataan di depan media.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-500">
            Dibangun untuk alur kerja tim humas yang bergerak cepat dari ruang rapat menuju koridor wawancara.
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Feature 1: Marquee 7-col card */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F172A] text-[#F59E0B]">
                  <LayoutGrid className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold tabular-nums text-slate-500">
                  01 / Kerangka Pesan
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                Penyusun Message House &amp; Red Lines
              </h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                Merangkum pesan kunci utama, tiga bukti pendukung, dan daftar topik terlarang dalam
                satu layar terstruktur.
              </p>
            </div>

            {/* Clean architectural miniature schematic */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <p className="font-mono text-[11px] font-semibold text-slate-500">Atap Pesan</p>
                <p className="mt-1 text-xs font-semibold text-[#0F172A]">1 Pernyataan Utama</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <p className="font-mono text-[11px] font-semibold text-slate-500">Pilar Data</p>
                <p className="mt-1 text-xs font-semibold text-[#0F172A]">3 Bukti Terukur</p>
              </div>
              <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-3.5">
                <p className="font-mono text-[11px] font-semibold text-amber-800">Batas Aman</p>
                <p className="mt-1 text-xs font-semibold text-[#0F172A]">Daftar Red Lines</p>
              </div>
            </div>
          </article>

          {/* Feature 2: 5-col card */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-[#0F172A]">
                  <Timer className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold tabular-nums text-slate-500">
                  02 / Durasi Kutipan
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-[#0F172A]">
                Matriks Bridging &amp; Kalkulator Soundbite
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Memasangkan pertanyaan jebakan wartawan dengan kalimat jembatan sekaligus menghitung
                durasi bicara ideal dalam hitungan detik secara otomatis.
              </p>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Rentang Ideal Siaran Berita</span>
                <span className="font-mono font-bold tabular-nums text-[#0F172A]">
                  10–22 Detik
                </span>
              </div>
              <div className="mt-2.5 flex h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div className="w-[24%] bg-slate-300" />
                <div className="w-[46%] bg-[#F59E0B]" />
                <div className="w-[30%] bg-slate-300" />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[11px] tabular-nums text-slate-500">
                <span>Terlalu singkat</span>
                <span className="font-semibold text-[#0F172A]">Zona Tepat</span>
                <span>Bertele-tele</span>
              </div>
            </div>
          </article>

          {/* Feature 3: Full-width horizontal contrast showcase */}
          <article className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#0F172A] bg-[#0F172A] p-6 text-white sm:p-8 lg:col-span-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F59E0B] text-[#0F172A]">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold tabular-nums text-amber-400">
                  03 / Tampilan Lapangan
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
                Mode Kartu Saku (Corridor Mode)
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
                Menyajikan materi briefing dalam tampilan berhuruf besar kontras tinggi agar mudah
                dibaca sekilas sesaat sebelum wawancara dimulai.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-900/90 p-5 lg:col-span-5">
              <p className="text-xs font-medium text-amber-400">
                Contoh Tipografi Corridor Mode
              </p>
              <p className="mt-2 font-display text-lg leading-snug font-bold tracking-[0.01em] text-white">
                “Seluruh layanan kembali normal bertahap, data pengguna aman terlindungi.”
              </p>
              <p className="mt-3 font-mono text-xs tabular-nums text-slate-400">
                Ukuran baca 18px+ · Kontras tinggi di luar maupun dalam ruangan
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
