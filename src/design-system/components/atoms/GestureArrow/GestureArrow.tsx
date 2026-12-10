import styles from './GestureArrow.module.css'

export type GestureMotion = 'circle' | 'vertical' | 'horizontal'

interface GestureArrowProps {
  /** The gesture to show: a circle (a turning arrow), up and down, or side to side (an arrow that bounces). */
  motion: GestureMotion
  /** Width and height in stage pixels. */
  size?: number
}

// Decorative SVG: the arrow that shows which gesture to make with the pointer,
// moving the way the gesture goes. With reduced motion it stays still.
export function GestureArrow({ motion, size = 160 }: GestureArrowProps) {
  return (
    <svg className={styles.arrow} data-motion={motion} width={size} height={size} viewBox="-50 -50 100 100" aria-hidden="true">
      {motion === 'circle' ? (
        <>
          <path className={styles.line} d="M 36 0 A 36 36 0 1 1 0 -36" />
          <path className={styles.head} d="M -6 -48 L 12 -36 L -6 -24 Z" />
        </>
      ) : (
        <>
          <path className={styles.line} d="M 0 -30 L 0 30" />
          <path className={styles.head} d="M -13 -26 L 0 -46 L 13 -26 Z" />
          <path className={styles.head} d="M -13 26 L 0 46 L 13 26 Z" />
        </>
      )}
    </svg>
  )
}
