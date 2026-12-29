import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import TypewriterSequence from './TypewriterSequence';
import { TARGET_TIMESTAMP_MS } from '../config';

const FINAL_MESSAGE_LINES = [
  "Lastly, Happy New Year, Ah Mouyheang! 🤍 I hope you have a wonderful time celebrating with your family. May the new year bring you good health, endless happiness, peace of mind, countless reasons to smile.",
  "I'll always be grateful for the little moments we shared, the laughter, the conversations, and all the memories that became part of my life. They're something I'll always look back on with a warm heart.",
  "Take good care of yourself, and I hope 2027 treats you kindly. 🤍",
];

/**
 * Scene 5: Spectacular New Year Celebration when the countdown hits zero.
 */
export default function CelebrationScene({ onReplay }) {
  const [isEarly] = useState(() => Date.now() < TARGET_TIMESTAMP_MS);
  const [messageDone, setMessageDone] = useState(false);

  const handleComplete = useCallback(() => {
    setMessageDone(true);
  }, []);

  return (
    <>

      <motion.section
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="safe-area-container relative z-10 flex h-[100dvh] w-full flex-col items-center justify-between overflow-hidden"
      >
        {/* Top shimmer badge */}
        <motion.header
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="pt-3 sm:pt-4 landscape:pt-1 px-10 text-center flex flex-col items-center gap-1.5 sm:gap-2 shrink-0"
        >
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-sky-200/90 font-medium">
            {isEarly ? 'A Little Early, Just For You' : 'Midnight Has Arrived'}
          </span>
          <span
            className="h-px w-14 bg-gradient-to-r from-transparent via-sky-300/60 to-transparent"
            aria-hidden="true"
          />
        </motion.header>

        {/* Main celebratory headline + poetic message */}
        <div className="relative flex flex-1 min-h-0 w-full max-w-md landscape:max-w-xl flex-col items-center justify-center px-3 sm:px-6 text-center">
          <div
            className="text-readability-scrim pointer-events-none absolute -inset-x-6 -inset-y-10 rounded-full"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mb-3 sm:mb-5 landscape:mb-2 shrink-0"
          >
            <h1 className="leading-none">
              <span className="gold-text font-script block text-[2.5rem] sm:text-[4rem] whitespace-nowrap landscape:text-[2rem] leading-[1.25] px-2">
                Happy New Year
              </span>
              <span className="font-serif-display block text-[2.6rem] sm:text-[3.6rem] landscape:text-[1.7rem] font-semibold tracking-[0.2em] pl-[0.2em] text-sky-50 drop-shadow-[0_0_24px_rgba(253,230,138,0.6)]">
                2027
              </span>
            </h1>
          </motion.div>

          <div className="letter-card no-scrollbar relative z-10 w-full min-h-0 overflow-y-auto rounded-3xl px-5 py-5 landscape:py-2">
            <TypewriterSequence
              lines={FINAL_MESSAGE_LINES}
              charDelay={18}
              linePause={420}
              startDelay={600}
              onComplete={handleComplete}
              lineClassName="font-serif-display text-[1.05rem] sm:text-[1.25rem] landscape:text-[0.98rem] italic text-sky-100"
            />
          </div>
        </div>

        {/* Subtle bottom signature & replay button */}
        <footer className="pb-2 sm:pb-5 shrink-0 flex flex-col items-center gap-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: messageDone ? 1 : 0 }}
            transition={{ duration: 0.8 }}
            style={{ pointerEvents: messageDone ? 'auto' : 'none' }}
          >
            <motion.button
              type="button"
              onClick={onReplay}
              whileTap={{ scale: 0.94 }}
              className="min-h-[44px] px-6 py-2 rounded-full text-xs uppercase tracking-[0.22em] text-rose-100 border border-rose-200/40 bg-white/5 backdrop-blur-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70"
            >
              One more thing ♥
            </motion.button>
          </motion.div>
        </footer>
      </motion.section>
    </>
  );
}
