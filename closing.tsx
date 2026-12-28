import type { CSSProperties } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Orbits } from "@/components/brand/orbits";
import { HorizonLink } from "@/components/experience/horizon";
import { tenseText } from "@/components/lesson/tense";
import type { Tense } from "@/lib/lesson";

type LearnedWord = {
  word: string;
  tense: Tense;
  /** Horizontal lane beside the headline on wide screens. */
  wide: string;
  /** Lane below the button on small screens. Words without one stay hidden there. */
  small?: string;
  /** Seconds for one full rise, and how far into it the word starts. */
  time: number;
  offset: number;
  size: string;
  peak: number;
};

/** The words from this lesson, rising into the light: "every word you learn". */
const learnedWords: readonly LearnedWord[] = [
  { word: "always", tense: "simple", wide: "4%", small: "7%", time: 24, offset: 3, size: "1.5rem", peak: 0.75 },
  { word: "right now", tense: "continuous", wide: "10%", small: "29%", time: 29, offset: 17, size: "1.25rem", peak: 0.6 },
  { word: "plays", tense: "simple", wide: "15%", time: 33, offset: 25, size: "1.0625rem", peak: 0.42 },
  { word: "often", tense: "simple", wide: "13.5%", time: 27, offset: 9, size: "1.0625rem", peak: 0.45 },
  { word: "is reading", tense: "continuous", wide: "2.5%", time: 31, offset: 13, size: "1.125rem", peak: 0.5 },
  { word: "every day", tense: "simple", wide: "82%", small: "56%", time: 28, offset: 21, size: "1.375rem", peak: 0.65 },
  { word: "now", tense: "continuous", wide: "91%", small: "82%", time: 23, offset: 6, size: "1.625rem", peak: 0.75 },
  { word: "usually", tense: "simple", wide: "83.5%", time: 32, offset: 12, size: "1.0625rem", peak: 0.45 },
  { word: "at the moment", tense: "continuous", wide: "86%", time: 30, offset: 1, size: "1.125rem", peak: 0.5 },
  { word: "studies", tense: "simple", wide: "93%", time: 34, offset: 24, size: "1.0625rem", peak: 0.4 },
];

export function Closing({ originalLogo }: { originalLogo: boolean }) {
  return (
    <section
      id="complete"
      data-nav="recap"
      tabIndex={-1}
      className="lit-closing relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-28 text-center"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {learnedWords.map(({ word, tense, wide, small, time, offset, size, peak }) => (
          <span
            key={word}
            className={`learned-word font-bold ${tenseText[tense]} ${small ? "" : "max-lg:hidden"}`}
            style={
              {
                "--wide": wide,
                "--small": small,
                "--time": `${time}s`,
                "--wait": `-${offset}s`,
                "--peak": peak,
                fontSize: size,
              } as CSSProperties
            }
          >
            {word}
          </span>
        ))}
      </div>

      <div className="relative w-[min(36rem,116vw)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[34.6%] left-1/2 -z-10 w-[270%] -translate-x-1/2 -translate-y-1/2"
        >
          <Orbits id="closing" />
        </div>
        <BrandLogo original={originalLogo} sizes="(min-width: 36rem) 36rem, 116vw" />
      </div>

      <h2 className="text-[clamp(3.25rem,12.4vw,9.75rem)] leading-[0.92] font-extrabold tracking-[-0.04em]">YOU DID IT!</h2>
      <p className="mt-7 max-w-[34rem] text-[clamp(1.25rem,2vw,1.75rem)] leading-snug font-semibold text-balance">
        Every word you learn brings you closer to fluency.
      </p>
      <p className="lead mt-3">Thank you for learning with LINGUA.</p>
      <HorizonLink to="home" className="light-button mt-10 px-9 tracking-[0.03em]">
        RETURN TO HOME
      </HorizonLink>
    </section>
  );
}
