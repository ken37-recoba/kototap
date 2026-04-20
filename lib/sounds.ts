"use client";

export type TapStyle = "hoppi" | "drago" | "poyo";

const MUTE_KEY = "kototap-muted";
const muteListeners: Set<(m: boolean) => void> = new Set();
let mutedCache: boolean | null = null;

function readMuted(): boolean {
  if (typeof window === "undefined") return false;
  if (mutedCache !== null) return mutedCache;
  try { mutedCache = window.localStorage.getItem(MUTE_KEY) === "1"; }
  catch { mutedCache = false; }
  return mutedCache;
}

export function initSoundPref(): void {
  if (typeof window === "undefined") return;
  try { mutedCache = window.localStorage.getItem(MUTE_KEY) === "1"; }
  catch { mutedCache = false; }
}

export function isMuted(): boolean { return readMuted(); }

export function toggleMuted(): boolean {
  const next = !readMuted();
  mutedCache = next;
  if (typeof window !== "undefined") {
    try { window.localStorage.setItem(MUTE_KEY, next ? "1" : "0"); } catch {}
  }
  muteListeners.forEach((fn) => { try { fn(next); } catch {} });
  return next;
}

export function subscribeMuted(fn: (m: boolean) => void): () => void {
  muteListeners.add(fn);
  return () => { muteListeners.delete(fn); };
}

let ctx: AudioContext | null = null;
function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    if (!ctx) {
      const Ctor: typeof AudioContext | undefined =
        (window as unknown as { AudioContext?: typeof AudioContext }).AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      ctx = new Ctor();
    }
    return ctx;
  } catch { return null; }
}

function tone(freq: number, durMs: number, type: OscillatorType = "sine", startDelayMs = 0, gain = 0.15) {
  const c = getCtx(); if (!c) return;
  const now = c.currentTime + startDelayMs / 1000;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type; osc.frequency.value = freq;
  g.gain.value = 0;
  osc.connect(g).connect(c.destination);
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(gain, now + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, now + durMs / 1000);
  osc.start(now);
  osc.stop(now + durMs / 1000 + 0.05);
}

function sweep(from: number, to: number, durMs: number, type: OscillatorType = "sawtooth", gain = 0.12) {
  const c = getCtx(); if (!c) return;
  const now = c.currentTime;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), now + durMs / 1000);
  g.gain.value = 0;
  osc.connect(g).connect(c.destination);
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(gain, now + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, now + durMs / 1000);
  osc.start(now);
  osc.stop(now + durMs / 1000 + 0.05);
}

export function playTap(style: TapStyle = "hoppi"): void {
  if (readMuted()) return;
  try {
    if (style === "hoppi") {
      tone(880, 120, "sine", 0, 0.16);
      tone(1320, 140, "sine", 90, 0.13);
    } else if (style === "drago") {
      sweep(220, 90, 260, "sawtooth", 0.14);
      tone(110, 180, "triangle", 40, 0.12);
    } else {
      tone(520, 110, "sine", 0, 0.16);
      sweep(700, 380, 160, "triangle", 0.14);
      tone(820, 90, "sine", 180, 0.10);
    }
  } catch {}
}
