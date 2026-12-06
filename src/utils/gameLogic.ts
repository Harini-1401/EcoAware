import type { GameState, LevelDefinition, PlayerStats } from '@/types'
import { todayKey } from '@/utils/dateUtils'

/* ----------------------------------------------------------------- Levels */

export const LEVELS: LevelDefinition[] = [
  { level: 1, name: 'Eco Beginner', minPoints: 0, blurb: 'Every journey starts with a single action.' },
  { level: 2, name: 'Nature Friend', minPoints: 150, blurb: 'You are building greener habits.' },
  { level: 3, name: 'Green Guardian', minPoints: 400, blurb: 'Your island is waking up.' },
  { level: 4, name: 'Earth Protector', minPoints: 800, blurb: 'A real force for the planet.' },
  { level: 5, name: 'Planet Champion', minPoints: 1400, blurb: 'You lead by example — the island thrives.' },
]

export function getLevelForPoints(lifetimePoints: number): LevelDefinition {
  let current = LEVELS[0]
  for (const level of LEVELS) {
    if (lifetimePoints >= level.minPoints) current = level
  }
  return current
}

export function getNextLevel(lifetimePoints: number): LevelDefinition | null {
  return LEVELS.find((level) => level.minPoints > lifetimePoints) ?? null
}

export interface LevelProgress {
  current: LevelDefinition
  next: LevelDefinition | null
  /** 0-100 progress within the current level band */
  percent: number
  pointsToNext: number
  isMax: boolean
}

export function getLevelProgress(lifetimePoints: number): LevelProgress {
  const current = getLevelForPoints(lifetimePoints)
  const next = getNextLevel(lifetimePoints)
  if (!next) {
    return { current, next: null, percent: 100, pointsToNext: 0, isMax: true }
  }
  const band = next.minPoints - current.minPoints
  const gained = lifetimePoints - current.minPoints
  const percent = band <= 0 ? 100 : Math.min(100, Math.max(0, Math.round((gained / band) * 100)))
  return { current, next, percent, pointsToNext: next.minPoints - lifetimePoints, isMax: false }
}

/* ------------------------------------------------------- Initial state */

export function createInitialStats(): PlayerStats {
  return {
    missionsCompleted: 0,
    minigamesCompleted: 0,
    quizCorrectAnswers: 0,
    quizQuestionsAnswered: 0,
    treesPlanted: 0,
    wasteSorted: 0,
    waterChallengesCompleted: 0,
    areasRestored: 0,
  }
}

export function createInitialState(): GameState {
  return {
    version: 1,
    profile: {
      name: 'Eco Explorer',
      joinedAt: new Date().toISOString(),
    },
    points: { available: 60, lifetime: 60, spent: 0 },
    completedMissionIds: [],
    daily: { date: todayKey(), completedIds: [] },
    minigameBestScores: {},
    quiz: {
      attempts: 0,
      bestPercentage: 0,
      lastPercentage: 0,
      correctAnswers: 0,
      questionsAnswered: 0,
    },
    stats: createInitialStats(),
    island: {
      plantedTrees: [],
      cleanedHotspotIds: [],
      unlockedAreaIds: ['main-island'],
      restoredAreaIds: [],
      protectedWildlifeIds: [],
      purchasedUpgradeIds: [],
      visitedAreaIds: ['main-island'],
    },
    achievementIds: [],
    settings: { soundEnabled: true, animationsEnabled: true, reducedMotion: false },
    activity: [
      {
        id: 'welcome',
        at: Date.now(),
        kind: 'restore',
        message: 'Welcome to EcoAware! Your island needs you.',
        points: 60,
      },
    ],
  }
}

/* ------------------------------------------------------------- Helpers */

/** Unique-ish id generator that works without crypto.randomUUID fallbacks. */
export function uid(prefix = 'id'): string {
  const rand = Math.random().toString(36).slice(2, 9)
  return `${prefix}_${Date.now().toString(36)}_${rand}`
}

/** Restore % of an area: cleaned hotspots + planted trees, capped at 100. */
export function areaRestorationPercent(
  state: GameState,
  hotspotCount: number,
  areaId: string,
  maxTrees = 6,
): number {
  const cleaned = state.island.cleanedHotspotIds.filter((id) => id.startsWith(areaId)).length
  const trees = state.island.plantedTrees.filter((t) => t.areaId === areaId).length
  const hotspotScore = hotspotCount > 0 ? (cleaned / hotspotCount) * 100 : 0
  const treeScore = Math.min(1, trees / maxTrees) * 100
  // Hotspots dominate; trees fine-tune the completion.
  const total = hotspotScore * 0.75 + treeScore * 0.25
  return Math.min(100, Math.round(total))
}

export function overallRestorationPercent(state: GameState): number {
  const areaTotal = 5
  let sum = 0
  for (const area of state.island.unlockedAreaIds) {
    sum += state.island.restoredAreaIds.includes(area) ? 100 : 45
  }
  // Locked areas contribute 0.
  return Math.round(sum / areaTotal)
}
