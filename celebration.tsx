"use client";

import { useEffect, useRef } from "react";

/** Three waves of light in brand colours: blue, purple, then white. */
const WAVES = [
  { at: 0, count: 64, reach: 0.62, colours: ["52 120 255", "143 186 255"] },
  { at: 420, count: 64, reach: 0.78, colours: ["118 87 245", "185 168 255"] },
  { at: 900, count: 46, reach: 0.94, colours: ["245 247 255", "205 214 251"] },
] as const;

/** Long enough for the results to settle and the score ring to fill most of the way. */
const START_DELAY = 750;

type Streak = { start: number; life: number; angle: number; reach: number; width: number; colour: string; fall: number };
type Mote = { start: number; life: number; x: number; y: number; sway: number; size: number; colour: string };

const between = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)];
const easeOut = (t: number) => 1 - (1 - t) ** 4;

/** Plays the burst once and returns a function that stops it. */
function play(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, origin: HTMLElement) {
  const source = origin.getBoundingClientRect();
  const box = canvas.getBoundingClientRect();
  const density = Math.min(window.devicePixelRatio, 2);
  canvas.width = Math.round(box.width * density);
  canvas.height = Math.round(box.height * density);
  context.scale(density, density);
  context.lineCap = "round";
  context.globalCompositeOperation = "lighter";

  const centreX = source.left - box.left + source.width / 2;
  const centreY = source.top - box.top + source.height / 2;
  const radius = source.width / 2;
  const span = Math.min(Math.max(box.width, 640), 1300) * 0.6;

  const streaks: Streak[] = WAVES.flatMap((wave) =>
    Array.from({ length: wave.count }, (_, index) => ({
      start: wave.at + between(0, 140),
      life: between(1500, 2700),
      angle: ((index + between(-0.4, 0.4)) / wave.count) * Math.PI * 2,
      reach: span * wave.reach * between(0.45, 1),
      width: between(1.2, 3.4),
      colour: pick(wave.colours),
      fall: between(30, 120),
    })),
  );

  const motes: Mote[] = Array.from({ length: 54 }, () => {
    const angle = between(0, Math.PI * 2);
    const distance = span * between(0.25, 0.95);
    return {
      start: between(700, 2300),
      life: between(2200, 3600),
      x: centreX + Math.cos(angle) * distance,
      y: centreY + Math.sin(angle) * distance * 0.7,
      sway: between(-26, 26),
      size: between(1, 2.6),
      colour: pick(["143 186 255", "185 168 255", "245 247 255"]),
    };
  });

  const end = Math.max(...streaks.map((s) => s.start + s.life), ...motes.map((m) => m.start + m.life));
  let frame = 0;
  let began: number | null = null;

  const draw = (now: number) => {
    began ??= now;
    const time = now - began;
    context.clearRect(0, 0, box.width, box.height);

    for (const wave of WAVES) {
      const t = (time - wave.at) / 1700;
      if (t <= 0 || t >= 1) continue;
      context.strokeStyle = `rgb(${wave.colours[1]} / ${(0.55 * (1 - t) ** 2).toFixed(3)})`;
      context.lineWidth = 1 + 7 * (1 - t) ** 2;
      context.beginPath();
      context.arc(centreX, centreY, radius + easeOut(t) * span * wave.reach * 0.75, 0, Math.PI * 2);
      context.stroke();
    }

    for (const streak of streaks) {
      const t = (time - streak.start) / streak.life;
      if (t <= 0 || t >= 1) continue;
      const head = radius + easeOut(t) * streak.reach;
      const tail = radius + easeOut(Math.max(0, t - 0.09)) * streak.reach;
      const drop = streak.fall * t * t;
      const cos = Math.cos(streak.angle);
      const sin = Math.sin(streak.angle);
      context.strokeStyle = `rgb(${streak.colour} / ${((1 - t) ** 1.3).toFixed(3)})`;
      context.lineWidth = streak.width * (1 - t * 0.6);
      context.beginPath();
      context.moveTo(centreX + cos * tail, centreY + sin * tail + drop);
      context.lineTo(centreX + cos * head, centreY + sin * head + drop);
      context.stroke();
    }

    for (const mote of motes) {
      const t = (time - mote.start) / mote.life;
      if (t <= 0 || t >= 1) continue;
      const twinkle = 0.55 + 0.45 * Math.sin(t * 22 + mote.sway);
      context.fillStyle = `rgb(${mote.colour} / ${(Math.sin(t * Math.PI) * twinkle).toFixed(3)})`;
      context.beginPath();
      context.arc(mote.x + Math.sin(t * 3) * mote.sway, mote.y + t * 80, mote.size, 0, Math.PI * 2);
      context.fill();
    }

    if (time < end) frame = requestAnimationFrame(draw);
    else context.clearRect(0, 0, box.width, box.height);
  };

  frame = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(frame);
}

/** A burst of light from the score ring, for a perfect 5 out of 5. It plays behind the results. */
export function Celebration({ origin }: { origin: HTMLElement }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let stop = () => {};
    const timer = window.setTimeout(() => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (canvas && context) stop = play(canvas, context, origin);
    }, START_DELAY);

    return () => {
      window.clearTimeout(timer);
      stop();
    };
  }, [origin]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 size-full" />;
}
