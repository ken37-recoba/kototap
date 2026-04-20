"use client";

import { useEffect, useRef, useState } from "react";
import {
  CHARACTERS,
  SLIME_TOKEN,
  getStoredCharacter,
  pickRandom,
  subscribeCharacter,
  type CharacterId,
} from "@/lib/characters";
import { speak } from "@/lib/speech";
import { playTap } from "@/lib/sounds";
import { getStoredLang } from "@/lib/i18n";
import { SlimeAvatar } from "./SlimeAvatar";

const ANIMATIONS = ["wobble", "jump", "spin", "squish", "shake"] as const;
type Anim = (typeof ANIMATIONS)[number];

interface Props {
  size?: number;
  characterId?: CharacterId;
  interactive?: boolean;
  animate?: boolean;
}

export function Mascot({ size = 48, characterId, interactive, animate }: Props) {
  const isInteractive =
    interactive !== undefined ? interactive : animate !== false;

  const [id, setId] = useState<CharacterId>(characterId ?? "hoppi");
  const [face, setFace] = useState<string>("");
  const [anim, setAnim] = useState<Anim | null>(null);
  const resetRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // prop 指定がなければ localStorage に追従
  useEffect(() => {
    if (characterId) {
      setId(characterId);
      return;
    }
    setId(getStoredCharacter());
    const unsub = subscribeCharacter((next) => setId(next));
    return unsub;
  }, [characterId]);

  // キャラが変わったら表情を本体に戻す
  useEffect(() => {
    setFace(CHARACTERS[id].emoji);
    setAnim(null);
  }, [id]);

  const handleTap = () => {
    if (!isInteractive) return;
    const c = CHARACTERS[id];

    const nextFace = pickRandom(c.expressions, face);
    setFace(nextFace);

    const nextAnim = pickRandom<Anim>([...ANIMATIONS], anim ?? undefined);
    setAnim(null);
    requestAnimationFrame(() => setAnim(nextAnim));

    playTap(id);

    const lang = getStoredLang();
    const phrase =
      lang === "ja" ? pickRandom(c.greetingsJa) : pickRandom(c.greetingsEn);
    const voice = lang === "ja" ? c.voiceJa : c.voiceEn;
    setTimeout(() => {
      try { speak(phrase, voice); } catch { /* ignore */ }
    }, 180);

    if (resetRef.current) clearTimeout(resetRef.current);
    resetRef.current = setTimeout(() => {
      setFace(CHARACTERS[id].emoji);
      setAnim(null);
    }, 900);
  };

  const c = CHARACTERS[id];
  const showSlime = face === SLIME_TOKEN;

  return (
    <button
      type="button"
      aria-label={`${c.name} をタップ`}
      onClick={handleTap}
      className={[
        "inline-flex items-center justify-center rounded-full select-none overflow-hidden",
        c.bg,
        isInteractive ? "cursor-pointer active:scale-95 transition-transform" : "",
        anim ? `anim-${anim}` : "",
      ].join(" ")}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.62,
        lineHeight: 1,
      }}
    >
      {showSlime ? (
        <SlimeAvatar size={size * 0.92} />
      ) : (
        <span aria-hidden>{face || c.emoji}</span>
      )}
    </button>
  );
}
