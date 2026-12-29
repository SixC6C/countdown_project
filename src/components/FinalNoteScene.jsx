import { useState } from 'react';
import { motion } from 'framer-motion';
import Hotpot from './Hotpot';
import TypewriterSequence from './TypewriterSequence';

const HOTPOT_LINES = [
  "Pel nham hotpot ban kom plx havv me tv nham mouy haaaaa",
  "B nham ban tah tirk j'louk ah Mouyheang leay oy b teeeee krav pi ng min kjey nham",
  'Kom chop lg jol me yuu pekk me nirk youu klang nasss dgg ottt TwT👉🏻👈🏻',
];

/**
 * Final scene after "Press For more" — displays the closing note with no button.
 */
export default function FinalNoteScene({ onRestart }) {
  const [lanterns, setLanterns] = useState([]);
  const release = () =>
    setLanterns((list) => [...list.slice(-7), { id: Date.now(), x: 12 + Math.random() * 72 }]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="safe-area-container relative z-10 flex h-[100dvh] w-full flex-col items-center justify-between overflow-hidden"
    >
      {/* Top subtle ornament */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: 0.25, duration: 0.8 }}
        className="pt-2 sm:pt-4 landscape:pt-1 flex flex-col items-center gap-1.5 sm:gap-2 shrink-0"
      >
        <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-sky-200/85 font-medium">
          One Last Thing
        </span>
        <span
          className="h-px w-10 bg-gradient-to-r from-transparent via-sky-200/45 to-transparent"
          aria-hidden="true"
        />
      </motion.header>

      {/* Center closing message */}
      <div className="relative flex flex-1 min-h-0 w-full max-w-md landscape:max-w-xl flex-col items-center justify-center gap-3 px-3 sm:px-6 my-1 sm:my-2">
        <div
          className="text-readability-scrim pointer-events-none absolute -inset-x-6 -inset-y-8 rounded-full"
          aria-hidden="true"
        />
        <Hotpot />
        <div className="letter-card no-scrollbar relative z-10 w-full min-h-0 overflow-y-auto rounded-3xl px-5 py-6 landscape:py-3">
          <TypewriterSequence
            lines={HOTPOT_LINES}
            charDelay={28}
            linePause={500}
            startDelay={350}
            lineClassName="font-serif-display text-[1.35rem] sm:text-[1.75rem] md:text-[1.95rem] landscape:text-[1.22rem] font-normal text-sky-100 italic"
          />
        </div>
      </div>

      <footer className="relative z-10 pb-2 sm:pb-5 shrink-0 flex flex-col items-center gap-2">
        <motion.button
          type="button"
          onClick={release}
          whileTap={{ scale: 0.94 }}
          className="min-h-[50px] px-7 rounded-full text-sm uppercase tracking-[0.18em] text-amber-50 border border-amber-200/50 bg-amber-300/15 shadow-[0_0_28px_rgba(251,191,36,0.3)] cursor-pointer"
        >
          🏮 Make a wish
        </motion.button>
        <p className="h-4 text-xs text-amber-100/80" aria-live="polite">
          {lanterns.length > 0 ? 'Your wish is on its way to the stars ✨' : ''}
        </p>
        <button type="button" onClick={onRestart} className="min-h-[36px] px-4 text-[11px] uppercase tracking-[0.2em] text-sky-200/60 cursor-pointer">
          Read again
        </button>
      </footer>

      {lanterns.map((l) => (
        <motion.div
          key={l.id}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-24 z-20 h-12 w-9 rounded-t-2xl rounded-b-md"
          style={{
            left: `${l.x}%`,
            background: 'linear-gradient(to top, #fff7c2, #fbbf24 45%, #f97316)',
            boxShadow: '0 0 28px 10px rgba(251,146,60,0.45)',
          }}
          initial={{ y: 0, opacity: 0, scale: 1 }}
          animate={{ y: '-90vh', x: [0, 18, -14, 10], opacity: [0, 1, 1, 0], scale: 0.45 }}
          transition={{ duration: 8, ease: 'easeOut' }}
        />
      ))}
    </motion.section>
  );
}
