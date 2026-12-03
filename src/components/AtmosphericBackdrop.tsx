import { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';

interface ParticleSpec {
  id: number;
  leftPct: number;
  startBottomPct: number;
  duration: number;
  delay: number;
  isIndigo: boolean;
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, leftPct: 6, startBottomPct: 8, duration: 14, delay: 0, isIndigo: false },
  { id: 2, leftPct: 12, startBottomPct: 35, duration: 19, delay: 2.1, isIndigo: true },
  { id: 3, leftPct: 19, startBottomPct: 15, duration: 12, delay: 1.4, isIndigo: false },
  { id: 4, leftPct: 24, startBottomPct: 52, duration: 21, delay: 0.7, isIndigo: true },
  { id: 5, leftPct: 31, startBottomPct: 22, duration: 15, delay: 3.2, isIndigo: false },
  { id: 6, leftPct: 38, startBottomPct: 64, duration: 18, delay: 1.9, isIndigo: false },
  { id: 7, leftPct: 44, startBottomPct: 12, duration: 11, delay: 4.1, isIndigo: true },
  { id: 8, leftPct: 49, startBottomPct: 42, duration: 16, delay: 0.4, isIndigo: false },
  { id: 9, leftPct: 55, startBottomPct: 28, duration: 22, delay: 2.6, isIndigo: true },
  { id: 10, leftPct: 61, startBottomPct: 70, duration: 13, delay: 1.1, isIndigo: false },
  { id: 11, leftPct: 67, startBottomPct: 18, duration: 17, delay: 3.8, isIndigo: true },
  { id: 12, leftPct: 73, startBottomPct: 48, duration: 15, delay: 0.9, isIndigo: false },
  { id: 13, leftPct: 78, startBottomPct: 10, duration: 20, delay: 2.3, isIndigo: false },
  { id: 14, leftPct: 84, startBottomPct: 58, duration: 14, delay: 4.5, isIndigo: true },
  { id: 15, leftPct: 89, startBottomPct: 30, duration: 18, delay: 1.7, isIndigo: false },
  { id: 16, leftPct: 93, startBottomPct: 66, duration: 10, delay: 3.0, isIndigo: true },
  { id: 17, leftPct: 28, startBottomPct: 78, duration: 16, delay: 5.2, isIndigo: false },
  { id: 18, leftPct: 70, startBottomPct: 82, duration: 19, delay: 2.8, isIndigo: true },
];

export function AtmosphericBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const cursorX = useMotionValue(-600);
  const cursorY = useMotionValue(-600);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handlePointerMove = (e: PointerEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [prefersReducedMotion, cursorX, cursorY]);

  const cursorGridMask = useMotionTemplate`radial-gradient(360px circle at ${cursorX}px ${cursorY}px, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.35) 55%, transparent 100%)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#08090A]"
    >
      {/* Volumetric Descending Stage Light Cones */}
      <div
        className="absolute left-1/2 -top-24 h-[620px] w-[520px] -translate-x-[68%] rotate-[14deg] opacity-90"
        style={{
          background:
            'linear-gradient(180deg, rgba(94, 106, 210, 0.28) 0%, rgba(16, 185, 129, 0.08) 45%, transparent 100%)',
          filter: 'blur(90px)',
        }}
      />
      <div
        className="absolute left-1/2 -top-24 h-[620px] w-[520px] -translate-x-[32%] -rotate-[14deg] opacity-90"
        style={{
          background:
            'linear-gradient(180deg, rgba(94, 106, 210, 0.28) 0%, rgba(16, 185, 129, 0.08) 45%, transparent 100%)',
          filter: 'blur(90px)',
        }}
      />

      {/* Two Slow-Drifting Ambient Aurora Orbs (16s transform loop) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [-28, 36, -16, -28],
                y: [-16, 24, -10, -16],
                scale: [1, 1.09, 0.95, 1],
              }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(circle, rgba(94, 106, 210, 0.22) 0%, transparent 70%)',
          filter: 'blur(72px)',
        }}
        className="absolute -left-24 top-12 h-[440px] w-[440px] rounded-full"
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [24, -34, 18, 24],
                y: [18, -22, 12, 18],
                scale: [1.04, 0.94, 1.08, 1.04],
              }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.22) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        className="absolute -right-24 top-48 h-[400px] w-[400px] rounded-full"
      />

      {/* Base Architectural 48px Crosshair Grid masked smoothly toward viewport edges */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%)',
        }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="briefkilat-crosshair-grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="rgba(255, 255, 255, 0.045)"
                strokeWidth="1"
              />
              <path
                d="M -3 0 L 3 0 M 0 -3 L 0 3"
                fill="none"
                stroke="rgba(255, 255, 255, 0.14)"
                strokeWidth="1"
              />
            </pattern>
            <pattern
              id="briefkilat-crosshair-grid-bright"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="rgba(94, 106, 210, 0.18)"
                strokeWidth="1"
              />
              <path
                d="M -3.5 0 L 3.5 0 M 0 -3.5 L 0 3.5"
                fill="none"
                stroke="rgba(255, 255, 255, 0.34)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#briefkilat-crosshair-grid)" />
        </svg>
      </div>

      {/* Cursor-Brightened Crosshair Grid Overlay */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute inset-0"
          style={{
            maskImage: cursorGridMask,
            WebkitMaskImage: cursorGridMask,
          }}
        >
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="url(#briefkilat-crosshair-grid-bright)" />
          </svg>
        </motion.div>
      )}

      {/* 18 Ambient Rising 2px Micro-Particles */}
      <div className="absolute inset-0">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{
              left: `${p.leftPct}%`,
              top: `${p.startBottomPct}%`,
              backgroundColor: p.isIndigo ? 'rgba(94, 106, 210, 0.5)' : 'rgba(255, 255, 255, 0.25)',
            }}
            initial={{ opacity: 0.25, y: 0 }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.2, y: 0 }
                : {
                    y: [0, -180],
                    opacity: [0, 0.85, 0],
                  }
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute h-[2px] w-[2px] rounded-full"
          />
        ))}
      </div>

      {/* Tactile Anodized Micro-Grain Inline SVG Overlay */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.035]" xmlns="http://www.w3.org/2000/svg">
        <filter id="briefkilat-anodized-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#briefkilat-anodized-noise)" />
      </svg>
    </div>
  );
}
