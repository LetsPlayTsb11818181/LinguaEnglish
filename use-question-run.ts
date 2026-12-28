"use client";

import { useEffect, useState, type RefObject } from "react";
import { scoreAnswers, type Question } from "@/lib/exercises";

/** One pass through a set of questions: pick an answer, read the feedback, move on. */
export function useQuestionRun(questions: readonly Question[]) {
  const [round, setRound] = useState(1);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<readonly number[]>([]);
  const [finished, setFinished] = useState(false);

  const isLast = index === questions.length - 1;

  return {
    round,
    index,
    answers,
    finished,
    isLast,
    total: questions.length,
    question: questions[index],
    selected: answers[index] ?? null,
    score: scoreAnswers(questions, answers),
    /** The first choice counts. Later clicks on the same question are ignored. */
    choose: (option: number) => setAnswers((current) => (current.length === index ? [...current, option] : current)),
    next: () => (isLast ? setFinished(true) : setIndex(index + 1)),
    restart: () => {
      setRound((current) => current + 1);
      setIndex(0);
      setAnswers([]);
      setFinished(false);
    },
  };
}

export type QuestionRun = ReturnType<typeof useQuestionRun>;

/**
 * Lets a teacher answer with A, B, C or D from the keyboard. The keys only work while
 * the exercise is on screen and no control outside it has focus.
 */
export function useAnswerKeys(area: RefObject<HTMLElement | null>, run: QuestionRun, enabled: boolean) {
  const { question, selected, choose } = run;

  useEffect(() => {
    if (!enabled || selected !== null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      if (document.querySelector("dialog[open]")) return;

      const option = event.key.length === 1 ? "abcd".indexOf(event.key.toLowerCase()) : -1;
      if (option < 0 || option >= question.options.length) return;

      const board = area.current;
      const focused = document.activeElement ?? document.body;
      if (!board || !(focused.contains(board) || board.contains(focused))) return;

      const box = board.getBoundingClientRect();
      const middle = window.innerHeight / 2;
      if (box.top > middle || box.bottom < middle) return;

      choose(option);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [area, choose, enabled, question, selected]);
}
