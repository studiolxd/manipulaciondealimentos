import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import type { ImageSource } from '../../../types'
import { Button } from '../../atoms/Button/Button'
import { GestureArrow, type GestureMotion } from '../../atoms/GestureArrow/GestureArrow'
import { GestureCursor } from '../../atoms/GestureCursor/GestureCursor'
import { Image } from '../../atoms/Image/Image'
import { Surface } from '../../atoms/Surface/Surface'
import { Text } from '../../atoms/Text/Text'
import { Positioned } from '../../layout/Positioned/Positioned'
import styles from './HandWashing.module.css'

interface Box {
  left: number
  top: number
  width: number
  height: number
}

/** The gesture of a washing step: circles, up and down, or side to side. */
export type HandMotion = GestureMotion

/** A washing gesture in two layers: the hand underneath and the one on top, which follows the pointer. */
export interface HandPose {
  base: ImageSource
  top: ImageSource
}

export interface HandWashingLabels {
  checklistTitle: string
  /** The five steps of the checklist, in order. */
  steps: string[]
  /** What to do now, one per step. */
  hints: string[]
  /** The parts of the hands of the third step, in order, each with its gesture. */
  zones: readonly { label: string; hint: string; motion: HandMotion }[]
  /** Accessible names of the things to press. */
  hands: string
  tap: string
  soap: string
  droplet: string
  towel: string
  /** Shown when the pointer moves over the hands without the gesture of the step. */
  wrongMotion: string
}

interface HandWashingProps {
  images: {
    hands: ImageSource
    /** The water running from the tap, laid over the background at layout.water while the hands are under it. */
    water?: ImageSource
    /** Without them, the soap and the towel are painted on the background: only their zones are drawn. */
    soap?: ImageSource
    towel?: ImageSource
    /**
   * The hands while washing each part (the third step), in the order of
   * labels.zones. The top layer has the width of the hands and may be taller,
   * its forearm going on below them.
   */
    poses: { zones: readonly HandPose[] }
  }
  labels: HandWashingLabels
  /** Where things are on the background art, in stage pixels. */
  layout?: { hands: Box; tap: Box; soap: Box; towel: Box; water: Box }
  /** A step was completed (0 to 4). */
  onStepDone?: (index: number) => void
  /** The player tried a step that is not next. */
  onWrongOrder: () => void
  /** The five steps are done. */
  onComplete: () => void
}

const STAGE_WIDTH = 1920
const TICK_MS = 100
const WET_MS = 1500
const RINSE_MS = 2000
// Movement per tick below which the hands are not being rubbed.
const RUB_MIN_MOVE = 10
// Time doing the gesture of each part of the hands. Real life asks for 20
// seconds in all, which David tells in the conclusion.
const ZONE_MS = 5000
const DRY_PATH = 900
// A key press stands for this much of each gesture (WCAG 2.5.7: no gesture is the only way).
const KEY_MS = 1000
const KEY_PATH = 120
const WRONG_COOLDOWN_MS = 3000
// The steps, in order.
const WET = 0
const SOAP = 1
const PARTS = 2
const RINSE = 3
const DRY = 4
const STEPS = 5
// A circle: the direction of the movement keeps turning the same way, between
// these angles per tick (a straight line barely turns; a zigzag turns around).
const TURN_MIN = 0.1
const TURN_MAX = 2.6
// Up and down, or side to side: over the last second or so (each tick keeps
// this fraction of what came before), the movement along that axis must be
// this many times the movement across it. A circle has as much of both.
const AXIS_RATIO = 2
const AXIS_MEMORY = 0.9
// Movement over the hands without the gesture before saying so.
const WRONG_MOTION_PATH = 600
// How far the top hand moves away from where it rests, and how fast that rest
// point follows the pointer (0 to 1, per pointer event).
const TOP_HAND_REACH = 70
const TOP_HAND_FOLLOW = 0.06
// Across the gesture, the top hand moves only this fraction of the pointer.
const TOP_HAND_ACROSS = 0.15

// Below the soap, where the droplet appears when the dispenser is pressed.
const DROPLET_GAP = 40

const defaultLayout = {
  // Down to the bottom edge of the stage: the forearms come in from there,
  // under the spray head of the tap.
  hands: { left: 480, top: 640, width: 740, height: 440 },
  // The spray head; it ends above the hands so rubbing never reaches it.
  tap: { left: 780, top: 380, width: 220, height: 230 },
  // The dispensers painted on the kitchen-sink background.
  soap: { left: 1196, top: 378, width: 140, height: 272 },
  towel: { left: 306, top: 304, width: 284, height: 356 },
  // From the spray head down to the bottom of the basin.
  water: { left: 360, top: 570, width: 900, height: 510 },
}

