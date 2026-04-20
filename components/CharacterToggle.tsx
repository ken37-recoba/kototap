"use client";

import { useEffect, useState } from "react";
import {
  CHARACTERS,
  CHARACTER_ORDER,
  SLIME_TOKEN,
  getStoredCharacter,
  setStoredCharacter,
  subscribeCharacter,
  type CharacterId,
} from "@/lib/characters";
import { SlimeAvatar } from "./SlimeAvatar";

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
  const isSlime = c.emoji === SLIME_TOKEN;

  return (
    <button
      type="button"
      onClick={cycle}
      className={`rounded-full border-2 border-gray-200 ${c.bg} px-3 py-1.5 font-bold shadow-kid flex items-center gap-1.5`}
      aria-label={`キャラクター切替（今は ${c.name}）`}
    >
      {isSlime ? (
        <SlimeAvatar size={22} />
      ) : (
        <span className="text-lg" aria-hidden>{c.emoji}</span>
      )}
      <span className="text-xs">🔄</span>
    </button>
  );
}
