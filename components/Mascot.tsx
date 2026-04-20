"use client";

import { useEffect, useRef, useState } from "react";
import {
  CHARACTERS,
  CharacterDef,
  CharacterId,
  MascotMood,
  getStoredCharacter,
  pickTapState,
  subscribeCharacter,
} from "@/lib/characters";
import { speak } from "@/lib/speech";
import { playTap } from "@/lib/sounds";

type EyeShape = "open" | "happy" | "wink" | "sad" | "heart" | "closed" | "wide" | "cross";
type MouthShape = "smile" | "open-smile" | "o" | "frown" | "tiny-o" | "neutral" | "tongue";
type Accessory = "none" | "sparkles" | "stars" | "hearts" | "drop" | "zzz" | "exclaim";

interface MoodVisual {
  eyes: EyeShape;
  mouth: MouthShape;
  accessory: Accessory;
  anim: string;
}

const MOOD_VISUALS: Record<MascotMood, MoodVisual> = {
  idle:      { eyes: "open",   mouth: "smile",      accessory: "none",     anim: "kt-bob" },
  excited:   { eyes: "wide",   mouth: "open-smile", accessory: "stars",    anim: "kt-jump" },
  cheering:  { eyes: "happy",  mouth: "open-smile", accessory: "sparkles", anim: "kt-jump" },
  thinking:  { eyes: "open",   mouth: "tiny-o",     accessory: "none",     anim: "kt-tilt" },
  love:      { eyes: "heart",  mouth: "smile",      accessory: "hearts",   anim: "kt-bob" },
  wink:      { eyes: "wink",   mouth: "smile",      accessory: "sparkles", anim: "kt-squish" },
  sleepy:    { eyes: "closed", mouth: "neutral",    accessory: "zzz",      anim: "kt-bob" },
  laughing:  { eyes: "happy",  mouth: "open-smile", accessory: "none",     anim: "kt-shake" },
  silly:     { eyes: "cross",  mouth: "tongue",     accessory: "none",     anim: "kt-shake" },
  surprised: { eyes: "wide",   mouth: "o",          accessory: "exclaim",  anim: "kt-jump" },
  sad:       { eyes: "sad",    mouth: "frown",      accessory: "drop",     anim: "kt-bob" },
  proud:     { eyes: "happy",  mouth: "smile",      accessory: "stars",    anim: "kt-bob" },
};

