import styles from './GestureCursor.module.css'

interface GestureCursorProps {
  /** Height in stage pixels. */
  size?: number
}

// Decorative SVG: a mouse pointer, for an example of a gesture that the
// component around it animates.
export function GestureCursor({ size = 68 }: GestureCursorProps) {
  return (
    <svg className={styles.cursor} height={size} width={(size * 30) / 42} viewBox="0 0 30 42" aria-hidden="true">
      <path d="M 2 2 L 2 34 L 10 27 L 16 40 L 22 37 L 16 25 L 27 25 Z" />
    </svg>
  )
}
