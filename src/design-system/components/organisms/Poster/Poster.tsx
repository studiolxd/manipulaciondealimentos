import { Heading } from '../../atoms/Heading/Heading'
import { Image } from '../../atoms/Image/Image'
import { Surface } from '../../atoms/Surface/Surface'
import { Text } from '../../atoms/Text/Text'
import type { ImageSource } from '../../../types'
import styles from './Poster.module.css'

interface PosterProps {
  title: string
  /** The message of the notice, in one line. */
  lead: string
  /** Heading of the list of things to look out for, and the list. */
  listTitle: string
  items: string[]
  /** Heading of the numbered steps to follow, and the steps. */
  stepsTitle: string
  steps: string[]
  /** Closing line. */
  footer: string
  /** Paper drawn under the text in place of the plain one. Decorative: the text says it all. */
  artwork?: ImageSource
  /** Small pictures beside the list and steps headings. Decorative too. */
  listIcon?: ImageSource
  stepsIcon?: ImageSource
}

function SectionTitle({ icon, children }: { icon?: ImageSource; children: string }) {
  return (
    <div className={styles.sectionTitle}>
      {icon && (
        <div className={styles.sectionIcon}>
          <Image source={icon} alt="" fit="cover" />
        </div>
      )}
      <Heading level={3} variant="section">
        {children}
      </Heading>
    </div>
  )
}

// Surface (paper) + Heading + Text: a printed notice made to be glanced at,
// e.g. the health poster on the changing-room wall, in portrait. A banner with the message,
// what to look out for as tags, what to do as numbered steps, and a closing
// line. Real text, so screen readers get it as it is, also over an artwork.
export function Poster({ title, lead, listTitle, items, stepsTitle, steps, footer, artwork, listIcon, stepsIcon }: PosterProps) {
  const content = (
    <>
      <Heading level={2} variant="notice" align="center">
        {title}
      </Heading>
      <div className={styles.lead}>
        <Text size="small">
          {lead}
        </Text>
      </div>
      <div className={styles.sections}>
        <section className={styles.section}>
          <SectionTitle icon={listIcon}>{listTitle}</SectionTitle>
          <ul className={styles.tags}>
            {items.map((item) => (
              <li key={item} className={styles.tag}>
                <Text size="small">
                  {item}
                </Text>
              </li>
            ))}
          </ul>
        </section>
        <section className={styles.section}>
          <SectionTitle icon={stepsIcon}>{stepsTitle}</SectionTitle>
          <ol className={styles.steps}>
            {steps.map((step) => (
              <li key={step} className={styles.step}>
                <Text size="small">
                  {step}
                </Text>
              </li>
            ))}
          </ol>
        </section>
      </div>
      <div className={styles.footer}>
        <Text size="small" tone="inverse">
          {footer}
        </Text>
      </div>
    </>
  )
  // Over an artwork, the paper keeps its outline, corners and shadow; the artwork fills it.
  return (
    <Surface tone="paper" padding="lg" className={`${styles.poster} ${artwork ? styles.withArtwork : ''}`}>
      {artwork && (
        <div className={styles.artwork}>
          <Image source={artwork} alt="" fit="cover" />
        </div>
      )}
      {content}
    </Surface>
  )
}
