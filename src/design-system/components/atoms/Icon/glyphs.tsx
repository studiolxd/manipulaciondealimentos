import type { ReactNode } from 'react'
import styles from './Icon.module.css'

// Vector icons, drawn on a 24-unit grid in the style of Momo Trust Display:
// one colour, a 2-unit stroke rounded to whole pixels, square ends, mitred
// joins and square corners. Curves are allowed, but they end cut straight;
// arrowheads are solid triangles (class `fill`). 2-unit margin.
// Icon paints them with currentColor, so they take the colour of their tone.

export const glyphs = {
  // A phone turning from portrait to landscape, clockwise like the arrow.
  rotateDevice: (
    <>
      {/* The shaft runs a little under the head, so no seam shows where they meet. */}
      <path d="M5.28 7.28A9.5 9.5 0 0 1 17.31 6.12" />
      <polygon className={styles.fill} points="18.05 3.52 15.45 8.02 19.69 7.47" />
      <rect className={styles.rotateDevicePhone} x="8.5" y="12" width="7" height="9.5" />
    </>
  ),
  // A plus sign: opens a closer view (e.g. of a worker's hands).
  zoomIn: (
    <>
      <path d="M12 4V20" />
      <path d="M4 12H20" />
    </>
  ),
  // A solid cog with six square teeth and a round hole: opens the settings
  // (voice-overs, sounds). Solid, like arrowheads, so it stays legible small.
  settings: <path className={styles.fill} fillRule="evenodd" d="M10.1 5.78L10.19 2.67L13.81 2.67L13.9 5.78L16.43 7.25L19.17 5.77L20.98 8.91L18.33 10.54L18.33 13.46L20.98 15.09L19.17 18.23L16.43 16.75L13.9 18.22L13.81 21.33L10.19 21.33L10.1 18.22L7.57 16.75L4.83 18.23L3.02 15.09L5.67 13.46L5.67 10.54L3.02 8.91L4.83 5.77L7.57 7.25Z M12 8.5A3.5 3.5 0 1 0 12 15.5A3.5 3.5 0 1 0 12 8.5Z" />,
} satisfies Record<string, ReactNode>

export type GlyphName = keyof typeof glyphs

export function isGlyph(name: string): name is GlyphName {
  return Object.hasOwn(glyphs, name)
}
