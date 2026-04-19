"use client";

import React from "react";
import { EXPLAIN_EVENT } from "./ExplainPanel";
import { playTap } from "@/lib/sounds";
import { getCharacter } from "@/lib/characters";

interface Props {
  /** The full text to render. Each word becomes tappable. */
  text: string;
  /** Optional wider context (e.g. the whole passage) to hand the API. */
  context?: string;
  /** Extra class names applied to the wrapping <span>. */
  className?: string;
}

/**
 * Find the sentence inside `text` that contains character offset `offset`.
 * Splits on . ! ? 。 ！ ？ and newlines so both English and Japanese
 * punctuation are handled.
 */
function containingSentence(text: string, offset: number): string {
  const re = /[.!?。！？\n]+\s*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const end = m.index + m[0].length;
    if (offset >= last && offset < end) {
      return text.slice(last, end).trim();
    }
    last = end;
  }
  return text.slice(last).trim() || text.trim();
}

/**
 * Renders `text` with every word-like token wrapped in a tappable span.
 *
 * - Tap a word → fires EXPLAIN_EVENT with the word, the containing
 *   sentence, and the wider passage. ExplainPanel auto-fills the sentence
 *   when the user switches to the Sentence tab, so no slide/drag required.
 * - Whitespace and pure punctuation are passed through untouched.
 * - Unicode-aware regex so English contractions and Japanese fragments work.
 */
export function TappableText({ text, context, className }: Props) {
  const passage = context ?? text;

  const children: React.ReactNode[] = [];
  const wordRe = /[\p{L}\p{N}\p{M}]+(?:['\-\u2019][\p{L}\p{N}\p{M}]+)*/gu;
  let cursor = 0;
  let key = 0;
  let m: RegExpExecArray | null;

  while ((m = wordRe.exec(text)) !== null) {
    const start = m.index;
    const end = wordRe.lastIndex;
    if (start > cursor) {
      children.push(
        <React.Fragment key={key++}>{text.slice(cursor, start)}</React.Fragment>
      );
    }
    const word = m[0];
    const wordOffset = start;
    const fire = () => {
      const sentence = containingSentence(text, wordOffset);
      playTap(getCharacter());
      window.dispatchEvent(
        new CustomEvent(EXPLAIN_EVENT, {
          detail: {
            mode: "word",
            query: word,
            sentence,
            passage,
          },
        })
      );
    };
    children.push(
      <span
        key={key++}
        role="button"
        tabIndex={0}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          fire();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.stopPropagation();
            e.preventDefault();
            fire();
          }
        }}
        className="cursor-pointer rounded px-0.5 transition-colors hover:bg-sunny-200 active:bg-sunny-300"
        title="Tap a word to look it up"
      >
        {word}
      </span>
    );
    cursor = end;
  }
  if (cursor < text.length) {
    children.push(
      <React.Fragment key={key++}>{text.slice(cursor)}</React.Fragment>
    );
  }

  return <span className={className}>{children}</span>;
}