interface Point {
  x: number
  y: number
}

interface View {
  step: number
  /** 0 to 1, of the current gesture. */
  progress: number
  zone: number
  soapOut: boolean
  towel: boolean
  drag: Point | null
  wrongMotion: boolean
  /** Times the example has been asked again, after a wrong gesture. */
  replays: number
}

const inBox = (p: Point, box: Box) =>
  p.x >= box.left && p.x <= box.left + box.width && p.y >= box.top && p.y <= box.top + box.height

interface Heading {
  /** Direction of the last movement, in radians; null when there is none yet. */
  angle: number | null
  /** Which way it turned last: 1, -1 or 0. */
  turn: number
  /** Recent movement on each axis, fading away tick by tick. */
  x: number
  y: number
}

const freshHeading = (): Heading => ({ angle: null, turn: 0, x: 0, y: 0 })

// How much of a movement follows the gesture: all of it or none.
function alongGesture(motion: HandMotion, dx: number, dy: number, heading: Heading): number {
  const moved = Math.hypot(dx, dy)
  heading.x = heading.x * AXIS_MEMORY + Math.abs(dx)
  heading.y = heading.y * AXIS_MEMORY + Math.abs(dy)
  if (moved < RUB_MIN_MOVE / 2) return 0
  if (motion === 'vertical') return heading.y >= AXIS_RATIO * heading.x ? Math.abs(dy) : 0
  if (motion === 'horizontal') return heading.x >= AXIS_RATIO * heading.y ? Math.abs(dx) : 0
  const angle = Math.atan2(dy, dx)
  const previous = heading.angle
  heading.angle = angle
  if (previous === null) return 0
  let turn = angle - previous
  if (turn > Math.PI) turn -= 2 * Math.PI
  if (turn < -Math.PI) turn += 2 * Math.PI
  const sign = Math.sign(turn)
  const sameWay = sign === heading.turn
  heading.turn = sign
  return sameWay && Math.abs(turn) >= TURN_MIN && Math.abs(turn) <= TURN_MAX ? moved : 0
}

