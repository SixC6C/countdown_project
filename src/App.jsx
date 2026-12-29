import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Starfield from './components/Starfield';
import RealisticClouds from './components/RealisticClouds';
import SkyDecor from './components/SkyDecor';
import FireworksCanvas from './components/FireworksCanvas';
import GoldenParticles from './components/GoldenParticles';
import CoverScene from './components/CoverScene';
import StoryScene from './components/StoryScene';
import CountdownScene from './components/CountdownScene';
import CelebrationScene from './components/CelebrationScene';
import FinalNoteScene from './components/FinalNoteScene';
import { unlockFireworkAudio } from './utils/fireworkAudio';
import { setBackgroundMusicPlaying } from './utils/backgroundMusic';
import { TARGET_TIMESTAMP_MS } from './config';
const STORY_SCENES = [
  {
    id: 'special-night',
    eyebrow: 'A Special Night',
    lines: [
      "Some nights feel a little more special than others, and tonight is one of them. Even though things are different between us now, there are still little moments I'd love to share with you.",
      " Just a little warmth and a sincere wish for your happiness.",
    ],
  },
  {
    id: 'little-reminder',
    eyebrow: 'A Little Reminder',
    lines: [
      'Before this year comes to an end...',
      "There's something I want you to know.",
    ],
  },
  {
    id: 'memories',
    eyebrow: 'Memories',
    lines: [
      'Some memories never really disappear.',
      "And I also know this year hasn't always been easy for you. You've faced many challenges, experienced difficult moments, and had to find the strength to keep moving forward. But look at you, you made it through. I'm genuinely proud to see what you have done this year.I may not say much, react to every little thing, or openly express how proud I am of you, but that doesn't mean I don't notice.But then i understand from it nowwww.",
    ],
  },
  {
    id: 'quietly-cheering',
    eyebrow: 'A Quiet Wish',
    lines: [
      "I'll always be quietly cheering for you.",
      "I hope I get a chance to see you grow, achieve your dreams, and become the person you've always wanted to be.",
      "No matter how far life takes us, I'll always watch you from a side.",
    ],
  },
];

const TOTAL_STORY_COUNT = STORY_SCENES.length;

export default function App() {
  // 'cover' → story pages (0..n-1) → 'countdown' → 'celebration' → 'final'
  const [scene, setScene] = useState('cover');
  const [soundOn, setSoundOn] = useState(true);
  const lockedUntil = useRef(0);

  const go = useCallback((next) => {
    // ignore accidental double taps
    if (Date.now() < lockedUntil.current) return;
    lockedUntil.current = Date.now() + 850;
    setScene(next);
  }, []);

  useEffect(() => {
    setBackgroundMusicPlaying(soundOn && scene !== 'cover');
  }, [soundOn, scene]);

  const open = () => {
    unlockFireworkAudio();
    if (soundOn) {
      setBackgroundMusicPlaying(true);
    }
    go(0);
  };

  const afterStory = () =>
    go(Date.now() < TARGET_TIMESTAMP_MS ? 'countdown' : 'celebration');

  const celebrate = useCallback(() => {
    lockedUntil.current = 0;
    go('celebration');
  }, [go]);

  const isCelebration = scene === 'celebration' || scene === 'final';
  const story = typeof scene === 'number' ? STORY_SCENES[scene] : null;

  return (
    <main className="relative h-[100dvh] w-screen overflow-hidden bg-[#03050a] select-none">
      <Starfield count={70} />
      <RealisticClouds />
      <SkyDecor moon={!isCelebration} />
      <FireworksCanvas celebrationMode={isCelebration} soundOn={soundOn} />
      {isCelebration && <GoldenParticles count={32} />}

      <AnimatePresence mode="wait">
        {scene === 'cover' && <CoverScene key="cover" onOpen={open} />}

        {story && (
          <StoryScene
            key={story.id}
            eyebrow={story.eyebrow}
            lines={story.lines}
            step={scene}
            total={TOTAL_STORY_COUNT}
            onNext={() => (scene < TOTAL_STORY_COUNT - 1 ? go(scene + 1) : afterStory())}
          />
        )}

        {scene === 'countdown' && (
          <CountdownScene key="countdown" onReachZero={celebrate} onOpenSurprise={celebrate} />
        )}

        {scene === 'celebration' && (
          <CelebrationScene key="celebration" onReplay={() => go('final')} />
        )}

        {scene === 'final' && <FinalNoteScene key="final" onRestart={() => go('cover')} />}
      </AnimatePresence>

      {scene !== 'cover' && (
        <button
          type="button"
          onClick={() => {
            unlockFireworkAudio();
            const nextSoundOn = !soundOn;
            setSoundOn(nextSoundOn);
            setBackgroundMusicPlaying(nextSoundOn);
          }}
          aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
          className="fixed left-3 top-3 z-30 h-10 w-10 rounded-full border border-white/20 bg-white/5 backdrop-blur cursor-pointer"
          style={{ marginTop: 'env(safe-area-inset-top)' }}
        >
          {soundOn ? '🔊' : '🔇'}
        </button>
      )}
    </main>
  );
}
