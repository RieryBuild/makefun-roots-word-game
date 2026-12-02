// Small sounds, synthesized live: no audio files, no network.
// A correct answer chimes up, a wrong one thuds down, the clock ticks
// when time runs short. Silent until the first click (browsers insist).
let ctx = null;
let muted = false;

export function toggleMute() {
  muted = !muted;
  return muted;
}
export function isMuted() { return muted; }

function ac() {
  if (ctx === null) {
    const AC = window.AudioContext ?? window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function blip(freq, at, dur, type = 'sine', gain = 0.08) {
  const c = ac();
  if (!c || muted) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(gain, c.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + at + dur);
  o.connect(g).connect(c.destination);
  o.start(c.currentTime + at);
  o.stop(c.currentTime + at + dur + 0.02);
}

export const sfx = {
  click() { blip(660, 0, 0.06, 'triangle', 0.05); },
  correct() { blip(523, 0, 0.12); blip(659, 0.09, 0.12); blip(784, 0.18, 0.22); },
  wrong() { blip(196, 0, 0.18, 'sawtooth', 0.05); blip(147, 0.12, 0.25, 'sawtooth', 0.05); },
  tick() { blip(880, 0, 0.04, 'square', 0.03); },
  win() { [523, 659, 784, 1047].forEach((f, i) => blip(f, i * 0.11, 0.2)); },
};
