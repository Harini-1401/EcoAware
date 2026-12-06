// ============================================================================
// EcoAware — Shared TypeScript types
// ============================================================================

/* ------------------------------------------------------------------ Areas */

export type EcoAreaId =
  | 'main-island'
  | 'green-forest'
  | 'clean-river'
  | 'wildlife-sanctuary'
  | 'sustainable-city'

export interface EcoAreaTheme {
  /** Primary ground colour of the area illustration */
  ground: string
  /** Secondary / accent colour */
  accent: string
  /** Sky / background tint */
  sky: string
}

export interface EcoArea {
  id: EcoAreaId
  name: string
  tagline: string
  description: string
  /** EcoPoints required to unlock the area */
  unlockCost: number
  /** Mission ids that must be completed before unlocking (optional gate) */
  requiredMissionIds?: string[]
  /** Achievements that must be unlocked before unlocking (optional gate) */
  requiredAchievementIds?: string[]
  order: number
  theme: EcoAreaTheme
}

/* --------------------------------------------------------------- Wildlife */

export interface WildlifeSpecies {
  id: string
  name: string
  /** Short educational blurb shown in the habitat */
  fact: string
  areaId: EcoAreaId
  /** EcoPoints required to protect/introduce the species */
  cost: number
}

/* ----------------------------------------------------------- Restoration */

export type TreeTypeId = 'oak' | 'pine' | 'mango' | 'palm' | 'cherry'

export interface TreeType {
  id: TreeTypeId
  name: string
  cost: number
  /** Lifetime-points impact recorded when planted */
  co2Label: string
  description: string
  canopy: string
  trunk: string
}

export interface PlantedTree {
  id: string
  type: TreeTypeId
  areaId: EcoAreaId
  x: number
  y: number
  plantedAt: number
}

/** A pollution hotspot that can be cleaned with EcoPoints */
export type HotspotKind = 'waste' | 'polluted-water' | 'dead-tree'

export interface RestorationHotspot {
  id: string
  areaId: EcoAreaId
  kind: HotspotKind
  label: string
  description: string
  cost: number
  /** Percentage position within the area stage */
  x: number
  y: number
}

/* ------------------------------------------------------------- Missions */

export type MissionCategory =
  | 'Waste Management'
  | 'Water Conservation'
  | 'Climate Awareness'
  | 'Biodiversity'
  | 'Sustainable Living'

export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export type MissionStep =
  | {
      type: 'quiz'
      prompt: string
      options: string[]
      correctIndex: number
      explanation: string
    }
  | {
      type: 'sort'
      prompt: string
      bins: string[]
      correctBin: string
      explanation: string
    }
  | {
      type: 'truefalse'
      statement: string
      answer: boolean
      explanation: string
    }

export interface EcoMission {
  id: string
  title: string
  description: string
  category: MissionCategory
  difficulty: Difficulty
  estimatedMinutes: number
  reward: number
  /** Lucide icon key resolved through the icon registry */
  icon: string
  steps: MissionStep[]
}

/* -------------------------------------------------------- Daily missions */

export interface DailyMission {
  id: string
  title: string
  description: string
  reward: number
  /** Where the mission action button should navigate / open */
  target: DailyMissionTarget
}

export type DailyMissionTarget =
  | { type: 'route'; to: string }
  | { type: 'knowledge'; topicId: string }
  | { type: 'mission'; missionId: string }
  | { type: 'game'; gameId: string }

/* ------------------------------------------------------------- Mini-games */

export type MiniGameId = 'recycling-rush' | 'eco-quiz' | 'water-guardian'

export interface MiniGameMeta {
  id: MiniGameId
  title: string
  shortDescription: string
  description: string
  difficulty: Difficulty
  /** Route path of the game */
  path: string
  /** EcoPoints awarded for a strong playthrough */
  reward: number
  howToPlay: string[]
}

/* ---------------------------------------------------------------- Quiz */

