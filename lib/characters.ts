"use client";

import { SpeechOptions } from "./speech";

export type CharacterId = "hoppi" | "drago" | "poyo";
export type TapStyle = CharacterId;

export type MascotMood =
  | "idle"
  | "excited"
  | "thinking"
  | "cheering"
  | "sad"
  | "love"
  | "wink"
  | "sleepy"
  | "laughing"
  | "silly"
  | "surprised"
  | "proud";

export interface TapState {
  mood: MascotMood;
  phrasesEn: string[];
  phrasesJa: string[];
}

export interface CharacterDef {
  id: CharacterId;
  name: string;
  emoji: string; // legacy token for back-compat
  voiceEn: SpeechOptions;
  voiceJa: SpeechOptions;
  tapStates: TapState[];
}

export const HOPPI_TOKEN = "__kt_hoppi__";
export const DRAGO_TOKEN = "__kt_drago__";
export const SLIME_TOKEN = "__kt_poyo__";

export const CHARACTERS: Record<CharacterId, CharacterDef> = {
  hoppi: {
    id: "hoppi",
    name: "Hoppi",
    emoji: HOPPI_TOKEN,
    voiceEn: { pitch: 1.4, rate: 0.98, volume: 0.9, lang: "en-US", preferredVoices: ["Samantha", "Karen", "Google US English"] },
    voiceJa: { pitch: 1.5, rate: 0.95, volume: 0.9, lang: "ja-JP", preferredVoices: ["Kyoko", "Google 日本語"] },
    tapStates: [
      { mood: "excited",   phrasesEn: ["Hoo hoo!", "Let's learn!"],           phrasesJa: ["ホーホー!", "いっしょに おぼえよう!"] },
      { mood: "cheering",  phrasesEn: ["You got it!", "Nice one!"],           phrasesJa: ["やったね!", "いいかんじ!"] },
      { mood: "thinking",  phrasesEn: ["Hmm, let me think..."],               phrasesJa: ["うーん、かんがえてみよう…"] },
      { mood: "love",      phrasesEn: ["I love reading!"],                    phrasesJa: ["ほんが だいすき!"] },
      { mood: "wink",      phrasesEn: ["Easy peasy!"],                        phrasesJa: ["よゆうだよ!"] },
      { mood: "silly",     phrasesEn: ["Whee!"],                              phrasesJa: ["ひゃっほー!"] },
      { mood: "surprised", phrasesEn: ["Oh! A new word!"],                    phrasesJa: ["あ! あたらしい ことば!"] },
      { mood: "proud",     phrasesEn: ["Great job!"],                         phrasesJa: ["すごいじゃん!"] },
      { mood: "sleepy",    phrasesEn: ["Zzz... oh, hi!"],                     phrasesJa: ["ぐぅ… あ、おはよう!"] },
      { mood: "laughing",  phrasesEn: ["Hehe, fun!"],                         phrasesJa: ["えへへ、たのしい!"] },
    ],
  },
  drago: {
    id: "drago",
    name: "Drago",
    emoji: DRAGO_TOKEN,
    voiceEn: { pitch: 0.55, rate: 0.88, volume: 1.0, lang: "en-US", preferredVoices: ["Daniel", "Fred", "Google UK English Male"] },
    voiceJa: { pitch: 0.6, rate: 0.9, volume: 1.0, lang: "ja-JP", preferredVoices: ["Otoya", "Google 日本語"] },
    tapStates: [
      { mood: "excited",   phrasesEn: ["Let us soar!", "Rroar!"],            phrasesJa: ["とびたつぞ!", "ガオーッ!"] },
      { mood: "cheering",  phrasesEn: ["Mighty work!"],                      phrasesJa: ["よくやった!"] },
      { mood: "thinking",  phrasesEn: ["I ponder this..."],                  phrasesJa: ["ふむ、かんがえるぞ…"] },
      { mood: "proud",     phrasesEn: ["A noble effort!"],                   phrasesJa: ["みごとな こころざしだ!"] },
      { mood: "wink",      phrasesEn: ["Hehe, easy."],                       phrasesJa: ["ふっ、たやすい。"] },
      { mood: "love",      phrasesEn: ["Knowledge is treasure."],            phrasesJa: ["ちしきは たからじゃ。"] },
      { mood: "surprised", phrasesEn: ["A-ha! Discovery!"],                  phrasesJa: ["おお! はっけんだ!"] },
      { mood: "laughing",  phrasesEn: ["Ha ha ha!"],                         phrasesJa: ["ハッハッハ!"] },
      { mood: "silly",     phrasesEn: ["Whoosh!"],                           phrasesJa: ["びゅーん!"] },
      { mood: "sleepy",    phrasesEn: ["Mmh... napping..."],                 phrasesJa: ["むにゃ… ひるねだ…"] },
    ],
  },
  poyo: {
    id: "poyo",
    name: "Poyo",
    emoji: SLIME_TOKEN,
    voiceEn: { pitch: 1.8, rate: 1.05, volume: 0.9, lang: "en-US", preferredVoices: ["Samantha", "Google US English"] },
    voiceJa: { pitch: 1.8, rate: 1.0, volume: 0.9, lang: "ja-JP", preferredVoices: ["Kyoko", "Google 日本語"] },
    tapStates: [
      { mood: "excited",   phrasesEn: ["Poyo poyo!", "Boing!"],              phrasesJa: ["ぽよぽよ!", "ぷるんっ!"] },
      { mood: "cheering",  phrasesEn: ["Yippee!"],                           phrasesJa: ["やったぁ!"] },
      { mood: "love",      phrasesEn: ["So squishy!"],                       phrasesJa: ["ぷにぷに だいすき!"] },
      { mood: "silly",     phrasesEn: ["Wheee!"],                            phrasesJa: ["うぇーい!"] },
      { mood: "laughing",  phrasesEn: ["Tee hee!"],                          phrasesJa: ["うふふ!"] },
      { mood: "surprised", phrasesEn: ["Oooh!"],                             phrasesJa: ["おおっ!"] },
      { mood: "wink",      phrasesEn: ["Peek-a-boo!"],                       phrasesJa: ["いないいない ばぁ!"] },
      { mood: "thinking",  phrasesEn: ["Hmmm..."],                           phrasesJa: ["んー、どれかな?"] },
      { mood: "proud",     phrasesEn: ["Poyo pride!"],                       phrasesJa: ["ぽよ じまん!"] },
      { mood: "sleepy",    phrasesEn: ["Zzz... poyo..."],                    phrasesJa: ["すやすや… ぽよ…"] },
    ],
  },
};

