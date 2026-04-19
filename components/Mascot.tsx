"use client";

import { useCharacter, getCharacterConfig } from "@/lib/characters";

/**
 * Minimal mascot — just the emoji with a rounded background in the
 * character's accent colour. The existing ai_test_prep app has a much
 * richer SVG mascot; we can drop that in later. This keeps the scaffold
 * small and self-contained.
 */
export function Mascot({
  size = 48,
  animate = true,
}: {
  size?: number;
  animate?: boolean;
}) {
  const [id] = useCharacter();
  const cfg = getCharacterConfig(id);
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full ${cfg.accent} ${
        animate ? "transition-transform hover:scale-110" : ""
      }`}
      style={{ width: size, height: size, fontSize: size * 0.6 }}
      aria-hidden
    >
      <span>{cfg.emoji}</span>
    </div>
  );
}
