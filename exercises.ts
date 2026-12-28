import type { Tense } from "@/lib/lesson";

export type Question = {
  /** The sentence is `before` + the gap + `after`. */
  before: string;
  after: string;
  /** The words in the sentence that give the tense away. */
  clue: string;
  tense: Tense;
  options: readonly string[];
  /** Index of the correct option. */
  answer: number;
  /** Words being talked about are marked *like this* and shown in bold. */
  explanation: string;
  /** Why each wrong option does not fit, by option index. */
  mistakes: Readonly<Record<number, string>>;
};

const NEEDS_BE = "The *-ing* form needs *am*, *is* or *are* in front of it.";

export const practiceQuestions: readonly Question[] = [
  {
    before: "He ",
    after: " to school every day.",
    clue: "every day",
    tense: "simple",
    options: ["go", "goes", "is going"],
    answer: 1,
    explanation: "*Every day* shows a routine, so we use Present Simple: *he goes*.",
    mistakes: { 0: "After *he*, *go* needs *-es*.", 2: "*Is going* describes this moment, not a routine." },
  },
  {
    before: "They ",
    after: " football right now.",
    clue: "right now",
    tense: "continuous",
    options: ["play", "are playing", "plays"],
    answer: 1,
    explanation: "*Right now* shows an action in progress, so we use *are* + verb-ing: *they are playing*.",
    mistakes: { 0: "*Play* describes a habit, not this moment.", 2: "*Plays* is only for *he*, *she* and *it*." },
  },
  {
    before: "My mother ",
    after: " coffee every morning.",
    clue: "every morning",
    tense: "simple",
    options: ["drinks", "is drinking", "drink"],
    answer: 0,
    explanation: "*Every morning* shows a habit, so we use Present Simple: *she drinks*.",
    mistakes: { 1: "*Is drinking* describes this moment, not a habit.", 2: "*My mother* means *she*, so *drink* needs *-s*." },
  },
  {
    before: "I ",
    after: " my homework at the moment.",
    clue: "at the moment",
    tense: "continuous",
    options: ["do", "does", "am doing"],
    answer: 2,
    explanation: "*At the moment* means now, so we use *am* + verb-ing: *I am doing*.",
    mistakes: { 0: "*Do* describes a habit, not this moment.", 1: "*Does* is only for *he*, *she* and *it*." },
  },
  {
    before: "She usually ",
    after: " television in the evening.",
    clue: "usually",
    tense: "simple",
    options: ["watches", "is watching", "watch"],
    answer: 0,
    explanation: "*Usually* shows a routine, so we use Present Simple: *she watches*.",
    mistakes: { 1: "*Is watching* describes this moment, not a routine.", 2: "After *she*, *watch* needs *-es*." },
  },
];

export const challengeQuestions: readonly Question[] = [
  {
    before: "Listen! The baby ",
    after: ".",
    clue: "Listen!",
    tense: "continuous",
    options: ["sleeps", "is sleeping", "sleep", "sleeping"],
    answer: 1,
    explanation: "*Listen!* tells us it is happening now: the baby *is sleeping*.",
    mistakes: {
      0: "*Sleeps* describes a habit, but *Listen!* points to this moment.",
      2: "*Sleep* does not fit one baby, and *Listen!* points to this moment.",
      3: NEEDS_BE,
    },
  },
  {
    before: "We usually ",
    after: " dinner at 7.",
    clue: "usually",
    tense: "simple",
    options: ["have", "are having", "has", "having"],
    answer: 0,
    explanation: "*Usually* shows a routine. After *we*, use the base verb: *we have*.",
    mistakes: {
      1: "*Are having* describes this moment, not a routine.",
      2: "*Has* is only for *he*, *she* and *it*.",
      3: NEEDS_BE,
    },
  },
  {
    before: "Why ",
    after: " you laughing now?",
    clue: "now",
    tense: "continuous",
    options: ["do", "does", "are", "is"],
    answer: 2,
    explanation: "*Now* shows an action in progress. With *you*, we always use *are*: why *are* you laughing?",
    mistakes: {
      0: "*Do* goes with a base verb: why *do* you *laugh*?",
      1: "*Does* goes with *he*, *she* or *it* and a base verb.",
      3: "*Is* goes with *he*, *she* and *it*, not with *you*.",
    },
  },
  {
    before: "Tom ",
    after: " to music every evening.",
    clue: "every evening",
    tense: "simple",
    options: ["listen", "listens", "is listening", "listening"],
    answer: 1,
    explanation: "*Every evening* shows a habit, so we use Present Simple: *he listens*.",
    mistakes: {
      0: "*Tom* means *he*, so *listen* needs *-s*.",
      2: "*Is listening* describes this moment, not a habit.",
      3: NEEDS_BE,
    },
  },
  {
    before: "They ",
    after: " for the bus at the moment.",
    clue: "at the moment",
    tense: "continuous",
    options: ["wait", "waits", "are waiting", "waiting"],
    answer: 2,
    explanation: "*At the moment* means now, so we use *are* + verb-ing: *they are waiting*.",
    mistakes: {
      0: "*Wait* describes a habit, not this moment.",
      1: "*Waits* is only for *he*, *she* and *it*.",
      3: NEEDS_BE,
    },
  },
];

export function scoreAnswers(questions: readonly Question[], answers: readonly number[]): number {
  return answers.reduce((score, answer, index) => score + (questions[index]?.answer === answer ? 1 : 0), 0);
}

/** A complete set of answers: one valid option index for every question. */
export function isCompleteAnswerSet(questions: readonly Question[], value: unknown): value is number[] {
  return (
    Array.isArray(value) &&
    value.length === questions.length &&
    value.every((answer, index) => Number.isInteger(answer) && answer >= 0 && answer < questions[index].options.length)
  );
}

export function challengeFeedback(score: number): { title: string; text: string } {
  if (score === 5) return { title: "Perfect score!", text: "You know exactly when to use each tense." };
  if (score === 4) return { title: "Excellent work!", text: "Look at the one you missed and you have it all." };
  if (score === 3) return { title: "Good progress!", text: "Check the time expressions in the sentences you missed." };
  if (score > 0) return { title: "Keep going!", text: "Read the explanations, then try again." };
  return { title: "Every expert starts here.", text: "Go back to the grammar section, then try again." };
}

/**
 * Class results only look back this far. One lesson never mixes with the last
 * one, and rehearsing the day before does not affect the real class.
 */
export const CLASS_WINDOW_HOURS = 2;

/** How everyone who finished the challenge within the class window did, across all devices. */
export type ChallengeStats = {
  attempts: number;
  average: number;
  /** How many attempts got each question right, in question order. */
  correctCounts: number[];
};
