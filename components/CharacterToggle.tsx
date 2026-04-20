"use client";

import { useEffect, useState } from "react";
import {
  CHARACTER_ORDER,
  CHARACTERS,
  CharacterId,
  getStoredCharacter,
  setStoredCharacter,
  subscribeCharacter,
} from "@/lib/characters";
import { CharacterAvatar } from "./CharacterAvatar";

export default function CharacterToggle() {
  const [id, setId] = useState<CharacterId>("hoppi");

  useEffect(() => {
    setId(getStoredCharacter());
    const unsub = subscribeCharacter((next) => setId(next));
    return () => { unsub(); };
  }, []);

  const cur = CHARACTERS[id];

  const cycle = () => {
    const idx = CHARACTER_ORDER.indexOf(id);
    const next = CHARACTER_ORDER[(idx + 1) % CHARACTER_ORDER.length];
    setStoredCharacter(next);
    setId(next);
  };

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`キャラ切り替え (${cur.name})`}
      className="inline-flex items-center gap-2 px-2 py-1 rounded-full border border-slate-300 bg-white/70 hover:bg-white shadow-sm text-sm"
    >
      <CharacterAvatar id={id} size={24} />
      <span className="font-medium text-slate-700">{cur.name}</span>
    </button>
  );
}
export { CharacterToggle };
