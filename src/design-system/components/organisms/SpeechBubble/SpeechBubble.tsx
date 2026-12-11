import { useDialogue } from '@studiolxd/tramoya'
import { useEffect } from 'react'
import { useDesignSystem } from '../../../hooks/useDesignSystem'
import { Surface } from '../../atoms/Surface/Surface'
import { IconButton } from '../../molecules/IconButton/IconButton'
import { Typewriter } from '../../molecules/Typewriter/Typewriter'
import { VisuallyHidden } from '../../utilities/VisuallyHidden/VisuallyHidden'
import type { VoiceClip } from '../../../voice'
import styles from './SpeechBubble.module.css'

interface SpeechBubbleProps {
  speaker: string
  /** Each block is typed out and the player advances to the next with a click. */
  blocks: string[]
  /** Voice-over of each block (see Typewriter). Blocks without one are silent. */
  voice?: (readonly VoiceClip[] | undefined)[]
  /**
   * Side of the tail, pointing to the speaker. Every bubble has one: it tells
   * speech apart from plain text panels.
   */
  tail?: 'left' | 'right' | 'bottom'
  /** Name used to morph the bubble into another element (see withViewTransition). */
  viewTransitionName?: string
  /** Called once the last block is fully shown. */
  onFinished?: () => void
  /** Called with the index of each block as it appears, the first one included (e.g. to change the scene with the speech). */
  onBlock?: (index: number) => void
  /** When given, the bubble keeps its button on the last block and a final click calls this. */
  onDismiss?: () => void
}

// Surface with tail + Typewriter + IconButton (hidden until it has the focus).
// Each block can have a voice-over: it plays as the block appears, and the
// text is typed in step with it.
export function SpeechBubble({
  speaker,
  blocks,
  voice,
  tail = 'left',
  viewTransitionName,
  onFinished,
  onBlock,
  onDismiss,
}: SpeechBubbleProps) {
  const { strings } = useDesignSystem()
  const { index, shown, skipRequested, finished, advance, markTyped } = useDialogue(blocks.length, { onFinished, onDismiss })
  useEffect(() => onBlock?.(index), [index, onBlock])

  return (
    // Pointer users click the bubble; the hidden button inside is the keyboard and screen reader control.
    <Surface tone="opaque" padding="lg" tail={tail} viewTransitionName={viewTransitionName} className={styles.bubble} onClick={advance}>
      <VisuallyHidden as="p">{strings.speakerSays(speaker)}</VisuallyHidden>
      {/* Announces each new block as the player advances. */}
      <div aria-live="polite">
        <Typewriter
          key={index}
          text={blocks[index]}
          size="body-sm"
          voice={voice?.[index]}
          complete={skipRequested}
          onDone={markTyped}
        />
      </div>
      {(!finished || onDismiss) && (
        <div className={styles.next}>
          <IconButton
            icon="next"
            label={shown ? strings.continue : strings.showFullText}
            onClick={(event) => {
              event.stopPropagation()
              advance()
            }}
          />
        </div>
      )}
    </Surface>
  )
}
