import type { ReactNode, Ref } from 'react'
import styles from './Heading.module.css'

interface HeadingProps {
  level: 1 | 2 | 3
  /** `title`: the welcome screen, in dark olive. `display`: activity titles. `heading`: scene headings. `subheading`: names, in the prose family. `notice`: title of a printed notice, such as a poster. `section`: small titles of the parts of a dense panel, such as a poster. `system`: messages outside the stage. */
  variant?: 'title' | 'panel' | 'display' | 'heading' | 'subheading' | 'notice' | 'section' | 'system'
  align?: 'start' | 'center'
  /** Straight over the scene, without a panel: light text, no outline. */
  overlay?: boolean
  /** Only for screen readers. */
  visuallyHidden?: boolean
  /** Lets the heading receive focus programmatically (e.g. when a scene starts). */
  focusable?: boolean
  id?: string
  ref?: Ref<HTMLHeadingElement>
  children: ReactNode
}

// Titles, in the display family (Momo Trust Display).
export function Heading({
  level,
  variant = 'heading',
  align = 'start',
  overlay = false,
  visuallyHidden = false,
  focusable = false,
  id,
  ref,
  children,
}: HeadingProps) {
  const Element = `h${level}` as const
  return (
    <Element
      id={id}
      ref={ref}
      tabIndex={focusable ? -1 : undefined}
      className={visuallyHidden ? styles.hidden : styles.heading}
      data-variant={variant}
      data-align={align}
      data-overlay={overlay || undefined}
    >
      {children}
    </Element>
  )
}
