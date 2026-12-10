import type { CSSProperties, ReactNode } from 'react'
import type { ImageSource } from '../../../types'
import { Heading } from '../../atoms/Heading/Heading'
import { Image } from '../../atoms/Image/Image'
import { Surface } from '../../atoms/Surface/Surface'
import { Text } from '../../atoms/Text/Text'
import styles from './IdCard.module.css'

interface IdCardProps {
  name: string
  job: string
  /** Where the person works, if known. */
  company?: string
  description: string
  /** Head-to-chest portrait, cropped into a round avatar. */
  portrait: ImageSource
  /**
   * The card as an object of the scene (e.g. cardstock on a table), drawn
   * instead of the paper surface. It fills the card, so it must have the
   * card's proportions, with the corners of the swipe frame (radius md).
   */
  paper?: ImageSource
}

// Surface (paper) + Image + Heading + Text: ID card, centred and stacked: round
// avatar, then name, job and company on a line each, then the description.
// It fills its parent. With `paper`, the card is an image instead of the paper surface.
export function IdCard({ name, job, company, description, portrait, paper }: IdCardProps) {
  const content = (
    <>
      <div className={styles.avatar}>
        <Image source={portrait} alt="" fit="cover" />
      </div>
      <div className={styles.identity}>
        <Heading level={2} variant="subheading" align="center">
          {name}
        </Heading>
        <Text weight="bold">{job}</Text>
        {company && <Text>{company}</Text>}
      </div>
      <Text size="body-sm">{description}</Text>
    </>
  )
  if (!paper) return <Surface tone="paper" padding="md" className={styles.card}>{content}</Surface>
  return <PaperCard paper={paper}>{content}</PaperCard>
}

function PaperCard({ paper, children }: { paper: ImageSource; children: ReactNode }) {
  const style = { '--id-card-paper': `url("${paper.src}")` } as CSSProperties
  return (
    <div className={styles.card} data-paper="" style={style}>
      {children}
    </div>
  )
}
