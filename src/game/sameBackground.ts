import { createContext, useContext } from 'react'
import type { SceneId } from '../scenes/sceneIds'

// Going to a scene with the same background as the current one: there is
// nothing to fade, so the stage curtain stays open and the new scene simply
// takes the place of the old one (see SceneHost).
export const SameBackgroundContext = createContext<(sceneId: SceneId) => void>(() => {})

/** Like goTo, without the fade, for a scene that shares the current background. */
export function useGoToSameBackground(): (sceneId: SceneId) => void {
  return useContext(SameBackgroundContext)
}
