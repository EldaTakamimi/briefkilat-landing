import { ShieldCheck, Zap } from 'lucide-react';
import { useLanguage } from '../i18n/translations';

export function KineticMarqueeStrip() {
  const { t } = useLanguage();

  const row1Items = [...t.marquee.row1, ...t.marquee.row1];
  const row2Items = [...t.marquee.row2, ...t.marquee.row2];

  return (
    <section
      aria-label="Crisis communication pivot patterns"
      className="marquee-track relative overflow-hidden border-y border-white/[0.06] bg-[#0F1012]/45 py-6"
    >
      <div className="marquee-mask mx-auto max-w-[1440px] space-y-3 overflow-hidden">
        {/* Row 1 */}
        <div className="flex w-max animate-marquee-left items-center gap-3">
          {row1Items.map((item, idx) => (
            <div
              key={`r1-${idx}-${item}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/[0.08] bg-[#15171A]/85 px-3.5 py-2 text-xs font-medium text-[#F7F8F8] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              <Zap className="h-3.5 w-3.5 text-[#5E6AD2]" strokeWidth={1.5} />
              <span className="whitespace-nowrap">{item}</span>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex w-max animate-marquee-right items-center gap-3">
          {row2Items.map((item, idx) => (
            <div
              key={`r2-${idx}-${item}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/[0.06] bg-[#0F1012]/90 px-3.5 py-1.5 font-mono text-[11px] text-[#9CA3AF]"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
              <span className="whitespace-nowrap">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
