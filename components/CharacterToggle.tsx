"use client";

import { CHARACTERS, useCharacter, type CharacterId } from "@/lib/characters";
import { playTap } from "@/lib/sounds";

export function CharacterToggle({ className = "" }: { className?: string }) {
  const [current, setCurrent] = useCharacter();
  return (
    <div
      className={`inline-flex items-center rounded-full border-2 border-gray-200 bg-white shadow-kid overflow-hidden ${className}`}
      role="group"
      aria-label="Character"
    >
      {(Object.keys(CHARACTERS) as CharacterId[]).map((id) => {
        const cfg = CHARACTERS[id];
        const active = current === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => {
              setCurrent(id);
              playTap(id);
            }}
            aria-pressed={active}
            aria-label={cfg.name}
            className={`px-3 py-1.5 text-xl transition-colors ${
              active ? cfg.accent + " text-white" : "text-gray-600"
            }`}
          >
            <span>{cfg.emoji}</span>
          </button>
        );
      })}
    </div>
  );
}
