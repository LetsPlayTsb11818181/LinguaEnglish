import { Rhythm, Sentence, tenseText } from "@/components/lesson/tense";
import { parseSentence, tenseGuides, type TenseGuide } from "@/lib/lesson";

export function Comparison() {
  const [simple, continuous] = tenseGuides;

  return (
    <section className="relative isolate overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden grid-cols-2 lg:grid">
        <div className="split-half" data-tense="simple" />
        <div className="split-half" data-tense="continuous" />
      </div>
      <div aria-hidden="true" className="seam absolute inset-y-0 left-1/2 hidden lg:block" />

      <h2 className="relative mx-auto grid max-w-[84rem] items-center gap-y-4 px-6 text-[12vw] leading-[0.92] font-extrabold tracking-[-0.03em] sm:text-[5rem] lg:grid-cols-2 lg:px-0 lg:text-[clamp(3.25rem,5.4vw,5.125rem)]">
        <span className="lg:pr-16 lg:pl-12">
          {simple.title[0]} <br />
          {simple.title[1]}
        </span>
        <span className="flex items-center gap-4 text-3xl tracking-[-0.03em] text-silver lg:absolute lg:top-1/2 lg:left-1/2 lg:size-[4.5rem] lg:-translate-1/2 lg:justify-center lg:rounded-full lg:bg-[#171d45] lg:text-[1.625rem] lg:text-soft lg:shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_0_0_1px_rgb(200_210_255/0.3),0_0_3.5rem_rgb(110_120_255/0.55)]">
          vs
        </span>
        <span className="lg:pr-12 lg:pl-16">
          {continuous.title[0]} <br />
          {continuous.title[1]}
        </span>
      </h2>

      <div className="mx-auto mt-12 grid max-w-[84rem] gap-5 lg:mt-16 lg:grid-cols-2 lg:grid-rows-[repeat(5,auto)] lg:gap-x-0 lg:gap-y-14">
        {tenseGuides.map((guide) => (
          <TenseColumn key={guide.tense} guide={guide} />
        ))}
      </div>
    </section>
  );
}

/** One half of the split screen. Rows line up across both halves on desktop. */
function TenseColumn({ guide }: { guide: TenseGuide }) {
  const { tense } = guide;

  return (
    <article
      data-tense={tense}
      className="split-half mx-4 grid gap-y-10 rounded-[2rem] px-6 py-9 sm:mx-6 sm:px-10 sm:py-12 lg:row-span-5 lg:mx-0 lg:grid-rows-subgrid lg:gap-y-[normal] lg:rounded-none lg:bg-none lg:py-0 lg:first:pr-16 lg:first:pl-12 lg:last:pr-12 lg:last:pl-16"
    >
      <div>
        <h3 className="mb-7 text-[1.75rem] leading-none font-extrabold tracking-[-0.03em] lg:sr-only">{guide.name}</h3>
        <Rhythm tense={tense} />
        <p className={`mt-3 text-lg font-semibold ${tenseText[tense]}`}>{guide.rhythm}</p>
      </div>

      <p className="text-[1.375rem] leading-[1.4] font-medium text-pretty text-silver lg:text-[1.625rem]">
        {parseSentence(guide.explanation).map((part) =>
          part.role ? (
            <strong key={part.text} className="font-semibold text-soft">
              {part.text}
            </strong>
          ) : (
            part.text
          ),
        )}
      </p>

      <div>
        <h4 className="font-semibold text-silver">Formula</h4>
        <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-3 text-xl font-bold tracking-[-0.01em] lg:text-[1.375rem]">
          {guide.formula.map(({ text, accent }, index) => (
            <span key={text} className="flex items-center gap-3">
              {index > 0 && <span className="font-medium text-silver">+</span>}
              <span className={`glass rounded-2xl px-4 py-3 lg:px-5 ${accent ? tenseText[tense] : ""}`}>{text}</span>
            </span>
          ))}
          {guide.formulaNote && <span className="text-lg font-medium tracking-normal text-silver">{guide.formulaNote}</span>}
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-silver">Examples</h4>
        <ul className="mt-2 divide-y divide-silver/14">
          {guide.examples.map((example) => (
            <li key={example} className="py-3.5 text-[1.3125rem] leading-snug font-medium lg:text-2xl">
              <Sentence text={example} tense={tense} />
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-silver">Time expressions</h4>
        <ul
          className={`mt-4 flex flex-wrap gap-x-7 gap-y-5 lg:grid lg:justify-start lg:gap-x-12 ${tense === "simple" ? "lg:grid-cols-[repeat(3,max-content)]" : "lg:grid-cols-[repeat(2,max-content)]"}`}
        >
          {guide.signals.map(({ word, strength }) => (
            <li key={word} className="justify-self-start text-xl font-bold tracking-[-0.01em] lg:text-[1.375rem]">
              {word}
              <SignalTrack strength={strength} />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** Dots show how often a habit happens. A solid bar means it is in progress. */
function SignalTrack({ strength }: { strength?: number }) {
  if (strength === undefined) {
    return <span aria-hidden="true" className="mt-2 block h-1 rounded-full bg-royal shadow-[0_0_0.875rem_rgb(118_87_245/0.9)]" />;
  }
  return (
    <span aria-hidden="true" className="mt-2 flex h-1 items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((dot) => (
        <span
          key={dot}
          className={`size-1.5 rounded-full ${dot <= strength ? "bg-electric shadow-[0_0_0.625rem_rgb(52_120_255/0.95)]" : "bg-silver/28"}`}
        />
      ))}
    </span>
  );
}