function Eyes({ shape }: { shape: EyeShape }) {
  const L = 75, R = 125, Y = 95;
  switch (shape) {
    case "happy":
      return (
        <g stroke="#1f2937" strokeWidth={5} strokeLinecap="round" fill="none">
          <path d={`M${L - 9} ${Y + 2} Q${L} ${Y - 10} ${L + 9} ${Y + 2}`} />
          <path d={`M${R - 9} ${Y + 2} Q${R} ${Y - 10} ${R + 9} ${Y + 2}`} />
        </g>
      );
    case "wink":
      return (
        <g>
          <circle cx={L} cy={Y} r={7} fill="#1f2937" />
          <circle cx={L - 2} cy={Y - 2} r={2} fill="#fff" />
          <path d={`M${R - 9} ${Y + 2} Q${R} ${Y - 8} ${R + 9} ${Y + 2}`} stroke="#1f2937" strokeWidth={5} strokeLinecap="round" fill="none" />
        </g>
      );
    case "sad":
      return (
        <g stroke="#1f2937" strokeWidth={5} strokeLinecap="round" fill="none">
          <path d={`M${L - 9} ${Y - 4} Q${L} ${Y + 6} ${L + 9} ${Y - 4}`} />
          <path d={`M${R - 9} ${Y - 4} Q${R} ${Y + 6} ${R + 9} ${Y - 4}`} />
        </g>
      );
    case "heart":
      return (
        <g fill="#ef4444">
          <path d={`M${L} ${Y + 6} C${L - 12} ${Y - 6}, ${L - 12} ${Y - 14}, ${L - 4} ${Y - 10} C${L} ${Y - 6}, ${L + 4} ${Y - 10}, ${L + 12} ${Y - 14} C${L + 12} ${Y - 6}, ${L} ${Y + 6}, ${L} ${Y + 6} Z`} />
          <path d={`M${R} ${Y + 6} C${R - 12} ${Y - 6}, ${R - 12} ${Y - 14}, ${R - 4} ${Y - 10} C${R} ${Y - 6}, ${R + 4} ${Y - 10}, ${R + 12} ${Y - 14} C${R + 12} ${Y - 6}, ${R} ${Y + 6}, ${R} ${Y + 6} Z`} />
        </g>
      );
    case "closed":
      return (
        <g stroke="#1f2937" strokeWidth={5} strokeLinecap="round">
          <line x1={L - 8} y1={Y} x2={L + 8} y2={Y} />
          <line x1={R - 8} y1={Y} x2={R + 8} y2={Y} />
        </g>
      );
    case "wide":
      return (
        <g>
          <circle cx={L} cy={Y} r={10} fill="#fff" stroke="#1f2937" strokeWidth={2} />
          <circle cx={R} cy={Y} r={10} fill="#fff" stroke="#1f2937" strokeWidth={2} />
          <circle cx={L} cy={Y + 1} r={5} fill="#1f2937" />
          <circle cx={R} cy={Y + 1} r={5} fill="#1f2937" />
          <circle cx={L - 2} cy={Y - 1} r={1.8} fill="#fff" />
          <circle cx={R - 2} cy={Y - 1} r={1.8} fill="#fff" />
        </g>
      );
    case "cross":
      return (
        <g stroke="#1f2937" strokeWidth={4} strokeLinecap="round">
          <line x1={L - 6} y1={Y - 6} x2={L + 6} y2={Y + 6} />
          <line x1={L - 6} y1={Y + 6} x2={L + 6} y2={Y - 6} />
          <line x1={R - 6} y1={Y - 6} x2={R + 6} y2={Y + 6} />
          <line x1={R - 6} y1={Y + 6} x2={R + 6} y2={Y - 6} />
        </g>
      );
    case "open":
    default:
      return (
        <g>
          <circle cx={L} cy={Y} r={7} fill="#1f2937" />
          <circle cx={R} cy={Y} r={7} fill="#1f2937" />
          <circle cx={L - 2} cy={Y - 2} r={2} fill="#fff" />
          <circle cx={R - 2} cy={Y - 2} r={2} fill="#fff" />
        </g>
      );
  }
}

function Mouth({ shape }: { shape: MouthShape }) {
  const X = 100, Y = 130;
  switch (shape) {
    case "open-smile":
      return <path d={`M${X - 16} ${Y - 4} Q${X} ${Y + 16} ${X + 16} ${Y - 4} Q${X} ${Y + 4} ${X - 16} ${Y - 4} Z`} fill="#7c2d12" stroke="#1f2937" strokeWidth={3} />;
    case "o":
      return <ellipse cx={X} cy={Y} rx={7} ry={9} fill="#7c2d12" stroke="#1f2937" strokeWidth={3} />;
    case "tiny-o":
      return <circle cx={X} cy={Y} r={4} fill="#7c2d12" stroke="#1f2937" strokeWidth={2.5} />;
    case "frown":
      return <path d={`M${X - 14} ${Y + 4} Q${X} ${Y - 10} ${X + 14} ${Y + 4}`} stroke="#1f2937" strokeWidth={4} strokeLinecap="round" fill="none" />;
    case "neutral":
      return <line x1={X - 10} y1={Y} x2={X + 10} y2={Y} stroke="#1f2937" strokeWidth={4} strokeLinecap="round" />;
    case "tongue":
      return (
        <g>
          <path d={`M${X - 14} ${Y - 2} Q${X} ${Y + 12} ${X + 14} ${Y - 2}`} stroke="#1f2937" strokeWidth={3} strokeLinecap="round" fill="#7c2d12" />
          <ellipse cx={X + 4} cy={Y + 8} rx={5} ry={6} fill="#f472b6" stroke="#1f2937" strokeWidth={2} />
        </g>
      );
    case "smile":
    default:
      return <path d={`M${X - 14} ${Y - 2} Q${X} ${Y + 10} ${X + 14} ${Y - 2}`} stroke="#1f2937" strokeWidth={4} strokeLinecap="round" fill="none" />;
  }
}

