"use client";

import { isMuted } from "./sounds";

/**
 * Thin wrapper over window.speechSynthesis.
 *
 * Supports both English and Japanese voices. Callers can pass a list of
 * preferred voice-name substrings (character-specific) and a BCP-47 lang.
 * Voices populate asynchronously in Chrome/Safari so we invalidate the
 * cache on `voiceschanged`.
 */

export interface SpeechOptions {
  pitch?: number;
  rate?: number;
  volume?: number;
  /** Ordered list of voice-name substrings to prefer. */
  preferredVoices?: string[];
  /** BCP-47 language tag. Defaults to en-US. */
  lang?: string;
}

const voiceCache = new Map<string, SpeechSynthesisVoice | null>();

function getSynth(): SpeechSynthesis | null {
  if (typeof window === "undefined") return null;
  return window.speechSynthesis || null;
}

function cacheKey(preferred: string[], lang: string): string {
  return `${lang}|${preferred.join(",")}`;
}

function pickVoice(
  preferred: string[],
  lang: string
): SpeechSynthesisVoice | null {
  const synth = getSynth();
  if (!synth) return null;

  const key = cacheKey(preferred, lang);
  if (voiceCache.has(key)) return voiceCache.get(key) ?? null;

  const voices = synth.getVoices();
  if (!voices.length) return null;

  // Prefer voices that match our target language AND our preferred names.
  const langPrefix = lang.toLowerCase().split("-")[0];
  const langVoices = voices.filter((x) =>
    x.lang.toLowerCase().startsWith(langPrefix)
  );

  for (const name of preferred) {
    const v = langVoices.find((x) => x.name.includes(name));
    if (v) {
      voiceCache.set(key, v);
      return v;
    }
  }

  // Fall back to any voice in the requested language.
  if (langVoices.length > 0) {
    voiceCache.set(key, langVoices[0]);
    return langVoices[0];
  }

  // Last resort.
  const fallback = voices[0] ?? null;
  voiceCache.set(key, fallback);
  return fallback;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  try {
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      voiceCache.clear();
    });
  } catch {
    // older Safari — no event
  }
}

const DEFAULT_EN_VOICES = [
  "Samantha",
  "Karen",
  "Moira",
  "Tessa",
  "Fiona",
  "Google UK English Female",
  "Google US English",
  "Microsoft Aria",
  "Microsoft Zira",
];

const DEFAULT_JA_VOICES = [
  "Kyoko",
  "Otoya",
  "Google 日本語",
  "Microsoft Nanami",
  "Microsoft Ayumi",
  "Hattori",
  "O-ren",
];

export function speak(text: string, opts: SpeechOptions = {}) {
  if (isMuted()) return;
  const synth = getSynth();
  if (!synth) return;
  try {
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const lang = opts.lang ?? "en-US";
    const isJa = lang.toLowerCase().startsWith("ja");
    const preferred =
      opts.preferredVoices ?? (isJa ? DEFAULT_JA_VOICES : DEFAULT_EN_VOICES);
    const v = pickVoice(preferred, lang);
    if (v) u.voice = v;
    u.lang = lang;
    u.pitch = opts.pitch ?? (isJa ? 1.1 : 1.3);
    u.rate = opts.rate ?? (isJa ? 1.0 : 0.98);
    u.volume = opts.volume ?? 0.9;
    synth.speak(u);
  } catch {
    // ignore
  }
}

export function stopSpeaking() {
  const synth = getSynth();
  if (synth) {
    try {
      synth.cancel();
    } catch {
      // ignore
    }
  }
}
