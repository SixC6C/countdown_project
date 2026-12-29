import bgMusicUrl from '../assets/background-music.m4a';

let audio = null;
let shouldPlay = false;
let visibilityBound = false;

function getBackgroundAudio() {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    return null;
  }

  if (!audio) {
    audio = new Audio(bgMusicUrl);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.45;
  }

  if (!visibilityBound && typeof document !== 'undefined') {
    visibilityBound = true;
    document.addEventListener('visibilitychange', () => {
      if (!audio) return;
      if (document.hidden) {
        audio.pause();
      } else if (shouldPlay) {
        audio.play().catch(() => {});
      }
    });
  }

  return audio;
}

/**
 * Starts or pauses the looping background music according to sound state.
 * Call synchronously inside a user tap/click when enabling so mobile browsers allow playback.
 */
export function setBackgroundMusicPlaying(enabled) {
  shouldPlay = Boolean(enabled);
  const bgAudio = getBackgroundAudio();
  if (!bgAudio) return;

  if (shouldPlay && (typeof document === 'undefined' || !document.hidden)) {
    bgAudio.play().catch(() => {});
  } else {
    bgAudio.pause();
  }
}
