import type { GenderedText } from '@studiolxd/tramoya'
import { image } from '../content/images'
import type { AssetId } from '../content/assets'
import { DialogueScene } from '../design-system'
import { useGame } from '../game/game'
import type { SceneId } from './sceneIds'

interface StandingDavidSceneProps {
  content: {
    heading: string
    backgroundAlt: string
    davidAlt: string
    speech: readonly GenderedText[]
    next: string
  }
  background: AssetId
  /** Side of the screen where the cut-out David stands; his speech bubble goes on the other side. Unused when David is drawn in the background. */
  side?: 'left' | 'right'
  next: SceneId
}

type SpeechLayout = { top: number; left: number; width: number; tail: 'left' | 'right' }

// Backgrounds with David drawn in, and where each leaves room for his speech bubble.
const davidInBackground: Partial<Record<AssetId, SpeechLayout>> = {
  // David on the right of the reception: the bubble in the free space on the left.
  receptionBackground: { top: 120, left: 40, width: 680, tail: 'right' },
  receptionStandingBackground: { top: 120, left: 40, width: 680, tail: 'right' },
  // David on the right, by the door of the changing room.
  lockerRoomDavidRightBackground: { top: 160, left: 120, width: 980, tail: 'right' },
  // David on the left pointing at the poster on the right: the bubble between them, so the poster stays in sight.
  lockerRoomDavidPointingBackground: { top: 120, left: 600, width: 720, tail: 'left' },
}

// David standing in front of the player, talking; his button takes the player
// on. He is drawn in the background when it has him (davidInBackground), or a
// half-body cut-out over it otherwise.
export function StandingDavidScene({ content, background, side = 'right', next }: StandingDavidSceneProps) {
  const { sceneReady, goTo, text } = useGame()
  const drawnIn = davidInBackground[background]
  const character = drawnIn
    ? undefined
    : side === 'right'
      ? { source: image('davidHalfBody'), alt: content.davidAlt, bottom: 0, right: 140, height: 900 }
      : { source: image('davidHalfBody'), alt: content.davidAlt, bottom: 0, left: 140, height: 900 }
  const { tail, ...speechBox }: SpeechLayout =
    drawnIn ??
    (side === 'right' ? { top: 160, left: 120, width: 980, tail: 'right' } : { top: 160, left: 820, width: 980, tail: 'left' })
  return (
    <DialogueScene
      heading={content.heading}
      background={image(background)}
      backgroundAlt={content.backgroundAlt}
      ready={sceneReady}
      character={character}
      speech={{ speaker: 'David', blocks: content.speech.map(text), tail, ...speechBox }}
      action={{ label: content.next, onClick: () => goTo(next) }}
    />
  )
}
