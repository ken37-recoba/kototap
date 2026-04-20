"use client";

import { useEffect, useState } from "react";
import {
  CHARACTERS,
  CHARACTER_ORDER,
  getStoredCharacter,
  setStoredCharacter,
  subscribeCharacter,
  type CharacterId,
} from "@/lib/characters";
import { CharacterAvatar } from "./CharacterAvatar";

interface Props {
  onChange?: (id: CharacterId) => void;
}

export function CharacterToggle({ onChange }: Props) {
  const [id, setId] = useState<CharacterId>("hoppi");

  useEffect(() => {
    setId(getStoredCharacter());
    const unsub = subscribeCharacter((next) => setId(next));
    return unsub;
  }, []);

  const cycle = () => {
    const i = CHARACTER_ORDER.indexOf(id);
    const next = CHARACTER_ORDER[(i + 1) % CHARACTER_ORDER.length];
    setStoredCharacter(next);
    onChange?.(next);
  };

  const c = CHARACTERS[id];

  return (
    <button
      type="button"
      onClick={cycle}
      className={`rounded-full border-2 border-gray-200 ${c.bg} px-3 py-1.5 font-bold shadow-kid flex items-center gap-1.5 kt-avatar-shadow`}
      aria-label={`キャラクター切替（今は ${c.name}）`}
    >
      <CharacterAvatar id={id} size={24} />
      <span className="text-xs">🔄</span>
    </button>
  );
}
