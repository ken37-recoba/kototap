"use client";

import { useEffect, useRef, useState } from "react";
import { t, Lang } from "@/lib/i18n";
import { Mascot } from "./Mascot";
import { speak } from "@/lib/speech";
import { getCharacterConfig } from "@/lib/characters";
import { saveVocab } from "@/lib/storage";
import type { LevelId } from "@/lib/levels";

interface Props {
  level: LevelId;
  lang: Lang;
}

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

type Result =
  | { type: "word"; data: WordResult }
  | { type: "sentence"; data: SentenceResult };

export const EXPLAIN_EVENT = "kototap:explain";

interface ExplainDetail {
  mode?: "word" | "sentence";
  query?: string;
  sentence?: string;
  passage?: string;
}

export function ExplainPanel({ level, lang }: Props) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"word" | "sentence">("word");
  const [query, setQuery] = useState("");
  const [passage, setPassage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [pendingSentence, setPendingSentence] = useState<string | null>(null);
  const autoLookedRef = useRef<string | null>(null);

  useEffect(() => {
    function onExplain(e: Event) {
      const detail = (e as CustomEvent).detail as ExplainDetail | undefined;
      if (!detail || !detail.query) return;
      setMode(detail.mode || "word");
      setQuery(detail.query);
      setPassage(detail.passage || "");
      setPendingSentence(detail.sentence || null);
      autoLookedRef.current = null;
      setResult(null);
      setError(null);
      setOpen(true);
      // For words, kick off the lookup right away so the child doesn't have to
      // push "look up" manually.
      if ((detail.mode ?? "word") === "word") {
        // setQuery is async; use the value from the event directly
        runLookup(detail.query, "word", detail.sentence, detail.passage);
      }
    }
    window.addEventListener(EXPLAIN_EVENT, onExplain as EventListener);
    return () =>
      window.removeEventListener(EXPLAIN_EVENT, onExplain as EventListener);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  async function runLookup(
    explicitQuery?: string,
    explicitMode?: "word" | "sentence",
    explicitSentence?: string,
    explicitPassage?: string
  ) {
    const q = (explicitQuery ?? query).trim();
    const m = explicitMode ?? mode;
    if (!q) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: q,
          type: m,
          level,
          sentence: m === "word" ? (explicitSentence ?? pendingSentence ?? undefined) : undefined,
          passage: (explicitPassage ?? passage) || undefined,
        }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "lookup failed");
      setResult({ type: data.type, data: data.result });
      // Auto-save word lookups to the vocab list
      if (data.type === "word") {
        const w = data.result as WordResult;
        saveVocab({
          term: w.term,
          translationJa: w.translation_ja,
          definitionEn: w.definition_en_simple,
          exampleEn: w.example_en,
          exampleJa: w.example_ja,
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }

  // When the user switches to the Sentence tab after tapping a word, auto-fill
  // with the sentence they tapped in and look it up.
  useEffect(() => {
    if (!open) return;
    if (mode !== "sentence") return;
    if (!pendingSentence) return;
    if (autoLookedRef.current === pendingSentence) return;
    autoLookedRef.current = pendingSentence;
    setQuery(pendingSentence);
    runLookup(pendingSentence, "sentence");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, pendingSentence, open]);

  const speakEn = (text: string) => {
    const cfg = getCharacterConfig();
    speak(text, cfg.voiceEn);
  };
  const speakJa = (text: string) => {
    const cfg = getCharacterConfig();
    speak(text, cfg.voiceJa);
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-40 rounded-full bg-sky2-400 text-white px-4 py-3 font-bold shadow-sky flex items-center gap-2"
        aria-label={t("explain_open", lang)}
      >
        <Mascot size={32} animate={false} />
        <span className="pr-1">{t("explain_open", lang)}</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-3 backdrop-blur-sm">
      <div className="w-full sm:max-w-md rounded-chunky bg-white text-gray-900 shadow-kid p-5 space-y-3 max-h-[88vh] overflow-y-auto border-2 border-sky2-200">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-sky2-600 flex items-center gap-2">
            <Mascot size={32} animate={false} />
            <span>{t("explain_title", lang)}</span>
          </h3>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setResult(null);
              setError(null);
            }}
            className="text-sm text-gray-600 rounded-full bg-gray-100 px-3 py-1 font-semibold"
          >
            ✕ {t("explain_close", lang)}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(["word", "sentence"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                if (m === "word") setResult(null);
              }}
              className={`rounded-chunky py-2.5 font-bold border-2 ${
                mode === m
                  ? "bg-sky2-400 text-white border-sky2-500 shadow-sky"
                  : "bg-white border-sky2-200 text-sky2-600"
              }`}
            >
              {t(m === "word" ? "explain_mode_word" : "explain_mode_sentence", lang)}
            </button>
          ))}
        </div>

        {mode === "word" ? (
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="word"
            className="w-full rounded-chunky border-2 border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 px-3 py-3 focus:border-sky2-400 focus:outline-none"
          />
        ) : (
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            rows={3}
            placeholder="sentence"
            className="w-full rounded-chunky border-2 border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 px-3 py-2 focus:border-sky2-400 focus:outline-none"
          />
        )}

        <button
          type="button"
          onClick={() => runLookup()}
          disabled={loading || !query.trim()}
          className="w-full rounded-chunky bg-coral-500 text-white py-3 font-bold shadow-pop disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="inline-block animate-spin">🌀</span>
              <span>{t("explain_loading", lang)}</span>
            </>
          ) : (
            <>
              <span>🔎</span>
              <span>{t("explain_go", lang)}</span>
            </>
          )}
        </button>

        {error && (
          <div className="rounded-chunky bg-coral-100 border-2 border-coral-300 text-coral-700 p-3 text-sm font-semibold">
            {error}
          </div>
        )}

        {result?.type === "word" && (
          <div className="rounded-chunky bg-sunny-50 border-2 border-sunny-300 p-4 space-y-3 text-gray-900">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <div className="font-display text-2xl font-bold text-sunny-700">
                  {result.data.term}
                </div>
                {result.data.furigana_katakana && (
                  <div className="text-xs text-gray-500">
                    {result.data.furigana_katakana}
                    {result.data.part_of_speech
                      ? ` · ${result.data.part_of_speech}`
                      : ""}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => speakEn(result.data.term)}
                className="rounded-full bg-sky2-100 px-3 py-1 text-sky2-700 text-sm font-bold"
              >
                {t("explain_play", lang)}
              </button>
            </div>

            <div>
              <div className="text-xs uppercase font-bold text-coral-500">
                🇯🇵 {t("explain_ja_translation", lang)}
              </div>
              <div className="text-coral-700 font-bold text-lg">
                {result.data.translation_ja}
              </div>
              {result.data.also_known_as_ja && (
                <div className="text-xs text-gray-500">
                  {result.data.also_known_as_ja}
                </div>
              )}
            </div>

            <div>
              <div className="text-xs uppercase font-bold text-sky2-500">
                🇬🇧 {t("explain_en_simple", lang)}
              </div>
              <div className="text-gray-900 leading-relaxed">
                {result.data.definition_en_simple}
              </div>
            </div>

            <div>
              <div className="text-xs uppercase font-bold text-emerald2-500">
                ✏️ {t("explain_example", lang)}
              </div>
              <div className="text-sm italic border-l-4 border-sunny-500 pl-3 text-gray-800">
                &ldquo;{result.data.example_en}&rdquo;
                <button
                  type="button"
                  onClick={() => speakEn(result.data.example_en)}
                  className="ml-2 rounded-full bg-sky2-100 px-2 py-0.5 text-sky2-700 text-xs font-bold not-italic"
                >
                  {t("explain_play", lang)}
                </button>
              </div>
              <div className="text-sm text-gray-700 pl-3">
                {result.data.example_ja}
                <button
                  type="button"
                  onClick={() => speakJa(result.data.example_ja)}
                  className="ml-2 rounded-full bg-coral-100 px-2 py-0.5 text-coral-700 text-xs font-bold"
                >
                  {t("explain_play_ja", lang)}
                </button>
              </div>
            </div>
          </div>
        )}

        {result?.type === "sentence" && (
          <div className="rounded-chunky bg-sunny-50 border-2 border-sunny-300 p-4 space-y-3 text-gray-900">
            <div className="flex items-start gap-2">
              <div className="flex-1 font-semibold text-gray-900">
                {result.data.original}
              </div>
              <button
                type="button"
                onClick={() => speakEn(result.data.original)}
                className="rounded-full bg-sky2-100 px-3 py-1 text-sky2-700 text-sm font-bold shrink-0"
              >
                {t("explain_play", lang)}
              </button>
            </div>

            <div>
              <div className="text-xs uppercase font-bold text-coral-500">
                🇯🇵 {t("explain_ja_translation", lang)}
              </div>
              <div className="text-coral-700 font-semibold">
                {result.data.translation_ja_natural}
                <button
                  type="button"
                  onClick={() => speakJa(result.data.translation_ja_natural)}
                  className="ml-2 rounded-full bg-coral-100 px-2 py-0.5 text-coral-700 text-xs font-bold"
                >
                  {t("explain_play_ja", lang)}
                </button>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {t("explain_ja_literal", lang)}:{" "}
                <span className="text-gray-700">
                  {result.data.translation_ja_literal}
                </span>
              </div>
            </div>

            <div>
              <div className="text-xs uppercase font-bold text-sky2-500">
                🇬🇧 {t("explain_en_simple", lang)}
              </div>
              <div className="text-gray-900 leading-relaxed">
                {result.data.simpler_en}
              </div>
            </div>

            <div>
              <div className="text-xs uppercase font-bold text-emerald2-500">
                💡 {result.data.explanation_ja ? result.data.explanation_ja : ""}
              </div>
            </div>

            {result.data.key_words?.length > 0 && (
              <div>
                <div className="text-xs uppercase font-bold text-gray-500 mb-1">
                  {t("explain_keywords", lang)}
                </div>
                <ul className="space-y-1 text-sm">
                  {result.data.key_words.map((w, i) => (
                    <li key={i}>
                      <span className="font-bold text-coral-600">{w.term}</span>
                      <span className="text-gray-700"> — {w.translation_ja}</span>
                      <div className="text-xs text-gray-500 pl-3">
                        {w.definition_en_simple}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
