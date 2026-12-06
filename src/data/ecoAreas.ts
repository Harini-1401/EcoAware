import type { EcoArea } from '@/types'

export const ECO_AREAS: EcoArea[] = [
  {
    id: 'main-island',
    name: 'Main Island',
    tagline: 'Where every eco journey begins',
    description:
      'The heart of EcoAware. Clear the litter, revive the soil and plant the first trees to give the island a fresh start.',
    unlockCost: 0,
    order: 1,
    theme: { ground: '#d9c79a', accent: '#b9ddaa', sky: '#b9dceb' },
  },
  {
    id: 'green-forest',
    name: 'Green Forest',
    tagline: 'Bring the canopy back to life',
    description:
      'A once-thriving woodland left bare by deforestation. Restore the tree cover and the forest will shelter wildlife again.',
    unlockCost: 120,
    requiredMissionIds: ['waste-segregation'],
    order: 2,
    theme: { ground: '#8fae6a', accent: '#174d36', sky: '#cfe9d3' },
  },
  {
    id: 'clean-river',
    name: 'Clean River',
    tagline: 'From polluted to pristine',
    description:
      'Plastic and pollution choke this river. Clean the water and watch fish, frogs and dragonflies return.',
    unlockCost: 200,
    requiredMissionIds: ['water-habits'],
    order: 3,
    theme: { ground: '#7fb2c4', accent: '#b9dceb', sky: '#e4f2f8' },
  },
  {
    id: 'wildlife-sanctuary',
    name: 'Wildlife Sanctuary',
    tagline: 'A safe home for every species',
    description:
      'Protect habitats and reintroduce native species. A balanced sanctuary proves the whole ecosystem is healing.',
    unlockCost: 320,
    requiredAchievementIds: ['first-mission', 'tree-planter'],
    order: 4,
    theme: { ground: '#c8b878', accent: '#e8c66a', sky: '#f3dda0' },
  },
  {
    id: 'sustainable-city',
    name: 'Sustainable City',
    tagline: 'Green energy for a green future',
    description:
      'Build solar panels, wind turbines and eco-friendly buildings to power the island with clean, renewable energy.',
    unlockCost: 450,
    requiredMissionIds: ['climate-habits'],
    order: 5,
    theme: { ground: '#b9b6a6', accent: '#65a66b', sky: '#d7e9ef' },
  },
]

export function getArea(id: string): EcoArea | undefined {
  return ECO_AREAS.find((area) => area.id === id)
}
