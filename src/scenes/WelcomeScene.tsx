import { useState } from 'react'
import { image } from '../content/images'
import { welcome } from '../content/scenes'
import { ui } from '../content/ui'
import { Button, Layer, Positioned, SceneFrame } from '../design-system'
import { useGame } from '../game/game'
import { SettingsDialog } from '../game/SettingsDialog'

// Title screen on every load: begins the game, or continues it when the LMS
// has progress from a previous session. Settings (voice-overs, sound effects)
// open from here with a labelled button; on the other scenes, from the
// settings button in the HUD row (see SceneHost).
export function WelcomeScene() {
  const { sceneReady, paused, hasProgress, start } = useGame()
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <SceneFrame
      heading={welcome.heading}
      visibleHeadingTop={165}
      headingVariant="title"
      background={image('facadeBackground')}
      backgroundAlt=""
      focusHeading={sceneReady}
    >
      {/* After the logo or the rotate-device screen, so its entrance is seen. */}
      {sceneReady && !paused && (
        <Layer inert={settingsOpen}>
          <Positioned bottom={240} center="x">
            <Button claimFocus advance onClick={start}>
              {hasProgress ? welcome.resume : welcome.start}
            </Button>
          </Positioned>
          <Positioned top={48} right={64}>
            <Button variant="secondary" aria-haspopup="dialog" onClick={() => setSettingsOpen(true)}>
              {ui.settings.open}
            </Button>
          </Positioned>
        </Layer>
      )}
      {settingsOpen && <SettingsDialog onClose={() => setSettingsOpen(false)} />}
    </SceneFrame>
  )
}
