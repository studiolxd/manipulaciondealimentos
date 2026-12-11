import type { GenderedText } from '@studiolxd/tramoya'
import { useEffect, useState } from 'react'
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
  /** From this block of the speech on, another background (David drawn in another pose); the bubble stays put. */
  changeAt?: { block: number; background: AssetId; backgroundAlt: string }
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
  // David on the left, standing or pointing at the poster on the right: the bubble below the poster,
  // over the lockers and the floor, so neither David nor the poster is covered.
  lockerRoomDavidLeftBackground: { top: 630, left: 1020, width: 840, tail: 'left' },
  lockerRoomDavidPointingBackground: { top: 630, left: 1020, width: 840, tail: 'left' },
}

// David standing in front of the player, talking; his button takes the player
// on. He is drawn in the background when it has him (davidInBackground), or a
// half-body cut-out over it otherwise.
export function StandingDavidScene({ content, background, side = 'right', changeAt, next }: StandingDavidSceneProps) {
  const { sceneReady, goTo, text } = useGame()
  const [block, setBlock] = useState(0)
  const changed = changeAt !== undefined && block >= changeAt.block
  // Loaded in advance, so the new pose appears at once.
  useEffect(() => {
    if (changeAt) new Image().src = image(changeAt.background).src
  }, [changeAt])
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
      background={image(changed ? changeAt.background : background)}
      backgroundAlt={changed ? changeAt.backgroundAlt : content.backgroundAlt}
      ready={sceneReady}
      character={character}
      speech={{ speaker: 'David', blocks: content.speech.map(text), tail, onBlock: setBlock, ...speechBox }}
      action={{ label: content.next, onClick: () => goTo(next) }}
    />
  )
}
