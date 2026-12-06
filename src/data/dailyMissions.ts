import type { DailyMission } from '@/types'
import { seededIndex } from '@/utils/dateUtils'

/**
 * Pool of daily challenges. A deterministic subset is selected each local day,
 * so the same day always shows the same set, and it refreshes when the date
 * changes. Missions are never punitive — missing a day simply means new
 * challenges tomorrow.
 */
export const DAILY_MISSION_POOL: DailyMission[] = [
  {
    id: 'daily-recycle-fact',
    title: 'Learn one recycling fact',
    description: 'Read a quick fact about recycling and what happens to our waste.',
    reward: 15,
    target: { type: 'knowledge', topicId: 'waste-management' },
  },
  {
    id: 'daily-water-tips',
    title: 'Find three water-saving tips',
    description: 'Discover simple ways to save water at home.',
    reward: 15,
    target: { type: 'knowledge', topicId: 'water-conservation' },
  },
  {
    id: 'daily-quiz',
    title: 'Complete an Eco Quiz',
    description: 'Take on the Eco Quiz Challenge and test your knowledge.',
    reward: 20,
    target: { type: 'game', gameId: 'eco-quiz' },
  },
  {
    id: 'daily-endangered',
    title: 'Meet an endangered species',
    description: 'Learn about one species at risk and why it needs protection.',
    reward: 15,
    target: { type: 'knowledge', topicId: 'biodiversity' },
  },
  {
    id: 'daily-renewable',
    title: 'Discover renewable energy',
    description: 'Explore how clean energy sources like solar and wind work.',
    reward: 15,
    target: { type: 'knowledge', topicId: 'renewable-energy' },
  },
  {
    id: 'daily-plastic',
    title: 'Read about plastic pollution',
    description: 'Understand how plastic ends up in nature and what helps.',
    reward: 15,
    target: { type: 'knowledge', topicId: 'plastic-pollution' },
  },
  {
    id: 'daily-sorting',
    title: 'Practise waste sorting',
    description: 'Play Recycling Rush and sort items into the right bins.',
    reward: 20,
    target: { type: 'game', gameId: 'recycling-rush' },
  },
  {
    id: 'daily-water-game',
    title: 'Be a Water Guardian',
    description: 'Choose the most sustainable water choice in each situation.',
    reward: 20,
    target: { type: 'game', gameId: 'water-guardian' },
  },
  {
    id: 'daily-climate-mission',
    title: 'Take a climate mission',
    description: 'Complete a mission about climate change and greenhouse gases.',
    reward: 20,
    target: { type: 'mission', missionId: 'greenhouse-gases' },
  },
  {
    id: 'daily-biodiversity-mission',
    title: 'Protect a habitat',
    description: 'Complete a biodiversity mission about habitats or species.',
    reward: 20,
    target: { type: 'mission', missionId: 'habitat-destruction' },
  },
  {
    id: 'daily-sustainable',
    title: 'Choose a sustainable habit',
    description: 'Learn one habit for living more sustainably every day.',
    reward: 15,
    target: { type: 'knowledge', topicId: 'sustainable-living' },
  },
  {
    id: 'daily-forest',
    title: 'Explore deforestation',
    description: 'Read why forests matter and how we can protect them.',
    reward: 15,
    target: { type: 'knowledge', topicId: 'deforestation' },
  },
]

const DAILY_COUNT = 4

/** Pick `DAILY_COUNT` daily missions for the given date key (deterministic). */
export function getDailyMissions(dateKey: string): DailyMission[] {
  const picked: DailyMission[] = []
  const used = new Set<number>()
  let salt = 0
  while (picked.length < DAILY_COUNT && used.size < DAILY_MISSION_POOL.length) {
    const index = seededIndex(`${dateKey}-${salt}`, DAILY_MISSION_POOL.length)
    if (!used.has(index)) {
      used.add(index)
      picked.push(DAILY_MISSION_POOL[index])
    }
    salt += 1
  }
  return picked
}