function Accessories({ kind }: { kind: Accessory }) {
  switch (kind) {
    case "sparkles":
      return (
        <g fill="#fbbf24">
          <polygon points="30,40 34,50 44,54 34,58 30,68 26,58 16,54 26,50" />
          <polygon points="170,50 173,58 181,61 173,64 170,72 167,64 159,61 167,58" />
        </g>
      );
    case "stars":
      return (
        <g fill="#f59e0b">
          <polygon points="25,60 28,68 36,68 30,74 32,82 25,78 18,82 20,74 14,68 22,68" />
          <polygon points="175,40 178,48 186,48 180,54 182,62 175,58 168,62 170,54 164,48 172,48" />
        </g>
      );
    case "hearts":
      return (
        <g fill="#ec4899">
          <path d="M30,50 C22,42 22,30 32,32 C38,34 40,42 30,52 Z" />
          <path d="M170,55 C162,47 162,35 172,37 C178,39 180,47 170,57 Z" />
        </g>
      );
    case "drop":
      return <path d="M100,35 C94,45 94,55 100,55 C106,55 106,45 100,35 Z" fill="#3b82f6" />;
    case "zzz":
      return (
        <g fill="#64748b" fontFamily="sans-serif" fontWeight={700}>
          <text x={155} y={55} fontSize={18}>Z</text>
          <text x={170} y={42} fontSize={14}>z</text>
          <text x={182} y={32} fontSize={10}>z</text>
        </g>
      );
    case "exclaim":
      return (
        <g fill="#ef4444">
          <rect x={30} y={30} width={6} height={22} rx={3} />
          <circle cx={33} cy={60} r={4} />
        </g>
      );
    case "none":
    default:
      return null;
  }
}

function OwlBody({ children }: { children: React.ReactNode }) {
  return (
    <g>
      <defs>
        <radialGradient id="owl-body" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="70%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </radialGradient>
        <radialGradient id="owl-belly" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#fbbf24" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="55" ry="7" fill="#000" opacity="0.15" />
      <ellipse cx="100" cy="115" rx="68" ry="65" fill="url(#owl-body)" stroke="#1f2937" strokeWidth="3" />
      <ellipse cx="100" cy="130" rx="38" ry="40" fill="url(#owl-belly)" />
      <path d="M55,62 L50,38 L68,52 Z" fill="#b45309" stroke="#1f2937" strokeWidth="2" />
      <path d="M145,62 L150,38 L132,52 Z" fill="#b45309" stroke="#1f2937" strokeWidth="2" />
      <ellipse cx="75" cy="95" rx="18" ry="20" fill="#fef3c7" stroke="#1f2937" strokeWidth="2.5" />
      <ellipse cx="125" cy="95" rx="18" ry="20" fill="#fef3c7" stroke="#1f2937" strokeWidth="2.5" />
      <path d="M94,118 L106,118 L100,130 Z" fill="#f59e0b" stroke="#1f2937" strokeWidth="2" />
      <path d="M40,110 Q30,140 55,160 Q48,130 52,110 Z" fill="#b45309" stroke="#1f2937" strokeWidth="2" />
      <path d="M160,110 Q170,140 145,160 Q152,130 148,110 Z" fill="#b45309" stroke="#1f2937" strokeWidth="2" />
      <g fill="#f59e0b" stroke="#1f2937" strokeWidth="2">
        <ellipse cx="82" cy="178" rx="10" ry="5" />
        <ellipse cx="118" cy="178" rx="10" ry="5" />
      </g>
      {children}
    </g>
  );
}

