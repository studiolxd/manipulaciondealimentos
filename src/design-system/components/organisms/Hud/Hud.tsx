import type { ReactNode } from 'react'
import styles from './Hud.module.css'

interface HudProps {
  /** Controls on the left, e.g. the statement IconButton. */
  start?: ReactNode
  /** Information on the right, e.g. a progress Label. */
  end?: ReactNode
  /**
   * Leaves the top-right corner free for the game's settings button, which
   * floats over every scene. Off only for the HUD that holds that button.
   */
  reserveCorner?: boolean
}

// Top row of the game: no band, only controls floating over the scene, each
// with its own background. The row itself lets the pointer through.
export function Hud({ start, end, reserveCorner = true }: HudProps) {
  return (
    <div className={styles.hud}>
      <div className={styles.slot}>{start}</div>
      <div className={styles.slot} data-reserve-corner={reserveCorner || undefined}>
        {end}
      </div>
    </div>
  )
}
