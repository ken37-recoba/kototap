import { GoogleGenerativeAI, Part } from "@google/generative-ai";

const MODEL = process.env.GEMINI_MODEL || "gemini-pro-latest";

function getClient() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error(
      "GEMINI_API_KEY is not set. Add it to .env.local or your Vercel project env."
    );
  }
  return new GoogleGenerativeAI(key);
}

export interface InlineImage {
  data: string;
  mimeType: string;
}

/**
 * Call Gemini with a text prompt + optional inline images and expect a JSON
 * object back. Handles code fences, leading/trailing commentary, and
 * best-effort repair of truncated responses.
 */
export async function callGeminiJson<T = unknown>(
  prompt: string,
  images?: InlineImage[]
): Promise<T> {
  const client = getClient();
  const model = client.getGenerativeModel({
    model: MODEL,
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.4,
      maxOutputTokens: 4096,
    },
  });

  const parts: Part[] = [{ text: prompt }];
  if (images && images.length > 0) {
    for (const img of images) {
      parts.push({
        inlineData: { data: img.data, mimeType: img.mimeType },
      });
    }
  }

  const res = await model.generateContent(parts);
  const text = res.response.text().trim();
  const cleaned = stripCodeFence(text);

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    /* fall through */
  }

  const extracted = extractJsonBlock(cleaned);
  if (extracted && extracted !== cleaned) {
    try {
      return JSON.parse(extracted) as T;
    } catch {
      /* fall through */
    }
  }

  const repaired = attemptJsonRepair(extracted || cleaned);
  if (repaired) {
    try {
      return JSON.parse(repaired) as T;
    } catch {
      /* fall through */
    }
  }

  throw new Error(
    `Gemini returned non-JSON output. First 400 chars:\n${cleaned.slice(0, 400)}`
  );
}

function stripCodeFence(s: string): string {
  let out = s.trim();
  if (out.startsWith("```")) {
    const firstNewline = out.indexOf("\n");
    if (firstNewline >= 0) out = out.slice(firstNewline + 1);
    if (out.endsWith("```")) out = out.slice(0, -3);
  }
  return out.trim();
}

function extractJsonBlock(s: string): string | null {
  const firstBrace = s.indexOf("{");
  const firstBracket = s.indexOf("[");
  let start = -1;
  if (firstBrace === -1) start = firstBracket;
  else if (firstBracket === -1) start = firstBrace;
  else start = Math.min(firstBrace, firstBracket);
  if (start < 0) return null;

  const lastBrace = s.lastIndexOf("}");
  const lastBracket = s.lastIndexOf("]");
  const end = Math.max(lastBrace, lastBracket);
  if (end <= start) return null;
  return s.slice(start, end + 1);
}

function attemptJsonRepair(s: string): string | null {
  let start = -1;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "{" || s[i] === "[") {
      start = i;
      break;
    }
  }
  if (start < 0) return null;
  const str = s.slice(start);

  const stack: string[] = [];
  let inString = false;
  let escape = false;
  let lastGoodLen = 0;
  let lastGoodStack: string[] = [];

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (escape) {
      escape = false;
      continue;
    }
    if (inString) {
      if (ch === "\\") {
        escape = true;
        continue;
      }
      if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      continue;
    }
    if (ch === "{" || ch === "[") {
      stack.push(ch);
      continue;
    }
    if (ch === "}" || ch === "]") {
      stack.pop();
      lastGoodLen = i + 1;
      lastGoodStack = [...stack];
      continue;
    }
    if (ch === ",") {
      lastGoodLen = i + 1;
      lastGoodStack = [...stack];
    }
  }

  if (lastGoodLen === 0) return null;

  let out = str.slice(0, lastGoodLen).replace(/[\s,]+$/, "");
  for (let i = lastGoodStack.length - 1; i >= 0; i--) {
    out += lastGoodStack[i] === "{" ? "}" : "]";
  }
  return out;
}

export const GEMINI_MODEL = MODEL;
