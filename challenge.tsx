"use client";

import { ArrowRightIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react-sync";
import { useEffect, useRef, useState } from "react";
import { Celebration } from "@/components/exercise/celebration";
import { AnswerOptions, Feedback, QuestionSentence, ReviewList } from "@/components/exercise/question-parts";
import { useAnswerKeys, useQuestionRun, type QuestionRun } from "@/components/exercise/use-question-run";
import { CLASS_WINDOW_HOURS, challengeFeedback, challengeQuestions, type ChallengeStats } from "@/lib/exercises";

const REFRESH_EVERY = 8000;

const screen = {
  initial: { opacity: 0, y: 28, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
} as const;

/** Class figures are a bonus. If the connection drops, the student's own result is unaffected. */
async function requestStats(init?: RequestInit): Promise<ChallengeStats | null> {
  try {
    const response = await fetch("/api/challenge", init);
    return response.ok ? ((await response.json()) as ChallengeStats) : null;
  } catch {
    return null;
  }
}

export function Challenge() {
  const run = useQuestionRun(challengeQuestions);
  const [started, setStarted] = useState(false);
  const [stats, setStats] = useState<ChallengeStats | null>(null);
  const [perfectRing, setPerfectRing] = useState<HTMLElement | null>(null);
  const stageRef = useRef<HTMLElement>(null);
  const savedRound = useRef(0);
  useAnswerKeys(stageRef, run, started && !run.finished);

  // While the results are open, keep the class figures live as other students finish.
  useEffect(() => {
    if (!run.finished) return;
    const timer = window.setInterval(async () => {
      if (document.hidden) return;
      const latest = await requestStats();
      if (latest) setStats(latest);
    }, REFRESH_EVERY);
    return () => window.clearInterval(timer);
  }, [run.finished]);

  const showTop = () => {
    const stage = stageRef.current;
    if (stage && Math.abs(stage.getBoundingClientRect().top) > 8) stage.scrollIntoView({ block: "start" });
  };

  const start = () => {
    setStarted(true);
    showTop();
  };

  const next = async () => {
    run.next();
    showTop();
    if (!run.isLast || savedRound.current === run.round) return;

    savedRound.current = run.round;
    const latest = await requestStats({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: run.answers }),
    });
    if (latest) setStats(latest);
  };

  const tryAgain = () => {
    run.restart();
    showTop();
  };

  const view = !started ? "intro" : run.finished ? `results-${run.round}` : `question-${run.round}-${run.index}`;

  return (
    <section
      ref={stageRef}
      id="quiz"
      data-nav="quiz"
      tabIndex={-1}
      className="lit-stage relative isolate flex min-h-svh flex-col overflow-clip pt-[6.5rem] pb-16 lg:pb-20"
    >
      <div className="planet" data-sunk={started} aria-hidden="true" />
      {perfectRing && <Celebration origin={perfectRing} />}

      {started && (
        <div className="shell">
          <div className="flex items-end justify-between gap-6">
            <h2 className="max-w-[16rem] text-lg leading-tight font-extrabold tracking-[-0.01em] text-balance sm:max-w-none">
              THE ULTIMATE GRAMMAR CHALLENGE
            </h2>
            <p className="shrink-0 font-semibold text-silver">
              Score{" "}
              <motion.span
                key={run.score}
                initial={{ scale: 1.6 }}
                animate={{ scale: 1 }}
                className="ml-1 inline-block text-2xl font-extrabold text-soft tabular-nums"
              >
                {run.score}
              </motion.span>
            </p>
          </div>
          <ProgressBeam run={run} />
        </div>
      )}

      <div className="shell flex flex-1 flex-col">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={view} {...screen} className="flex flex-1 flex-col justify-center">
            {!started ? (
              <Intro onStart={start} />
            ) : run.finished ? (
              <Results run={run} stats={stats} onTryAgain={tryAgain} onPerfectRing={setPerfectRing} />
            ) : (
              <div className="mx-auto w-full max-w-[60rem] py-8 text-center">
                <p className="font-semibold text-silver">
                  Question {run.index + 1} of {run.total}
                </p>
                <QuestionSentence
                  question={run.question}
                  selected={run.selected}
                  takeFocus
                  className="mt-4 min-h-[2.4em] text-[clamp(2rem,5vw,4.25rem)] leading-[1.14] sm:min-h-0 lg:mt-6"
                />
                <AnswerOptions
                  question={run.question}
                  selected={run.selected}
                  onChoose={run.choose}
                  className="mt-8 sm:grid-cols-2 lg:mt-14 lg:gap-4"
                />
                <div className="mt-8 min-h-[9rem] sm:min-h-[6.5rem]">
                  {run.selected !== null && (
                    <Feedback
                      question={run.question}
                      selected={run.selected}
                      nextLabel={run.isLast ? "See my results" : "Next question"}
                      onNext={next}
                    />
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="mx-auto max-w-[68rem] text-center">
      <h2 className="text-[clamp(2.75rem,8.4vw,7.25rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-balance">
        THE ULTIMATE GRAMMAR CHALLENGE
      </h2>
      <p className="lead mx-auto mt-7 text-[clamp(1.25rem,1.8vw,1.625rem)] text-balance">
        Think carefully. Choose wisely. Prove your English skills.
      </p>
      <button type="button" onClick={onStart} className="light-button mt-10 px-9 text-lg">
        Start the challenge
        <ArrowRightIcon size={20} weight="bold" aria-hidden="true" />
      </button>
      <p className="mt-6 text-silver">Five questions, four options each. Your first answer counts.</p>
    </div>
  );
}

/** A beam that grows with every answer and passes one light per question. */
function ProgressBeam({ run }: { run: QuestionRun }) {
  const progress = run.answers.length / run.total;

  return (
    <div
      role="progressbar"
      aria-label="Challenge progress"
      aria-valuemin={0}
      aria-valuemax={run.total}
      aria-valuenow={run.answers.length}
      className="relative mt-5 h-5"
    >
      <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-silver/18" />
      <motion.span
        initial={false}
        animate={{ width: `${progress * 100}%` }}
        transition={{ type: "spring", stiffness: 120, damping: 22 }}
        className="absolute top-1/2 left-0 h-1.5 -translate-y-1/2 rounded-full bg-linear-to-r from-electric via-royal to-soft shadow-[0_0_1.5rem_rgb(118_87_245/0.85)]"
      />
      {challengeQuestions.map((question, index) => {
        const answer = run.answers[index];
        const colour = answer === undefined ? "bg-[#3a4260]" : answer === question.answer ? "bg-correct" : "bg-incorrect";
        return (
          <span
            key={question.before + question.after}
            style={{ left: `${((index + 1) / run.total) * 100}%` }}
            className={`absolute top-1/2 size-5 -translate-x-full -translate-y-1/2 rounded-full border-4 border-[#0c1029] transition-colors duration-500 ${colour}`}
          />
        );
      })}
    </div>
  );
}

type ResultsProps = {
  run: QuestionRun;
  stats: ChallengeStats | null;
  onTryAgain: () => void;
  /** Receives the score ring after a 5 out of 5, and null when it leaves the screen. */
  onPerfectRing: (ring: HTMLElement | null) => void;
};

function Results({ run, stats, onTryAgain, onPerfectRing }: ResultsProps) {
  const feedback = challengeFeedback(run.score);
  const percent = Math.round((run.score / run.total) * 100);
  const perfect = run.score === run.total;

  return (
    <div className="grid items-start gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
      <div className="flex flex-col items-center text-center lg:sticky lg:top-28 lg:py-8">
        <div ref={perfect ? onPerfectRing : undefined} className="relative size-56 lg:size-64">
          <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className="size-full -rotate-90 overflow-visible">
            <defs>
              <linearGradient id="score-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#3478FF" />
                <stop offset="0.7" stopColor="#7657F5" />
                <stop offset="1" stopColor="#CDD6FB" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="90" className="stroke-silver/16" strokeWidth="10" />
            {run.score > 0 && (
              <motion.circle
                cx="100"
                cy="100"
                r="90"
                stroke="url(#score-ring)"
                strokeWidth="10"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: run.score / run.total }}
                transition={{ duration: 1.3, delay: 0.15, ease: [0.3, 0, 0.1, 1] }}
                className="drop-shadow-[0_0_0.75rem_rgb(118_87_245/0.8)]"
              />
            )}
          </svg>
          <p className="absolute inset-0 grid place-content-center leading-none">
            <span className="text-[4.75rem] font-extrabold tracking-[-0.05em] tabular-nums">{run.score}</span>
            <span className="mt-1 text-lg font-semibold text-silver">out of {run.total}</span>
            <span className="mt-3 text-2xl font-extrabold tabular-nums">{percent}%</span>
          </p>
        </div>

        <h3 className="mt-9 text-[clamp(2.25rem,4.6vw,3.75rem)] leading-none font-extrabold tracking-[-0.04em]">
          {feedback.title}
        </h3>
        <p className="lead mt-4 max-w-[26rem]">{feedback.text}</p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <button type="button" onClick={onTryAgain} className="light-button tracking-[0.03em]">
            TRY AGAIN
          </button>
          <a href="#recap" className="quiet-button min-h-14 rounded-2xl px-6">
            Go to the final recap
          </a>
        </div>
      </div>

      <div className="glass rounded-[2rem] p-6 sm:p-9">
        <h3 className="mb-6 text-xl font-bold">Your answers</h3>
        <ReviewList questions={challengeQuestions} answers={run.answers} />
        {stats && stats.attempts > 1 && <ClassResults stats={stats} />}
      </div>
    </div>
  );
}

/** How everyone did, question by question, so a teacher can see what to go over again. */
function ClassResults({ stats }: { stats: ChallengeStats }) {
  return (
    <div className="mt-7 rounded-2xl bg-midnight/45 p-5">
      <h4 className="text-lg font-bold">Class results</h4>
      <p className="mt-0.5 leading-snug text-silver">
        {stats.attempts} challenges completed in the last {CLASS_WINDOW_HOURS} hours. Average score: {stats.average.toFixed(1)}{" "}
        out of 5.
      </p>
      <h5 id="class-by-question" className="mt-5 font-semibold">
        Correct answers by question
      </h5>
      <ol aria-labelledby="class-by-question" className="mt-3 grid grid-cols-5 gap-2 text-center sm:gap-3">
        {stats.correctCounts.map((count, index) => {
          const share = Math.round((count / stats.attempts) * 100);
          return (
            <li key={index} className="leading-tight">
              <span aria-hidden="true" className="flex h-14 items-end overflow-hidden rounded-lg bg-silver/12">
                <motion.span
                  initial={{ height: 0 }}
                  animate={{ height: `${share}%` }}
                  transition={{ duration: 0.9, delay: 0.5 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full bg-correct/75"
                />
              </span>
              <span className="mt-2 block text-[0.9375rem] text-silver">
                <span aria-hidden="true">Q{index + 1}</span>
                <span className="sr-only">Question {index + 1}</span>
              </span>
              <span className="block font-bold tabular-nums">
                {share}%<span className="sr-only"> correct</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
