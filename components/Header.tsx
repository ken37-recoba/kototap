"use client";

import Link from "next/link";
import { CharacterToggle } from "./CharacterToggle";
import { LangToggle } from "./LangToggle";
import { SoundToggle } from "./SoundToggle";
import type { Lang } from "@/lib/i18n";
import { Mascot } from "./Mascot";
import { t } from "@/lib/i18n";

export function Header({
  lang,
  onLangChange,
}: {
  lang: Lang;
  onLangChange: (l: Lang) => void;
}) {
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-white/85 border-b-2 border-sky2-100">
      <div className="max-w-3xl mx-auto px-3 py-2 flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Mascot size={36} />
          <div className="leading-tight">
            <div className="font-display text-xl font-bold text-sky2-600">
              {t("app_title", lang)}
            </div>
          </div>
        </Link>
        <div className="ml-auto flex items-center gap-2 flex-wrap justify-end">
          <SoundToggle lang={lang} />
          <CharacterToggle />
          <LangToggle lang={lang} onChange={onLangChange} />
        </div>
      </div>
    </header>
  );
}
