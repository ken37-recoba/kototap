import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { callGeminiJson } from "@/lib/gemini";
import { buildExplainPrompt } from "@/lib/prompts";

export const runtime = "nodejs";
export const maxDuration = 30;

const BodySchema = z.object({
  query: z.string().min(1).max(2000),
  type: z.enum(["word", "sentence"]),
  level: z.enum(["young", "confident", "advanced"]),
  sentence: z.string().max(2000).optional(),
  passage: z.string().max(4000).optional(),
});

interface WordResult {
  term: string;
  part_of_speech?: string;
  furigana_katakana?: string;
  translation_ja: string;
  definition_en_simple: string;
  example_en: string;
  example_ja: string;
  also_known_as_ja?: string;
}

interface SentenceResult {
  original: string;
  translation_ja_natural: string;
  translation_ja_literal: string;
  simpler_en: string;
  explanation_ja: string;
  key_words: Array<{
    term: string;
    translation_ja: string;
    definition_en_simple: string;
  }>;
}

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const parsed = BodySchema.parse(json);
    const prompt = buildExplainPrompt(parsed);
    const result = await callGeminiJson<WordResult | SentenceResult>(prompt);
    return NextResponse.json({ ok: true, type: parsed.type, result });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
