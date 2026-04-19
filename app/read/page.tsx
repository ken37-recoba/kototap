"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";
import { TappableText } from "@/components/TappableText";
import { ExplainPanel } from "@/components/ExplainPanel";
import {
  getStoredLang,
  setStoredLang,
  t,
  type Lang,
} from "@/lib/i18n";
import { getPassage, getStoredLevel } from "@/lib/storage";
import type { LevelId } from "@/lib/levels";

function ReadInner() {
  const params = useSearchParams();
  const router = useRouter();
  const id = params.get("id");
  const [lang, setLang] = useState<Lang>("ja");
  const [level, setLevel] = useState<LevelId>("confident");
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    setLang(getStoredLang());
    setLevel(getStoredLevel());
    if (!id) {
      router.replace("/");
      return;
    }
    const p = getPassage(id);
    if (!p) {
      router.replace("/");
      return;
    }
    setText(p.text);
  }, [id, router]);

  const onLangChange = (l: Lang) => {
    setLang(l);
    setStoredLang(l);
  };

  return (
    <>
      <Header lang={lang} onLangChange={onLangChange} />
      <main className="max-w-3xl mx-auto px-4 pb-32 pt-4 space-y-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="rounded-full border-2 border-gray-200 bg-white px-3 py-1.5 text-sm font-bold shadow-kid"
          >
            ← {t("read_back", lang)}
          </Link>
        </div>

        {text && (
          <>
            <p className="text-xs text-gray-500 px-1">{t("read_tap_hint", lang)}</p>
            <article className="rounded-chunky border-2 border-sky2-200 bg-white p-5 shadow-kid text-lg leading-loose text-gray-900 whitespace-pre-wrap">
              <TappableText text={text} />
            </article>
          </>
        )}

        <ExplainPanel level={level} lang={lang} />
      </main>
    </>
  );
}

export default function ReadPage() {
  return (
    <Suspense>
      <ReadInner />
    </Suspense>
  );
}
