import { motion } from 'framer-motion';

/** Opening envelope. The tap also lets the browser play sound. */
export default function CoverScene({ onOpen }) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.12, filter: 'blur(8px)' }}
      transition={{ duration: 0.8 }}
      className="safe-area-container relative z-10 flex h-[100dvh] w-full flex-col items-center justify-center gap-8 landscape:gap-3 text-center"
    >
      <div>
        <p className="text-[11px] uppercase tracking-[0.34em] text-sky-200/80">A little something for</p>
        <h1 className="gold-text font-script mt-2 px-4 text-[3.2rem] sm:text-[4.5rem] landscape:text-[2.4rem] leading-[1.4]">
          Ah Mouyheang
        </h1>
      </div>

      <motion.button
        type="button"
        onClick={onOpen}
        aria-label="Open the letter"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        whileTap={{ scale: 0.94 }}
        className="cursor-pointer drop-shadow-[0_0_34px_rgba(244,114,182,0.45)]"
      >
        <svg viewBox="0 0 220 150" className="w-60 landscape:w-40">
          <rect x="4" y="4" width="212" height="142" rx="12" fill="#fdf2e9" />
          <path d="M6 142 L92 74 M214 142 L128 74" stroke="#e7c9b5" strokeWidth="2" fill="none" />
          <path d="M5 10 L110 92 L215 10" fill="#fbe4d5" stroke="#e7c9b5" strokeWidth="2" />
          <circle cx="110" cy="90" r="24" fill="#be123c" />
          <path d="M110 103 C90 90 96 74 110 84 C124 74 130 90 110 103Z" fill="#ffe4e6" />
        </svg>
      </motion.button>

      <div className="text-sky-200/80">
        <p className="font-serif-display italic text-xl">Tap the letter to open</p>
        <p className="mt-1 text-[11px] tracking-[0.2em] uppercase opacity-70">Turn your sound on 🔊</p>
      </div>
    </motion.section>
  );
}
