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
  accentColor?: string;
}

export function SpotlightTile({
  children,
  className = '',
  accentColor = 'rgba(94, 106, 210, 0.22)',
}: SpotlightTileProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 280, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 280, damping: 24 });

  const surfaceGlow = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, ${accentColor}, transparent 75%)`;
  const borderGlow = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.26), transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (!prefersReducedMotion) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      rawRotateY.set(px * 7);
      rawRotateX.set(-py * 7);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] as const }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
            }
      }
      className={`group obsidian-surface-1 relative overflow-hidden rounded-2xl p-6 ${className}`}
    >
      {/* Dynamic Border Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: borderGlow }}
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] p-[1px]"
      />

      {/* Dynamic Surface Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: surfaceGlow }}
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.div>
  );
}
