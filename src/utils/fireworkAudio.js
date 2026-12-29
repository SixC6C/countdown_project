let audioCtx = null;
let pinkNoiseBuffer = null;
let crackleBuffer = null;
let nightReverbNode = null;
let lastExplosionAt = 0;
let lastLaunchAt = 0;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  return audioCtx;
}

/**
 * Generates warm pink/brown-weighted noise so explosions sound deep and organic
 * rather than harsh white-noise static.
 */
function getPinkNoiseBuffer(ctx) {
  if (pinkNoiseBuffer && pinkNoiseBuffer.sampleRate === ctx.sampleRate) {
    return pinkNoiseBuffer;
  }
  const duration = 2.0;
  const length = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;

  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
  }

  pinkNoiseBuffer = buffer;
  return buffer;
}

/**
 * Short sparse crackle noise for delicate distant spark pops.
 */
function getCrackleBuffer(ctx) {
  if (crackleBuffer && crackleBuffer.sampleRate === ctx.sampleRate) {
    return crackleBuffer;
  }
  const duration = 1.2;
  const length = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < length; i++) {
    // Sparse random impulses like real firework stars crackling
    data[i] = Math.random() < 0.018 ? (Math.random() * 2 - 1) * 0.85 : 0;
  }

  crackleBuffer = buffer;
  return buffer;
}

/**
 * Stereo open-air night sky reverb so bursts decay smoothly in distance.
 */
function getNightReverb(ctx) {
  if (nightReverbNode && nightReverbNode.context === ctx) {
    return nightReverbNode;
  }
  const duration = 1.35;
  const length = Math.floor(ctx.sampleRate * duration);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    let smooth = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const decay = Math.pow(1 - t, 2.8);
      // Warm low-passed impulse so distant echoes stay soft
      smooth = smooth * 0.72 + (Math.random() * 2 - 1) * 0.28;
      channelData[i] = smooth * decay;
    }
  }

  const convolver = ctx.createConvolver();
  convolver.buffer = impulse;
  nightReverbNode = convolver;
  return convolver;
}

/**
 * Unlocks Web Audio on the first user tap/click (required by iOS Safari & Android Chrome).
 */
export function unlockFireworkAudio() {
  const ctx = getAudioContext();
  if (!ctx) return false;

  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  try {
    const buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
  } catch {
    // Ignore if already unlocked
  }

  return ctx.state === 'running';
}

/**
 * Soft muffled mortar launch puff (no artificial whistle).
 */
export function playLaunchSound(enabled = true) {
  if (!enabled || document.hidden) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  const nowMs = performance.now();
  if (nowMs - lastLaunchAt < 650) return;
  lastLaunchAt = nowMs;

  const now = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = getPinkNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(240, now);
  filter.frequency.exponentialRampToValueAtTime(90, now + 0.14);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.035, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  src.start(now, Math.random() * 0.5, 0.18);
}

/**
 * Natural distant midnight firework burst:
 * - Warm percussive air-crack + deep muffled sky boom
 * - Soft open-air night sky reverb tail
 * - Delicate distant star crackle
 */
export function playExplosionSound(enabled = true, celebrationMode = false) {
  if (!enabled || document.hidden) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  const nowMs = performance.now();
  const minGap = celebrationMode ? 280 : 420;
  if (nowMs - lastExplosionAt < minGap) return;
  lastExplosionAt = nowMs;

  const now = ctx.currentTime;
  const reverb = getNightReverb(ctx);
  const scale = (celebrationMode ? 0.85 : 0.72) * (0.82 + Math.random() * 0.3);

  // Master bus for this burst
  const burstBus = ctx.createGain();
  burstBus.gain.setValueAtTime(1, now);

  const dryGain = ctx.createGain();
  dryGain.gain.setValueAtTime(0.58, now);
  const wetGain = ctx.createGain();
  wetGain.gain.setValueAtTime(0.45, now);

  burstBus.connect(dryGain);
  burstBus.connect(reverb);
  reverb.connect(wetGain);
  dryGain.connect(ctx.destination);
  wetGain.connect(ctx.destination);

  // 1. Sharp initial air pop (short punchy transient)
  const popSrc = ctx.createBufferSource();
  popSrc.buffer = getPinkNoiseBuffer(ctx);

  const popFilter = ctx.createBiquadFilter();
  popFilter.type = 'lowpass';
  popFilter.frequency.setValueAtTime(1800 + Math.random() * 700, now);
  popFilter.frequency.exponentialRampToValueAtTime(220, now + 0.18);

  const popGain = ctx.createGain();
  popGain.gain.setValueAtTime(0.001, now);
  popGain.gain.linearRampToValueAtTime(0.24 * scale, now + 0.008);
  popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

  popSrc.connect(popFilter);
  popFilter.connect(popGain);
  popGain.connect(burstBus);
  popSrc.start(now, Math.random() * 0.8, 0.25);

  // 2. Deep distant sky rumble
  const boomSrc = ctx.createBufferSource();
  boomSrc.buffer = getPinkNoiseBuffer(ctx);

  const boomFilter = ctx.createBiquadFilter();
  boomFilter.type = 'lowpass';
  boomFilter.frequency.setValueAtTime(210 + Math.random() * 60, now);
  boomFilter.frequency.exponentialRampToValueAtTime(65, now + 0.75);

  const boomGain = ctx.createGain();
  boomGain.gain.setValueAtTime(0.001, now);
  boomGain.gain.linearRampToValueAtTime(0.32 * scale, now + 0.02);
  boomGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

  boomSrc.connect(boomFilter);
  boomFilter.connect(boomGain);
  boomGain.connect(burstBus);
  boomSrc.start(now, Math.random() * 0.8, 0.9);

  // 3. Soft distant star crackle shimmer (follows slightly after the boom)
  const crackleSrc = ctx.createBufferSource();
  crackleSrc.buffer = getCrackleBuffer(ctx);

  const crackleFilter = ctx.createBiquadFilter();
  crackleFilter.type = 'bandpass';
  crackleFilter.frequency.setValueAtTime(3200, now);
  crackleFilter.Q.setValueAtTime(0.9, now);

  const crackleGain = ctx.createGain();
  crackleGain.gain.setValueAtTime(0.0001, now);
  crackleGain.gain.linearRampToValueAtTime(0.08 * scale, now + 0.14);
  crackleGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

  crackleSrc.connect(crackleFilter);
  crackleFilter.connect(crackleGain);
  crackleGain.connect(burstBus);
  crackleSrc.start(now + 0.06, 0, 0.8);
}
