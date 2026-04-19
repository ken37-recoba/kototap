"use client";

import { useEffect, useState } from "react";
import {
  initSoundPref,
  isMuted,
  subscribeMuted,
  toggleMuted,
} from "@/lib/sounds";
import { t, type Lang } from "@/lib/i18n";

export function SoundToggle({ lang }: { lang: Lang }) {
  const [muted, setMuted] = useState(false);
  useEffect(() => {
    initSoundPref();
    setMuted(isMuted());
    return subscribeMuted(setMuted);
  }, []);
  return (
    <button
      type="button"
      onClick={toggleMuted}
      className="rounded-full border-2 border-gray-200 bg-white px-3 py-1.5 text-sm font-bold shadow-kid"
      aria-pressed={!muted}
    >
      {muted ? "🔇" : "🔊"}{" "}
      <span className="text-gray-700">
        {muted ? t("settings_sound_off", lang) : t("settings_sound_on", lang)}
      </span>
    </button>
  );
}
