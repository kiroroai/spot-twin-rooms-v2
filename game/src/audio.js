// audio.js: small WebAudio chimes, made on the spot. No files, no network.
// Sound only ever answers a player's action, and it stays quiet and short.

let audioContext = null;
let muted = false;

// M toggles every chime; the choice is the player's, never the game's.
export function toggleMute() {
  muted = !muted;
  return muted;
}

function ensureContext() {
  if (!audioContext) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    audioContext = new Factory();
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function playTone(frequency, delay, length, type = "sine", volume = 0.12) {
  if (muted) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + length + 0.05);
}

// A found difference: two warm notes, higher as the streak grows.
export function playFindChime(streak) {
  const base = 523 + Math.min(streak, 8) * 36;
  playTone(base, 0, 0.22, "triangle", 0.14);
  playTone(base * 1.5, 0.09, 0.3, "sine", 0.12);
}

// A wrong click: one low, soft thud. Never a buzzer.
export function playMistakeThud() {
  playTone(164, 0, 0.2, "sine", 0.1);
  playTone(123, 0.05, 0.24, "triangle", 0.07);
}

export function playHintBell() {
  playTone(880, 0, 0.35, "sine", 0.08);
  playTone(1318, 0.12, 0.4, "sine", 0.05);
}

export function playWinArpeggio() {
  [523, 659, 784, 1046].forEach((note, i) => playTone(note, i * 0.13, 0.42, "triangle", 0.12));
}

export function playTimeWarning() {
  playTone(740, 0, 0.14, "sine", 0.06);
}
