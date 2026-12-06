import type { GameState } from '@/types'

export const STORAGE_KEY = 'ecoaware.save.v1'
export const SAVE_VERSION = 1

/** Safely read + parse a JSON value from localStorage. */
export function readJSON<T>(key: string): T | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return null
    return JSON.parse(raw) as T
  } catch {
    // Corrupted payload — remove it so a fresh save can be created.
    try {
      window.localStorage.removeItem(key)
    } catch {
      /* ignore */
    }
    return null
  }
}

/** Safely persist a JSON value to localStorage. Returns success flag. */
export function writeJSON(key: string, value: unknown): boolean {
  if (typeof window === 'undefined') return false
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function removeKey(key: string): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(key)
  } catch {
    /* ignore */
  }
}

export function isStorageAvailable(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const probe = '__ecoaware_probe__'
    window.localStorage.setItem(probe, '1')
    window.localStorage.removeItem(probe)
    return true
  } catch {
    return false
  }
}

/**
 * Defensive merge of a (possibly older / partial / corrupted) persisted state
 * with the current defaults. Guarantees every required field exists and that
 * numeric values are finite and non-negative.
 */
export function sanitizeState(raw: unknown, defaults: GameState): GameState {
  if (!raw || typeof raw !== 'object') return defaults
  const src = raw as Partial<GameState> & Record<string, unknown>

  const num = (value: unknown, fallback: number): number => {
    const n = typeof value === 'number' ? value : Number(value)
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : fallback
  }

  const arr = <T>(value: unknown, fallback: T[]): T[] =>
    Array.isArray(value) ? (value as T[]) : fallback

  const points = (src.points ?? {}) as Partial<GameState['points']>
  const daily = (src.daily ?? {}) as Partial<GameState['daily']>
  const quiz = (src.quiz ?? {}) as Partial<GameState['quiz']>
  const stats = (src.stats ?? {}) as Partial<GameState['stats']>
  const island = (src.island ?? {}) as Partial<GameState['island']>
  const settings = (src.settings ?? {}) as Partial<GameState['settings']>
  const profile = (src.profile ?? {}) as Partial<GameState['profile']>

  return {
    version: SAVE_VERSION,
    profile: {
      name:
        typeof profile.name === 'string' && profile.name.trim()
          ? profile.name.trim().slice(0, 24)
          : defaults.profile.name,
      joinedAt:
        typeof profile.joinedAt === 'string' ? profile.joinedAt : defaults.profile.joinedAt,
    },
    points: {
      available: num(points.available, defaults.points.available),
      lifetime: num(points.lifetime, defaults.points.lifetime),
      spent: num(points.spent, defaults.points.spent),
    },
    completedMissionIds: arr<string>(src.completedMissionIds, []),
    daily: {
      date: typeof daily.date === 'string' ? daily.date : defaults.daily.date,
      completedIds: arr<string>(daily.completedIds, []),
    },
    minigameBestScores:
      src.minigameBestScores && typeof src.minigameBestScores === 'object'
        ? (src.minigameBestScores as Record<string, number>)
        : {},
    quiz: {
      attempts: num(quiz.attempts, 0),
      bestPercentage: num(quiz.bestPercentage, 0),
      lastPercentage: num(quiz.lastPercentage, 0),
      correctAnswers: num(quiz.correctAnswers, 0),
      questionsAnswered: num(quiz.questionsAnswered, 0),
    },
    stats: {
      missionsCompleted: num(stats.missionsCompleted, 0),
      minigamesCompleted: num(stats.minigamesCompleted, 0),
      quizCorrectAnswers: num(stats.quizCorrectAnswers, 0),
      quizQuestionsAnswered: num(stats.quizQuestionsAnswered, 0),
      treesPlanted: num(stats.treesPlanted, 0),
      wasteSorted: num(stats.wasteSorted, 0),
      waterChallengesCompleted: num(stats.waterChallengesCompleted, 0),
      areasRestored: num(stats.areasRestored, 0),
    },
    island: {
      plantedTrees: arr(island.plantedTrees, []),
      cleanedHotspotIds: arr<string>(island.cleanedHotspotIds, []),
      unlockedAreaIds: arr<string>(island.unlockedAreaIds, ['main-island']) as GameState['island']['unlockedAreaIds'],
      restoredAreaIds: arr<string>(island.restoredAreaIds, []) as GameState['island']['restoredAreaIds'],
      protectedWildlifeIds: arr<string>(island.protectedWildlifeIds, []),
      purchasedUpgradeIds: arr<string>(island.purchasedUpgradeIds, []),
      visitedAreaIds: arr<string>(island.visitedAreaIds, ['main-island']) as GameState['island']['visitedAreaIds'],
    },
    achievementIds: arr<string>(src.achievementIds, []),
    settings: {
      soundEnabled: settings.soundEnabled ?? defaults.settings.soundEnabled,
      animationsEnabled: settings.animationsEnabled ?? defaults.settings.animationsEnabled,
      reducedMotion: settings.reducedMotion ?? defaults.settings.reducedMotion,
    },
    activity: arr(src.activity, []).slice(0, 40),
  }
}
