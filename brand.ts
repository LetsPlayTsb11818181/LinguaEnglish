import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * The site ships with a vector reconstruction of the LINGUA artwork.
 *
 * To use the original image file instead, save it as
 * `public/brand/lingua-logo.png` (1672 x 941) and rebuild. It then replaces the
 * reconstruction everywhere, with its edges softly masked into the navy.
 */
export function hasOriginalLogo(): boolean {
  return existsSync(join(process.cwd(), "public", "brand", "lingua-logo.png"));
}
