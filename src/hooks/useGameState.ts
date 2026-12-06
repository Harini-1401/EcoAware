import { useMemo } from 'react'
import { ECO_AREAS } from '@/data/ecoAreas'
import { MISSIONS } from '@/data/missions'
import { getAreaHotspots } from '@/data/restoration'
import { useGame } from '@/context/GameContext'
import { areaRestorationPercent, getLevelProgress, overallRestorationPercent } from '@/utils/gameLogic'

/**
 * Read-only view of the game state with several derived values that pages and
 * components need. Keeps all the calculation logic in one place.
 */
export function useGameState() {
  const game = useGame()
  const { state } = game

  return useMemo(() => {
    const levelProgress = getLevelProgress(state.points.lifetime)

    const areaProgress = ECO_AREAS.map((area) => {
      const hotspots = getAreaHotspots(area.id)
      const cleaned = hotspots.filter((h) => state.island.cleanedHotspotIds.includes(h.id)).length
      return {
        area,
        totalHotspots: hotspots.length,
        cleanedHotspots: cleaned,
        percent: areaRestorationPercent(state, hotspots.length, area.id),
        unlocked: state.island.unlockedAreaIds.includes(area.id),
        restored: state.island.restoredAreaIds.includes(area.id),
      }
    })

    const missionsCompleted = state.completedMissionIds.length
    const missionTotal = MISSIONS.length

    return {
      ...game,
      levelProgress,
      areaProgress,
      missionsCompleted,
      missionTotal,
      missionsPercent: missionTotal === 0 ? 0 : Math.round((missionsCompleted / missionTotal) * 100),
      restorationPercent: overallRestorationPercent(state),
      unlockedAreas: ECO_AREAS.filter((a) => state.island.unlockedAreaIds.includes(a.id)),
      lockedAreas: ECO_AREAS.filter((a) => !state.island.unlockedAreaIds.includes(a.id)),
    }
  }, [game, state])
}
