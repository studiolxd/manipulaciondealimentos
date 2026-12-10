import { useCallback, useRef, useState } from 'react'
import { ui } from '../content/ui'
import { Hud, IconButton, Layer, Stage } from '../design-system'
import { scenes } from '../scenes/registry'
import type { SceneId } from '../scenes/sceneIds'
import { DevSceneMenu } from './DevSceneMenu'
import { CurrentScene, useGame } from './game'
import { SameBackgroundContext } from './sameBackground'
import { SettingsDialog } from './SettingsDialog'

interface SceneHostProps {
  /** The settings are open (the game waits behind them, see App). */
  settingsOpen: boolean
  onSettingsOpenChange: (open: boolean) => void
}

// Renders the current scene on the stage; the stage curtain fades between scenes.
// A settings button floats in the top-right corner of every scene but the
// title screen, which has its own; scene HUDs leave that corner free.
export function SceneHost({ settingsOpen, onSettingsOpenChange }: SceneHostProps) {
  const { curtainClosed, paused, sceneId, sceneReady, goTo } = useGame()
  const [sceneMenuOpen, setSceneMenuOpen] = useState(false)
  const settingsButtonRef = useRef<HTMLButtonElement>(null)
  const showSettingsButton = sceneId !== 'welcome'
  // A change between two scenes with the same background keeps the curtain
  // open; the stage is only inert until the new scene is ready.
  const [sameBackground, setSameBackground] = useState(false)
  const goToSameBackground = useCallback(
    (next: SceneId) => {
      setSameBackground(true)
      goTo(next)
    },
    [goTo],
  )
  // Once the new scene is ready, the next change fades again.
  const [wasReady, setWasReady] = useState(sceneReady)
  if (sceneReady !== wasReady) {
    setWasReady(sceneReady)
    if (sceneReady) setSameBackground(false)
  }

  return (
    <Stage inert={paused || (sameBackground && !sceneReady)} curtainClosed={curtainClosed && !sameBackground}>
      <Layer inert={sceneMenuOpen || settingsOpen}>
        <SameBackgroundContext value={goToSameBackground}>
          <CurrentScene scenes={scenes} />
        </SameBackgroundContext>
      </Layer>
      {showSettingsButton && (
        <Layer layer="over-hud" inert={sceneMenuOpen || settingsOpen}>
          <Hud
            reserveCorner={false}
            end={
              <IconButton
                ref={settingsButtonRef}
                icon="settings"
                label={ui.settings.open}
                opensDialog
                hud
                onClick={() => onSettingsOpenChange(true)}
              />
            }
          />
        </Layer>
      )}
      {settingsOpen && (
        <SettingsDialog
          onClose={() => {
            onSettingsOpenChange(false)
            settingsButtonRef.current?.focus()
          }}
        />
      )}
      {import.meta.env.DEV && <DevSceneMenu open={sceneMenuOpen} onOpenChange={setSceneMenuOpen} />}
    </Stage>
  )
}
