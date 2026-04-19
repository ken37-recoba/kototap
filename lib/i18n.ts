export type Lang = "ja" | "en";

type Key =
  | "app_title"
  | "app_tagline"
  | "home_input_label"
  | "home_input_placeholder"
  | "home_cta_read"
  | "home_history_title"
  | "home_empty_history"
  | "home_level_label"
  | "read_back"
  | "read_tap_hint"
  | "explain_open"
  | "explain_close"
  | "explain_title"
  | "explain_mode_word"
  | "explain_mode_sentence"
  | "explain_loading"
  | "explain_go"
  | "explain_ja_translation"
  | "explain_ja_literal"
  | "explain_en_simple"
  | "explain_example"
  | "explain_keywords"
  | "explain_play"
  | "explain_play_ja"
  | "settings_sound_on"
  | "settings_sound_off"
  | "settings_character"
  | "settings_level"
  | "level_young"
  | "level_confident"
  | "level_advanced";

const dict: Record<Lang, Record<Key, string>> = {
  ja: {
    app_title: "KotoTap",
    app_tagline: "英単語も文も、タップひとつで意味がわかる",
    home_input_label: "読みたい英文を貼ってね",
    home_input_placeholder: "本や宿題で出てきた英文をここに貼り付け or 入力してね",
    home_cta_read: "読む",
    home_history_title: "さいきん調べたもの",
    home_empty_history: "まだ何も読んでないよ",
    home_level_label: "レベル",
    read_back: "もどる",
    read_tap_hint: "単語をタップ → 意味が出るよ。「文」にきりかえると、その文ぜんぶを解説",
    explain_open: "辞書をひらく",
    explain_close: "とじる",
    explain_title: "意味をしらべる",
    explain_mode_word: "単語",
    explain_mode_sentence: "文",
    explain_loading: "しらべてる…",
    explain_go: "しらべる",
    explain_ja_translation: "日本語",
    explain_ja_literal: "直訳（ちょくやく）",
    explain_en_simple: "やさしい英語",
    explain_example: "例文",
    explain_keywords: "大切な単語",
    explain_play: "🔊 英語",
    explain_play_ja: "🔊 日本語",
    settings_sound_on: "音オン",
    settings_sound_off: "音オフ",
    settings_character: "キャラクター",
    settings_level: "レベル",
    level_young: "Young Reader（7〜8歳）",
    level_confident: "Confident Reader（9〜10歳）",
    level_advanced: "Advanced（11歳〜）",
  },
  en: {
    app_title: "KotoTap",
    app_tagline: "Tap any English word or sentence — get the meaning in JA + EN",
    home_input_label: "Paste the English you want to read",
    home_input_placeholder: "Paste or type the English from your book or homework",
    home_cta_read: "Read",
    home_history_title: "Recently read",
    home_empty_history: "Nothing yet!",
    home_level_label: "Level",
    read_back: "Back",
    read_tap_hint: "Tap a word to see what it means. Switch to Sentence for the whole line.",
    explain_open: "Look up",
    explain_close: "Close",
    explain_title: "Look up",
    explain_mode_word: "Word",
    explain_mode_sentence: "Sentence",
    explain_loading: "Looking…",
    explain_go: "Look up",
    explain_ja_translation: "Japanese",
    explain_ja_literal: "Literal JA",
    explain_en_simple: "Simple English",
    explain_example: "Example",
    explain_keywords: "Key words",
    explain_play: "🔊 EN",
    explain_play_ja: "🔊 JA",
    settings_sound_on: "Sound on",
    settings_sound_off: "Sound off",
    settings_character: "Character",
    settings_level: "Level",
    level_young: "Young Reader (7–8)",
    level_confident: "Confident Reader (9–10)",
    level_advanced: "Advanced (11+)",
  },
};

export function t(key: Key, lang: Lang): string {
  return dict[lang][key] ?? key;
}

const UI_LANG_KEY = "kototap-ui-lang";

export function getStoredLang(): Lang {
  if (typeof window === "undefined") return "ja";
  try {
    const v = window.localStorage.getItem(UI_LANG_KEY);
    if (v === "ja" || v === "en") return v;
  } catch {
    // ignore
  }
  return "ja";
}

export function setStoredLang(l: Lang) {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(UI_LANG_KEY, l);
    }
  } catch {
    // ignore
  }
}
