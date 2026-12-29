import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import TypewriterSequence from './TypewriterSequence';
import GlowingNextButton from './GlowingNextButton';

/**
 * Full-screen interactive storytelling scene with:
 * - Subtle chapter eyebrow
 * - Sequential typewriter sentences with readability scrim
 * - Large thumb-friendly glowing Next button anchored near the bottom safe area
 */
export default function StoryScene({
  eyebrow,
  lines,
  nextLabel = 'Next',
  onNext,
  isTransitioning = false,
  step = 0,
  total = 0,
}) {
  const [typingFinished, setTypingFinished] = useState(false);

  const handleComplete = useCallback(() => {
    setTypingFinished(true);
  }, []);

  const totalChars = lines.reduce((sum, line) => sum + line.length, 0);
  const isLongCopy = totalChars > 140;
  const charDelay = isLongCopy ? 20 : 34;
  const textSizeClass = isLongCopy
    ? 'text-[1.22rem] sm:text-[1.55rem] md:text-[1.8rem] landscape:text-[1.08rem]'
    : 'text-[1.45rem] sm:text-[1.85rem] md:text-[2.1rem] landscape:text-[1.35rem]';

  return (
    <motion.section
      initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="safe-area-container relative z-10 flex h-[100dvh] w-full flex-col items-center justify-between overflow-hidden"
    >
      {/* Top subtle chapter ornament */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: 0.25, duration: 0.8 }}
        className="pt-2 sm:pt-4 landscape:pt-1 flex flex-col items-center gap-1.5 sm:gap-2 shrink-0"
      >
        <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-sky-200/85 font-medium">
          {eyebrow}
        </span>
        <span
          className="h-px w-10 bg-gradient-to-r from-transparent via-sky-200/45 to-transparent"
          aria-hidden="true"
        />
        <div className="flex gap-2 text-[10px]" aria-label={`Page ${step + 1} of ${total}`}>
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={i <= step ? 'text-rose-300' : 'text-white/25'}>♥</span>
          ))}
        </div>
      </motion.header>

      {/* Center story copy with gentle radial scrim for legibility over fireworks */}
      <div className="relative flex flex-1 min-h-0 w-full max-w-md landscape:max-w-xl items-center justify-center px-3 sm:px-6 my-1 sm:my-2">
        <div
          className="text-readability-scrim pointer-events-none absolute -inset-x-6 -inset-y-8 rounded-full"
          aria-hidden="true"
        />
        <div className="letter-card no-scrollbar relative z-10 w-full max-h-full overflow-y-auto rounded-3xl px-5 py-7 landscape:py-3">
          <TypewriterSequence
            lines={lines}
            charDelay={charDelay}
            linePause={480}
            startDelay={300}
            onComplete={handleComplete}
            lineClassName={`font-serif-display ${textSizeClass} font-normal text-sky-100 italic`}
          />
        </div>
      </div>

      {/* Bottom glowing touch action */}
      <footer className="pb-2 sm:pb-5 landscape:pb-1 w-full max-w-xs shrink-0 flex flex-col items-center">
        <GlowingNextButton
          onClick={onNext}
          disabled={isTransitioning}
          visible={typingFinished}
          label={nextLabel}
        />
      </footer>
    </motion.section>
  );
}