export interface QuizQuestion {
  id: string
  category: MissionCategory
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

/* -------------------------------------------------------- Knowledge hub */

export interface KnowledgeTopic {
  id: string
  title: string
  icon: string
  summary: string
  whyItMatters: string
  facts: string[]
  examples: string[]
  actions: string[]
  relatedMissionIds: string[]
  sources: { label: string; url: string }[]
}

/* ------------------------------------------------------- Achievements */

export interface Achievement {
  id: string
  name: string
  description: string
  /** Human readable unlock condition */
  condition: string
  /** Lucide icon key */
  icon: string
  /** Colour theme token for the badge */
  tone: 'leaf' | 'sky' | 'sun' | 'earth' | 'forest'
  reward: number
}

/* ---------------------------------------------------- Recycling game */

export type RecyclingBinId = 'paper' | 'plastic' | 'glass' | 'metal' | 'organic'

export interface RecyclingBin {
  id: RecyclingBinId
  label: string
  color: string
  accepts: string
}

export interface WasteItem {
  id: string
  name: string
  bin: RecyclingBinId
  /** Simple drawn glyph key resolved by the game renderer */
  glyph: string
  note: string
}

/* ------------------------------------------------------- Water game */

export interface WaterScenario {
  id: string
  situation: string
  icon: string
  choices: { text: string; correct: boolean }[]
  explanation: string
  tip: string
}

/* ------------------------------------------------------------- Levels */

export interface LevelDefinition {
  level: number
  name: string
  /** Lifetime points required to reach this level */
  minPoints: number
  blurb: string
}

/* -------------------------------------------------------- Game state */

export interface PlayerProfile {
  name: string
  /** First time the player opened the game (ISO string) */
  joinedAt: string
}

export interface PlayerStats {
  missionsCompleted: number
  minigamesCompleted: number
  quizCorrectAnswers: number
  quizQuestionsAnswered: number
  treesPlanted: number
  wasteSorted: number
  waterChallengesCompleted: number
  areasRestored: number
}

export interface PointsState {
  /** Currently available (spendable) points */
  available: number
  /** Total points ever earned */
  lifetime: number
  /** Total points ever spent */
  spent: number
}

export interface DailyProgress {
  /** Local date key: YYYY-MM-DD */
  date: string
  completedIds: string[]
}

export interface IslandState {
  plantedTrees: PlantedTree[]
  /** Restoration hotspot ids that have been cleaned */
  cleanedHotspotIds: string[]
  unlockedAreaIds: EcoAreaId[]
  restoredAreaIds: EcoAreaId[]
  protectedWildlifeIds: string[]
  purchasedUpgradeIds: string[]
  /** Areas the player has opened at least once */
  visitedAreaIds: EcoAreaId[]
}

export interface QuizState {
  attempts: number
  bestPercentage: number
  lastPercentage: number
  correctAnswers: number
  questionsAnswered: number
}

export interface ActivityEntry {
  id: string
  /** ISO timestamp */
  at: number
  kind: 'mission' | 'game' | 'restore' | 'unlock' | 'achievement' | 'daily' | 'level'
  message: string
  points?: number
}

export interface GameSettings {
  soundEnabled: boolean
  animationsEnabled: boolean
  reducedMotion: boolean
}

export interface GameState {
  version: number
  profile: PlayerProfile
  points: PointsState
  completedMissionIds: string[]
  daily: DailyProgress
  /** Best score per mini-game id */
  minigameBestScores: Record<string, number>
  quiz: QuizState
  stats: PlayerStats
  island: IslandState
  achievementIds: string[]
  settings: GameSettings
  activity: ActivityEntry[]
}

/* --------------------------------------------------------- UI helpers */

export interface Toast {
  id: string
  title: string
  message?: string
  tone: 'success' | 'info' | 'warning' | 'error' | 'reward' | 'achievement'
  icon?: string
}

export interface AchievementCelebration extends Achievement {
  celebrationId: string
}
