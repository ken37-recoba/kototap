"use client";

import type { Lang } from "@/lib/i18n";

export function LangToggle({
  lang,
  onChange,
}: {
  lang: Lang;
  onChange: (l: Lang) => void;
}) {
  return (
    <div className="inline-flex items-center rounded-full border-2 border-gray-200 bg-white shadow-kid overflow-hidden">
      {(["ja", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onChange(l)}
          className={`px-3 py-1.5 text-sm font-bold transition-colors ${
            lang === l ? "bg-sky2-400 text-white" : "text-gray-600"
          }`}
          aria-pressed={lang === l}
        >
          {l === "ja" ? "🇯🇵 日本語" : "🇬🇧 English"}
        </button>
      ))}
    </div>
  );
}
