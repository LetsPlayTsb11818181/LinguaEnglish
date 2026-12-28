"use client";

import { ArrowCounterClockwiseIcon, ArrowRightIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react-sync";
import { useRef } from "react";
import { AnswerOptions, Feedback, QuestionSentence, ReviewList } from "@/components/exercise/question-parts";
import { useAnswerKeys, useQuestionRun, type QuestionRun } from "@/components/exercise/use-question-run";
import { practiceQuestions } from "@/lib/exercises";

const slide = {
  initial: { opacity: 0, x: 36 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, x: -28, transition: { duration: 0.18 } },
} as const;

export function Practice() {
  const run = useQuestionRun(practiceQuestions);
  const boardRef = useRef<HTMLDivElement>(null);
  useAnswerKeys(boardRef, run, !run.finished);

  return (
    <section id="practice" data-nav="practice" tabIndex={-1} className="lit-practice py-28 lg:py-40">
      <div className="shell grid gap-10 lg:grid-cols-[minmax(0,22.5rem)_minmax(0,1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="caps-title lg:text-[clamp(3rem,4.1vw,3.625rem)]">NOW IT’S YOUR TURN</h2>
          <p className="lead mt-5">
            Choose the correct form to complete each sentence.
            <span className="hidden [@media(hover:hover)_and_(pointer:fine)]:inline"> You can also press A, B or C.</span>
          </p>
          <Scoreboard run={run} />
        </div>

        <div ref={boardRef} className="glass scroll-mt-24 overflow-hidden rounded-[2rem] p-6 sm:p-9 lg:p-12">
          <AnimatePresence mode="wait" initial={false}>
            {run.finished ? (
              <motion.div key={`done-${run.round}`} {...slide}>
                <Summary run={run} />
              </motion.div>
            ) : (
              <motion.div key={`${run.round}-${run.index}`} {...slide} className="flex flex-col lg:min-h-[27.5rem]">
                <p className="font-semibold text-silver">
                  Question {run.index + 1} of {run.total}
                </p>
                <QuestionSentence
                  question={run.question}
                  selected={run.selected}
                  takeFocus={run.index > 0 || run.round > 1}
                  className="mt-5 min-h-[2.5em] text-[clamp(1.75rem,3.5vw,3.125rem)] leading-[1.22] lg:mt-8"
                />
                <AnswerOptions
                  question={run.question}
                  selected={run.selected}
                  onChoose={run.choose}
                  className="mt-8 md:grid-cols-3 lg:mt-10"
                />
                <div className="mt-8 min-h-[9rem] sm:min-h-[6.5rem] lg:mt-auto lg:pt-10">
                  {run.selected !== null && (
                    <Feedback
                      question={run.question}
                      selected={run.selected}
                      nextLabel={run.isLast ? "See my score" : "Next question"}
                      onNext={run.next}
                    />
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Scoreboard({ run }: { run: QuestionRun }) {
  return (
    <div className="mt-8 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-5 lg:mt-12">
      <p className="flex items-baseline gap-2.5 font-semibold whitespace-nowrap text-silver sm:gap-3">
        Score
        <span className="text-5xl leading-none font-extrabold tracking-[-0.04em] text-soft tabular-nums">{run.score}</span>
        <span>out of {run.total}</span>
      </p>

      <button
        type="button"
        onClick={run.restart}
        disabled={run.answers.length === 0}
        className="quiet-button px-4 disabled:pointer-events-none sm:px-5 disabled:opacity-40"
      >
        <ArrowCounterClockwiseIcon size={18} weight="bold" aria-hidden="true" />
        Restart
      </button>

      <ol aria-label="Progress" className="col-span-2 grid grid-cols-5 gap-2">
        {practiceQuestions.map((question, index) => {
          const answer = run.answers[index];
          const state =
            answer === undefined
              ? index === run.index
                ? "current"
                : "to do"
              : answer === question.answer
                ? "correct"
                : "incorrect";
          return (
            <li
              key={question.before + question.after}
              className={`h-2 rounded-full transition-colors duration-500 ${
                {
                  current: "bg-soft/80",
                  "to do": "bg-silver/20",
                  correct: "bg-correct shadow-[0_0_1rem_rgb(79_227_168/0.5)]",
                  incorrect: "bg-incorrect",
                }[state]
              }`}
            >
              <span className="sr-only">
                Question {index + 1}: {state}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Summary({ run }: { run: QuestionRun }) {
  return (
    <>
      <h3 className="text-[clamp(2rem,4vw,3.25rem)] leading-tight font-extrabold tracking-[-0.025em]">
        You got {run.score} out of {run.total}
      </h3>
      <p className="lead mt-3">
        {run.score === run.total
          ? "Every answer is correct. You are ready for the final challenge."
          : "Read the correct sentences aloud, then try again or take the final challenge."}
      </p>
      <div className="mt-8">
        <ReviewList questions={practiceQuestions} answers={run.answers} />
      </div>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <a href="#quiz" className="light-button">
          Go to the final challenge
          <ArrowRightIcon size={20} weight="bold" aria-hidden="true" />
        </a>
        <button type="button" onClick={run.restart} className="quiet-button min-h-14 rounded-2xl px-6">
          Practise again
        </button>
      </div>
    </>
  );
}
