"use client";

import { SpeakerHighIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";

/** British English first, then any English voice the device has. */
function findVoice(): SpeechSynthesisVoice | undefined {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return undefined;
  const english = window.speechSynthesis.getVoices().filter((voice) => /^en\b/i.test(voice.lang));
  return english.find((voice) => /^en[-_]GB$/i.test(voice.lang)) ?? english[0];
}

function subscribeToVoices(onChange: () => void) {
  if (!("speechSynthesis" in window)) return () => {};
  window.speechSynthesis.addEventListener("voiceschanged", onChange);
  return () => window.speechSynthesis.removeEventListener("voiceschanged", onChange);
}

/** Reads a sentence aloud with the device's own voice. Hidden when there is no English voice to use. */
export function ListenButton({ sentence }: { sentence: string }) {
  const hasVoice = useSyncExternalStore(
    subscribeToVoices,
    () => findVoice() !== undefined,
    () => false,
  );
  const [speaking, setSpeaking] = useState(false);
  const current = useRef<SpeechSynthesisUtterance | null>(null);

  // Stop talking if the sentence leaves the screen.
  useEffect(
    () => () => {
      if (current.current) window.speechSynthesis.cancel();
    },
    [],
  );

  if (!hasVoice) return null;

  const start = () => {
    const voice = findVoice();
    const utterance = new SpeechSynthesisUtterance(sentence);
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang ?? "en-GB";
    utterance.rate = 0.9;

    // Cancelled speech reports back late, so only the latest utterance may reset the button.
    const finish = () => {
      if (current.current !== utterance) return;
      current.current = null;
      setSpeaking(false);
    };
    utterance.onend = finish;
    utterance.onerror = finish;

    window.speechSynthesis.cancel();
    current.current = utterance;
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const stop = () => {
    current.current = null;
    setSpeaking(false);
    window.speechSynthesis.cancel();
  };

  return (
    <button
      type="button"
      onClick={speaking ? stop : start}
      aria-label={speaking ? "Stop" : `Listen: ${sentence}`}
      className="grid size-10 shrink-0 place-items-center rounded-full bg-soft/12 text-soft transition-colors hover:bg-soft hover:text-midnight"
    >
      {speaking ? (
        <span className="voice !h-4" aria-hidden="true">
          {[1, 0, 2].map((order, bar) => (
            <i key={bar} style={{ "--i": order } as CSSProperties} />
          ))}
        </span>
      ) : (
        <SpeakerHighIcon size={20} weight="fill" aria-hidden="true" />
      )}
    </button>
  );
}
