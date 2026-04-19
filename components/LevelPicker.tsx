"use client";

import { LEVELS, type LevelId } from "@/lib/levels";
import { t, type Lang } from "@/lib/i18n";

export function LevelPicker({
  level,
  onChange,
  lang,
  className = "",
}: {
  level: LevelId;
  onChange: (l: LevelId) => void;
  lang: Lang;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="text-xs uppercase font-bold text-gray-500 mb-1.5">
        {t("settings_level", lang)}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(LEVELS) as LevelId[]).map((id) => {
          const active = level === id;
          const labelKey: "level_young" | "level_confident" | "level_advanced" =
            id === "young"
              ? "level_young"
              : id === "confident"
                ? "level_confident"
                : "level_advanced";
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={`rounded-chunky border-2 px-2 py-2 text-xs font-bold transition-colors ${
                active
                  ? "bg-sky2-400 text-white border-sky2-500 shadow-sky"
                  : "bg-white border-gray-200 text-gray-700"
              }`}
            >
              {t(labelKey, lang)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
