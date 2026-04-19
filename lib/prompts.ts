import { getLevel, LevelId } from "./levels";

export interface ExplainParams {
  query: string;
  type: "word" | "sentence";
  level: LevelId;
  /** For word lookups: the surrounding sentence the word came from. */
  sentence?: string;
  /** Optional wider passage for extra context. */
  passage?: string;
}

export function buildExplainPrompt(p: ExplainParams): string {
  const lvl = getLevel(p.level);

  const commonHeader = `You are a friendly bilingual (English + Japanese) tutor for a bilingual elementary-school child attending an international school in Malaysia. The child speaks everyday English and everyday Japanese.
- Your job is to explain an English word OR an English sentence in BOTH English (kid-friendly) AND Japanese.
- Japanese should be natural, age-appropriate Japanese that an elementary-school student would understand. Avoid overly stiff or literary phrasing.
- English definitions/explanations must be simple enough for a child of this age to read comfortably.
- Never use romaji for Japanese. Use hiragana/katakana/kanji as appropriate.

Reader profile: ${lvl.directive}

Return ONLY JSON (no prose, no markdown, no code fences). Match the schema exactly.`;

  if (p.type === "word") {
    return `${commonHeader}

Task: Explain the English WORD "${p.query}" as it is used in the sentence below.

${p.sentence ? `Sentence the word appears in:\n"${p.sentence}"\n` : ""}
${p.passage && p.passage !== p.sentence ? `Wider passage (for extra context only):\n"${p.passage.slice(0, 1500)}"\n` : ""}

Schema (JSON object):
{
  "term": "the word, lowercase unless it's a proper noun",
  "part_of_speech": "short label like 'noun' / 'verb' / 'adjective' / 'phrase'",
  "furigana_katakana": "approximate English pronunciation in Japanese katakana, e.g. 'ディスカバー' — NOT the meaning",
  "translation_ja": "short natural Japanese translation of the word as used in this sentence (1–6 characters typical)",
  "definition_en_simple": "Up to ${lvl.defWordLimit} words. Simple English definition a child of this age can read.",
  "example_en": "a short original example sentence using the word (different from the user's sentence)",
  "example_ja": "Japanese translation of the example sentence",
  "also_known_as_ja": "optional: common alternative Japanese translations, comma-separated. Empty string if none."
}

Rules:
- The translation_ja must fit THIS sentence's usage. If the word has multiple common meanings, pick the one that matches this sentence.
- Do NOT include the original sentence in example_en.
- Keep every field non-empty except also_known_as_ja.`;
  }

  // type === "sentence"
  return `${commonHeader}

Task: Explain the English SENTENCE below for the child.

Sentence:
"${p.query}"

${p.passage && p.passage.trim() && p.passage.trim() !== p.query.trim() ? `Wider passage (for context only, do not translate this):\n"${p.passage.slice(0, 1500)}"\n` : ""}

Schema (JSON object):
{
  "original": "the exact sentence you are explaining",
  "translation_ja_natural": "natural, kid-friendly Japanese translation",
  "translation_ja_literal": "more literal Japanese translation that preserves word order where possible, to help the child see which English word maps to which Japanese word",
  "simpler_en": "rewrite the same meaning in simpler English, using common words only (${lvl.defWordLimit}–${lvl.defWordLimit + 10} words max)",
  "explanation_ja": "1–2 sentences in Japanese explaining what this sentence is saying / the feeling behind it",
  "key_words": [
    {
      "term": "an important word from the sentence (pick 2–4 total)",
      "translation_ja": "short Japanese translation as used here",
      "definition_en_simple": "kid-friendly simple English definition (max ${lvl.defWordLimit} words)"
    }
  ]
}

Rules:
- Pick 2–4 key_words that are the most useful for a child to know. Skip obvious words like "the", "a", "I".
- Every key_words entry must have all three fields non-empty.
- Do NOT invent words that aren't in the sentence.`;
}
