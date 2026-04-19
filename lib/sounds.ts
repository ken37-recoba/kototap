"use client";

/**
 * Simple global mute toggle + tiny WebAudio tap sounds per character.
 *
 * The Mascot / TappableText / ExplainPanel all read `isMuted()` before
 * playing anything, and components can subscribe to changes so the mute
 * button stays in sync across the app.
 */

const MUTE_KEY = "kototap-muted";
let muted = false;
let initialized = false;
const listeners = new Set<(m: boolean) => void>();

export function initSoundPref() {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;
  try {
    muted = window.localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    // ignore (private mode)
  }
}

export function isMuted(): boolean {
  return muted;
}

export function setMuted(m: boolean) {
  if (muted === m) return;
  muted = m;
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(MUTE_KEY, m ? "1" : "0");
    }
  } catch {
    // ignore
  }
  listeners.forEach((fn) => fn(m));
}

export function toggleMuted() {
  setMuted(!muted);
}

export function subscribeMuted(fn: (m: boolean) => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

// ——— Tap sounds ——————————————————————————————————————————————

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (ctx) return ctx;
  try {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    ctx = new Ctor();
  } catch {
    ctx = null;
  }
  return ctx;
}

export type TapStyle = "hoppi" | "drago";

export function playTap(style: TapStyle = "hoppi") {
  if (isMuted()) return;
  const c = getCtx();
  if (!c) return;
  try {
    if (style === "hoppi") {
      // two cute high tones
      playTone(c, 880, 0.08, "sine", 0.15);
      setTimeout(() => playTone(c, 1320, 0.09, "sine", 0.13), 60);
    } else {
      // low swoop
      playSweep(c, 220, 140, 0.25, "sawtooth", 0.18);
      playTone(c, 440, 0.2, "triangle", 0.07);
    }
  } catch {
    // ignore
  }
}

function playTone(
  c: AudioContext,
  freq: number,
  dur: number,
  type: OscillatorType,
  gain: number
) {
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.value = gain;
  g.gain.setValueAtTime(gain, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
  osc.connect(g).connect(c.destination);
  osc.start();
  osc.stop(c.currentTime + dur + 0.05);
}

function playSweep(
  c: AudioContext,
  from: number,
  to: number,
  dur: number,
  type: OscillatorType,
  gain: number
) {
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, c.currentTime);
  osc.frequency.exponentialRampToValueAtTime(to, c.currentTime + dur);
  g.gain.value = gain;
  g.gain.setValueAtTime(gain, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
  osc.connect(g).connect(c.destination);
  osc.start();
  osc.stop(c.currentTime + dur + 0.05);
}
