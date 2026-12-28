"use client";

import { AnimatePresence, motion } from "motion/react-sync";
import { useState, type CSSProperties } from "react";
import { ListenButton } from "@/components/lesson/listen-button";
import { Explained, Sentence } from "@/components/lesson/tense";
import { plainSentence, warmUpQuestions, type Tense, type WarmUpQuestion } from "@/lib/lesson";

const bubble: Record<Tense, string> = {
  simple: "bg-electric/22 shadow-[inset_0_0_0_1px_rgb(108_160_255/0.5)]",
  continuous: "bg-royal/30 shadow-[inset_0_0_0_1px_rgb(160_140_255/0.5)]",
};

export function WarmUp() {
  const [revealed, setRevealed] = useState<readonly string[]>([]);

  const toggle = (question: string) =>
    setRevealed((current) => (current.includes(question) ? current.filter((item) => item !== question) : [...current, question]));

  return (
    <section id="introduction" data-nav="introduction" tabIndex={-1} className="lit-warmup py-28 lg:py-36">
      <div className="shell">
        <header>
          <h2 className="caps-title">LET’S GET STARTED</h2>
          <p className="lead mt-5">Before we begin, let’s see what you already know.</p>
        </header>

        <ol className="mt-14 grid gap-14 lg:mt-16 lg:gap-0">
          {warmUpQuestions.map((item, index) => (
            <Exchange
              key={item.question}
              item={item}
              number={index + 1}
              open={revealed.includes(item.question)}
              onToggle={() => toggle(item.question)}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

type ExchangeProps = { item: WarmUpQuestion; number: number; open: boolean; onToggle: () => void };

/** One turn of a conversation: the question on the left, the class replies on the right. */
function Exchange({ item, number, open, onToggle }: ExchangeProps) {
  return (
    <li className="grid gap-4 lg:grid-cols-12 lg:gap-6">
      <p className="glass mr-6 flex gap-4 self-start rounded-[2rem] rounded-bl-md p-6 text-[clamp(1.5rem,2.9vw,2.5rem)] leading-[1.18] font-bold tracking-[-0.025em] sm:gap-6 sm:p-8 lg:col-span-7 lg:mr-0 lg:p-10">
        <span className="w-[0.65em] shrink-0 text-silver/65">{number}</span>
        <span>
          <Sentence text={item.question} tense={item.tense} showClue={open} />
        </span>
      </p>

      <div className="ml-6 min-h-[13.5rem] lg:col-span-5 lg:mt-16 lg:ml-0">
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.div
              key="answers"
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="grid justify-items-end gap-3"
            >
              {item.answers.map((answer, index) => (
                <motion.div
                  key={answer}
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26, delay: index * 0.14 }}
                  className={`flex origin-bottom-right items-center gap-3 rounded-3xl rounded-br-md px-5 py-3.5 text-[1.1875rem] leading-snug font-medium lg:text-[1.3125rem] ${bubble[item.tense]}`}
                >
                  <span className="px-1">
                    <Sentence text={answer} tense={item.tense} />
                  </span>
                  <ListenButton sentence={plainSentence(answer)} />
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-1 flex w-full items-center justify-between gap-5"
              >
                <p className="leading-snug text-silver">
                  <Explained text={item.notice} />
                </p>
                <button type="button" onClick={onToggle} className="quiet-button min-h-11 shrink-0 text-[0.9375rem]">
                  Hide answers
                </button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="rounded-3xl rounded-br-md border-2 border-dashed border-silver/30 p-6 lg:p-7"
            >
              <p className="flex items-center gap-3 text-xl font-bold">
                <span className="voice" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((bar) => (
                    <i key={bar} style={{ "--i": [2, 0, 3, 1, 4][bar] } as CSSProperties} />
                  ))}
                </span>
                Your turn to speak
              </p>
              <p className="mt-2 text-silver">
                Start with: <span className="font-medium text-soft">{item.starter}</span>
              </p>
              <button type="button" onClick={onToggle} className="quiet-button mt-5">
                Show suggested answers
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}
