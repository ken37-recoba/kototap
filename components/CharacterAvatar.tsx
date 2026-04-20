"use client";

import type { CharacterId } from "@/lib/characters";

interface Props {
  id: CharacterId;
  size?: number;
}

export function CharacterAvatar({ id, size = 48 }: Props) {
  if (id === "hoppi") return <HoppiSvg size={size} />;
  if (id === "drago") return <DragoSvg size={size} />;
  return <SlimeSvg size={size} />;
}

function HoppiSvg({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} style={{ display: "block" }} aria-hidden>
      <defs>
        <radialGradient id="kt-hoppi-body" cx="32%" cy="28%" r="85%">
          <stop offset="0%" stopColor="#fed7aa" />
          <stop offset="45%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <radialGradient id="kt-hoppi-belly" cx="50%" cy="40%" r="75%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="100%" stopColor="#fbbf24" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="111" rx="33" ry="4" fill="rgba(0,0,0,0.22)" />
      <path d="M 32 30 Q 28 8, 42 22 Z" fill="#78350f" />
      <path d="M 88 30 Q 92 8, 78 22 Z" fill="#78350f" />
      <ellipse cx="60" cy="68" rx="44" ry="42" fill="url(#kt-hoppi-body)" />
      <path d="M 18 68 Q 10 62, 14 84 Q 22 80, 22 68 Z" fill="#78350f" />
      <path d="M 102 68 Q 110 62, 106 84 Q 98 80, 98 68 Z" fill="#78350f" />
      <ellipse cx="60" cy="80" rx="30" ry="28" fill="url(#kt-hoppi-belly)" />
      <ellipse cx="44" cy="54" rx="19" ry="22" fill="#fff7ed" />
      <ellipse cx="76" cy="54" rx="19" ry="22" fill="#fff7ed" />
      <circle cx="46" cy="58" r="10" fill="#0f172a" />
      <circle cx="74" cy="58" r="10" fill="#0f172a" />
      <ellipse cx="43" cy="54" rx="3.5" ry="5" fill="#fff" />
      <ellipse cx="71" cy="54" rx="3.5" ry="5" fill="#fff" />
      <circle cx="49" cy="62" r="1.5" fill="#fff" />
      <circle cx="77" cy="62" r="1.5" fill="#fff" />
      <path d="M 54 68 L 66 68 L 60 79 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
      <path d="M 54 68 L 66 68 L 60 72 Z" fill="#fbbf24" />
      <ellipse cx="38" cy="45" rx="7" ry="5" fill="rgba(255,255,255,0.35)" transform="rotate(-25 38 45)" />
    </svg>
  );
}

function DragoSvg({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} style={{ display: "block" }} aria-hidden>
      <defs>
        <radialGradient id="kt-drago-body" cx="32%" cy="28%" r="85%">
          <stop offset="0%" stopColor="#bbf7d0" />
          <stop offset="45%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#14532d" />
        </radialGradient>
        <radialGradient id="kt-drago-belly" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="100%" stopColor="#fde047" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="113" rx="30" ry="4" fill="rgba(0,0,0,0.22)" />
      <path d="M 34 24 L 38 6 L 46 24 Z" fill="#fde68a" stroke="#a16207" strokeWidth="1" />
      <path d="M 74 24 L 82 6 L 86 24 Z" fill="#fde68a" stroke="#a16207" strokeWidth="1" />
      <ellipse cx="60" cy="70" rx="42" ry="42" fill="url(#kt-drago-body)" />
      <path d="M 42 32 L 48 22 L 54 32 Z" fill="#15803d" />
      <path d="M 54 30 L 60 18 L 66 30 Z" fill="#15803d" />
      <path d="M 66 32 L 72 22 L 78 32 Z" fill="#15803d" />
      <ellipse cx="60" cy="82" rx="26" ry="22" fill="url(#kt-drago-belly)" />
      <path d="M 48 76 Q 52 80, 56 76 M 56 76 Q 60 80, 64 76 M 64 76 Q 68 80, 72 76" stroke="#fcd34d" strokeWidth="1.5" fill="none" opacity="0.7" />
      <ellipse cx="45" cy="54" rx="11" ry="13" fill="#fff" />
      <ellipse cx="75" cy="54" rx="11" ry="13" fill="#fff" />
      <ellipse cx="47" cy="57" rx="5" ry="7" fill="#0f172a" />
      <ellipse cx="77" cy="57" rx="5" ry="7" fill="#0f172a" />
      <circle cx="49" cy="54" r="2" fill="#fff" />
      <circle cx="79" cy="54" r="2" fill="#fff" />
      <ellipse cx="60" cy="76" rx="12" ry="7" fill="#15803d" />
      <circle cx="56" cy="74" r="1.3" fill="#0f172a" />
      <circle cx="64" cy="74" r="1.3" fill="#0f172a" />
      <path d="M 48 86 Q 60 96, 72 86" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 54 91 L 56 95 L 58 91 Z" fill="#fff" />
      <circle cx="30" cy="80" r="5" fill="#f472b6" opacity="0.5" />
      <circle cx="90" cy="80" r="5" fill="#f472b6" opacity="0.5" />
      <ellipse cx="40" cy="48" rx="7" ry="5" fill="rgba(255,255,255,0.35)" transform="rotate(-25 40 48)" />
    </svg>
  );
}

function SlimeSvg({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} style={{ display: "block" }} aria-hidden>
      <defs>
        <radialGradient id="kt-slime-body" cx="35%" cy="25%" r="85%">
          <stop offset="0%" stopColor="#ecfccb" />
          <stop offset="40%" stopColor="#a3e635" />
          <stop offset="100%" stopColor="#15803d" />
        </radialGradient>
        <radialGradient id="kt-slime-inner" cx="50%" cy="80%" r="60%">
          <stop offset="0%" stopColor="#bbf7d0" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#bbf7d0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="110" rx="36" ry="5" fill="rgba(0,0,0,0.25)" />
      <path d="M 16 86 Q 12 42, 60 18 Q 108 42, 104 86 Q 104 104, 60 104 Q 16 104, 16 86 Z" fill="url(#kt-slime-body)" />
      <path d="M 24 88 Q 22 60, 60 60 Q 98 60, 96 88 Q 96 100, 60 100 Q 24 100, 24 88 Z" fill="url(#kt-slime-inner)" />
      <ellipse cx="42" cy="42" rx="16" ry="10" fill="rgba(255,255,255,0.65)" transform="rotate(-20 42 42)" />
      <circle cx="82" cy="50" r="4" fill="rgba(255,255,255,0.8)" />
      <circle cx="90" cy="62" r="2" fill="rgba(255,255,255,0.65)" />
      <circle cx="74" cy="42" r="1.5" fill="rgba(255,255,255,0.7)" />
      <ellipse cx="44" cy="66" rx="6.5" ry="8" fill="#0f172a" />
      <ellipse cx="76" cy="66" rx="6.5" ry="8" fill="#0f172a" />
      <circle cx="46" cy="63" r="2.5" fill="#fff" />
      <circle cx="78" cy="63" r="2.5" fill="#fff" />
      <circle cx="42" cy="69" r="1" fill="#fff" />
      <circle cx="74" cy="69" r="1" fill="#fff" />
      <path d="M 50 82 Q 60 94, 70 82" stroke="#0f172a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 55 87 Q 60 90, 65 87" fill="#f472b6" opacity="0.7" />
      <circle cx="30" cy="80" r="5" fill="#fb7185" opacity="0.55" />
      <circle cx="90" cy="80" r="5" fill="#fb7185" opacity="0.55" />
    </svg>
  );
}
