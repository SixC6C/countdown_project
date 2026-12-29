import { useEffect, useRef } from 'react';
import { playExplosionSound, playLaunchSound } from '../utils/fireworkAudio';

const PALETTES = [
  // Gold & warm champagne
  ['#ffd970', '#fde68a', '#fbbf24', '#fffbeb'],
  // Pure white & silver starlight
  ['#ffffff', '#f8fafc', '#e2e8f0', '#fef3c7'],
  // Romantic rose pink
  ['#f472b6', '#f9a8d4', '#fbcfe8', '#ffffff'],
  // Midnight sapphire & ice blue
  ['#60a5fa', '#93c5fd', '#bfdbfe', '#ffffff'],
  // Mixed gold + pink romantic burst
  ['#ffd970', '#f472b6', '#fbcfe8', '#ffffff'],
  // Mixed gold + blue burst
  ['#ffd970', '#60a5fa', '#93c5fd', '#fff8d6'],
];

const CELEBRATION_PALETTES = [
  ['#ffd970', '#fbbf24', '#fef08a', '#ffffff'],
  ['#ffd970', '#f472b6', '#ffffff', '#fde68a'],
  ['#ffd970', '#60a5fa', '#f9a8d4', '#ffffff'],
  ['#fbbf24', '#f59e0b', '#fef3c7', '#ffffff'],
];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

