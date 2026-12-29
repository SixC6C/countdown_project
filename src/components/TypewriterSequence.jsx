import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Reveals an array of sentences one after another with smooth character typing
 * and a gentle pause between sentences.
 */
export default function TypewriterSequence({
  lines,
  charDelay = 34,
  linePause = 550,
  startDelay = 320,
  onComplete,
  lineClassName = '',
}) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    setLineIndex(0);
    setCharIndex(0);
    setIsDone(false);
    completedRef.current = false;
  }, [lines]);

  useEffect(() => {
    if (isDone) return;

    const currentLine = lines[lineIndex];
    if (!currentLine) return;

    let timer;

    if (lineIndex === 0 && charIndex === 0) {
      timer = setTimeout(() => {
        setCharIndex(1);
      }, startDelay);
    } else if (charIndex < currentLine.length) {
      timer = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, charDelay);
    } else if (lineIndex < lines.length - 1) {
      timer = setTimeout(() => {
        setLineIndex((prev) => prev + 1);
        setCharIndex(0);
      }, linePause);
    } else {
      timer = setTimeout(() => {
        setIsDone(true);
        if (!completedRef.current) {
          completedRef.current = true;
          onCompleteRef.current?.();
        }
      }, 280);
    }

    return () => clearTimeout(timer);
  }, [lines, lineIndex, charIndex, charDelay, linePause, startDelay, isDone]);

  const activeRef = useRef(null);
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest' });
  }, [lineIndex, charIndex]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 sm:gap-5 text-center w-full">
      {lines.map((line, idx) => {
        const isCompletedLine = idx < lineIndex || isDone;
        const isActiveLine = idx === lineIndex && !isDone;
        const visibleText = isCompletedLine
          ? line
          : isActiveLine
            ? line.slice(0, charIndex)
            : '';

        const hasStarted = idx < lineIndex || (idx === lineIndex && charIndex > 0) || isDone;

        return (
          <motion.p
            key={idx}
            ref={isActiveLine ? activeRef : null}
            initial={{ opacity: 0.25 }}
            animate={{ opacity: hasStarted ? 1 : 0 }}
            transition={{ duration: 0.35 }}
            className={`min-h-[1.6em] leading-relaxed tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] ${lineClassName}`}
          >
            {visibleText}
            {isActiveLine && (
              <span
                className="typing-cursor inline-block w-[1.5px] h-[0.95em] ml-1 align-middle bg-sky-200/85"
                aria-hidden="true"
              />
            )}
          </motion.p>
        );
      })}
    </div>
  );
}
