import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { CSSProperties, ReactNode } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Orbits } from "@/components/brand/orbits";
import { Parallax } from "@/components/brand/parallax";
import { HorizonLink } from "@/components/experience/horizon";

const step = (value: number) => ({ "--step": value }) as CSSProperties;

const facts: readonly { title: string; label: string; visual: ReactNode }[] = [
  { title: "10 MINUTES", label: "Lesson Duration", visual: <TenMinuteDial /> },
  { title: "INTERACTIVE", label: "Classroom Experience", visual: <Conversation /> },
  { title: "5 QUESTIONS", label: "Final Challenge", visual: <FiveLights /> },
];

export function Hero({ originalLogo }: { originalLogo: boolean }) {
  return (
    <section
      id="home"
      data-nav="home"
      tabIndex={-1}
      className="lit-hero relative isolate flex min-h-svh flex-col overflow-hidden pb-8 lg:pb-10"
    >
      <div className="aurora" aria-hidden="true" />

      <div className="shell grid flex-1 items-center gap-y-4 pt-[4.5rem] max-lg:side:pt-24 side:grid-cols-[minmax(0,1fr)_minmax(0,1.14fr)]">
        <Parallax className="relative side:order-2">
          <div className="pointer-events-none absolute top-[34.6%] left-1/2 w-[300%] -translate-x-1/2 -translate-y-1/2">
            <Orbits id="hero" className="drift-far" />
          </div>
          <div className="drift-near relative -mx-[14%] sm:mx-auto sm:max-w-[40rem] side:-mr-[13%] side:-ml-[9%] side:max-w-none">
            <BrandLogo original={originalLogo} priority sizes="(min-width: 64rem) 62vw, 128vw" className="ignite" />
          </div>
        </Parallax>

        <div className="relative text-center side:text-left">
          <h1
            className="rise text-[clamp(2.5rem,13.2vw,4.5rem)] leading-none font-extrabold tracking-[-0.045em] max-lg:side:text-5xl lg:text-[clamp(3.75rem,6.1vw,6.25rem)]"
            style={step(1)}
          >
            English, <br />
            Reimagined.
          </h1>
          <p className="rise lead mx-auto mt-5 max-w-[34rem] side:mx-0 side:mt-7" style={step(3)}>
            Welcome to a new way of learning English. Explore grammar, challenge yourself and discover the power of communication.
          </p>
          <div className="rise mt-8 side:mt-10" style={step(5)}>
            <HorizonLink to="introduction" className="light-button w-full px-8 text-[1.0625rem] tracking-[0.03em] sm:w-auto">
              START LEARNING
              <ArrowRightIcon size={20} weight="bold" aria-hidden="true" />
            </HorizonLink>
          </div>
        </div>
      </div>

      <ul className="shell relative mt-10 grid gap-3 sm:grid-cols-3 lg:gap-5">
        {facts.map((fact, index) => (
          <li
            key={fact.title}
            style={step(6 + index)}
            className="rise glass flex items-center gap-4 rounded-3xl px-5 py-4 sm:flex-col sm:items-start sm:py-5 lg:flex-row lg:items-center lg:gap-5 lg:px-6"
          >
            {fact.visual}
            <p className="leading-tight">
              <strong className="block text-lg font-bold tracking-[-0.01em] lg:text-xl">{fact.title}</strong>
              <span className="mt-1 block text-[0.9375rem] text-silver">{fact.label}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Ten of sixty minutes. */
function TenMinuteDial() {
  return (
    <svg viewBox="0 0 48 48" fill="none" strokeLinecap="round" aria-hidden="true" className="size-12 shrink-0">
      <circle cx="24" cy="24" r="20" className="stroke-silver/30" strokeWidth="3" />
      <circle
        cx="24"
        cy="24"
        r="20"
        pathLength="60"
        strokeDasharray="10 50"
        transform="rotate(-90 24 24)"
        className="stroke-soft"
        strokeWidth="4"
      />
      <path d="M24 13v11l8.4-4.9" className="stroke-soft" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

/** Two people talking. */
function Conversation() {
  return (
    <svg viewBox="0 0 48 48" fill="none" strokeLinejoin="round" aria-hidden="true" className="size-12 shrink-0">
      <path
        d="M35 18.5h3.5A5.5 5.5 0 0 1 44 24v8a5.5 5.5 0 0 1-5.5 5.5H38V43l-6.5-5.5H22a5.5 5.5 0 0 1-5.5-5.5v-.5"
        className="stroke-silver/70"
        strokeWidth="2.75"
        strokeLinecap="round"
      />
      <path
        d="M9.5 6.5h19A5.5 5.5 0 0 1 34 12v8.5a5.5 5.5 0 0 1-5.5 5.5H17l-6.5 5.5V26h-1A5.5 5.5 0 0 1 4 20.500V12a5.500 5.500 0 0 1 5.500-5.500Z"
        className="fill-soft"
      />
    </svg>
  );
}

/** One light for every question in the final challenge. */
function FiveLights() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-12 shrink-0 fill-soft">
      {[0.28, 0.42, 0.58, 0.78, 1].map((opacity, index) => (
        <rect key={opacity} x={2 + index * 9.5} y={30 - index * 5} width="6" height={12 + index * 5} rx="3" opacity={opacity} />
      ))}
    </svg>
  );
}
