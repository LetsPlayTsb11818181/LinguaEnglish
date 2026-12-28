/** A short arc of the outer orbit, 25 degrees long, drawn at the top of a circle with radius 1240. */
const ARC = "M-268.4-1210.6A1240 1240 0 0 1 268.4-1210.6";

/** The glow is a stack of soft strokes, because blur filters are slow on phones. */
const cometLayers = [
  { width: 40, opacity: 0.09, end: "#7657F5" },
  { width: 24, opacity: 0.16, end: "#7657F5" },
  { width: 13, opacity: 0.34, end: "#9D86FF" },
  { width: 5.5, opacity: 1, end: "#FFFFFF" },
] as const;

/**
 * Extends the ring in the logo out into the page. The dotted orbit is a habit,
 * repeating (Present Simple). The comet on the outer orbit is an action in
 * progress (Present Continuous). Centre it on the globe.
 */
export function Orbits({ id, className = "" }: { id: string; className?: string }) {
  const fade = `${id}-orbit-fade`;
  const tail = `${id}-comet-tail`;

  return (
    <div aria-hidden="true" className={`relative ${className}`}>
      <svg viewBox="-1500 -760 3000 1520" fill="none" className="block h-auto w-full">
        <defs>
          <linearGradient id={fade} gradientUnits="userSpaceOnUse" x1="-1180" x2="1240" y1="0" y2="0">
            <stop offset="0" stopColor="#3478FF" stopOpacity="0" />
            <stop offset="0.3" stopColor="#3478FF" stopOpacity="0.55" />
            <stop offset="0.66" stopColor="#7657F5" stopOpacity="0.6" />
            <stop offset="1" stopColor="#7657F5" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g transform="rotate(-9)" stroke={`url(#${fade})`}>
          <ellipse cy="43" rx="900" ry="427" pathLength="360" strokeWidth="5.5" strokeLinecap="round" strokeDasharray="0 6" />
          <ellipse rx="1240" ry="566" strokeWidth="1.4" opacity="0.8" />
        </g>
      </svg>

      <div className="orbit-plane">
        <svg viewBox="-300 -1280 600 110" fill="none" strokeLinecap="round" className="orbit-comet">
          <defs>
            {cometLayers.map(({ width, end }) => (
              <linearGradient key={width} id={`${tail}-${width}`} gradientUnits="userSpaceOnUse" x1="-268" x2="268" y1="0" y2="0">
                <stop offset="0" stopColor="#7657F5" stopOpacity="0" />
                <stop offset="1" stopColor={end} />
              </linearGradient>
            ))}
          </defs>
          {cometLayers.map(({ width, opacity }) => (
            <path key={width} d={ARC} stroke={`url(#${tail}-${width})`} strokeWidth={width} strokeOpacity={opacity} />
          ))}
        </svg>
      </div>
    </div>
  );
}
