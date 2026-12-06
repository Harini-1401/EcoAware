import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { getAchievement } from '@/data/achievements'
import { getArea, ECO_AREAS } from '@/data/ecoAreas'
import { MISSIONS } from '@/data/missions'
import { getAreaHotspots, getTreeType, UPGRADES, WILDLIFE } from '@/data/restoration'
import type {
  Achievement,
  AchievementCelebration,
  EcoAreaId,
  GameSettings,
  GameState,
  Toast,
} from '@/types'
import { getLevelForPoints, uid } from '@/utils/gameLogic'
import { awardPoints, evaluateAchievements, spendPoints } from '@/utils/rewardSystem'
import { playCue } from '@/utils/sound'
import {
  isStorageAvailable,
  readJSON,
  removeKey,
  sanitizeState,
  STORAGE_KEY,
  writeJSON,
} from '@/utils/storageUtils'
import { todayKey } from '@/utils/dateUtils'
import { createInitialState } from '@/utils/gameLogic'

/* --------------------------------------------------------------- Types */

export interface ActionResult {
  ok: boolean
  message: string
  unlocked: Achievement[]
  points?: number
}

interface GameContextValue {
  state: GameState
  storageAvailable: boolean
  toasts: Toast[]
  celebrations: AchievementCelebration[]

  // Economy / activity
  rewardActivity: (amount: number, message: string, kind?: Toast['tone']) => void

  // Missions
  completeMission: (missionId: string) => ActionResult
  completeDaily: (missionId: string, reward: number) => ActionResult

  // Mini-games
  recordMinigame: (gameId: string, score: number, reward: number, meta?: { wasteSorted?: number; waterChallenge?: boolean }) => ActionResult
  recordQuiz: (payload: { percentage: number; correct: number; total: number }) => ActionResult

  // Island restoration
  plantTree: (typeId: string, areaId: EcoAreaId, x: number, y: number) => ActionResult
  cleanHotspot: (hotspotId: string) => ActionResult
  unlockArea: (areaId: EcoAreaId) => ActionResult
  protectWildlife: (speciesId: string) => ActionResult
  purchaseUpgrade: (upgradeId: string) => ActionResult
  visitArea: (areaId: EcoAreaId) => void

  // Profile & settings
  setName: (name: string) => void
  updateSettings: (patch: Partial<GameSettings>) => void
  resetGame: () => void

  // UI
  pushToast: (toast: Omit<Toast, 'id'>) => void
  dismissToast: (id: string) => void
  dismissCelebration: (id: string) => void
  playSound: (cue: Parameters<typeof playCue>[0]) => void
}

const GameContext = createContext<GameContextValue | null>(null)

