import { useMemo } from 'react';
import { motion } from 'framer-motion';

function seeded(n) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Floating golden stardust embers for the Scene 5 celebration finale.
 */
export default function GoldenParticles({ count = 28 }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const r1 = seeded(i + 11);
      const r2 = seeded(i + 47);
      const r3 = seeded(i + 93);
      const r4 = seeded(i + 137);
      return {
        id: i,
        left: `${(r1 * 96 + 2).toFixed(1)}%`,
        top: `${(r2 * 90 + 5).toFixed(1)}%`,
        size: 2.5 + r3 * 4.5,
        duration: 4.5 + r4 * 5,
        delay: r1 * 3,
        driftX: (r2 - 0.5) * 34,
        driftY: -28 - r3 * 45,
      };
    });
  }, [count]);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-[3]"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
          animate={{
            opacity: [0, 0.9, 0.65, 0],
            scale: [0.5, 1.15, 0.85, 0.4],
            x: [0, p.driftX * 0.5, p.driftX],
            y: [0, p.driftY * 0.5, p.driftY],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full will-change-transform"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background:
              'radial-gradient(circle, #fffbeb 0%, #fcd34d 45%, rgba(251, 191, 36, 0) 100%)',
            boxShadow: '0 0 12px rgba(251, 191, 36, 0.75)',
          }}
        />
      ))}
    </div>
  );
}