export default function FireworksCanvas({ celebrationMode = false, soundOn = true }) {
  const soundRef = useRef(soundOn);
  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  const canvasRef = useRef(null);
  const celebrationRef = useRef(celebrationMode);

  useEffect(() => {
    celebrationRef.current = celebrationMode;
  }, [celebrationMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const rockets = [];
    const particles = [];
    const flashes = [];

    let animationFrameId = null;
    let lastTime = performance.now();
    let launchTimer = 0;
    let isPaused = false;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const isMobileScreen = () => width < 640;

    const spawnRocket = (isGoldSpecial = false) => {
      const mobile = isMobileScreen();
      const horizontalMargin = mobile ? width * 0.14 : width * 0.16;
      const startX = randomBetween(horizontalMargin, width - horizontalMargin);
      const targetX = startX + randomBetween(-width * 0.08, width * 0.08);
      // Keep explosions mostly in the upper-to-mid sky so bottom controls stay clean
      const minTargetY = height * 0.13;
      const maxTargetY = height * 0.52;
      const targetY = randomBetween(minTargetY, maxTargetY);

      const palettes = celebrationRef.current ? CELEBRATION_PALETTES : PALETTES;
      const palette = isGoldSpecial
        ? ['#ffd970', '#fbbf24', '#fef08a', '#ffffff']
        : palettes[Math.floor(Math.random() * palettes.length)];

      playLaunchSound(soundRef.current);
      const startY = height + 10;
      const duration = randomBetween(0.75, 1.15);

      rockets.push({
        x: startX,
        y: startY,
        startX,
        startY,
        targetX: Math.max(32, Math.min(width - 32, targetX)),
        targetY,
        elapsed: 0,
        duration,
        color: palette[0],
        palette,
        trail: [],
      });
    };

    const explode = (rocket) => {
      const mobile = isMobileScreen();
      const isCeleb = celebrationRef.current;
      const baseCount = mobile ? (isCeleb ? 54 : 38) : isCeleb ? 78 : 52;
      const count = Math.floor(randomBetween(baseCount * 0.85, baseCount * 1.15));
      const styleRoll = Math.random();
      const isRing = styleRoll < 0.25;
      const isWillow = styleRoll >= 0.25 && styleRoll < 0.55;

      playExplosionSound(soundRef.current, isCeleb);

      // Some bursts open as a heart
      if (Math.random() < (isCeleb ? 0.3 : 0.12)) {
        const n = mobile ? 46 : 64;
        const scale = (mobile ? 3.1 : 4.2) / 16;
        for (let i = 0; i < n; i++) {
          const a = (Math.PI * 2 * i) / n;
          const hx = 16 * Math.sin(a) ** 3;
          const hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
          particles.push({
            x: rocket.x, y: rocket.y, prevX: rocket.x, prevY: rocket.y,
            vx: hx * scale, vy: hy * scale,
            color: i % 3 ? '#f472b6' : '#fbcfe8',
            alpha: 1, decay: 0.01, gravity: 0.012, friction: 0.962, size: 2.4, twinkle: false,
          });
        }
        return;
      }

      // Soft ambient flash
      flashes.push({
        x: rocket.x,
        y: rocket.y,
        radius: mobile ? 95 : 140,
        color: rocket.palette[0],
        alpha: isCeleb ? 0.24 : 0.14,
      });

      const maxSpeed = mobile
        ? randomBetween(2.2, isCeleb ? 4.3 : 3.5)
        : randomBetween(3.0, isCeleb ? 5.6 : 4.6);

      for (let i = 0; i < count; i++) {
        const angle = isRing
          ? (Math.PI * 2 * i) / count + randomBetween(-0.04, 0.04)
          : randomBetween(0, Math.PI * 2);

        const speed = isRing
          ? maxSpeed * randomBetween(0.85, 1.0)
          : maxSpeed * Math.pow(Math.random(), 0.45);

        const color =
          rocket.palette[Math.floor(Math.random() * rocket.palette.length)];

        particles.push({
          x: rocket.x,
          y: rocket.y,
          prevX: rocket.x,
          prevY: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          alpha: 1,
          decay: isWillow
            ? randomBetween(0.008, 0.015)
            : randomBetween(0.012, 0.022),
          gravity: isWillow ? 0.042 : 0.032,
          friction: isWillow ? 0.965 : 0.974,
          size: randomBetween(1.3, isCeleb ? 2.5 : 2.1),
          twinkle: Math.random() < 0.42,
        });
      }
    };

    // Launch an opening firework right away so the sky feels alive immediately
    spawnRocket(false);
    setTimeout(() => {
      if (!isPaused) spawnRocket(false);
    }, 650);

    const tick = (now) => {
      animationFrameId = requestAnimationFrame(tick);
      if (isPaused) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const isCeleb = celebrationRef.current;

      // Fade previous frame smoothly while preserving transparency over stars & clouds
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = isCeleb ? 'rgba(0, 0, 0, 0.17)' : 'rgba(0, 0, 0, 0.22)';
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      ctx.globalCompositeOperation = 'lighter';

      // Spawn control
      launchTimer -= dt;
      if (launchTimer <= 0) {
        const capParticles = isMobileScreen() ? 380 : 560;
        if (particles.length < capParticles) {
          spawnRocket(isCeleb && Math.random() < 0.5);
          if (isCeleb && Math.random() < 0.65) {
            spawnRocket(Math.random() < 0.6);
          }
        }
        launchTimer = isCeleb
          ? randomBetween(0.32, 0.75)
          : randomBetween(1.05, 1.95);
      }

      // Draw ambient sky flashes
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
        grad.addColorStop(0, `${f.color}${Math.round(f.alpha * 255).toString(16).padStart(2, '0')}`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
        f.alpha -= dt * 0.55;
        if (f.alpha <= 0.005) {
          flashes.splice(i, 1);
        }
      }

      // Update & draw rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.elapsed += dt;
        const t = Math.min(r.elapsed / r.duration, 1);
        // Smooth ease-out deceleration as rocket climbs
        const eased = 1 - Math.pow(1 - t, 2.3);

        const prevX = r.x;
        const prevY = r.y;
        r.x = r.startX + (r.targetX - r.startX) * eased;
        r.y = r.startY + (r.targetY - r.startY) * eased;

        ctx.strokeStyle = r.color;
        ctx.lineWidth = 1.8;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();

        // Glowing rocket head
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 1.8, 0, Math.PI * 2);
        ctx.fill();

        if (t >= 1) {
          explode(r);
          rockets.splice(i, 1);
        }
      }

      // Update & draw particles
      const frameScale = dt * 60;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.prevX = p.x;
        p.prevY = p.y;

        const drag = Math.pow(p.friction, frameScale);
        p.vx *= drag;
        p.vy *= drag;
        p.vy += p.gravity * frameScale;

        p.x += p.vx * frameScale;
        p.y += p.vy * frameScale;
        p.alpha -= p.decay * frameScale;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle ? randomBetween(0.45, 1) : 1;
        // Keep storytelling fireworks gentle so text stays crystal clear
        const baseVisibility = isCeleb ? 0.92 : 0.72;
        ctx.globalAlpha = Math.max(0, p.alpha * flicker * baseVisibility);

        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.prevX, p.prevY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    const handleVisibility = () => {
      if (document.hidden) {
        isPaused = true;
      } else {
        isPaused = false;
        lastTime = performance.now();
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);
    document.addEventListener('visibilitychange', handleVisibility);

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[2]"
      aria-hidden="true"
    />
  );
}
