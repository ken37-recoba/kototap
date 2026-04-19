export type LevelId = "young" | "confident" | "advanced";

export interface LevelProfile {
  id: LevelId;
  label_ja: string;
  label_en: string;
  /** Approximate age band, used in prompts. */
  ageRange: [number, number];
  /** Upper bound on simplified-English word count for definitions. */
  defWordLimit: number;
  /** One-line prompt directive the LLM sees. */
  directive: string;
}

export const LEVELS: Record<LevelId, LevelProfile> = {
  young: {
    id: "young",
    label_ja: "Young Reader（7〜8歳）",
    label_en: "Young Reader (ages 7–8)",
    ageRange: [7, 8],
    defWordLimit: 12,
    directive:
      "The reader is a 7–8 year old who can read everyday English. Keep English explanations to about 10 simple words, use concrete nouns and common verbs, avoid compound sentences.",
  },
  confident: {
    id: "confident",
    label_ja: "Confident Reader（9〜10歳）",
    label_en: "Confident Reader (ages 9–10)",
    ageRange: [9, 10],
    defWordLimit: 18,
    directive:
      "The reader is a 9–10 year old fluent in conversational English. English explanations may be up to ~15 words and use basic academic vocabulary, but avoid idioms and obscure synonyms.",
  },
  advanced: {
    id: "advanced",
    label_ja: "Advanced（11歳以上）",
    label_en: "Advanced (ages 11+)",
    ageRange: [11, 13],
    defWordLimit: 28,
    directive:
      "The reader is an 11–13 year old who handles chapter books. English explanations may include one or two academic words and short relative clauses.",
  },
};

export const DEFAULT_LEVEL: LevelId = "confident";

export function getLevel(id: LevelId | string | null | undefined): LevelProfile {
  if (id === "young" || id === "confident" || id === "advanced") {
    return LEVELS[id];
  }
  return LEVELS[DEFAULT_LEVEL];
}
