import { useMemo } from 'react';

const STAR_COLORS = [
  '#7dd3fc', // sky-300
  '#93c5fd', // blue-300
  '#bae6fd', // sky-200
  '#60a5fa', // blue-400
  '#e0f2fe', // sky-100
  '#dbeafe', // blue-100
  '#ffffff',
];

function seededRandom(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export default function Starfield({ count = 70, blueBlinkCount = 24 }) {
  const { stars, blueBlinkStars } = useMemo(() => {
    const regular = Array.from({ length: count }, (_, i) => {
      const r1 = seededRandom(i + 1);
      const r2 = seededRandom(i + 101);
      const r3 = seededRandom(i + 201);
      const r4 = seededRandom(i + 301);
      const r5 = seededRandom(i + 401);

      const size = r3 > 0.86 ? 2.5 : r3 > 0.5 ? 1.7 : 1.15;
      const color = STAR_COLORS[Math.floor(r5 * STAR_COLORS.length)];
      const minOpacity = (0.14 + r4 * 0.22).toFixed(2);
      const maxOpacity = (0.7 + r4 * 0.3).toFixed(2);
      const duration = (2.6 + r4 * 3.8).toFixed(2);
      const delay = (r2 * 4.5).toFixed(2);
      const isBlue = color !== '#ffffff';

      return {
        id: i,
        left: `${(r1 * 100).toFixed(2)}%`,
        top: `${(r2 * 86).toFixed(2)}%`,
        size,
        color,
        minOpacity,
        maxOpacity,
        duration,
        delay,
        glow: size > 1.7 || isBlue,
        isBlue,
      };
    });

    const blinkers = Array.from({ length: blueBlinkCount }, (_, i) => {
      const r1 = seededRandom(i + 601);
      const r2 = seededRandom(i + 701);
      const r3 = seededRandom(i + 801);
      const r4 = seededRandom(i + 901);

      const isFourPoint = r3 > 0.45;
      const size = isFourPoint ? 7 + r4 * 6 : 2.6 + r4 * 1.8;
      const duration = (1.9 + r4 * 2.1).toFixed(2);
      const delay = (r2 * 4).toFixed(2);

      return {
        id: `blue-${i}`,
        left: `${(4 + r1 * 92).toFixed(2)}%`,
        top: `${(3 + r2 * 84).toFixed(2)}%`,
        size,
        isFourPoint,
        duration,
        delay,
        color: r3 > 0.5 ? '#7dd3fc' : '#60a5fa',
      };
    });

    return { stars: regular, blueBlinkStars: blinkers };
  }, [count, blueBlinkCount]);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Subtle deep midnight horizon gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(16, 28, 58, 0.46) 0%, rgba(7, 11, 24, 0.68) 45%, #03050a 100%)',
        }}
      />

      {/* Standard twinkling starfield */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="star-twinkle absolute rounded-full will-change-transform"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            boxShadow: star.glow
              ? `0 0 ${star.size * 4}px ${star.color}, 0 0 ${star.size * 7}px rgba(125, 211, 252, 0.45)`
              : `0 0 ${star.size * 1.8}px rgba(186, 230, 253, 0.5)`,
            '--star-min-opacity': star.minOpacity,
            '--star-max-opacity': star.maxOpacity,
            '--twinkle-duration': `${star.duration}s`,
            '--twinkle-delay': `${star.delay}s`,
          }}
        />
      ))}

      {/* Aesthetic blinking blue stars & 4-point sparkles */}
      {blueBlinkStars.map((star) =>
        star.isFourPoint ? (
          <svg
            key={star.id}
            viewBox="0 0 24 24"
            className="blue-star-blink absolute will-change-transform"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              filter: `drop-shadow(0 0 6px ${star.color}) drop-shadow(0 0 12px rgba(96, 165, 250, 0.75))`,
              '--twinkle-duration': `${star.duration}s`,
              '--twinkle-delay': `${star.delay}s`,
            }}
          >
            <path
              d="M12 0 L14.2 9.8 L24 12 L14.2 14.2 L12 24 L9.8 14.2 L0 12 L9.8 9.8 Z"
              fill="#e0f2fe"
            />
          </svg>
        ) : (
          <span
            key={star.id}
            className="blue-star-blink absolute rounded-full will-change-transform"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: '#bae6fd',
              boxShadow: `0 0 8px ${star.color}, 0 0 16px rgba(96, 165, 250, 0.85)`,
              '--twinkle-duration': `${star.duration}s`,
              '--twinkle-delay': `${star.delay}s`,
            }}
          />
        )
      )}
    </div>
  );
}
