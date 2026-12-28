/* eslint-disable @next/next/no-img-element --
   The artwork ships as pre-sized AVIF and WebP with transparent glows. Running it through
   the image optimiser a second time causes visible banding on dark navy. */

const NAME = "LINGUA. Discover English. Master Communication.";
const ORIGINAL = "/brand/lingua-logo.png";
const WIDTH = 1672;
const HEIGHT = 941;

const srcSet = (format: "avif" | "webp") =>
  [720, 1200, 2000].map((width) => `/brand/lingua-logo-${width}.${format} ${width}w`).join(", ");

type BrandLogoProps = {
  /** True when the original image file has been added to public/brand. */
  original: boolean;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * The full lockup, always at its original 1672 x 941 proportions. Both copies load
 * up front, so the closing screen is ready even if the classroom connection drops.
 */
export function BrandLogo({ original, sizes, priority = false, className = "" }: BrandLogoProps) {
  const image = {
    width: WIDTH,
    height: HEIGHT,
    fetchPriority: priority ? "high" : "low",
    decoding: priority ? "sync" : "async",
    draggable: false,
  } as const;

  if (original) {
    return <img {...image} alt={NAME} src={ORIGINAL} className={`logo-mask h-auto w-full select-none ${className}`} />;
  }

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        {...image}
        alt={NAME}
        src="/brand/lingua-logo-1200.webp"
        srcSet={srcSet("webp")}
        sizes={sizes}
        className={`h-auto w-full select-none ${className}`}
      />
    </picture>
  );
}

/** Shows one region of the original file, given in its own pixel coordinates. */
function Crop({ x, y, width, height, className }: { x: number; y: number; width: number; height: number; className: string }) {
  return (
    <span className={`relative block overflow-hidden ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <img
        src={ORIGINAL}
        alt=""
        className="logo-mask absolute max-w-none"
        style={{ width: `${(WIDTH / width) * 100}%`, left: `${(-x / width) * 100}%`, top: `${(-y / height) * 100}%` }}
      />
    </span>
  );
}

/** Compact branding for the navigation: the emblem and the wordmark, taken from the same artwork. */
export function BrandMark({ original }: { original: boolean }) {
  return (
    <span className="flex items-center gap-2.5" aria-hidden="true">
      {original ? (
        <>
          <Crop x={352} y={40} width={970} height={500} className="h-10" />
          <Crop x={252} y={538} width={1234} height={168} className="h-4" />
        </>
      ) : (
        <>
          <img src="/brand/lingua-mark.webp" alt="" width={320} height={165} className="h-10 w-auto" />
          <img src="/brand/lingua-wordmark.svg" alt="" width={1226} height={160} className="h-[0.9375rem] w-auto" />
        </>
      )}
    </span>
  );
}