function DragonBody({ children }: { children: React.ReactNode }) {
  return (
    <g>
      <defs>
        <radialGradient id="drago-body" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#a7f3d0" />
          <stop offset="60%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#065f46" />
        </radialGradient>
        <radialGradient id="drago-belly" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#ecfccb" />
          <stop offset="100%" stopColor="#a3e635" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="58" ry="7" fill="#000" opacity="0.15" />
      <path d="M30,150 Q15,130 28,115 Q45,105 40,125" fill="none" stroke="#065f46" strokeWidth="8" strokeLinecap="round" />
      <path d="M38,95 Q20,70 30,55 Q48,75 52,100 Z" fill="#10b981" stroke="#1f2937" strokeWidth="2" />
      <path d="M162,95 Q180,70 170,55 Q152,75 148,100 Z" fill="#10b981" stroke="#1f2937" strokeWidth="2" />
      <ellipse cx="100" cy="118" rx="62" ry="60" fill="url(#drago-body)" stroke="#1f2937" strokeWidth="3" />
      <ellipse cx="100" cy="135" rx="34" ry="36" fill="url(#drago-belly)" />
      <g stroke="#84cc16" strokeWidth="2" fill="none">
        <path d="M80,120 Q100,130 120,120" />
        <path d="M80,135 Q100,145 120,135" />
        <path d="M80,150 Q100,160 120,150" />
      </g>
      <path d="M70,55 L62,30 L78,50 Z" fill="#facc15" stroke="#1f2937" strokeWidth="2" />
      <path d="M130,55 L138,30 L122,50 Z" fill="#facc15" stroke="#1f2937" strokeWidth="2" />
      <g fill="#065f46" stroke="#1f2937" strokeWidth="1.5">
        <path d="M100,52 L95,65 L105,65 Z" />
        <path d="M85,56 L80,68 L90,68 Z" />
        <path d="M115,56 L110,68 L120,68 Z" />
      </g>
      <circle cx="100" cy="75" r="6" fill="#f472b6" stroke="#1f2937" strokeWidth="2" />
      <circle cx="98" cy="73" r="2" fill="#fff" />
      <circle cx="94" cy="124" r="1.8" fill="#1f2937" />
      <circle cx="106" cy="124" r="1.8" fill="#1f2937" />
      <g fill="#10b981" stroke="#1f2937" strokeWidth="2">
        <ellipse cx="80" cy="178" rx="12" ry="6" />
        <ellipse cx="120" cy="178" rx="12" ry="6" />
      </g>
      {children}
    </g>
  );
}

function SlimeBody({ children }: { children: React.ReactNode }) {
  return (
    <g>
      <defs>
        <radialGradient id="slime-body" cx="45%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </radialGradient>
        <radialGradient id="slime-shine" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="62" ry="8" fill="#000" opacity="0.18" />
      <path
        d="M100,45 C150,45 170,95 170,135 C170,170 140,182 100,182 C60,182 30,170 30,135 C30,95 50,45 100,45 Z"
        fill="url(#slime-body)"
        stroke="#1f2937"
        strokeWidth="3"
      />
      <ellipse cx="75" cy="85" rx="22" ry="14" fill="url(#slime-shine)" />
      <circle cx="45" cy="50" r="6" fill="#38bdf8" stroke="#1f2937" strokeWidth="2" />
      <circle cx="160" cy="58" r="4" fill="#38bdf8" stroke="#1f2937" strokeWidth="2" />
      <circle cx="65" cy="125" r="8" fill="#f472b6" opacity="0.55" />
      <circle cx="135" cy="125" r="8" fill="#f472b6" opacity="0.55" />
      {children}
    </g>
  );
}

