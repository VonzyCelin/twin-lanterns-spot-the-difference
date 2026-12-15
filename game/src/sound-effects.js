// Tiny WebAudio sound kit — every noise is synthesised, no audio files.
// Browsers require a user gesture before audio starts, so the context is
// created lazily on the first click or key press.

let audioContext = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (muted) return null;
  if (!audioContext) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    audioContext = new Factory();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

/** One soft sine/triangle note with a quick decay envelope. */
function tone(frequency, { delay = 0, duration = 0.18, type = 'sine', gain = 0.16 } = {}) {
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const envelope = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(gain, start + 0.015);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(envelope).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

/** Rising chime when a difference is found; pitch climbs with the streak. */
export function playFound(streak = 1) {
  const base = 660 + Math.min(streak, 8) * 55;
  tone(base, { duration: 0.16, type: 'triangle', gain: 0.2 });
  tone(base * 1.5, { delay: 0.07, duration: 0.22, type: 'triangle', gain: 0.18 });
  tone(base * 2, { delay: 0.14, duration: 0.26, gain: 0.1 });
}

/** Low buzz for a wrong click. */
export function playWrong() {
  tone(150, { duration: 0.22, type: 'sawtooth', gain: 0.07 });
  tone(112, { delay: 0.05, duration: 0.24, type: 'sawtooth', gain: 0.06 });
}

/** Sparkly arpeggio for a hint. */
export function playHint() {
  [880, 1174, 1568].forEach((freq, i) => tone(freq, { delay: i * 0.08, duration: 0.24, gain: 0.1 }));
}

/** Little fanfare when a scene is cleared. */
export function playWin() {
  [523, 659, 784, 1046, 784, 1046].forEach((freq, i) =>
    tone(freq, { delay: i * 0.13, duration: 0.34, type: 'triangle', gain: 0.18 }));
}

/** Sad descending notes when time runs out. */
export function playLose() {
  [392, 330, 262].forEach((freq, i) => tone(freq, { delay: i * 0.18, duration: 0.34, type: 'triangle', gain: 0.14 }));
}

/** Soft tick for the final ten seconds. */
export function playTick() {
  tone(1180, { duration: 0.06, gain: 0.05 });
}

/** UI click. */
export function playClick() {
  tone(740, { duration: 0.07, type: 'triangle', gain: 0.08 });
}