export const CHARACTER_ORDER: CharacterId[] = ["hoppi", "drago", "poyo"];

const STORAGE_KEY = "kototap-character";
const LISTENERS: Set<(id: CharacterId) => void> = new Set();

function isCharacterId(v: unknown): v is CharacterId {
  return v === "hoppi" || v === "drago" || v === "poyo";
}

export function getStoredCharacter(): CharacterId {
  if (typeof window === "undefined") return "hoppi";
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    if (isCharacterId(v)) return v;
  } catch {}
  return "hoppi";
}

export function setStoredCharacter(id: CharacterId): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, id);
  } catch {}
  LISTENERS.forEach((fn) => {
    try { fn(id); } catch {}
  });
}

export function subscribeCharacter(fn: (id: CharacterId) => void): () => void {
  LISTENERS.add(fn);
  return () => { LISTENERS.delete(fn); };
}

/** Back-compat: legacy no-arg getter used by ExplainPanel. */
export function getCharacterConfig(): CharacterDef {
  return CHARACTERS[getStoredCharacter()];
}

/** Back-compat: legacy no-arg getter used by TappableText. */
export function getCharacter(): CharacterId {
  return getStoredCharacter();
}

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function pickTapState(id: CharacterId): TapState {
  return pickRandom(CHARACTERS[id].tapStates);
}
