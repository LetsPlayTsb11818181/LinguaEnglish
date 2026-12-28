"use client";

import { ArrowRightIcon, CheckIcon, XIcon } from "@phosphor-icons/react";
import { motion } from "motion/react-sync";
import { useEffect, useRef } from "react";
import { Explained, clueStyle, tenseText } from "@/components/lesson/tense";
import type { Question } from "@/lib/exercises";
import type { Tense } from "@/lib/lesson";

export const LETTERS = ["A", "B", "C", "D"] as const;

/** Lights up the time expression inside a piece of the sentence. */
function WithClue({ text, clue, tense, lit }: { text: string; clue: string; tense: Tense; lit: boolean }) {
  const at = text.indexOf(clue);
  if (at < 0 || !lit) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className={`${clueStyle[tense]} ${tenseText[tense]}`}>{clue}</span>
      {text.slice(at + clue.length)}
    </>
  );
}

type SentenceProps = {
  question: Question;
  selected: number | null;
  /** Move keyboard and screen reader focus here when a new question appears. */
  takeFocus: boolean;
  className?: string;
};

/**
 * The sentence with its gap. Once answered, the gap is corrected the way a
 * teacher would mark it: the wrong word struck through, the right one beside it.
 */
export function QuestionSentence({ question, selected, takeFocus, className = "" }: SentenceProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const answered = selected !== null;
  const { clue, tense } = question;

  useEffect(() => {
    if (takeFocus) ref.current?.focus({ preventScroll: true });
  }, [takeFocus]);

  return (
    <p ref={ref} tabIndex={-1} className={`font-bold tracking-[-0.025em] text-balance ${className}`}>
      <WithClue text={question.before} clue={clue} tense={tense} lit={answered} />
      {answered ? (
        <>
          {selected !== question.answer && (
            <>
              <s className="text-incorrect decoration-[0.07em]">{question.options[selected]}</s>{" "}
            </>
          )}
          <motion.span
            initial={{ opacity: 0, y: "-0.35em" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="inline-block text-correct"
          >
            {question.options[question.answer]}
          </motion.span>
        </>
      ) : (
        <span className="inline-block w-[2.9em] border-b-[0.09em] border-soft/75">
          <span className="sr-only">blank</span>
          &#8203;
        </span>
      )}
      <WithClue text={question.after} clue={clue} tense={tense} lit={answered} />
    </p>
  );
}

type OptionsProps = {
  question: Question;
  selected: number | null;
  onChoose: (option: number) => void;
  className?: string;
};

export function AnswerOptions({ question, selected, onChoose, className = "" }: OptionsProps) {
  return (
    <div role="group" aria-label="Choose an answer" className={`grid gap-3 ${className}`}>
      {question.options.map((option, index) => {
        const state =
          selected === null ? "open" : index === question.answer ? "correct" : index === selected ? "incorrect" : "rest";
        return (
          <button
            key={option}
            type="button"
            data-state={state}
            aria-disabled={selected !== null}
            onClick={() => onChoose(index)}
            className="answer"
          >
            <span className="answer-key" aria-hidden="true">
              {state === "correct" ? (
                <CheckIcon size={20} weight="bold" />
              ) : state === "incorrect" ? (
                <XIcon size={20} weight="bold" />
              ) : (
                LETTERS[index]
              )}
            </span>
            {option}
            {state === "correct" && <span className="sr-only">, correct answer</span>}
            {state === "incorrect" && <span className="sr-only">, your answer, incorrect</span>}
          </button>
        );
      })}
    </div>
  );
}

type FeedbackProps = { question: Question; selected: number; nextLabel: string; onNext: () => void };

export function Feedback({ question, selected, nextLabel, onNext }: FeedbackProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const correct = selected === question.answer;

  useEffect(() => {
    nextRef.current?.focus({ preventScroll: true });
    boxRef.current?.scrollIntoView({ block: "nearest" });
  }, []);

  return (
    <motion.div
      ref={boxRef}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="flex scroll-mb-6 flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-10"
    >
      <div role="status" className="max-w-[52ch] text-left">
        <p className={`text-xl font-extrabold ${correct ? "text-correct" : "text-incorrect"}`}>
          {correct ? "Correct!" : "Not quite."}
        </p>
        <p className="mt-1 text-lg leading-snug text-pretty">
          <Explained text={correct ? question.explanation : `${question.mistakes[selected]} ${question.explanation}`} />
        </p>
      </div>
      <button ref={nextRef} type="button" onClick={onNext} className="light-button shrink-0">
        {nextLabel}
        <ArrowRightIcon size={20} weight="bold" aria-hidden="true" />
      </button>
    </motion.div>
  );
}

/** Every sentence in its correct form. Mistakes also show the chosen answer and the rule. */
export function ReviewList({ questions, answers }: { questions: readonly Question[]; answers: readonly number[] }) {
  return (
    <ol className="divide-y divide-silver/14 text-left">
      {questions.map((question, index) => {
        const correct = answers[index] === question.answer;
        return (
          <li key={question.before + question.after} className="flex gap-4 py-4 first:pt-0 last:pb-0">
            <span
              className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full ${
                correct ? "bg-correct/18 text-correct" : "bg-incorrect/18 text-incorrect"
              }`}
            >
              {correct ? <CheckIcon size={17} weight="bold" /> : <XIcon size={17} weight="bold" />}
              <span className="sr-only">{correct ? "Correct" : "Incorrect"}</span>
            </span>
            <span className="min-w-0">
              <span className="block text-lg leading-snug font-semibold">
                {question.before}
                <span className="text-correct">{question.options[question.answer]}</span>
                {question.after}
              </span>
              {!correct && (
                <span className="mt-1 block leading-snug text-pretty text-silver">
                  <Explained text={`You chose *${question.options[answers[index]]}*. ${question.explanation}`} />
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
