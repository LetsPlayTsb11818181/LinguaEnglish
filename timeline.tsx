"use client";

import { useState, type CSSProperties } from "react";
import { Sentence, tenseText } from "@/components/lesson/tense";
import { weekdays } from "@/lib/lesson";

const DAY = 1 / weekdays.length;
const STEP = 0.01;

export function Timeline() {
  const [now, setNow] = useState(0.5);
  const today = weekdays[Math.min(weekdays.length - 1, Math.floor(now / DAY))];

  return (
    <section className="lit-timeline pt-12 pb-20 lg:pt-16 lg:pb-24">
      <div className="shell">
        <header className="max-w-3xl">
          <h2 className="caps-title">HABIT OR HAPPENING NOW?</h2>
          <p className="lead mt-5">
            Drag NOW along the week. The habit is true every day. The action in progress only exists around now.
          </p>
        </header>

        <div
          className="week mt-12 grid lg:mt-16 lg:grid-cols-[max-content_minmax(0,1fr)] lg:gap-x-12"
          style={{ "--now": now } as CSSProperties}
        >
          {/* The chart: a week, two tracks and one movable present moment. */}
          <div className="relative lg:col-start-2 lg:row-span-3 lg:row-start-1">
            <ol className="grid grid-cols-7 text-center font-semibold text-silver">
              {weekdays.map((day) => (
                <li
                  key={day}
                  aria-current={day === today ? "date" : undefined}
                  className="transition-colors aria-[current]:text-soft"
                >
                  <span className="lg:hidden" aria-hidden="true">
                    {day.slice(0, 3)}
                  </span>
                  <span className="sr-only lg:not-sr-only">{day}</span>
                </li>
              ))}
            </ol>

            <div className="relative mt-3">
              <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-silver/22" />
              <span
                aria-hidden="true"
                className="absolute top-0 left-[var(--x)] grid h-11 w-[var(--thumb)] -translate-x-1/2 place-items-center rounded-xl bg-linear-to-b from-white to-[#cdd6fb] font-extrabold text-midnight shadow-[0_0_2.5rem_rgb(120_130_255/0.65)]"
              >
                NOW
              </span>
              <input
                type="range"
                min={0}
                max={1}
                step={STEP}
                value={now}
                onChange={(event) => setNow(event.target.valueAsNumber)}
                aria-label="Move now along the week"
                aria-valuetext={today}
                className="now-slider relative"
              />
            </div>

            <div className="relative h-52 lg:h-60">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-[var(--x)] w-0.5 -translate-x-1/2 bg-linear-to-b from-soft via-soft/70 to-soft/0"
              />

              <div className="absolute inset-x-0 top-[27%]" aria-hidden="true">
                <span className="absolute inset-x-0 top-0 h-px bg-silver/18" />
                {weekdays.map((day, index) => (
                  <span
                    key={day}
                    className="pulse-dot !size-5 !-mt-2.5 !-ml-2.5"
                    style={{ "--i": index, "--at": `${(index + 0.5) * DAY * 100}%` } as CSSProperties}
                  />
                ))}
              </div>

              <div className="absolute inset-x-0 top-[73%] h-0 lg:overflow-visible" aria-hidden="true">
                <span className="absolute inset-x-0 top-0 h-px bg-silver/18" />
                <span className="beam left-[var(--x)] !h-20 w-[34%] -translate-x-1/2 [--bar:1rem] lg:w-[26%]" />
              </div>
            </div>
          </div>

          <p className="order-2 mt-2 flex items-center gap-4 text-xl leading-snug font-semibold lg:order-none lg:col-start-1 lg:row-start-2 lg:mt-0 lg:h-[6.75rem] lg:text-[1.375rem]">
            <span
              className="size-3.5 shrink-0 rounded-full bg-simple shadow-[0_0_1rem_rgb(52_120_255/0.95)] lg:hidden"
              aria-hidden="true"
            />
            <span>
              <Sentence text="I [play] football {every day}." tense="simple" />
              <span className={`mt-1 block text-base font-semibold ${tenseText.simple}`}>A repeated habit</span>
            </span>
          </p>
          <p className="order-3 mt-5 flex items-center gap-4 text-xl leading-snug font-semibold lg:order-none lg:col-start-1 lg:row-start-3 lg:mt-0 lg:h-[7.5rem] lg:text-[1.375rem]">
            <span
              className="h-2 w-3.5 shrink-0 rounded-full bg-continuous shadow-[0_0_1rem_rgb(118_87_245/0.95)] lg:hidden"
              aria-hidden="true"
            />
            <span>
              <Sentence text="I [am playing] football {right now}." tense="continuous" />
              <span className={`mt-1 block text-base font-semibold ${tenseText.continuous}`}>An action in progress</span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
