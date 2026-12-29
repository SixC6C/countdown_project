import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { TARGET_TIMESTAMP_MS } from '../config';

function getRemainingTime(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    diff,
    days,
    hours,
    minutes,
    seconds,
  };
}

function padTwo(value) {
  return String(value).padStart(2, '0');
}

function CountdownUnit({ value, label, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center rounded-2xl px-2.5 py-3.5 sm:px-4 sm:py-5 landscape:py-2.5"
      style={{
        background:
          'linear-gradient(160deg, rgba(255, 255, 255, 0.08) 0%, rgba(15, 23, 42, 0.56) 100%)',
        border: '1px solid rgba(186, 230, 253, 0.24)',
        boxShadow:
          '0 10px 30px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <span
        className="font-serif-display tabular-nums text-[2.25rem] sm:text-[3.1rem] landscape:text-[2.1rem] leading-none font-semibold text-sky-100 drop-shadow-[0_0_18px_rgba(125,211,252,0.35)]"
      >
        {value}
      </span>
      <span className="mt-1.5 sm:mt-2 landscape:mt-1 text-[10px] sm:text-xs uppercase tracking-[0.22em] text-sky-200/80 font-medium">
        {label}
      </span>
    </motion.div>
  );
}

/**
 * Scene 4: Live Countdown to January 1, 2027 00:00:00 Cambodia Time (UTC+7).
 * Automatically advances to Scene 5 when remaining time reaches zero.
 */
export default function CountdownScene({
  onReachZero,
  onOpenSurprise,
  targetOverrideMs = null,
}) {
  const effectiveTarget = targetOverrideMs ?? TARGET_TIMESTAMP_MS;
  const [timeLeft, setTimeLeft] = useState(() => getRemainingTime(effectiveTarget));
  const triggeredRef = useRef(false);

  useEffect(() => {
    const update = () => {
      const next = getRemainingTime(effectiveTarget);
      setTimeLeft(next);

      if (next.diff <= 0 && !triggeredRef.current) {
        triggeredRef.current = true;
        onReachZero?.();
      }
    };

    update();
    const intervalId = setInterval(update, 250);
    return () => clearInterval(intervalId);
  }, [effectiveTarget, onReachZero]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="safe-area-container relative z-10 flex h-[100dvh] w-full flex-col items-center justify-between overflow-hidden"
    >
      {/* Top label */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="pt-2 sm:pt-4 landscape:pt-1 flex flex-col items-center gap-1.5 sm:gap-2 shrink-0"
      >
        <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-sky-200/85 font-medium">
          Counting Down To 2027
        </span>
        <span
          className="h-px w-12 bg-gradient-to-r from-transparent via-sky-200/50 to-transparent"
          aria-hidden="true"
        />
      </motion.header>

      {/* Center countdown display */}
      <div className="relative flex flex-1 min-h-0 w-full max-w-md landscape:max-w-xl flex-col items-center justify-center px-2 sm:px-4">
        <div
          className="text-readability-scrim pointer-events-none absolute -inset-x-6 -inset-y-10 rounded-full"
          aria-hidden="true"
        />

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="relative z-10 mb-4 sm:mb-6 landscape:mb-2 text-center font-serif-display italic text-[1.25rem] sm:text-[1.6rem] landscape:text-[1.1rem] text-sky-100 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
        >
          Until midnight meets the new year...
        </motion.p>

        {/* 2x2 grid on narrow phones, 4-across in landscape or wider screens */}
        <div className="relative z-10 grid w-full max-w-[340px] sm:max-w-md landscape:max-w-lg grid-cols-2 sm:grid-cols-4 landscape:grid-cols-4 gap-3 sm:gap-3.5">
          <CountdownUnit value={padTwo(timeLeft.days)} label="Days" delay={0.18} />
          <CountdownUnit value={padTwo(timeLeft.hours)} label="Hours" delay={0.26} />
          <CountdownUnit value={padTwo(timeLeft.minutes)} label="Minutes" delay={0.34} />
          <CountdownUnit value={padTwo(timeLeft.seconds)} label="Seconds" delay={0.42} />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.78 }}
          transition={{ delay: 0.65, duration: 0.8 }}
          className="relative z-10 mt-4 sm:mt-6 landscape:mt-2 text-center text-[11px] sm:text-xs tracking-[0.2em] uppercase text-sky-200/75"
        >
          Jan 1, 2027 · 00:00 · Cambodia (UTC+7)
        </motion.p>
      </div>

      {/* Bottom glowing surprise reveal button */}
      <motion.footer
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.8 }}
        className="pb-2 sm:pb-5 landscape:pb-1 flex flex-col items-center gap-2 shrink-0"
      >
        <p className="text-[11px] sm:text-xs tracking-wider text-sky-200/75 font-light landscape:hidden">
          A final surprise is waiting for you
        </p>
        <motion.button
          type="button"
          onClick={onOpenSurprise}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          className="relative inline-flex items-center justify-center gap-2.5 min-h-[50px] landscape:min-h-[42px] px-7 py-3 landscape:py-2 rounded-full text-sm font-medium tracking-[0.14em] uppercase text-sky-100 select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70"
          style={{
            background:
              'linear-gradient(135deg, rgba(125, 211, 252, 0.24) 0%, rgba(251, 191, 36, 0.16) 100%)',
            border: '1px solid rgba(186, 230, 253, 0.48)',
            boxShadow:
              '0 0 26px rgba(125, 211, 252, 0.28), inset 0 1px 1px rgba(255, 255, 255, 0.24)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
        >
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [0.35, 0.78, 0.35], scale: [0.98, 1.04, 0.98] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -inset-1 rounded-full -z-10"
            style={{
              background:
                'radial-gradient(circle, rgba(125, 211, 252, 0.36) 0%, rgba(125, 211, 252, 0) 72%)',
            }}
          />
          <span aria-hidden="true">✨</span>
          <span>Open Your Surprise</span>
        </motion.button>
      </motion.footer>
    </motion.section>
  );
}
