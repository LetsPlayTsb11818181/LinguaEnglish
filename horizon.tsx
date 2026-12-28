"use client";

import { MotionConfig } from "motion/react-sync";
import { createContext, useCallback, useContext, useRef, type MouseEvent, type ReactNode } from "react";

type Travel = (sectionId: string) => Promise<void>;

const HorizonContext = createContext<Travel>(async () => {});

const CLOSE: KeyframeAnimationOptions = { duration: 620, easing: "cubic-bezier(0.7, 0, 0.2, 1)", fill: "both" };
const OPEN: KeyframeAnimationOptions = { duration: 950, easing: "cubic-bezier(0.3, 0.9, 0.2, 1)", fill: "both" };

const twoFrames = () => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

function goTo(section: HTMLElement) {
  section.scrollIntoView({ behavior: "instant", block: "start" });
  section.focus({ preventScroll: true });
  window.history.replaceState(null, "", `#${section.id}`);
}

/**
 * Moves between the welcome page and the lesson with a horizon: two halves of
 * light meet in the middle of the screen, then open onto the next section.
 */
export function HorizonProvider({ children }: { children: ReactNode }) {
  const skyRef = useRef<HTMLDivElement>(null);
  const seaRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const travelling = useRef(false);

  const travel = useCallback<Travel>(async (sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section || travelling.current) return;

    const sky = skyRef.current;
    const sea = seaRef.current;
    const line = lineRef.current;
    if (!sky || !sea || !line || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      goTo(section);
      return;
    }

    travelling.current = true;
    try {
      line.animate(
        [
          { opacity: 0, transform: "scaleX(0)" },
          { opacity: 1, transform: "scaleX(1)" },
        ],
        CLOSE,
      );
      await Promise.all([
        sky.animate([{ transform: "translateY(-101%)" }, { transform: "translateY(0)" }], CLOSE).finished,
        sea.animate([{ transform: "translateY(101%)" }, { transform: "translateY(0)" }], CLOSE).finished,
      ]);

      goTo(section);
      await twoFrames();

      line.animate([{ opacity: 1 }, { opacity: 0 }], { ...OPEN, duration: 520 });
      await Promise.all([
        sky.animate([{ transform: "translateY(0)" }, { transform: "translateY(-101%)" }], OPEN).finished,
        sea.animate([{ transform: "translateY(0)" }, { transform: "translateY(101%)" }], OPEN).finished,
      ]);
    } finally {
      travelling.current = false;
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <HorizonContext value={travel}>{children}</HorizonContext>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
        <div ref={skyRef} className="horizon-sky" />
        <div ref={seaRef} className="horizon-sea" />
        <div ref={lineRef} className="horizon-line" />
      </div>
    </MotionConfig>
  );
}

/** A link that crosses the horizon. Without JavaScript it is still an ordinary anchor. */
export function HorizonLink({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  const travel = useContext(HorizonContext);

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    void travel(to);
  };

  return (
    <a href={`#${to}`} onClick={onClick} className={className}>
      {children}
    </a>
  );
}
