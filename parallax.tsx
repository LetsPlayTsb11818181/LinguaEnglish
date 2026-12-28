"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Feeds the pointer position to `.drift-near` and `.drift-far` children. Mouse only. */
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const onMove = (event: PointerEvent) => {
      ref.current?.style.setProperty("--px", (event.clientX / window.innerWidth - 0.5).toFixed(3));
      ref.current?.style.setProperty("--py", (event.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