// Image + Buttons + pointer gestures: the hand-washing procedure as a motor
// simulation. The five steps of the checklist must be done in order, each with
// its gesture: drag the hands to the tap and hold, click the soap and drag it
// to the hands, rub each part of the hands, rinse, and dry with a paper towel.
// Every object is also a Button: with the keyboard, pressing it stands for the
// gesture.
//
// Each part of the hands has its own gesture (a circle, up and down, or side to
// side): an arrow shows it, an example cursor makes it once moving the top hand,
// and only movement with that gesture counts. While the player rubs, the top
// hand follows the pointer over the one underneath.
export function HandWashing({ images, labels, layout = defaultLayout, onStepDone, onWrongOrder, onComplete }: HandWashingProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const callbacks = useRef({ onStepDone, onWrongOrder, onComplete })
  callbacks.current = { onStepDone, onWrongOrder, onComplete }
  const layoutRef = useRef(layout)
  layoutRef.current = layout
  const labelsRef = useRef(labels)
  labelsRef.current = labels
  const topHandRef = useRef<HTMLSpanElement>(null)

  // The engine lives in a ref; the view is a copy of what the screen shows.
  const model = useRef({
    step: 0,
    down: false,
    origin: 'other' as 'hands' | 'droplet' | 'other',
    p: { x: 0, y: 0 } as Point,
    last: null as Point | null,
    hold: 0,
    zone: 0,
    zoneMs: 0,
    dry: 0,
    earlyRub: 0,
    tapWrong: 0,
    soapOut: false,
    towel: false,
    lastWrong: 0,
    heading: freshHeading(),
    offGesture: 0,
    replays: 0,
    /** Where the top hand rests, following the pointer slowly. */
    rest: null as Point | null,
  })
  const [view, setView] = useState<View>({
    step: 0,
    progress: 0,
    zone: 0,
    soapOut: false,
    towel: false,
    drag: null,
    wrongMotion: false,
    replays: 0,
  })
  // The example that has already been shown (or skipped), so it is not repeated.
  const [demoSeen, setDemoSeen] = useState<string | null>(null)
  const demoKeyRef = useRef('')

  function stagePoint(event: { clientX: number; clientY: number }): Point {
    const rect = rootRef.current?.getBoundingClientRect()
    if (!rect) return { x: 0, y: 0 }
    const scale = rect.width / STAGE_WIDTH
    return { x: (event.clientX - rect.left) / scale, y: (event.clientY - rect.top) / scale }
  }

  function wrong() {
    const m = model.current
    const now = Date.now()
    if (now - m.lastWrong < WRONG_COOLDOWN_MS) return
    m.lastWrong = now
    callbacks.current.onWrongOrder()
  }

  function advance() {
    const m = model.current
    const done = m.step
    m.step += 1
    m.hold = 0
    m.zone = 0
    m.zoneMs = 0
    m.dry = 0
    m.earlyRub = 0
    m.offGesture = 0
    callbacks.current.onStepDone?.(done)
    if (m.step === STEPS) callbacks.current.onComplete()
  }

  function refresh() {
    const m = model.current
    const progress =
      m.step === WET
        ? m.hold / WET_MS
        : m.step === RINSE
          ? m.hold / RINSE_MS
          : m.step === PARTS
            ? m.zoneMs / ZONE_MS
            : m.step === DRY
              ? m.dry / DRY_PATH
              : 0
    const drag = m.down && m.origin === 'droplet' ? m.p : null
    setView((v) => {
      const next: View = {
        step: m.step,
        progress: Math.min(progress, 1),
        zone: m.zone,
        soapOut: m.soapOut,
        towel: m.towel,
        drag,
        wrongMotion: m.offGesture >= WRONG_MOTION_PATH,
        replays: m.replays,
      }
      return v.step === next.step &&
        v.progress === next.progress &&
        v.zone === next.zone &&
        v.soapOut === next.soapOut &&
        v.towel === next.towel &&
        v.drag === next.drag &&
        v.wrongMotion === next.wrongMotion &&
        v.replays === next.replays
        ? v
        : next
    })
  }

  useEffect(() => {
    const timer = setInterval(() => {
      const m = model.current
      const { hands, tap } = layoutRef.current
      if (m.step >= STEPS) return
      const dx = m.down && m.last ? m.p.x - m.last.x : 0
      const dy = m.down && m.last ? m.p.y - m.last.y : 0
      const moved = Math.hypot(dx, dy)
      const movedY = Math.abs(dy)
      m.last = m.down ? { ...m.p } : null
      const dragHands = m.down && m.origin === 'hands'
      const onHands = dragHands && inBox(m.p, hands)
      if (!dragHands) m.heading = freshHeading()

      // Movement over the hands: the part that follows the gesture, and whether
      // there has been too much without it (then the example plays again).
      const gesture = (motion: HandMotion) => {
        const along = alongGesture(motion, dx, dy, m.heading)
        const wasWrong = m.offGesture >= WRONG_MOTION_PATH
        m.offGesture = along > 0 ? Math.max(0, m.offGesture - along) : Math.min(m.offGesture + moved, 2 * WRONG_MOTION_PATH)
        if (!wasWrong && m.offGesture >= WRONG_MOTION_PATH) m.replays += 1
        return along
      }

      if (m.step === WET || m.step === RINSE) {
        // Drag from the hands to the tap and hold until the water covers them.
        m.hold = dragHands && inBox(m.p, tap) ? m.hold + TICK_MS : 0
        if (m.hold >= (m.step === WET ? WET_MS : RINSE_MS)) advance()
      } else if (m.step === PARTS) {
        const { zones } = labelsRef.current
        if (onHands && gesture(zones[m.zone].motion) > 0) m.zoneMs += TICK_MS
        if (m.zoneMs >= ZONE_MS) {
          m.zoneMs = 0
          m.offGesture = 0
          m.zone += 1
          if (m.zone >= zones.length) advance()
        }
      } else if (m.step === DRY) {
        if (m.towel && onHands) m.dry += movedY
        if (m.dry >= DRY_PATH) advance()
      }

      // Doing something that is not next.
      if (m.step < STEPS && dragHands) {
        m.tapWrong = inBox(m.p, tap) && m.step !== WET && m.step !== RINSE ? m.tapWrong + TICK_MS : 0
        if (m.tapWrong >= 400) {
          m.tapWrong = 0
          wrong()
        }
        if (m.step <= SOAP && inBox(m.p, hands)) {
          m.earlyRub += moved
          if (m.earlyRub >= 300) {
            m.earlyRub = 0
            wrong()
          }
        }
      }
      refresh()
    }, TICK_MS)
    return () => clearInterval(timer)
    // The engine reads everything through refs.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    function release(event: globalThis.PointerEvent) {
      const m = model.current
      if (!m.down) return
      m.p = stagePoint(event)
      if (m.origin === 'droplet' && m.step === SOAP && inBox(m.p, layoutRef.current.hands)) advance()
      m.down = false
      m.origin = 'other'
      m.rest = null
      if (topHandRef.current) topHandRef.current.style.translate = ''
      refresh()
    }
    window.addEventListener('pointerup', release)
    window.addEventListener('pointercancel', release)
    return () => {
      window.removeEventListener('pointerup', release)
      window.removeEventListener('pointercancel', release)
    }
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const m = model.current
    m.p = stagePoint(event)
    m.last = { ...m.p }
    m.down = true
    m.origin = (event.target as HTMLElement).closest('[data-droplet]')
      ? 'droplet'
      : inBox(m.p, layoutRef.current.hands)
        ? 'hands'
        : 'other'
    // Taking the hands skips the example.
    if (m.origin === 'hands') setDemoSeen(demoKeyRef.current)
    refresh()
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const m = model.current
    if (!m.down) return
    m.p = stagePoint(event)
    const motion = gestureOf(m.step, m.zone)
    if (m.origin === 'hands' && motion) moveTopHand(m.p, motion)
  }

  // The top hand goes after the pointer, around a rest point that follows it
  // slowly, so it rubs where the player rubs; across the gesture it barely moves.
  function moveTopHand(p: Point, motion: HandMotion) {
    const m = model.current
    const rest = m.rest ?? p
    m.rest = { x: rest.x + (p.x - rest.x) * TOP_HAND_FOLLOW, y: rest.y + (p.y - rest.y) * TOP_HAND_FOLLOW }
    let x = (p.x - m.rest.x) * (motion === 'vertical' ? TOP_HAND_ACROSS : 1)
    let y = (p.y - m.rest.y) * (motion === 'horizontal' ? TOP_HAND_ACROSS : 1)
    const length = Math.hypot(x, y)
    if (length > TOP_HAND_REACH) {
      x *= TOP_HAND_REACH / length
      y *= TOP_HAND_REACH / length
    }
    if (topHandRef.current) topHandRef.current.style.translate = `${x}px ${y}px`
  }

  function gestureOf(step: number, zone: number): HandMotion | null {
    const { zones } = labelsRef.current
    return step === PARTS ? zones[Math.min(zone, zones.length - 1)].motion : null
  }

  const keyboard = (event: MouseEvent) => event.detail === 0

  function pressTap(event: MouseEvent) {
    const m = model.current
    if (m.step >= STEPS) return
    if (m.step === WET || m.step === RINSE) {
      if (keyboard(event)) advance()
    } else wrong()
    refresh()
  }

  function pressSoap() {
    const m = model.current
    if (m.step >= STEPS) return
    if (m.step === SOAP) m.soapOut = true
    else if (m.step < SOAP) wrong()
    refresh()
  }

  function pressDroplet(event: MouseEvent) {
    // Dragging it to the hands is the gesture; with the keyboard, pressing it is.
    if (model.current.step === SOAP && keyboard(event)) {
      advance()
      refresh()
    }
  }

  function pressTowel() {
    const m = model.current
    if (m.step >= STEPS) return
    if (m.step === DRY) m.towel = true
    else if (m.step < DRY) wrong()
    refresh()
  }

  function pressHands(event: MouseEvent) {
    const m = model.current
    if (!keyboard(event) || m.step >= STEPS) return
    if (m.step === PARTS) {
      m.zoneMs += KEY_MS
      if (m.zoneMs >= ZONE_MS) {
        m.zoneMs = 0
        m.offGesture = 0
        m.zone += 1
        if (m.zone >= labels.zones.length) advance()
      }
    } else if (m.step === DRY && m.towel) {
      m.dry += KEY_PATH
      if (m.dry >= DRY_PATH) advance()
    } else if (m.step < PARTS) wrong()
    refresh()
  }

  const { step, progress, zone, soapOut, towel, drag, wrongMotion, replays } = view
  const done = step >= STEPS
  const water = (step === WET || step === RINSE) && progress > 0
  const percent = (value: number) => `${Math.round(Math.min(value, 1) * 100)}%`
  const zoneIndex = Math.min(zone, labels.zones.length - 1)
  const zoneLabel = labels.zones[zoneIndex]
  const motion = gestureOf(step, zone)
  const pose = step === PARTS ? images.poses.zones[zoneIndex] : null
  // A new example at each gesture, and again after a wrong one.
  const demoKey = motion ? `${step}-${zoneIndex}-${replays}` : ''
  demoKeyRef.current = demoKey
  const demo = motion && demoSeen !== demoKey ? motion : undefined
  const endDemo = () => setDemoSeen(demoKey)

  return (
    <div ref={rootRef} className={styles.sim} onPointerDown={onPointerDown} onPointerMove={onPointerMove}>
      {water && images.water && (
        <Positioned {...layout.water}>
          <span className={styles.runningWater}>
            <Image source={images.water} alt="" fit="cover" />
          </span>
        </Positioned>
      )}
      <Positioned {...layout.hands}>
        <div className={styles.hands} data-wet={water || undefined}>
          <Button variant="bare" aria-label={labels.hands} onClick={pressHands}>
            {pose ? (
              <span className={styles.pose}>
                <Image source={pose.base} alt="" fit="cover" />
                <span ref={topHandRef} key={demoKey} className={styles.topHand} data-demo={demo} onAnimationEnd={endDemo}>
                  {/* Its own height: it may go on below the hands, where it is cut. */}
                  <Image source={pose.top} alt="" width={layout.hands.width} />
                </span>
              </span>
            ) : (
              <Image source={images.hands} alt="" fit="cover" />
            )}
          </Button>
          {/* Until there is art of the running water, a fill rises over the hands. */}
          {water && !images.water && <span className={styles.water} style={{ height: percent(progress) }} />}
          {motion && (
            <span className={styles.guide}>
              <GestureArrow motion={motion} />
            </span>
          )}
          {demo && (
            <span key={demoKey} className={styles.cursor} data-demo={demo}>
              <GestureCursor />
            </span>
          )}
        </div>
      </Positioned>

      <Positioned {...layout.tap}>
        <Button variant="bare" aria-label={labels.tap} onClick={pressTap}>
          <span className={styles.zone} />
        </Button>
      </Positioned>

      <Positioned {...layout.soap}>
        <Button variant="bare" aria-label={labels.soap} onClick={pressSoap}>
          {images.soap ? (
            <span className={styles.object} data-target={step === SOAP && !soapOut ? true : undefined}>
              <Image source={images.soap} alt="" fit="cover" />
            </span>
          ) : (
            <span className={styles.zone} />
          )}
        </Button>
      </Positioned>

      {soapOut && step === SOAP && (
        <div
          className={styles.droplet}
          data-dragging={drag ? true : undefined}
          style={
            drag
              ? { left: drag.x, top: drag.y }
              : { left: layout.soap.left + layout.soap.width / 2, top: layout.soap.top + layout.soap.height + DROPLET_GAP }
          }
        >
          <Button variant="bare" aria-label={labels.droplet} data-droplet="" onClick={pressDroplet}>
            <span className={styles.dropletShape} />
          </Button>
        </div>
      )}

      <Positioned {...layout.towel}>
        <Button variant="bare" aria-label={labels.towel} onClick={pressTowel}>
          {images.towel ? (
            <span className={styles.object} data-target={step === DRY && !towel ? true : undefined}>
              <Image source={images.towel} alt="" fit="cover" />
            </span>
          ) : (
            <span className={styles.zone} />
          )}
        </Button>
      </Positioned>

      {!done && (
        // Top left, beside the button that reopens the statement.
        <Positioned top={24} left={128} width={720}>
          <Surface tone="opaque" padding="md" className={styles.hint}>
            <output className={styles.status}>
              <Text size="body-sm" weight="bold">
                {step === PARTS ? `${zoneLabel.label}. ${zoneLabel.hint}` : labels.hints[step]}
              </Text>
              {motion && wrongMotion && (
                <Text size="small" weight="bold">
                  {labels.wrongMotion}
                </Text>
              )}
            </output>
            {(step === WET || step === PARTS || step === RINSE || (step === DRY && towel)) && (
              <div className={styles.meter} aria-hidden="true">
                <span style={{ width: percent(progress) }} />
              </div>
            )}
          </Surface>
        </Positioned>
      )}

      <Positioned top={96} right={64} width={520}>
        <Surface tone="opaque" padding="md" className={styles.checklist}>
          <Text size="body-sm" weight="bold">
            {labels.checklistTitle}
          </Text>
          <ol className={styles.steps}>
            {labels.steps.map((label, index) => {
              const state = index < step ? 'done' : index === step ? 'current' : 'todo'
              return (
                <li key={label} className={styles.step} data-state={state}>
                  <span className={styles.marker}>{index + 1}</span>
                  <div>
                    <Text size="small">{label}</Text>
                    {/* The parts of the hands, always listed so the checklist never changes size. */}
                    {index === PARTS && (
                      <ul className={styles.zones}>
                        {labels.zones.map((item, i) => {
                          const partDone = state === 'done' || (state === 'current' && i < zone)
                          return (
                            <li key={item.label} data-done={partDone || undefined}>
                              <Text as="span" size="small">
                                {partDone ? '✓ ' : '– '}
                                {item.label}
                              </Text>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </Surface>
      </Positioned>
    </div>
  )
}
