"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { LevelPicker } from "@/components/LevelPicker";
import { Mascot } from "@/components/Mascot";
import {
  getStoredLang,
  setStoredLang,
  t,
  type Lang,
} from "@/lib/i18n";
import {
  addPassage,
  getStoredLevel,
  listPassages,
  setStoredLevel,
  type Passage,
} from "@/lib/storage";
import type { LevelId } from "@/lib/levels";

export default function HomePage() {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>("ja");
  const [level, setLevel] = useState<LevelId>("confident");
  const [text, setText] = useState("");
  const [history, setHistory] = useState<Passage[]>([]);

  useEffect(() => {
    setLang(getStoredLang());
    setLevel(getStoredLevel());
    setHistory(listPassages());
  }, []);

  const onLangChange = (l: Lang) => {
    setLang(l);
    setStoredLang(l);
  };
  const onLevelChange = (l: LevelId) => {
    setLevel(l);
    setStoredLevel(l);
  };

  const go = (passage: Passage) => {
    router.push(`/read?id=${encodeURIComponent(passage.id)}`);
  };

  const submit = () => {
    const v = text.trim();
    if (!v) return;
    const p = addPassage(v);
    go(p);
  };

  return (
    <>
      <Header lang={lang} onLangChange={onLangChange} />
      <main className="max-w-3xl mx-auto px-4 pb-24 pt-4 space-y-5">
        <section className="rounded-chunky border-2 border-sky2-200 bg-white p-5 shadow-kid space-y-3">
          <div className="flex items-center gap-3">
            <Mascot size={48} />
            <div>
              <h1 className="font-display text-2xl font-bold text-sky2-700">
                {t("app_title", lang)}
              </h1>
              <p className="text-sm text-gray-600">{t("app_tagline", lang)}</p>
            </div>
          </div>

          <label className="block text-sm font-bold text-gray-700">
            {t("home_input_label", lang)}
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            placeholder={t("home_input_placeholder", lang)}
            className="w-full rounded-chunky border-2 border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 px-3 py-3 focus:border-sky2-400 focus:outline-none"
          />

          <LevelPicker level={level} onChange={onLevelChange} lang={lang} />

          <button
            type="button"
            onClick={submit}
            disabled={!text.trim()}
            className="w-full rounded-chunky bg-coral-500 text-white py-3 font-bold shadow-pop disabled:opacity-50"
          >
            📖 {t("home_cta_read", lang)}
          </button>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-sky2-700">
            {t("home_history_title", lang)}
          </h2>
          {history.length === 0 ? (
            <div className="text-sm text-gray-500">
              {t("home_empty_history", lang)}
            </div>
          ) : (
            <ul className="space-y-2">
              {history.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => go(p)}
                    className="block w-full text-left rounded-chunky border-2 border-gray-200 bg-white px-4 py-3 shadow-kid hover:border-sky2-300"
                  >
                    <div className="line-clamp-2 text-gray-800">{p.text}</div>
                    <div className="text-[11px] text-gray-400 mt-1">
                      {new Date(p.createdAt).toLocaleString()}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}
