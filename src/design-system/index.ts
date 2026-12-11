// Public API of the Studio LXD design system. Game code imports UI only from
// here; the internals of this folder are private (enforced by oxlint).
//
// Levels: layout → atoms → molecules → organisms → templates. Each level is
// built only from the levels below it; only atoms render semantic HTML.

// Self-hosted Google Fonts (see tokens/primitive/typography.json).
// Only the Latin subsets: the Korean files would bloat the SCORM package.
import '@fontsource/momo-trust-display/latin.css'
import '@fontsource/momo-trust-display/latin-ext.css'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-ext-400.css'
import '@fontsource/poppins/latin-700.css'
import '@fontsource/poppins/latin-ext-700.css'
import './generated/tokens.css'
import './styles/base.css'

export { tokens, type TokenName } from './generated/tokens'
export type { ImageSource, StageLayer } from './types'
export type { VoiceClip, VoiceWord } from './voice'
export type { DesignSystemStrings, VoiceSync } from './hooks/useDesignSystem'
export { DesignSystemProvider } from './providers/DesignSystemProvider'

// Utilities
export { VisuallyHidden } from './components/utilities/VisuallyHidden/VisuallyHidden'

// Layout
export { Layer } from './components/layout/Layer/Layer'
export { Positioned } from './components/layout/Positioned/Positioned'

// Atoms
export { Button } from './components/atoms/Button/Button'
export { GestureArrow, type GestureMotion } from './components/atoms/GestureArrow/GestureArrow'
export { GestureCursor } from './components/atoms/GestureCursor/GestureCursor'
export { Heading } from './components/atoms/Heading/Heading'
export { Icon, type IconName, type IconTone } from './components/atoms/Icon/Icon'
export { Image } from './components/atoms/Image/Image'
export { Label } from './components/atoms/Label/Label'
export { Logo } from './components/atoms/Logo/Logo'
export { Radio } from './components/atoms/Radio/Radio'
export { Stamp } from './components/atoms/Stamp/Stamp'
export { Switch } from './components/atoms/Switch/Switch'
export { Surface } from './components/atoms/Surface/Surface'
export { Text } from './components/atoms/Text/Text'
export { TextInput } from './components/atoms/TextInput/TextInput'
export { Video, type VideoHandle } from './components/atoms/Video/Video'

// Molecules
export { ActivityTitle } from './components/molecules/ActivityTitle/ActivityTitle'
export { ChoiceCard } from './components/molecules/ChoiceCard/ChoiceCard'
export { FeedbackPanel, type Feedback } from './components/molecules/FeedbackPanel/FeedbackPanel'
export { IconButton } from './components/molecules/IconButton/IconButton'
export { IdCard } from './components/molecules/IdCard/IdCard'
export { InlineAlert } from './components/molecules/InlineAlert/InlineAlert'
export { MediaTile } from './components/molecules/MediaTile/MediaTile'
export { MenuList, type MenuListItem } from './components/molecules/MenuList/MenuList'
export { NarrationBox } from './components/molecules/NarrationBox/NarrationBox'
export { OptionButtons, type OptionButton } from './components/molecules/OptionButtons/OptionButtons'
export { PictogramCard } from './components/molecules/PictogramCard/PictogramCard'
export { PromptPanel } from './components/molecules/PromptPanel/PromptPanel'
export { RadioOption } from './components/molecules/RadioOption/RadioOption'
export { TabletFrame } from './components/molecules/TabletFrame/TabletFrame'
export { TextField } from './components/molecules/TextField/TextField'
export { Typewriter } from './components/molecules/Typewriter/Typewriter'

// Organisms
export { ChoiceCardGroup, type ChoiceCardOption } from './components/organisms/ChoiceCardGroup/ChoiceCardGroup'
export { Dialog } from './components/organisms/Dialog/Dialog'
export {
  HotspotFigure,
  type FigureBox,
  type FigureSpot,
  type FigureZoom,
} from './components/organisms/HotspotFigure/HotspotFigure'
export { HotspotMatch, type Hotspot, type MatchItem, type PictureArea } from './components/organisms/HotspotMatch/HotspotMatch'
export { HandWashing, type HandWashingLabels } from './components/organisms/HandWashing/HandWashing'
export { WoundCare, type WoundCareLabels } from './components/organisms/WoundCare/WoundCare'
export { Notebook, type NotebookBlock } from './components/organisms/Notebook/Notebook'
export { Hud } from './components/organisms/Hud/Hud'
export { MediaGallery, type MediaGalleryItem } from './components/organisms/MediaGallery/MediaGallery'
export { Poster } from './components/organisms/Poster/Poster'
export { QuestionPanel } from './components/organisms/QuestionPanel/QuestionPanel'
export { SpeechBubble } from './components/organisms/SpeechBubble/SpeechBubble'
export { SwipeCard, type SwipeCardHandle, type SwipeDirection } from './components/organisms/SwipeCard/SwipeCard'
export {
  SwipeSorter,
  type SwipeSorterHandle,
  type SwipeSorterItem,
  type SwipeSorterLabels,
} from './components/organisms/SwipeSorter/SwipeSorter'

// Templates
export { ActivityScene, type ActivityStatement } from './components/templates/ActivityScene/ActivityScene'
export { DialogueScene } from './components/templates/DialogueScene/DialogueScene'
export { RotateDeviceScreen } from './components/templates/RotateDeviceScreen/RotateDeviceScreen'
export { SceneFrame } from './components/templates/SceneFrame/SceneFrame'
export { SplashScreen } from './components/templates/SplashScreen/SplashScreen'
export { Stage, STAGE_HEIGHT, STAGE_WIDTH } from './components/templates/Stage/Stage'
