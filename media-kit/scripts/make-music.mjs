import fs from "node:fs";
import path from "node:path";

const SR = 44100;
const DURATION = 52;
const N = SR * DURATION;
const BPM = 92;
const BEAT = 60 / BPM;
const BAR = BEAT * 4;

const L = new Float32Array(N);
const R = new Float32Array(N);
const ARP_L = new Float32Array(N);
const ARP_R = new Float32Array(N);

const panGains = (pan) => [
  Math.cos(((pan + 1) * Math.PI) / 4),
  Math.sin(((pan + 1) * Math.PI) / 4),
];

const add = (bufferL, bufferR, index, value, pan) => {
  if (index < 0 || index >= N) return;
  const [gl, gr] = panGains(pan);
  bufferL[index] += value * gl;
  bufferR[index] += value * gr;
};

let seed = 20261025;
const noise = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return (seed / 4294967296) * 2 - 1;
};

const CHORDS = [
  [110.0, 130.81, 164.81, 196.0, 246.94], // Am9-ish
  [87.31, 110.0, 130.81, 164.81, 196.0], // Fmaj7
  [130.81, 164.81, 196.0, 246.94, 293.66], // Cmaj7
  [98.0, 123.47, 146.83, 164.81, 196.0], // G6
];

const bars = Math.ceil(N / SR / BAR);

for (let bar = 0; bar < bars; bar += 1) {
  const chord = CHORDS[bar % CHORDS.length];
  const barStart = bar * BAR;

  // Warm pad
  chord.forEach((freq, noteIndex) => {
    const start = barStart + 0.02;
    const length = BAR + 0.5;
    const gain = noteIndex === 0 ? 0.05 : 0.034;
    for (let s = 0; s < length * SR; s += 1) {
      const t = s / SR;
      const attack = Math.min(1, t / 0.7);
      const release = Math.min(1, (length - t) / 0.9);
      const env = Math.max(0, attack * release) ** 1.4;
      const detune = 1 + Math.sin(t * 0.7 + noteIndex) * 0.0015;
      const wave =
        Math.sin(2 * Math.PI * freq * detune * t) +
        0.32 * Math.sin(2 * Math.PI * freq * 2 * t) +
        0.1 * Math.sin(2 * Math.PI * freq * 3 * t);
      add(L, R, Math.floor((start + t) * SR), wave * gain * env, (noteIndex % 2 ? 0.32 : -0.32));
    }
  });

  // Bass
  [0, 2].forEach((beatOffset, index) => {
    const start = barStart + beatOffset * BEAT;
    const freq = chord[0] / 2;
    const length = 0.7;
    for (let s = 0; s < length * SR; s += 1) {
      const t = s / SR;
      const env = Math.exp(-t * 5.5) * Math.min(1, t / 0.008);
      const wave =
        Math.sin(2 * Math.PI * freq * t) +
        0.18 * Math.sin(2 * Math.PI * freq * 2 * t);
      add(L, R, Math.floor((start + t) * SR), wave * 0.16 * env, index === 0 ? -0.05 : 0.05);
    }
  });

  // Kick
  for (let beat = 0; beat < 4; beat += 1) {
    const start = barStart + beat * BEAT;
    const length = 0.28;
    let phase = 0;
    for (let s = 0; s < length * SR; s += 1) {
      const t = s / SR;
      const freq = 42 + 68 * Math.exp(-t * 28);
      phase += (2 * Math.PI * freq) / SR;
      const env = Math.exp(-t * 10);
      const click = noise() * Math.exp(-t * 120) * 0.035;
      add(L, R, Math.floor((start + t) * SR), (Math.sin(phase) * 0.12 + click) * env, 0);
    }
  }

  // Hats on off-beats
  for (let beat = 0; beat < 4; beat += 1) {
    const start = barStart + beat * BEAT + BEAT / 2;
    const length = 0.06;
    let previous = 0;
    for (let s = 0; s < length * SR; s += 1) {
      const t = s / SR;
      const n = noise();
      const highPassed = n - previous;
      previous = n;
      const env = Math.exp(-t * 70);
      add(L, R, Math.floor((start + t) * SR), highPassed * 0.02 * env, beat % 2 ? 0.4 : -0.4);
    }
  }

  // Sparse arpeggio
  for (let step = 0; step < 8; step += 1) {
    const start = barStart + step * (BEAT / 2);
    const note = chord[((step + bar) % chord.length)] * 2;
    const length = 0.5;
    for (let s = 0; s < length * SR; s += 1) {
      const t = s / SR;
      const env = Math.exp(-t * 8) * Math.min(1, t / 0.004);
      const wave =
        Math.sin(2 * Math.PI * note * t) +
        0.2 * Math.sin(2 * Math.PI * note * 2 * t);
      add(ARP_L, ARP_R, Math.floor((start + t) * SR), wave * 0.032 * env, step % 2 ? 0.45 : -0.45);
    }
  }
}

// Ping-pong delay for the arpeggio
const delaySamples = Math.floor(0.375 * SR);
for (let i = delaySamples; i < N; i += 1) {
  ARP_L[i] += ARP_R[i - delaySamples] * 0.28;
  ARP_R[i] += ARP_L[i - delaySamples] * 0.28;
}

// Air / room noise
let low = 0;
for (let i = 0; i < N; i += 1) {
  low = low * 0.98 + noise() * 0.02;
  L[i] += low * 0.0018;
  R[i] += low * 0.0018;
}

// Mix, fade, soft clip, normalize
const fadeIn = 1.5 * SR;
const fadeOutStart = (DURATION - 2.8) * SR;
let peak = 0;
for (let i = 0; i < N; i += 1) {
  let fade = 1;
  if (i < fadeIn) fade = i / fadeIn;
  if (i > fadeOutStart) fade = Math.max(0, (N - i) / (N - fadeOutStart));
  L[i] = (L[i] + ARP_L[i]) * fade;
  R[i] = (R[i] + ARP_R[i]) * fade;
  L[i] = Math.tanh(L[i] * 1.25);
  R[i] = Math.tanh(R[i] * 1.25);
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}

const normalize = peak > 0 ? 0.88 / peak : 1;
for (let i = 0; i < N; i += 1) {
  L[i] *= normalize;
  R[i] *= normalize;
}

const wav = Buffer.alloc(44 + N * 4);
wav.write("RIFF", 0);
wav.writeUInt32LE(36 + N * 4, 4);
wav.write("WAVE", 8);
wav.write("fmt ", 12);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(SR, 24);
wav.writeUInt32LE(SR * 4, 28);
wav.writeUInt16LE(4, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(N * 4, 40);

for (let i = 0; i < N; i += 1) {
  wav.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i])) * 32767), 44 + i * 4);
  wav.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i])) * 32767), 46 + i * 4);
}

const out = path.resolve("public/music.wav");
fs.writeFileSync(out, wav);
console.log(`Wrote ${out} (${(wav.length / 1024 / 1024).toFixed(1)} MB, ${DURATION}s)`);
