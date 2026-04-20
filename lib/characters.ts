import type { SpeechOptions } from "./speech";

export type CharacterId = "hoppi" | "drago" | "poyo";

export interface CharacterDef {
  id: CharacterId;
  name: string;
  emoji: string;
  /** タップで切り替わる表情バリエーション（ランダム選択） */
  expressions: string[];
  /** タップで再生するランダム挨拶 */
  greetingsJa: string[];
  greetingsEn: string[];
  /** speech.ts にそのまま渡せる音声設定 */
  voiceEn: SpeechOptions;
  voiceJa: SpeechOptions;
  bg: string;
  ring: string;
}

export const CHARACTERS: Record<CharacterId, CharacterDef> = {
  hoppi: {
    id: "hoppi",
    name: "Hoppi",
    emoji: "🦉",
    expressions: ["🦉", "😄", "🤩", "😮", "🥰", "🤔", "😴", "😆", "🙂"],
    greetingsJa: ["やっほー！", "こんにちは！", "いっしょに読もう！", "いいね！", "おもしろいね〜", "わーい！"],
    greetingsEn: ["Hi there!", "Let's read!", "Cool!", "Hello!", "Nice one!", "Yay!"],
    voiceEn: {
      lang: "en-US",
      pitch: 1.35,
      rate: 1.0,
      preferredVoices: ["Samantha", "Karen", "Google UK English Female", "Microsoft Aria"],
    },
    voiceJa: {
      lang: "ja-JP",
      pitch: 1.2,
      rate: 1.0,
      preferredVoices: ["Kyoko", "O-ren", "Google 日本語", "Microsoft Nanami"],
    },
    bg: "bg-amber-100",
    ring: "ring-amber-300",
  },
  drago: {
    id: "drago",
    name: "Drago",
    emoji: "🐉",
    expressions: ["🐉", "😎", "😤", "🔥", "😏", "💪", "🤨", "😼"],
    greetingsJa: ["やあ。", "いくぞ。", "おもしろい。", "なるほどな。", "よし。", "グオー！"],
    greetingsEn: ["Hey.", "Let's go.", "Interesting.", "Roar!", "All right.", "Nice."],
    voiceEn: {
      lang: "en-US",
      pitch: 0.6,
      rate: 0.95,
      preferredVoices: ["Daniel", "Oliver", "Aaron", "Google UK English Male", "Microsoft Guy"],
    },
    voiceJa: {
      lang: "ja-JP",
      pitch: 0.75,
      rate: 0.95,
      preferredVoices: ["Otoya", "Hattori", "Microsoft Ichiro"],
    },
    bg: "bg-emerald-100",
    ring: "ring-emerald-300",
  },
  poyo: {
    id: "poyo",
    name: "Poyo",
    emoji: "🟢",
    expressions: ["🟢", "😊", "🤗", "😋", "🥹", "😝", "🤪", "☺️", "😚"],
    greetingsJa: ["ぽよ〜！", "ぷにっ！", "えへへ！", "たのしい！", "ぷるぷる〜", "ぷよん！"],
    greetingsEn: ["Boing!", "Hi!", "Wheee!", "Yay!", "Squish!", "Bouncy!"],
    voiceEn: {
      lang: "en-US",
      pitch: 1.6,
      rate: 1.1,
      preferredVoices: ["Karen", "Moira", "Tessa", "Google UK English Female"],
    },
    voiceJa: {
      lang: "ja-JP",
      pitch: 1.5,
      rate: 1.1,
      preferredVoices: ["Kyoko", "O-ren", "Google 日本語"],
    },
    bg: "bg-lime-100",
    ring: "ring-lime-300",
  },
};

export const CHARACTER_ORDER: CharacterId[] = ["hoppi", "drago", "poyo"];

const KEY = "kototap-character";

export function getStoredCharacter(): CharacterId {
  if (typeof window === "undefined") return "hoppi";
  const v = localStorage.getItem(KEY);
  if (v === "hoppi" || v === "drago" || v === "poyo") return v;
  return "hoppi";
}

export function setStoredCharacter(id: CharacterId): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, id);
}

/** 現在選択中のキャラの config（localStorage から読む）。既存 ExplainPanel が使用。 */
export function getCharacterConfig(): CharacterDef {
  return CHARACTERS[getStoredCharacter()];
}

/** 現在選択中のキャラ ID（playTap に渡す）。既存 TappableText が使用。 */
export function getCharacter(): CharacterId {
  return getStoredCharacter();
}

export function pickRandom<T>(arr: T[], avoid?: T): T {
  if (arr.length === 0) throw new Error("empty array");
  if (arr.length === 1) return arr[0];
  const filtered = avoid !== undefined ? arr.filter((x) => x !== avoid) : arr;
  const pool = filtered.length > 0 ? filtered : arr;
  return pool[Math.floor(Math.random() * pool.length)];
}
