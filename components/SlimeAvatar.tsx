"use client";

interface Props {
  size?: number;
}

/** かわいいスライム SVG。ぷるぷるの本体 + 光沢 + キラキラ目 + 頬の赤み */
export function SlimeAvatar({ size = 48 }: Props) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      aria-hidden
      style={{ display: "block" }}
    >
      <defs>
        <radialGradient id="kt-slime-body" cx="38%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#ecfccb" />
          <stop offset="45%" stopColor="#a3e635" />
          <stop offset="100%" stopColor="#15803d" />
        </radialGradient>
      </defs>
      {/* 本体: しずく型 */}
      <path
        d="M 18 86 Q 14 44, 60 20 Q 106 44, 102 86 Q 102 102, 60 102 Q 18 102, 18 86 Z"
        fill="url(#kt-slime-body)"
      />
      {/* 大きい光沢 */}
      <ellipse
        cx="42" cy="42" rx="15" ry="9"
        fill="rgba(255,255,255,0.6)"
        transform="rotate(-22 42 42)"
      />
      {/* 小さいキラキラ */}
      <circle cx="82" cy="50" r="3.5" fill="rgba(255,255,255,0.75)" />
      <circle cx="88" cy="60" r="1.8" fill="rgba(255,255,255,0.6)" />
      {/* 目 */}
      <ellipse cx="44" cy="64" rx="6" ry="7.5" fill="#1f2937" />
      <ellipse cx="76" cy="64" rx="6" ry="7.5" fill="#1f2937" />
      {/* 目のハイライト */}
      <circle cx="46" cy="61" r="2.2" fill="#fff" />
      <circle cx="78" cy="61" r="2.2" fill="#fff" />
      <circle cx="42" cy="67" r="1" fill="#fff" />
      <circle cx="74" cy="67" r="1" fill="#fff" />
      {/* 口（にっこり） */}
      <path
        d="M 50 80 Q 60 90, 70 80"
        stroke="#1f2937"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      {/* 頬の赤み */}
      <circle cx="32" cy="78" r="4.5" fill="#fb7185" opacity="0.55" />
      <circle cx="88" cy="78" r="4.5" fill="#fb7185" opacity="0.55" />
    </svg>
  );
}
