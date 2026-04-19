"use client";

import { useEffect, useState } from "react";
import type { SpeechOptions } from "./speech";

export type CharacterId = "hoppi" | "drago";

export interface CharacterConfig {
  id: CharacterId;
  name: string;
  emoji: string;
  /** Voice for English utterances. */
  voiceEn: Required<
    Pick<SpeechOptions, "pitch" | "rate" | "volume" | "preferredVoices" | "lang">
  >;
  /** Voice for Japanese utterances. */
  voiceJa: Required<
    Pick<SpeechOptions, "pitch" | "rate" | "volume" | "preferredVoices" | "lang">
  >;
  /** Accent colour class (bg-*). */
  accent: string;
}

export const CHARACTERS: Record<CharacterId, CharacterConfig> = {
  hoppi: {
    id: "hoppi",
    name: "Hoppi",
    emoji: "🦉",
    voiceEn: {
      pitch: 1.35,
      rate: 0.98,
      volume: 0.9,
      preferredVoices: [
        "Samantha",
        "Karen",
        "Moira",
        "Tessa",
        "Fiona",
        "Google UK English Female",
        "Google US English",
        "Microsoft Aria",
        "Microsoft Zira",
      ],
      lang: "en-US",
    },
    voiceJa: {
      pitch: 1.2,
      rate: 1.0,
      volume: 0.9,
      preferredVoices: ["Kyoko", "Google 日本語", "Microsoft Nanami", "Microsoft Ayumi"],
      lang: "ja-JP",
    },
    accent: "bg-coral-400",
  },
  drago: {
    id: "drago",
    name: "Drago",
    emoji: "🐉",
    voiceEn: {
      pitch: 0.6,
      rate: 0.9,
      volume: 1.0,
      preferredVoices: [
        "Daniel",
        "Alex",
        "Fred",
        "Oliver",
        "Arthur",
        "Google UK English Male",
        "Microsoft David",
        "Microsoft Guy",
      ],
      lang: "en-US",
    },
    voiceJa: {
      pitch: 0.75,
      rate: 0.92,
      volume: 1.0,
      preferredVoices: ["Otoya", "Hattori", "Google 日本語", "Microsoft Keita"],
      lang: "ja-JP",
    },
    accent: "bg-emerald2-400",
  },
};

// ——— Preference store ————————————————————————————————

const KEY = "kototap-character";
let current: CharacterId = "hoppi";
let initialized = false;
const listeners = new Set<(c: CharacterId) => void>();

export function initCharacterPref() {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;
  try {
    const v = window.localStorage.getItem(KEY);
    if (v === "hoppi" || v === "drago") current = v;
  } catch {
    // ignore
  }
}

export function getCharacter(): CharacterId {
  return current;
}

export function getCharacterConfig(id?: CharacterId): CharacterConfig {
  return CHARACTERS[id ?? current];
}

export function setCharacter(id: CharacterId) {
  if (current === id) return;
  current = id;
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(KEY, id);
    }
  } catch {
    // ignore
  }
  listeners.forEach((fn) => fn(id));
}

export function subscribeCharacter(fn: (c: CharacterId) => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function useCharacter(): [CharacterId, (c: CharacterId) => void] {
  const [c, setC] = useState<CharacterId>(() => getCharacter());
  useEffect(() => {
    initCharacterPref();
    setC(getCharacter());
    const unsub = subscribeCharacter(setC);
    return unsub;
  }, []);
  return [c, setCharacter];
}
