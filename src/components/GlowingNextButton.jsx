import { motion } from 'framer-motion';

/**
 * Large, thumb-friendly glowing Next button optimized for mobile touch.
 * Avoids hover-only interactions and prevents accidental double-taps via disabled state.
 */
export default function GlowingNextButton({
  onClick,
  disabled = false,
  label = 'Next',
  visible = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 16,
      }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full flex justify-center"
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
    >
      <motion.button
        type="button"
        onClick={onClick}
        disabled={disabled || !visible}
        whileTap={!disabled ? { scale: 0.94 } : undefined}
        transition={{ type: 'spring', stiffness: 450, damping: 28 }}
        aria-label={label}
        className="relative group inline-flex items-center justify-center gap-2.5 min-h-[54px] min-w-[184px] px-9 py-3.5 rounded-full text-base font-medium tracking-[0.14em] uppercase text-sky-100 select-none cursor-pointer disabled:opacity-50 disabled:cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70"
        style={{
          background:
            'linear-gradient(135deg, rgba(125, 211, 252, 0.22) 0%, rgba(96, 165, 250, 0.14) 100%)',
          border: '1px solid rgba(186, 230, 253, 0.45)',
          boxShadow:
            '0 0 24px rgba(125, 211, 252, 0.26), inset 0 1px 1px rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
      >
        {/* Subtle breathing outer glow */}
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [0.35, 0.72, 0.35], scale: [0.98, 1.03, 0.98] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-1 rounded-full -z-10"
          style={{
            background:
              'radial-gradient(circle, rgba(125, 211, 252, 0.34) 0%, rgba(125, 211, 252, 0) 72%)',
          }}
        />
        <span>{label}</span>
        <svg
          className="w-4 h-4 text-sky-200"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </motion.button>
    </motion.div>
  );
}