/* ------------------------------------------------------------- Provider */

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(() => {
    const stored = readJSON<GameState>(STORAGE_KEY)
    return sanitizeState(stored, createInitialState())
  })
  const [toasts, setToasts] = useState<Toast[]>([])
  const [celebrations, setCelebrations] = useState<AchievementCelebration[]>([])
  const [storageAvailable] = useState(() => isStorageAvailable())

  const stateRef = useRef(state)
  stateRef.current = state

  /* Persist on every change (immediate save requirement). */
  useEffect(() => {
    writeJSON(STORAGE_KEY, state)
  }, [state])

  /* Keep the document in sync with the motion/animation settings. */
  useEffect(() => {
    if (typeof document === 'undefined') return
    document.documentElement.dataset.reducedMotion = state.settings.reducedMotion ? 'true' : 'false'
  }, [state.settings.reducedMotion])

  useEffect(() => {
    if (typeof document === 'undefined') return
    document.documentElement.dataset.animations = state.settings.animationsEnabled ? 'on' : 'off'
  }, [state.settings.animationsEnabled])

  /* Roll the daily missions over when the local date changes. */
  useEffect(() => {
    const today = todayKey()
    if (stateRef.current.daily.date !== today) {
      const rolled: GameState = { ...stateRef.current, daily: { date: today, completedIds: [] } }
      stateRef.current = rolled
      setState(rolled)
    }
  }, [])

  const playSound = useCallback((cue: Parameters<typeof playCue>[0]) => {
    playCue(cue, stateRef.current.settings.soundEnabled)
  }, [])

  const pushToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = uid('toast')
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 4600)
  }, [])

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const dismissCelebration = useCallback((id: string) => {
    setCelebrations((prev) => prev.filter((c) => c.celebrationId !== id))
  }, [])

  /**
   * Central commit. Runs a mutation, evaluates achievements, fires the
   * achievement celebrations/toasts exactly once, and returns the new state.
   */
  const commit = useCallback(
    (mutator: (current: GameState) => GameState): { next: GameState; unlocked: Achievement[] } => {
      const current = stateRef.current
      const mutated = mutator(current)
      const { state: withAchievements, unlocked } = evaluateAchievements(mutated)
      stateRef.current = withAchievements
      setState(withAchievements)

      if (unlocked.length > 0) {
        setCelebrations((prev) => [
          ...prev,
          ...unlocked.map((a) => ({ ...a, celebrationId: uid('celebrate') })),
        ])
        for (const achievement of unlocked) {
          pushToast({
            title: `Achievement: ${achievement.name}`,
            message: achievement.description,
            tone: 'achievement',
            icon: achievement.icon,
          })
        }
        playCue('achievement', stateRef.current.settings.soundEnabled)
      }
      return { next: withAchievements, unlocked }
    },
    [pushToast],
  )

  /* --------------------------------------------------------- Economy */

  const rewardActivity = useCallback(
    (amount: number, message: string, kind: Toast['tone'] = 'reward') => {
      const before = stateRef.current.points.available
      const { next, unlocked } = commit((s) =>
        awardPoints(s, amount, message, kind === 'achievement' ? 'achievement' : 'restore'),
      )
      if (next.points.available > before) {
        pushToast({ title: `+${amount} EcoPoints`, message, tone: kind })
      }
      if (unlocked.length === 0) playCue('reward', stateRef.current.settings.soundEnabled)
    },
    [commit, pushToast],
  )

  /* --------------------------------------------------------- Missions */

  const completeMission = useCallback(
    (missionId: string): ActionResult => {
      const mission = MISSIONS.find((m) => m.id === missionId)
      if (!mission) return { ok: false, message: 'Mission not found.', unlocked: [] }
      if (stateRef.current.completedMissionIds.includes(missionId)) {
        return { ok: false, message: 'You have already completed this mission.', unlocked: [] }
      }
      const { next, unlocked } = commit((s) => {
        let draft: GameState = {
          ...s,
          completedMissionIds: [...s.completedMissionIds, missionId],
          stats: {
            ...s.stats,
            missionsCompleted: s.stats.missionsCompleted + 1,
            waterChallengesCompleted:
              mission.category === 'Water Conservation'
                ? s.stats.waterChallengesCompleted + 1
                : s.stats.waterChallengesCompleted,
          },
        }
        draft = awardPoints(draft, mission.reward, `Mission complete: ${mission.title}`, 'mission')
        return draft
      })
      if (next.completedMissionIds.includes(missionId)) {
        pushToast({
          title: `+${mission.reward} EcoPoints`,
          message: `Mission complete — ${mission.title}`,
          tone: 'success',
        })
        playCue('reward', next.settings.soundEnabled)
      }
      return {
        ok: true,
        message: `Mission complete! +${mission.reward} EcoPoints`,
        unlocked,
        points: mission.reward,
      }
    },
    [commit, pushToast],
  )

  const completeDaily = useCallback(
    (missionId: string, reward: number): ActionResult => {
      const today = todayKey()
      const current = stateRef.current
      const alreadyDone = current.daily.date === today && current.daily.completedIds.includes(missionId)
      if (alreadyDone) {
        return { ok: false, message: 'Daily challenge already completed today.', unlocked: [] }
      }
      const { next, unlocked } = commit((s) => {
        const base: GameState =
          s.daily.date === today ? s : { ...s, daily: { date: today, completedIds: [] } }
        let draft: GameState = {
          ...base,
          daily: { date: today, completedIds: [...base.daily.completedIds, missionId] },
        }
        draft = awardPoints(draft, reward, 'Daily challenge complete', 'daily')
        return draft
      })
      pushToast({ title: `+${reward} EcoPoints`, message: 'Daily challenge complete', tone: 'success' })
      playCue('reward', next.settings.soundEnabled)
      return { ok: true, message: `+${reward} EcoPoints`, unlocked, points: reward }
    },
    [commit, pushToast],
  )

  /* -------------------------------------------------------- Mini-games */

  const recordMinigame = useCallback(
    (
      gameId: string,
      score: number,
      reward: number,
      meta?: { wasteSorted?: number; waterChallenge?: boolean },
    ): ActionResult => {
      const current = stateRef.current
      const isFirstPlay = typeof current.minigameBestScores[gameId] !== 'number'
      const awarded = isFirstPlay ? reward : Math.max(5, Math.round(reward * 0.25))

      const { unlocked } = commit((s) => {
        const best = Math.max(s.minigameBestScores[gameId] ?? 0, score)
        let draft: GameState = {
          ...s,
          minigameBestScores: { ...s.minigameBestScores, [gameId]: best },
          stats: {
            ...s.stats,
            minigamesCompleted: s.stats.minigamesCompleted + 1,
            wasteSorted: s.stats.wasteSorted + (meta?.wasteSorted ?? 0),
            waterChallengesCompleted: meta?.waterChallenge
              ? s.stats.waterChallengesCompleted + 1
              : s.stats.waterChallengesCompleted,
          },
        }
        draft = awardPoints(draft, awarded, `Mini-game reward: ${gameId}`, 'game')
        return draft
      })
      return {
        ok: true,
        message: isFirstPlay
          ? `+${awarded} EcoPoints`
          : `+${awarded} EcoPoints (replay reward)`,
        unlocked,
        points: awarded,
      }
    },
    [commit],
  )

  const recordQuiz = useCallback(
    (payload: { percentage: number; correct: number; total: number }): ActionResult => {
      const current = stateRef.current
      const firstAttempt = current.quiz.attempts === 0
      const baseReward = payload.correct * 8 + (payload.percentage >= 80 ? 20 : 0)
      const awarded = firstAttempt ? baseReward : Math.max(5, Math.round(baseReward * 0.35))

      const { unlocked } = commit((s) => {
        let draft: GameState = {
          ...s,
          quiz: {
            attempts: s.quiz.attempts + 1,
            bestPercentage: Math.max(s.quiz.bestPercentage, payload.percentage),
            lastPercentage: payload.percentage,
            correctAnswers: s.quiz.correctAnswers + payload.correct,
            questionsAnswered: s.quiz.questionsAnswered + payload.total,
          },
          stats: {
            ...s.stats,
            quizCorrectAnswers: s.stats.quizCorrectAnswers + payload.correct,
            quizQuestionsAnswered: s.stats.quizQuestionsAnswered + payload.total,
          },
        }
        draft = awardPoints(draft, awarded, 'Eco Quiz reward', 'game')
        return draft
      })
      return {
        ok: true,
        message: firstAttempt ? `+${awarded} EcoPoints` : `+${awarded} EcoPoints (replay reward)`,
        unlocked,
        points: awarded,
      }
    },
    [commit],
  )

  /* -------------------------------------------------------- Restoration */

  const plantTree = useCallback(
    (typeId: string, areaId: EcoAreaId, x: number, y: number): ActionResult => {
      const tree = getTreeType(typeId)
      if (!tree) return { ok: false, message: 'Unknown tree type.', unlocked: [] }
      const current = stateRef.current
      const spent = spendPoints(current, tree.cost, `Planted a ${tree.name}`, 'restore')
      if (!spent.ok) {
        return { ok: false, message: 'Not enough EcoPoints to plant this tree.', unlocked: [] }
      }
      const { next, unlocked } = commit((s) => {
        let draft: GameState = {
          ...s,
          island: {
            ...s.island,
            plantedTrees: [
              ...s.island.plantedTrees,
              { id: uid('tree'), type: tree.id, areaId, x, y, plantedAt: Date.now() },
            ],
          },
          stats: { ...s.stats, treesPlanted: s.stats.treesPlanted + 1 },
        }
        draft = spendPoints(draft, tree.cost, `Planted a ${tree.name}`, 'restore').state
        return draft
      })
      pushToast({ title: `${tree.name} planted`, message: `-${tree.cost} EcoPoints`, tone: 'success' })
      playCue('plant', next.settings.soundEnabled)
      return { ok: true, message: `You planted a ${tree.name}!`, unlocked }
    },
    [commit, pushToast],
  )

  const cleanHotspot = useCallback(
    (hotspotId: string): ActionResult => {
      const current = stateRef.current
      const hotspot = ECO_AREAS.flatMap((area) => getAreaHotspots(area.id)).find(
        (h) => h.id === hotspotId,
      )
      if (!hotspot) return { ok: false, message: 'Location not found.', unlocked: [] }
      if (current.island.cleanedHotspotIds.includes(hotspotId)) {
        return { ok: false, message: 'This spot is already clean.', unlocked: [] }
      }
      const spent = spendPoints(current, hotspot.cost, `Cleaned: ${hotspot.label}`, 'restore')
      if (!spent.ok) {
        return { ok: false, message: 'Not enough EcoPoints to clean this spot.', unlocked: [] }
      }
      const { cost, label, areaId } = hotspot

      const { next, unlocked } = commit((s) => {
        let draft: GameState = {
          ...s,
          island: {
            ...s.island,
            cleanedHotspotIds: [...s.island.cleanedHotspotIds, hotspotId],
          },
        }
        draft = spendPoints(draft, cost, `Cleaned: ${label}`, 'restore').state

        // Auto-mark the area as restored once all its hotspots are clean.
        const areaHotspots = getAreaHotspots(areaId)
        const allClean = areaHotspots.every((h) => draft.island.cleanedHotspotIds.includes(h.id))
        if (allClean && !draft.island.restoredAreaIds.includes(areaId)) {
          draft = {
            ...draft,
            island: {
              ...draft.island,
              restoredAreaIds: [...draft.island.restoredAreaIds, areaId],
            },
            stats: { ...draft.stats, areasRestored: draft.stats.areasRestored + 1 },
          }
          draft = awardPoints(draft, 50, `Area restored: ${getArea(areaId)?.name ?? areaId}`, 'restore')
        }
        return draft
      })

      pushToast({ title: `${label} cleaned`, message: `-${cost} EcoPoints`, tone: 'success' })
      playCue('correct', next.settings.soundEnabled)
      return { ok: true, message: `${label} cleaned up!`, unlocked }
    },
    [commit, pushToast],
  )

  const unlockArea = useCallback(
    (areaId: EcoAreaId): ActionResult => {
      const area = getArea(areaId)
      if (!area) return { ok: false, message: 'Area not found.', unlocked: [] }
      const current = stateRef.current
      if (current.island.unlockedAreaIds.includes(areaId)) {
        return { ok: false, message: 'This area is already unlocked.', unlocked: [] }
      }
      const missingMissions = (area.requiredMissionIds ?? []).filter(
        (id) => !current.completedMissionIds.includes(id),
      )
      if (missingMissions.length > 0) {
        const titles = missingMissions
          .map((id) => MISSIONS.find((m) => m.id === id)?.title ?? id)
          .join(', ')
        return { ok: false, message: `Complete these missions first: ${titles}.`, unlocked: [] }
      }
      const missingAchievements = (area.requiredAchievementIds ?? []).filter(
        (id) => !current.achievementIds.includes(id),
      )
      if (missingAchievements.length > 0) {
        const names = missingAchievements
          .map((id) => getAchievement(id)?.name ?? id)
          .join(', ')
        return { ok: false, message: `Earn these achievements first: ${names}.`, unlocked: [] }
      }
      const spent = spendPoints(current, area.unlockCost, `Unlocked: ${area.name}`, 'unlock')
      if (!spent.ok) {
        return { ok: false, message: `You need ${area.unlockCost - current.points.available} more EcoPoints to unlock ${area.name}.`, unlocked: [] }
      }

      const { next, unlocked } = commit((s) => {
        let draft: GameState = {
          ...s,
          island: {
            ...s.island,
            unlockedAreaIds: [...s.island.unlockedAreaIds, areaId],
            visitedAreaIds: [...s.island.visitedAreaIds, areaId],
          },
        }
        draft = spendPoints(draft, area.unlockCost, `Unlocked: ${area.name}`, 'unlock').state
        return draft
      })
      pushToast({ title: `${area.name} unlocked!`, message: `-${area.unlockCost} EcoPoints`, tone: 'success' })
      playCue('reward', next.settings.soundEnabled)
      return { ok: true, message: `${area.name} is now available to restore!`, unlocked }
    },
    [commit, pushToast],
  )

  const protectWildlife = useCallback(
    (speciesId: string): ActionResult => {
      const species = WILDLIFE.find((w) => w.id === speciesId)
      if (!species) return { ok: false, message: 'Species not found.', unlocked: [] }
      const current = stateRef.current
      if (current.island.protectedWildlifeIds.includes(speciesId)) {
        return { ok: false, message: `${species.name} is already protected here.`, unlocked: [] }
      }
      const spent = spendPoints(current, species.cost, `Protected: ${species.name}`, 'restore')
      if (!spent.ok) {
        return { ok: false, message: `You need ${species.cost - current.points.available} more EcoPoints to protect the ${species.name}.`, unlocked: [] }
      }
      const { next, unlocked } = commit((s) => {
        let draft: GameState = {
          ...s,
          island: {
            ...s.island,
            protectedWildlifeIds: [...s.island.protectedWildlifeIds, speciesId],
          },
        }
        draft = spendPoints(draft, species.cost, `Protected: ${species.name}`, 'restore').state
        return draft
      })
      pushToast({ title: `${species.name} protected`, message: `-${species.cost} EcoPoints`, tone: 'success' })
      playCue('reward', next.settings.soundEnabled)
      return { ok: true, message: `You protected the ${species.name}!`, unlocked }
    },
    [commit, pushToast],
  )

  const purchaseUpgrade = useCallback(
    (upgradeId: string): ActionResult => {
      const upgrade = UPGRADES.find((u) => u.id === upgradeId)
      if (!upgrade) return { ok: false, message: 'Upgrade not found.', unlocked: [] }
      const current = stateRef.current
      if (current.island.purchasedUpgradeIds.includes(upgradeId)) {
        return { ok: false, message: `${upgrade.name} is already built.`, unlocked: [] }
      }
      const spent = spendPoints(current, upgrade.cost, `Built: ${upgrade.name}`, 'restore')
      if (!spent.ok) {
        return { ok: false, message: `You need ${upgrade.cost - current.points.available} more EcoPoints to build the ${upgrade.name}.`, unlocked: [] }
      }
      const { next, unlocked } = commit((s) => {
        let draft: GameState = {
          ...s,
          island: {
            ...s.island,
            purchasedUpgradeIds: [...s.island.purchasedUpgradeIds, upgradeId],
          },
        }
        draft = spendPoints(draft, upgrade.cost, `Built: ${upgrade.name}`, 'restore').state
        return draft
      })
      pushToast({ title: `${upgrade.name} built`, message: `-${upgrade.cost} EcoPoints`, tone: 'success' })
      playCue('reward', next.settings.soundEnabled)
      return { ok: true, message: `You built the ${upgrade.name}!`, unlocked }
    },
    [commit, pushToast],
  )

  const visitArea = useCallback((areaId: EcoAreaId) => {
    const current = stateRef.current
    if (current.island.visitedAreaIds.includes(areaId)) return
    commit((s) => ({
      ...s,
      island: { ...s.island, visitedAreaIds: [...s.island.visitedAreaIds, areaId] },
    }))
  }, [commit])

  /* --------------------------------------------------- Profile / settings */

  const setName = useCallback((name: string) => {
    const clean = name.trim().slice(0, 24) || 'Eco Explorer'
    commit((s) => ({ ...s, profile: { ...s.profile, name: clean } }))
  }, [commit])

  const updateSettings = useCallback((patch: Partial<GameSettings>) => {
    commit((s) => ({ ...s, settings: { ...s.settings, ...patch } }))
  }, [commit])

  const resetGame = useCallback(() => {
    removeKey(STORAGE_KEY)
    const fresh = createInitialState()
    stateRef.current = fresh
    setState(fresh)
    setToasts([])
    setCelebrations([])
    pushToast({ title: 'Progress reset', message: 'Your adventure starts fresh.', tone: 'info' })
  }, [pushToast])

  /* ------------------------------------------------------------- Value */

  const value = useMemo<GameContextValue>(
    () => ({
      state,
      storageAvailable,
      toasts,
      celebrations,
      rewardActivity,
      completeMission,
      completeDaily,
      recordMinigame,
      recordQuiz,
      plantTree,
      cleanHotspot,
      unlockArea,
      protectWildlife,
      purchaseUpgrade,
      visitArea,
      setName,
      updateSettings,
      resetGame,
      pushToast,
      dismissToast,
      dismissCelebration,
      playSound,
    }),
    [
      state,
      storageAvailable,
      toasts,
      celebrations,
      rewardActivity,
      completeMission,
      completeDaily,
      recordMinigame,
      recordQuiz,
      plantTree,
      cleanHotspot,
      unlockArea,
      protectWildlife,
      purchaseUpgrade,
      visitArea,
      setName,
      updateSettings,
      resetGame,
      pushToast,
      dismissToast,
      dismissCelebration,
      playSound,
    ],
  )

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

/* ------------------------------------------------------------- Hooks */

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within a GameProvider')
  return ctx
}

/** Convenience selectors derived from the raw state. */
export function useGameDerived() {
  const { state } = useGame()
  return useMemo(() => {
    const level = getLevelForPoints(state.points.lifetime)
    return {
      level,
      unlockedCount: state.island.unlockedAreaIds.length,
      totalAreas: ECO_AREAS.length,
    }
  }, [state.points.lifetime, state.island.unlockedAreaIds.length])
}

export { GameContext }
