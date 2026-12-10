import { usePortrait } from '@studiolxd/tramoya'
import { useState } from 'react'
import { designSystemStrings, ui } from './content/ui'
import { DesignSystemProvider, RotateDeviceScreen, SplashScreen, type VoiceSync } from './design-system'
import { GameProvider, isSceneId } from './game/game'
import { SceneHost } from './game/SceneHost'
import { SettingsProvider } from './game/SettingsProvider'
import { useSettings } from './game/settings'
import { tracking } from './game/tracking'
import type { SceneId } from './scenes/sceneIds'

// During development, ?voiceSync=even types voiced text at an even pace instead
// of word by word, to compare both.
const voiceSync: VoiceSync =
  import.meta.env.DEV && new URLSearchParams(window.location.search).get('voiceSync') === 'even' ? 'even' : 'words'

// During development, ?scene=<id> starts the game at that scene instead of
// resuming from the LMS.
function startScene(): SceneId | undefined {
  const requested = new URLSearchParams(window.location.search).get('scene')
  return import.meta.env.DEV && isSceneId(requested) ? requested : undefined
}

export default function App() {
  return (
    <SettingsProvider>
      <Game />
    </SettingsProvider>
  )
}

function Game() {
  const { settings } = useSettings()
  const portrait = usePortrait()
  const [initialScene] = useState(startScene)
  // Outside an LMS (e.g. the public demo) the game opens with the Studio LXD
  // logo, except when development jumps straight to a scene.
  const [splash, setSplash] = useState(!tracking.inLms && initialScene === undefined)
  const paused = portrait || splash
  // Voice-overs and typing wait while the settings are open; the stage stays usable for the dialog.
  const [settingsOpen, setSettingsOpen] = useState(false)
  return (
    <DesignSystemProvider
      strings={designSystemStrings}
      paused={paused || settingsOpen}
      soundEffects={settings.effects}
      voiceOvers={settings.voice}
      voiceSync={voiceSync}
    >
      <GameProvider startScene={initialScene} paused={paused}>
        <SceneHost settingsOpen={settingsOpen} onSettingsOpenChange={setSettingsOpen} />
        {portrait && <RotateDeviceScreen title={ui.rotateDevice.title} />}
        {splash && <SplashScreen onFinished={() => setSplash(false)} />}
      </GameProvider>
    </DesignSystemProvider>
  )
}
