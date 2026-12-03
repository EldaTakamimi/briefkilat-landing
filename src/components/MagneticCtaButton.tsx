import { MouseEvent, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BRIEF_CONFIG } from '../data/briefkilatData';

interface MagneticCtaButtonProps {
  label: string;
  className?: string;
}

export function MagneticCtaButton({ label, className = '' }: MagneticCtaButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 350, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 350, damping: 20 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(Math.max(-8, Math.min(8, relX * 8)));
    rawY.set(Math.max(-8, Math.min(8, relY * 8)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      className={`group relative inline-flex rounded-[11px] p-[1.5px] overflow-hidden shadow-[0_8px_32px_rgba(94,106,210,0.28)] ${className}`}
    >
      {/* Rotating 1.5px Conic-Gradient Border Beam */}
      <span
        aria-hidden="true"
        className="animate-conic-beam pointer-events-none absolute left-1/2 top-1/2 h-[260%] w-[260%]"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, #5E6AD2 80deg, #10B981 150deg, #F7F8F8 190deg, transparent 250deg)',
        }}
      />

      <a
        href={BRIEF_CONFIG.appUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 inline-flex min-h-[44px] items-center gap-2 overflow-hidden rounded-[9.5px] bg-[#F7F8F8] px-5 py-2.5 text-sm font-semibold text-[#08090A] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E6AD2]"
      >
        {/* Internal Hover Shimmer Sweep */}
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#5E6AD2]/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
        )}
        <span className="relative z-10">{label}</span>
        <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
      </a>
    </motion.div>
  );
}
