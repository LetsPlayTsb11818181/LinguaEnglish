/**
 * All teaching content for the lesson lives here, so wording can be changed
 * without touching any component.
 *
 * Sentences use a tiny notation: the verb goes in [brackets] and the time
 * expression in {braces}, e.g. "I [play] football {every day}." In explanations,
 * words being talked about are marked *like this*.
 */

export type Tense = "simple" | "continuous";

export type SentencePart = { text: string; role?: "verb" | "clue" };

export function parseSentence(source: string): SentencePart[] {
  return source
    .split(/(\[[^\]]+\]|\{[^}]+\})/)
    .filter(Boolean)
    .map((chunk) => {
      if (chunk.startsWith("[")) return { text: chunk.slice(1, -1), role: "verb" };
      if (chunk.startsWith("{")) return { text: chunk.slice(1, -1), role: "clue" };
      return { text: chunk };
    });
}

/** The same sentence without its markers, for reading aloud. */
export const plainSentence = (source: string) => source.replace(/[[\]{}]/g, "");

/* ------------------------------------------------------------------ */
/* Introduction                                                        */
/* ------------------------------------------------------------------ */

export type WarmUpQuestion = {
  question: string;
  tense: Tense;
  starter: string;
  answers: readonly string[];
  notice: string;
};

export const warmUpQuestions: readonly WarmUpQuestion[] = [
  {
    question: "What do you {usually} do after school?",
    tense: "simple",
    starter: "After school, I usually …",
    answers: ["I {usually} [meet] my friends.", "I {usually} [do] my homework and [listen] to music."],
    notice: "*Usually* tells us this is a habit.",
  },
  {
    question: "What are you doing {right now}?",
    tense: "continuous",
    starter: "Right now, I am …",
    answers: ["I [am learning] English {right now}.", "I [am listening] to my teacher."],
    notice: "*Right now* tells us the action is in progress.",
  },
  {
    question: "{How often} do you play video games?",
    tense: "simple",
    starter: "I often … / I sometimes … / I never …",
    answers: ["I {often} [play] video games at the weekend.", "I {never} [play] video games in the morning."],
    notice: "*How often* asks about a routine.",
  },
];

/* ------------------------------------------------------------------ */
/* Present Simple vs Present Continuous                                */
/* ------------------------------------------------------------------ */

export type TenseGuide = {
  tense: Tense;
  name: string;
  title: readonly [string, string];
  rhythm: string;
  explanation: string;
  formula: readonly { text: string; accent?: boolean }[];
  formulaNote?: string;
  examples: readonly string[];
  /** `strength` is how often the word means, from 0 (never) to 5 (always). */
  signals: readonly { word: string; strength?: number }[];
};

export const tenseGuides: readonly TenseGuide[] = [
  {
    tense: "simple",
    name: "Present Simple",
    title: ["PRESENT", "SIMPLE"],
    rhythm: "again and again",
    explanation: "We use Present Simple for {habits}, {routines} and {general facts}.",
    formula: [{ text: "Subject" }, { text: "Base Verb", accent: true }],
    formulaNote: "(+ s/es for he, she, it)",
    examples: ["I [play] football {every day}.", "She [studies] English.", "They [live] in Montenegro."],
    signals: [
      { word: "always", strength: 5 },
      { word: "usually", strength: 4 },
      { word: "often", strength: 3 },
      { word: "sometimes", strength: 2 },
      { word: "never", strength: 0 },
      { word: "every day", strength: 5 },
    ],
  },
  {
    tense: "continuous",
    name: "Present Continuous",
    title: ["PRESENT", "CONTINUOUS"],
    rhythm: "in progress now",
    explanation: "We use Present Continuous for actions happening {now} or {around the present moment}.",
    formula: [{ text: "Subject" }, { text: "am / is / are", accent: true }, { text: "Verb-ing", accent: true }],
    examples: ["I [am learning] English {right now}.", "She [is reading] a book.", "They [are playing] football."],
    signals: [{ word: "now" }, { word: "right now" }, { word: "at the moment" }, { word: "currently" }],
  },
];

/* ------------------------------------------------------------------ */
/* Grammar structures                                                  */
/* ------------------------------------------------------------------ */

export type Form = "positive" | "negative" | "question";

export const forms: readonly { id: Form; label: string }[] = [
  { id: "positive", label: "Positive" },
  { id: "negative", label: "Negative" },
  { id: "question", label: "Question" },
];

/**
 * `id` identifies a word across all three forms, which is what lets it glide
 * to its new position. `ending` marks the part that carries the grammar: in
 * Present Simple it physically moves from "plays" to "does".
 */
