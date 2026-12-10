import { ui } from '../content/ui'
import { Dialog, Heading, Layer, Positioned, Switch } from '../design-system'
import { useSettings } from './settings'

interface SettingsDialogProps {
  onClose: () => void
}

// The player's settings (voice-overs, sound effects) over a light backdrop.
// Opened from the title screen and from the settings button on every scene;
// the caller makes the rest of the stage inert while it is open.
export function SettingsDialog({ onClose }: SettingsDialogProps) {
  const { settings, setSetting } = useSettings()

  return (
    <Layer layer="dialog" backdrop>
      <Positioned center="both" width={900}>
        <Dialog label={ui.settings.title} closeLabel={ui.settings.close} closeInCorner onClose={onClose}>
          <Heading level={2} variant="panel">
            {ui.settings.title}
          </Heading>
          <Switch label={ui.settings.voice} checked={settings.voice} onChange={(on) => setSetting('voice', on)} />
          <Switch label={ui.settings.effects} checked={settings.effects} onChange={(on) => setSetting('effects', on)} />
        </Dialog>
      </Positioned>
    </Layer>
  )
}
