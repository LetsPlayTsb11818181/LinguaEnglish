import { Fragment, type CSSProperties } from "react";
import { parseSentence, type Tense } from "@/lib/lesson";

export const tenseText: Record<Tense, string> = {
  simple: "text-simple",
  continuous: "text-continuous",
};

export const clueStyle: Record<Tense, string> = {
  simple: "clue-simple",
  continuous: "clue-continuous",
};

/** Renders "I [play] football {every day}." with the verb coloured and the time expression underlined. */
export function Sentence({ text, tense, showClue = true }: { text: string; tense: Tense; showClue?: boolean }) {
  return parseSentence(text).map((part, index) => {
    if (part.role === "verb") {
      return (
        <strong key={index} className={`font-bold ${tenseText[tense]}`}>
          {part.text}
        </strong>
      );
    }
    if (part.role === "clue" && showClue) {
      return (
        <span key={index} className={clueStyle[tense]}>
          {part.text}
        </span>
      );
    }
    return <Fragment key={index}>{part.text}</Fragment>;
  });
}

/** Shows words marked *like this* in bold, for talking about a word rather than using it. */
export function Explained({ text }: { text: string }) {
  return text.split(/\*([^*]+)\*/).map((part, index) =>
    index % 2 === 1 ? (
      <b key={index} className="font-bold text-soft">
        {part}
      </b>
    ) : (
      part
    ),
  );
}

const PULSES = 7;

/** The signature of each tense: repeating pulses, or one unbroken beam. */
export function Rhythm({ tense }: { tense: Tense }) {
  return (
    <span className="rhythm" aria-hidden="true">
      <span className="rhythm-rail" />
      {tense === "simple" ? (
        Array.from({ length: PULSES }, (_, index) => (
          <span
            key={index}
            className="pulse-dot"
            style={{ "--i": index, "--at": `${((index + 0.5) / PULSES) * 100}%` } as CSSProperties}
          />
        ))
      ) : (
        <span className="beam inset-x-[22%]" />
      )}
    </span>
  );
}
