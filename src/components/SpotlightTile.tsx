import { MouseEvent, ReactNode, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

interface SpotlightTileProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  enableTapFeedback?: boolean;
  enable3DTilt?: boolean;
  spotlightColor?: string;
  borderGlowColor?: string;
}

export function SpotlightTile({
  children,
  className = '',
  onClick,
  enableTapFeedback = false,
  enable3DTilt = true,
  spotlightColor = 'rgba(94, 106, 210, 0.14)',
  borderGlowColor = 'rgba(94, 106, 210, 0.55)',
}: SpotlightTileProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);

  const tiltX = useSpring(rawTiltX, { stiffness: 320, damping: 28 });
  const tiltY = useSpring(rawTiltY, { stiffness: 320, damping: 28 });

  const surfaceGlow = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 78%)`;
  const borderGlow = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, ${borderGlowColor}, rgba(255, 255, 255, 0.08) 72%)`;

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (enable3DTilt) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      rawTiltY.set(px * 7); // ±3.5deg
      rawTiltX.set(-py * 7); // ±3.5deg
    }
  };

  const handleLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }} className="h-full min-w-0">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={onClick}
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        whileTap={enableTapFeedback && !prefersReducedMotion ? { scale: 0.985 } : undefined}
        style={
          prefersReducedMotion || !enable3DTilt
            ? { background: borderGlow }
            : {
                rotateX: tiltX,
                rotateY: tiltY,
                transformStyle: 'preserve-3d',
                background: borderGlow,
              }
        }
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        className="group relative h-full min-w-0 rounded-2xl p-[1px] shadow-[0_20px_48px_-16px_rgba(0,0,0,0.85)]"
      >
        {/* Inner Obsidian Surface with Top-Edge Light Catch */}
        <div
          className={`relative h-full min-w-0 overflow-hidden rounded-[15px] bg-[#0F1012] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)] ${className}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"
          />
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: surfaceGlow }}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
          )}
          <div className="relative z-10 h-full min-w-0">{children}</div>
        </div>
      </motion.div>
    </div>
  );
}
