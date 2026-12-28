"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react-sync";
import { useState } from "react";
import { Explained, Rhythm, tenseText } from "@/components/lesson/tense";
import { forms, structures, type Form, type Tense } from "@/lib/lesson";

const glide = { type: "spring", stiffness: 260, damping: 30 } as const;

const tenses: readonly { tense: Tense; name: string }[] = [
  { tense: "simple", name: "Present Simple" },
  { tense: "continuous", name: "Present Continuous" },
];

export function Structures() {
  const [form, setForm] = useState<Form>("positive");

  return (
    <section className="lit-structures pt-24 pb-20 lg:pt-36 lg:pb-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <header>
            <h2 className="caps-title">BUILD THE SENTENCE</h2>
            <p className="lead mt-5">Choose a form and watch every word move into place.</p>
          </header>

          <div role="group" aria-label="Sentence form" className="glass grid shrink-0 grid-cols-3 rounded-2xl p-1.5 lg:mb-1">
            {forms.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={form === id}
                onClick={() => setForm(id)}
                className={`relative isolate min-h-12 rounded-xl px-3 text-[1.0625rem] font-bold transition-colors duration-300 sm:px-7 ${
                  form === id ? "text-midnight" : "text-silver hover:text-soft"
                }`}
              >
                {form === id && (
                  <motion.span
                    layoutId="form-thumb"
                    transition={glide}
                    className="absolute inset-0 -z-10 rounded-xl bg-linear-to-b from-white to-[#cdd6fb] shadow-[0_0_2rem_rgb(110_120_255/0.5)]"
                  />
                )}
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-2">
          {tenses.map(({ tense, name }) => (
            <SentencePanel key={tense} tense={tense} name={name} form={form} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SentencePanel({ tense, name, form }: { tense: Tense; name: string; form: Form }) {
  const [selection, setSelection] = useState<{ form: Form; word: string } | null>(null);
  const { pattern, words } = structures[tense][form];
  const selected = selection?.form === form ? words.find((word) => word.id === selection.word) : undefined;

  return (
    <article className="glass flex flex-col rounded-[2rem] p-6 sm:p-9 lg:p-10">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-6">
        <h3 className={`text-xl font-bold tracking-[-0.01em] ${tenseText[tense]}`}>{name}</h3>
        <Rhythm tense={tense} />
      </div>

      <LayoutGroup id={tense}>
        <p className="mt-8 flex min-h-[2.6em] flex-wrap content-start items-baseline gap-x-[0.3em] gap-y-2 text-[clamp(1.625rem,2.7vw,2.375rem)] leading-tight font-bold tracking-[-0.025em] lg:min-h-0">
          <AnimatePresence mode="popLayout" initial={false}>
            {words.map(({ id, stem, ending, accent, why }) => {
              const label = (
                <>
                  <span className={accent ? tenseText[tense] : undefined}>{stem}</span>
                  {ending && (
                    <motion.span
                      layout="position"
                      layoutId="ending"
                      transition={glide}
                      className={`inline-block ${tenseText[tense]}`}
                    >
                      {ending}
                    </motion.span>
                  )}
                </>
              );
              const shared = {
                layout: "position",
                initial: { opacity: 0, scale: 0.7 },
                animate: { opacity: 1, scale: 1 },
                exit: { opacity: 0, scale: 0.7 },
                transition: glide,
              } as const;

              return why ? (
                <motion.button
                  key={id}
                  {...shared}
                  type="button"
                  aria-label={`${stem}${ending ?? ""}`}
                  aria-pressed={selected?.id === id}
                  onClick={() => setSelection(selected?.id === id ? null : { form, word: id })}
                  className={`inline-flex items-baseline border-b-2 pb-0.5 transition-[border-color,background-color] duration-300 ${
                    selected?.id === id ? "border-soft" : "border-dotted border-silver/45 hover:border-soft"
                  }`}
                >
                  {label}
                </motion.button>
              ) : (
                <motion.span key={id} {...shared} className="inline-block">
                  {label}
                </motion.span>
              );
            })}
          </AnimatePresence>
        </p>
      </LayoutGroup>

      <p className="mt-6 text-lg font-medium text-silver">{pattern}</p>

      <div aria-live="polite" className="mt-6 flex min-h-[7.375rem] items-center rounded-2xl bg-midnight/45 px-5 py-4">
        {selected ? (
          <motion.p
            key={`${form}-${selected.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-lg leading-snug"
          >
            <strong className={`mb-1 block text-xl font-bold ${tenseText[tense]}`}>
              {selected.stem}
              {selected.ending}
            </strong>
            <Explained text={selected.why ?? ""} />
          </motion.p>
        ) : (
          <p className="text-silver">Tap an underlined word to see what it does.</p>
        )}
      </div>
    </article>
  );
}
