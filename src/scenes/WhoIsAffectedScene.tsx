import { shuffle } from '@studiolxd/tramoya'
import { useRef, useState } from 'react'
import { image } from '../content/images'
import { whoIsAffected as activity, type Affected } from '../content/whoIsAffected'
import { ActivityScene, Button, Label, OptionButtons, Positioned, SpeechBubble } from '../design-system'
import { useGame } from '../game/game'
import { useGoToSameBackground } from '../game/sameBackground'
import { xapi } from '../game/tracking'

const ACTIVITY_ID = 'who-is-affected'

// Scenes 21 and 22 (activity 5): David, standing in front of the player, reads
// a consequence at a time; the player says who it affects with one of three
// buttons. David gives the feedback in the same bubble; a wrong answer is
// tried again. While David gives the feedback the three buttons give way to
// "Probar de nuevo" (wrong) or "Siguiente" (right), which appear when the
// bubble has shown all its text; the three buttons come back with the next try.
export function WhoIsAffectedScene() {
  const { sceneReady } = useGame()
  // The conclusion has the same background: it follows without a fade.
  const goToSameBackground = useGoToSameBackground()
  // Shuffled once per game load.
  const [deck] = useState(() => shuffle(activity.consequences))
  const [index, setIndex] = useState(0)
  const [result, setResult] = useState<{ choice: Affected; correct: boolean } | null>(null)
  // Each answer gets a new bubble, so it is typed again.
  const [answers, setAnswers] = useState(0)
  // Whether the bubble has shown all its text, typed out or skipped with a click.
  const [textShown, setTextShown] = useState(false)
  const tried = useRef(new Set<string>())
  const firstTryRight = useRef(0)

  const current = deck[index]
  const last = index + 1 === deck.length
  const right = result?.correct === true

  function choose(choice: Affected) {
    const correct = choice === current.affected
    if (!tried.current.has(current.id)) {
      tried.current.add(current.id)
      if (correct) firstTryRight.current += 1
    }
    xapi.answered({
      activityId: ACTIVITY_ID,
      activityName: activity.title,
      questionId: current.id,
      question: `¿A quién afecta principalmente? ${current.text}`,
      response: correct,
      correctResponse: true,
    })
    if (correct && last) xapi.activityCompleted(ACTIVITY_ID, activity.title, firstTryRight.current, deck.length)
    setResult({ choice, correct })
    setAnswers((n) => n + 1)
    setTextShown(false)
  }

  // David reads the consequence; after an answer, its feedback. The consequence
  // is read again when the player tries again.
  const speech = !result
    ? current.text
    : result.correct
      ? activity.correct[current.affected]
      : activity.incorrect[result.choice]

  return (
    <ActivityScene
      heading={activity.heading}
      background={image('receptionStandingBackground')}
      backgroundAlt={activity.backgroundAlt}
      ready={sceneReady}
      title={activity.title}
      statement={{
        speaker: 'David',
        blocks: activity.statement,
        label: activity.title,
        openLabel: activity.title,
        closeLabel: activity.title,
      }}
      statementBox={{ top: 120, left: 40, width: 680, tail: 'right' }}
      startLabel={activity.start}
      hudEnd={<Label size="hud">{activity.progress(index + 1, deck.length)}</Label>}
      onPlayStart={() => xapi.activityAttempted(ACTIVITY_ID, activity.title)}
    >
      <Positioned top={120} left={40} width={680}>
        <SpeechBubble
          key={`${current.id}-${answers}`}
          speaker="David"
          blocks={[speech]}
          tail="right"
          onFinished={() => setTextShown(true)}
        />
      </Positioned>

      {/* One above the other under the bubble, so a long feedback never runs under them.
          While David gives the feedback they give way to "Probar de nuevo"
          (wrong) or "Siguiente" (right), which appear once the bubble has shown
          all its text. */}
      <Positioned bottom={56} centerAt={380}>
        {!result ? (
          <OptionButtons stacked label={activity.optionsLabel} options={activity.options} onSelect={choose} />
        ) : !textShown ? null : !right ? (
          <Button
            claimFocus
            onClick={() => {
              setResult(null)
              setTextShown(false)
              setAnswers((n) => n + 1)
            }}
          >
            {activity.retry}
          </Button>
        ) : last ? (
          <Button claimFocus advance onClick={() => goToSameBackground('who-is-affected-conclusion')}>
            {activity.finish}
          </Button>
        ) : (
          <Button
            claimFocus
            onClick={() => {
              setIndex(index + 1)
              setResult(null)
              setTextShown(false)
            }}
          >
            {activity.next}
          </Button>
        )}
      </Positioned>
    </ActivityScene>
  )
}
