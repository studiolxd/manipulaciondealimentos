import { useRef, useState } from 'react'
import type { AssetId } from '../content/assets'
import { image } from '../content/images'
import { handWashing as activity } from '../content/handWashing'
import { ActivityScene, Button, HandWashing, Positioned } from '../design-system'
import { useGame } from '../game/game'
import { xapi } from '../game/tracking'

const ACTIVITY_ID = 'hand-washing'

const pose = (base: AssetId, top: AssetId) => ({ base: image(base), top: image(top) })
// The two layers of the gesture of each part of the hands (the third step), in
// the order of activity.zones.
const poses = {
  zones: [
    pose('handsPalmsBase', 'handsPalmsTop'),
    pose('handsBackBase', 'handsBackTop'),
    pose('handsBetweenFingersBase', 'handsBetweenFingersTop'),
    pose('handsFingertipsBase', 'handsFingertipsTop'),
    pose('handsThumbsBase', 'handsThumbsTop'),
    pose('handsNailsBase', 'handsNailsTop'),
    pose('handsWristsBase', 'handsWristsTop'),
  ],
}
// Scenes 35 and 36 (activity 9): the hand-washing procedure as a simulation, at
// the kitchen sink. Each step of the checklist has its gesture and they go in
// order. The checklist shows each step done, without other feedback; a step out
// of order says nothing either but counts as a mistake.
export function HandWashingScene() {
  const { sceneReady, goTo } = useGame()
  const [complete, setComplete] = useState(false)
  const mistakes = useRef(0)

  return (
    <ActivityScene
      heading={activity.heading}
      background={image('kitchenSinkBackground')}
      backgroundAlt={activity.backgroundAlt}
      ready={sceneReady}
      title={activity.title}
      statement={{
        speaker: 'David',
        blocks: activity.statement,
        label: activity.statementLabel,
        openLabel: activity.openStatement,
        closeLabel: activity.closeStatement,
      }}
      onPlayStart={() => xapi.activityAttempted(ACTIVITY_ID, activity.title)}
    >
      <HandWashing
        images={{ hands: image('washingHands'), water: image('runningWater'), poses }}
        labels={{
          checklistTitle: activity.checklistTitle,
          steps: activity.steps,
          hints: activity.hints,
          zones: activity.zones,
          hands: activity.hands,
          tap: activity.tap,
          soap: activity.soap,
          droplet: activity.droplet,
          towel: activity.towel,
          wrongMotion: activity.wrongMotion,
        }}
        onWrongOrder={() => {
          mistakes.current += 1
        }}
        onComplete={() => {
          setComplete(true)
          const total = activity.steps.length
          xapi.activityCompleted(ACTIVITY_ID, activity.title, Math.max(total - mistakes.current, 0), total)
        }}
      />

      {complete && (
        <Positioned bottom={64} center="x" layer="over-hud">
          <Button claimFocus advance onClick={() => goTo('hand-washing-conclusion')}>
            {activity.next}
          </Button>
        </Positioned>
      )}
    </ActivityScene>
  )
}
