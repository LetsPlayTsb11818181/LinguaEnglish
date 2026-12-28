import { Rhythm, Sentence, clueStyle, tenseText } from "@/components/lesson/tense";
import { recapCards, recapDiagram } from "@/lib/lesson";

const cardVisuals = [
  <Rhythm key="simple" tense="simple" />,
  <Rhythm key="continuous" tense="continuous" />,
  <p key="clues" className="flex h-6 items-center justify-around text-lg font-bold" aria-hidden="true">
    <span className={`${clueStyle.simple} ${tenseText.simple}`}>every day</span>
    <span className={`${clueStyle.continuous} ${tenseText.continuous}`}>right now</span>
  </p>,
];

export function Recap() {
  return (
    <section id="recap" data-nav="recap" tabIndex={-1} className="lit-recap py-28 lg:py-40">
      <div className="shell">
        <h2 className="caps-title">WHAT HAVE WE LEARNED?</h2>

        <ol className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-6">
          {recapCards.map(({ number, title, text }, index) => (
            <li key={number} className="glass flex flex-col rounded-[2rem] p-7 lg:p-9">
              <span className="text-[3.25rem] leading-none font-extrabold tracking-[-0.04em] text-soft/90 lg:text-[4rem]">
                {number}
              </span>
              <div className="mt-7 mb-8 lg:mt-9">{cardVisuals[index]}</div>
              <h3 className="text-xl leading-tight font-extrabold tracking-[-0.015em] lg:text-[1.375rem]">{title}</h3>
              <p className="mt-2.5 text-lg leading-snug text-pretty text-silver">{text}</p>
            </li>
          ))}
        </ol>

        <Prism />
      </div>
    </section>
  );
}

/** One question goes in, two tenses come out. */
function Prism() {
  return (
    <div className="mt-16 grid lg:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <div className="relative h-[21rem] lg:h-auto">
        <p className="absolute inset-x-0 top-0 text-center text-2xl leading-tight font-extrabold tracking-[-0.025em] lg:top-auto lg:right-auto lg:bottom-[calc(50%+1.75rem)] lg:w-[13rem] lg:text-left lg:text-[1.75rem]">
          Look for the time expression
        </p>
        <div aria-hidden="true" className="absolute inset-x-0 top-12 bottom-0 lg:top-0">
          <span className="prism-in" />
          <span className="prism-glow-simple">
            <span className="prism-out" data-tense="simple" />
          </span>
          <span className="prism-glow-continuous">
            <span className="prism-out" data-tense="continuous" />
          </span>
          <svg viewBox="-104 -96 208 184" fill="none" className="prism-body">
            <defs>
              <linearGradient id="prism-face" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#DFE6FF" stopOpacity="0.34" />
                <stop offset="0.5" stopColor="#5B6CC8" stopOpacity="0.22" />
                <stop offset="1" stopColor="#8A78FF" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="prism-blue" x1="0" x2="1">
                <stop offset="0" stopColor="#fff" />
                <stop offset="1" stopColor="#4C8AFF" />
              </linearGradient>
              <linearGradient id="prism-purple" x1="0" x2="1">
                <stop offset="0" stopColor="#fff" />
                <stop offset="1" stopColor="#8A6CFF" />
              </linearGradient>
            </defs>
            <path d="M0-90 98 80H-98Z" fill="#0B1230" stroke="#0B1230" strokeWidth="6" strokeLinejoin="round" />
            <path d="M-49-3 45-12 49-3-49 3Z" fill="url(#prism-blue)" />
            <path d="M-49-3 49-3 54 7-49 3Z" fill="url(#prism-purple)" />
            <path d="M0-90 98 80H-98Z" fill="url(#prism-face)" stroke="#E4E9FF" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M0-78-84 70" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-5">
        {recapDiagram.map(({ tense, title, signals, forms }) => (
          <article key={tense} data-tense={tense} className="prism-panel rounded-3xl p-4 sm:p-7 lg:px-9 lg:py-8">
            <h3 className="text-[1.0625rem] leading-tight font-extrabold tracking-[-0.015em] sm:text-2xl">{title}</h3>
            <p className={`mt-2 leading-snug font-semibold sm:text-lg ${tenseText[tense]}`}>{signals}</p>
            <dl className="mt-4 grid gap-3 border-t border-soft/14 pt-4 sm:gap-2">
              {forms.map(({ sign, label, sentence }) => (
                <div
                  key={label}
                  className="grid grid-cols-[1.125rem_minmax(0,1fr)] gap-x-1.5 leading-snug sm:grid-cols-[1.75rem_minmax(0,1fr)] sm:text-xl"
                >
                  <dt className="font-bold text-silver">
                    <span aria-hidden="true">{sign}</span>
                    <span className="sr-only">{label}</span>
                  </dt>
                  <dd className="font-medium">
                    <Sentence text={sentence} tense={tense} />
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}
