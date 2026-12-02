import { ArrowRight, CheckCircle2 } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    label: 'Langkah 1',
    title: 'Susun Kerangka Pesan',
    description:
      'Input pesan utama, poin data, dan batas larangan Red Lines sesuai isu.',
  },
  {
    number: '02',
    label: 'Langkah 2',
    title: 'Siapkan Jawaban Bridging',
    description:
      'Tambahkan prediksi pertanyaan sulit hingga indikator durasi bicara berada di rentang ideal 10–22 detik.',
  },
  {
    number: '03',
    label: 'Langkah 3',
    title: 'Buka Mode Saku di Lokasi',
    description:
      'Juru bicara cukup membuka link di browser HP untuk membaca poin kunci secara instan sebelum berdiri di depan media.',
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="cara-kerja"
      className="border-b border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0F172A]">Cara Kerja Aplikasi</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl">
            Dari isu mendadak hingga siap bicara dalam 3 langkah terstruktur.
          </h2>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step, idx) => (
            <li
              key={step.number}
              className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] font-mono text-sm font-bold tabular-nums text-[#F59E0B]">
                    {step.number}
                  </span>
                  {idx < STEPS.length - 1 ? (
                    <ArrowRight
                      className="hidden h-4 w-4 text-slate-300 md:block"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2
                      className="h-5 w-5 text-[#F59E0B]"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <p className="mt-5 font-mono text-xs font-semibold text-slate-500">
                  {step.label}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