function CharacterSVG({ id, mood, size }: { id: CharacterId; mood: MascotMood; size: number }) {
  const v = MOOD_VISUALS[mood];
  const body =
    id === "hoppi" ? (
      <OwlBody>
        <Eyes shape={v.eyes} />
        <Mouth shape={v.mouth} />
        <Accessories kind={v.accessory} />
      </OwlBody>
    ) : id === "drago" ? (
      <DragonBody>
        <Eyes shape={v.eyes} />
        <Mouth shape={v.mouth} />
        <Accessories kind={v.accessory} />
      </DragonBody>
    ) : (
      <SlimeBody>
        <Eyes shape={v.eyes} />
        <Mouth shape={v.mouth} />
        <Accessories kind={v.accessory} />
      </SlimeBody>
    );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}
    >
      {body}
    </svg>
  );
}

export interface MascotProps {
  size?: number;
  interactive?: boolean;
  /** legacy prop kept for back-compat; unused */
  animate?: boolean;
  /** override the character (otherwise uses stored preference) */
  characterId?: CharacterId;
  /** UI language hint for greeting phrases */
  lang?: "ja" | "en";
  className?: string;
}

export default function Mascot({
  size = 96,
  interactive = true,
  characterId,
  lang = "ja",
  className = "",
}: MascotProps) {
  const [active, setActive] = useState<CharacterId>(characterId ?? "hoppi");
  const [mood, setMood] = useState<MascotMood>("idle");
  const [bubble, setBubble] = useState<string>("");
  const bubbleTimer = useRef<number | null>(null);
  const moodTimer = useRef<number | null>(null);

  useEffect(() => {
    if (characterId) { setActive(characterId); return; }
    setActive(getStoredCharacter());
    const unsub = subscribeCharacter((id) => setActive(id));
    return () => { unsub(); };
  }, [characterId]);

  useEffect(() => () => {
    if (bubbleTimer.current) window.clearTimeout(bubbleTimer.current);
    if (moodTimer.current) window.clearTimeout(moodTimer.current);
  }, []);

  const def: CharacterDef = CHARACTERS[active];
  const visual = MOOD_VISUALS[mood];

  const onTap = () => {
    if (!interactive) return;
    const ts = pickTapState(active);
    const phrases = lang === "ja" ? ts.phrasesJa : ts.phrasesEn;
    const phrase = phrases[Math.floor(Math.random() * phrases.length)];
    setMood(ts.mood);
    setBubble(phrase);
    try { playTap(active); } catch {}
    window.setTimeout(() => {
      try { speak(phrase, lang === "ja" ? def.voiceJa : def.voiceEn); } catch {}
    }, 150);
    if (moodTimer.current) window.clearTimeout(moodTimer.current);
    if (bubbleTimer.current) window.clearTimeout(bubbleTimer.current);
    moodTimer.current = window.setTimeout(() => setMood("idle"), 2200);
    bubbleTimer.current = window.setTimeout(() => setBubble(""), 2200);
  };

  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      {bubble ? (
        <div
          className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-slate-800 text-xs sm:text-sm px-2 py-1 rounded-xl shadow-md border border-slate-200 pointer-events-none"
          style={{ top: "-1.75rem" }}
        >
          {bubble}
        </div>
      ) : null}
      <button
        type="button"
        onClick={onTap}
        aria-label={`${def.name} をタップ`}
        className={`transition-transform ${interactive ? "hover:scale-105 active:scale-95 cursor-pointer" : "cursor-default"}`}
        style={{
          width: size,
          height: size,
          background: "transparent",
          border: "none",
          padding: 0,
          animation: `${visual.anim} 1.6s ease-in-out infinite`,
        }}
      >
        <CharacterSVG id={active} mood={mood} size={size} />
      </button>
      <style jsx global>{`
        @keyframes kt-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes kt-jump {
          0%, 100% { transform: translateY(0) scale(1); }
          30% { transform: translateY(-10px) scale(1.04); }
          60% { transform: translateY(-4px) scale(1.02); }
        }
        @keyframes kt-tilt {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
        @keyframes kt-squish {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06, 0.94); }
        }
        @keyframes kt-shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-3px) rotate(-3deg); }
          75% { transform: translateX(3px) rotate(3deg); }
        }
      `}</style>
    </div>
  );
}
export { Mascot };
