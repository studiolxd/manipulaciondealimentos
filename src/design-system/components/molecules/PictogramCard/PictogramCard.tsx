import type { ImageSource } from '../../../types'
import { Image } from '../../atoms/Image/Image'
import { Surface } from '../../atoms/Surface/Surface'
import { Text } from '../../atoms/Text/Text'
import { VisuallyHidden } from '../../utilities/VisuallyHidden/VisuallyHidden'
import styles from './PictogramCard.module.css'

interface PictogramCardProps {
  /** Decorative: the text says the same. */
  pictogram: ImageSource
  /** Display size of the pictogram, in stage pixels (square). */
  pictogramSize?: number
  /** Read before the text by screen readers only, e.g. "Situación". */
  label?: string
  text: string
}

// Surface + Image + Text: a paper card with a pictogram centred on it and, under
// it, the text it illustrates (e.g. a situation to judge).
export function PictogramCard({ pictogram, pictogramSize = 400, label, text }: PictogramCardProps) {
  return (
    <Surface tone="paper" padding="lg">
      <div className={styles.card}>
        <div className={styles.pictogram}>
          <Image source={pictogram} alt="" width={pictogramSize} height={pictogramSize} />
        </div>
        <Text weight="bold">
          {label && <VisuallyHidden>{label}: </VisuallyHidden>}
          {text}
        </Text>
      </div>
    </Surface>
  )
}
