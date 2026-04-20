"use client";

import { CharacterId } from "@/lib/characters";

/** Tiny 64x64 static avatar for the toggle button (no animation). */
export function CharacterAvatar({ id, size = 32 }: { id: CharacterId; size?: number }) {
  if (id === "hoppi") {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64">
        <ellipse cx="32" cy="58" rx="20" ry="3" fill="#000" opacity="0.12" />
        <ellipse cx="32" cy="36" rx="22" ry="21" fill="#f59e0b" stroke="#1f2937" strokeWidth="2" />
        <ellipse cx="32" cy="40" rx="12" ry="13" fill="#fde68a" />
        <path d="M18,20 L16,10 L22,16 Z" fill="#b45309" stroke="#1f2937" strokeWidth="1" />
        <path d="M46,20 L48,10 L42,16 Z" fill="#b45309" stroke="#1f2937" strokeWidth="1" />
        <circle cx="24" cy="32" r="3" fill="#1f2937" />
        <circle cx="40" cy="32" r="3" fill="#1f2937" />
        <path d="M29,40 L35,40 L32,45 Z" fill="#f59e0b" stroke="#1f2937" strokeWidth="1" />
      </svg>
    );
  }
  if (id === "drago") {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64">
        <ellipse cx="32" cy="58" rx="20" ry="3" fill="#000" opacity="0.12" />
        <ellipse cx="32" cy="36" rx="22" ry="20" fill="#10b981" stroke="#1f2937" strokeWidth="2" />
        <ellipse cx="32" cy="42" rx="10" ry="11" fill="#a3e635" />
        <path d="M22,20 L18,8 L26,18 Z" fill="#facc15" stroke="#1f2937" strokeWidth="1" />
        <path d="M42,20 L46,8 L38,18 Z" fill="#facc15" stroke="#1f2937" strokeWidth="1" />
        <circle cx="32" cy="22" r="2.5" fill="#f472b6" stroke="#1f2937" strokeWidth="1" />
        <circle cx="24" cy="34" r="3" fill="#1f2937" />
        <circle cx="40" cy="34" r="3" fill="#1f2937" />
      </svg>
    );
  }
  // poyo
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <ellipse cx="32" cy="58" rx="20" ry="3" fill="#000" opacity="0.15" />
      <path
        d="M32,12 C50,12 56,30 56,42 C56,52 46,56 32,56 C18,56 8,52 8,42 C8,30 14,12 32,12 Z"
        fill="#38bdf8"
        stroke="#1f2937"
        strokeWidth="2"
      />
      <ellipse cx="22" cy="26" rx="6" ry="4" fill="#ffffff" opacity="0.7" />
      <circle cx="24" cy="38" r="3" fill="#1f2937" />
      <circle cx="40" cy="38" r="3" fill="#1f2937" />
      <circle cx="18" cy="44" r="3" fill="#f472b6" opacity="0.6" />
      <circle cx="46" cy="44" r="3" fill="#f472b6" opacity="0.6" />
      <path d="M27,46 Q32,51 37,46" stroke="#1f2937" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default CharacterAvatar;