export type StructureWord = { id: string; stem: string; ending?: string; accent?: boolean; why?: string };

export type Structure = { pattern: string; words: readonly StructureWord[] };

export const structures: Record<Tense, Record<Form, Structure>> = {
  simple: {
    positive: {
      pattern: "Subject + base verb + s",
      words: [
        { id: "subject", stem: "She", why: "The subject. After *he*, *she* and *it*, the verb changes." },
        { id: "verb", stem: "play", ending: "s", why: "The base verb is *play*. After *he*, *she* and *it*, we add *-s*." },
        { id: "object", stem: "football." },
      ],
    },
    negative: {
      pattern: "Subject + does not + base verb",
      words: [
        { id: "subject", stem: "She", why: "The subject stays at the start of the sentence." },
        {
          id: "helper",
          stem: "do",
          ending: "es",
          accent: true,
          why: "The helping verb. The *-s* moves here from *plays*, so *do* becomes *does*.",
        },
        { id: "not", stem: "not", accent: true, why: "*Not* goes after *does*. In everyday English we say *doesn’t*." },
        { id: "verb", stem: "play", why: "The main verb goes back to its base form: *play*, never *plays*." },
        { id: "object", stem: "football." },
      ],
    },
    question: {
      pattern: "Does + subject + base verb?",
      words: [
        { id: "helper", stem: "Do", ending: "es", accent: true, why: "*Does* moves to the front to make a question." },
        { id: "subject", stem: "she", why: "The subject comes after *does*." },
        { id: "verb", stem: "play", why: "Still the base form, because *does* already carries the *-s*." },
        { id: "object", stem: "football?" },
      ],
    },
  },
  continuous: {
    positive: {
      pattern: "Subject + is + verb-ing",
      words: [
        { id: "subject", stem: "She", why: "The subject decides which form of *be* we need: *am*, *is* or *are*." },
        { id: "helper", stem: "is", accent: true, why: "The verb *be*: *I am*, *you are*, *she is*, *they are*." },
        { id: "verb", stem: "play", ending: "ing", why: "Add *-ing* to the base verb to show the action is in progress." },
        { id: "object", stem: "football." },
      ],
    },
    negative: {
      pattern: "Subject + is not + verb-ing",
      words: [
        { id: "subject", stem: "She", why: "The subject stays at the start of the sentence." },
        { id: "helper", stem: "is", accent: true, why: "The verb *be* stays right after the subject." },
        {
          id: "not",
          stem: "not",
          accent: true,
          why: "*Not* goes after *am*, *is* or *are*. In everyday English we say *isn’t*.",
        },
        { id: "verb", stem: "play", ending: "ing", why: "The *-ing* form does not change in the negative." },
        { id: "object", stem: "football." },
      ],
    },
    question: {
      pattern: "Is + subject + verb-ing?",
      words: [
        { id: "helper", stem: "Is", accent: true, why: "Swap the first two words: *She is* becomes *Is she*." },
        { id: "subject", stem: "she", why: "The subject comes after *is*." },
        { id: "verb", stem: "play", ending: "ing", why: "The *-ing* form does not change in a question." },
        { id: "object", stem: "football?" },
      ],
    },
  },
};

export const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

/* ------------------------------------------------------------------ */
/* Final recap                                                         */
/* ------------------------------------------------------------------ */

export const recapCards = [
  { number: "01", title: "PRESENT SIMPLE", text: "Used for habits, routines and general facts." },
  { number: "02", title: "PRESENT CONTINUOUS", text: "Used for actions happening now." },
  { number: "03", title: "REMEMBER THE KEY", text: "Look for time expressions to help identify the correct tense." },
] as const;

export const recapDiagram: readonly {
  tense: Tense;
  title: string;
  signals: string;
  forms: readonly { sign: string; label: string; sentence: string }[];
}[] = [
  {
    tense: "simple",
    title: "PRESENT SIMPLE",
    signals: "always, usually, often, sometimes, never, every day",
    forms: [
      { sign: "+", label: "Positive", sentence: "She [plays] football." },
      { sign: "−", label: "Negative", sentence: "She [does not play] football." },
      { sign: "?", label: "Question", sentence: "[Does] she [play] football?" },
    ],
  },
  {
    tense: "continuous",
    title: "PRESENT CONTINUOUS",
    signals: "now, right now, at the moment, currently",
    forms: [
      { sign: "+", label: "Positive", sentence: "She [is playing] football." },
      { sign: "−", label: "Negative", sentence: "She [is not playing] football." },
      { sign: "?", label: "Question", sentence: "[Is] she [playing] football?" },
    ],
  },
];
