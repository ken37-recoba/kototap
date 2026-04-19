"use client";

import type { LevelId } from "./levels";

/**
 * localStorage helpers for:
 *   - recent passages the child has pasted
 *   - saved vocab items from word lookups
 *
 * All access is guarded so SSR doesn't blow up.
 */

// ——— Passages ———————————————————————————————————————————————

export interface Passage {
  id: string;
  text: string;
  createdAt: number;
}

const PASSAGES_KEY = "kototap-passages";
const PASSAGES_LIMIT = 20;

function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const v = window.localStorage.getItem(key);
    if (!v) return fallback;
    return JSON.parse(v) as T;
  } catch {
    return fallback;
  }
}

function safeSet<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore — quota exceeded / private mode
  }
}

export function listPassages(): Passage[] {
  return safeGet<Passage[]>(PASSAGES_KEY, []);
}

export function addPassage(text: string): Passage {
  const trimmed = text.trim();
  const existing = listPassages();
  // Dedupe: if the exact same text is already at the top, just bump its ts.
  const dup = existing.find((p) => p.text === trimmed);
  if (dup) {
    dup.createdAt = Date.now();
    const moved = [dup, ...existing.filter((p) => p.id !== dup.id)];
    safeSet(PASSAGES_KEY, moved.slice(0, PASSAGES_LIMIT));
    return dup;
  }
  const p: Passage = {
    id: cryptoRandomId(),
    text: trimmed,
    createdAt: Date.now(),
  };
  const next = [p, ...existing].slice(0, PASSAGES_LIMIT);
  safeSet(PASSAGES_KEY, next);
  return p;
}

export function getPassage(id: string): Passage | null {
  return listPassages().find((p) => p.id === id) ?? null;
}

export function deletePassage(id: string) {
  safeSet(PASSAGES_KEY, listPassages().filter((p) => p.id !== id));
}

// ——— Vocab ———————————————————————————————————————————————————

export interface VocabItem {
  term: string;
  translationJa: string;
  definitionEn: string;
  exampleEn?: string;
  exampleJa?: string;
  addedAt: number;
  /** 0 = new, 1 = familiar, 2 = known */
  mastery: 0 | 1 | 2;
}

const VOCAB_KEY = "kototap-vocab";
const VOCAB_LIMIT = 500;

export function listVocab(): VocabItem[] {
  return safeGet<VocabItem[]>(VOCAB_KEY, []);
}

export function saveVocab(item: Omit<VocabItem, "addedAt" | "mastery"> & { mastery?: VocabItem["mastery"] }) {
  const existing = listVocab();
  const idx = existing.findIndex((v) => v.term.toLowerCase() === item.term.toLowerCase());
  if (idx >= 0) {
    existing[idx] = { ...existing[idx], ...item, addedAt: Date.now() };
  } else {
    existing.unshift({
      ...item,
      mastery: item.mastery ?? 0,
      addedAt: Date.now(),
    });
  }
  safeSet(VOCAB_KEY, existing.slice(0, VOCAB_LIMIT));
}

export function deleteVocab(term: string) {
  safeSet(
    VOCAB_KEY,
    listVocab().filter((v) => v.term.toLowerCase() !== term.toLowerCase())
  );
}

// ——— Level ———————————————————————————————————————————————————

const LEVEL_KEY = "kototap-level";

export function getStoredLevel(): LevelId {
  if (typeof window === "undefined") return "confident";
  try {
    const v = window.localStorage.getItem(LEVEL_KEY);
    if (v === "young" || v === "confident" || v === "advanced") return v;
  } catch {
    // ignore
  }
  return "confident";
}

export function setStoredLevel(l: LevelId) {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(LEVEL_KEY, l);
    }
  } catch {
    // ignore
  }
}

// ——— Helpers ———————————————————————————————————————————————

function cryptoRandomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
