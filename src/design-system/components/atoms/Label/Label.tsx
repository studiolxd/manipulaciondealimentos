import type { ReactNode } from 'react'
import styles from './Label.module.css'

interface LabelProps {
  size?: 'hud' | 'md' | 'lg'
  /** `inverse` over dark backgrounds. The `hud` size brings its own light chip. */
  tone?: 'default' | 'inverse'
  children: ReactNode
}

// Short text in the display family (Momo Trust Display): counters, option names, labels.
export function Label({ size = 'md', tone = 'default', children }: LabelProps) {
  return (
    <span className={styles.label} data-size={size} data-tone={tone}>
      {children}
    </span>
  )
}
