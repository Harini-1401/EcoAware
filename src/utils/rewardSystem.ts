import { ACHIEVEMENTS } from '@/data/achievements'
import { MISSIONS } from '@/data/missions'
import { HOTSPOTS } from '@/data/restoration'
import type { Achievement, ActivityEntry, GameState } from '@/types'
import { getLevelForPoints, uid } from '@/utils/gameLogic'

/* ------------------------------------------------------------- Activity */

export function pushActivity(state: GameState, entry: Omit<ActivityEntry, 'id' | 'at'>): GameState {
  const record: ActivityEntry = { id: uid('act'), at: Date.now(), ...entry }
  return { ...state, activity: [record, ...state.activity].slice(0, 40) }
}

/* -------------------------------------------------------------- Points */

/** Add EcoPoints (lifetime + available) — the single source of truth. */
export function awardPoints(
  state: GameState,
  amount: number,
  message: string,
  kind: ActivityEntry['kind'] = 'restore',
): GameState {
  const safe = Math.max(0, Math.floor(amount))
  if (safe === 0) return state
  const next: GameState = {
    ...state,
    points: {
      available: state.points.available + safe,
      lifetime: state.points.lifetime + safe,
      spent: state.points.spent,
    },
  }
  return pushActivity(next, { kind, message, points: safe })
}

/** Spend EcoPoints. Returns ok=false when the player cannot afford it. */
export function spendPoints(
  state: GameState,
  amount: number,
  message: string,
  kind: ActivityEntry['kind'] = 'restore',
): { ok: boolean; state: GameState } {
  const safe = Math.max(0, Math.floor(amount))
  if (safe > state.points.available) {
    return { ok: false, state }
  }
  const next: GameState = {
    ...state,
    points: {
      available: state.points.available - safe,
      lifetime: state.points.lifetime,
      spent: state.points.spent + safe,
    },
  }
  return { ok: true, state: pushActivity(next, { kind, message, points: -safe }) }
}

/* ---------------------------------------------------- Derived counters */

function countMissionsInCategory(state: GameState, category: string): number {
  return state.completedMissionIds.filter((id) => {
    const mission = MISSIONS.find((m) => m.id === id)
    return mission?.category === category
  }).length
}

function isMainIslandFullyRestored(state: GameState): boolean {
  const required = HOTSPOTS.filter((h) => h.areaId === 'main-island').map((h) => h.id)
  return required.length > 0 && required.every((id) => state.island.cleanedHotspotIds.includes(id))
}

function hasVisitedAllUnlocked(state: GameState): boolean {
  return state.island.unlockedAreaIds.every((id) => state.island.visitedAreaIds.includes(id))
}

/* ---------------------------------------------------- Achievement rules */

type Rule = (state: GameState) => boolean

const ACHIEVEMENT_RULES: Record<string, Rule> = {
  'first-mission': (s) => s.stats.missionsCompleted >= 1,
  'recycling-hero': (s) => typeof s.minigameBestScores['recycling-rush'] === 'number',
  'water-guardian': (s) => s.stats.waterChallengesCompleted >= 5,
  'tree-planter': (s) => s.stats.treesPlanted >= 5,
  'climate-champion': (s) => s.quiz.bestPercentage >= 80,
  'wildlife-protector': (s) => s.island.unlockedAreaIds.includes('wildlife-sanctuary'),
  'eco-explorer': (s) => hasVisitedAllUnlocked(s),
  'planet-saver': (s) => isMainIslandFullyRestored(s),
  'nature-lover': (s) => countMissionsInCategory(s, 'Biodiversity') >= 5,
  'green-champion': (s) => getLevelForPoints(s.points.lifetime).level >= 5,
}

/**
 * Evaluate every achievement rule and unlock any newly satisfied ones.
 * Achievement rewards feed back into the state, so we loop until stable to
 * allow cascades (e.g. reward points pushing the player to the next level).
 */
export function evaluateAchievements(state: GameState): {
  state: GameState
  unlocked: Achievement[]
} {
  let working = state
  const unlocked: Achievement[] = []

  for (let pass = 0; pass < 4; pass += 1) {
    let changed = false
    for (const achievement of ACHIEVEMENTS) {
      if (working.achievementIds.includes(achievement.id)) continue
      const rule = ACHIEVEMENT_RULES[achievement.id]
      if (rule && rule(working)) {
        working = {
          ...working,
          achievementIds: [...working.achievementIds, achievement.id],
        }
        unlocked.push(achievement)
        changed = true
        if (achievement.reward > 0) {
          working = awardPoints(
            working,
            achievement.reward,
            `Achievement unlocked: ${achievement.name}`,
            'achievement',
          )
        }
      }
    }
    if (!changed) break
  }

  return { state: working, unlocked }
}
