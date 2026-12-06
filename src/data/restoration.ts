import type { RestorationHotspot, TreeType, WildlifeSpecies } from '@/types'

/* ------------------------------------------------------------- Trees */

export const TREE_TYPES: TreeType[] = [
  {
    id: 'oak',
    name: 'Oak',
    cost: 25,
    co2Label: 'Classic shade tree',
    description: 'A sturdy native tree that shelters birds and insects for decades.',
    canopy: '#4f8f4a',
    trunk: '#7a5433',
  },
  {
    id: 'pine',
    name: 'Pine',
    cost: 25,
    co2Label: 'Evergreen pioneer',
    description: 'Grows fast on poor soil and keeps its needles all year round.',
    canopy: '#1f6b45',
    trunk: '#6b4a33',
  },
  {
    id: 'mango',
    name: 'Mango',
    cost: 35,
    co2Label: 'Fruit-bearing',
    description: 'Offers fruit and dense canopy — a favourite of local wildlife.',
    canopy: '#65a66b',
    trunk: '#8a5f3a',
  },
  {
    id: 'palm',
    name: 'Palm',
    cost: 30,
    co2Label: 'Coastal protector',
    description: 'Stabilises sandy shores and provides nesting spots for seabirds.',
    canopy: '#78b76a',
    trunk: '#9a704f',
  },
  {
    id: 'cherry',
    name: 'Blossom',
    cost: 40,
    co2Label: 'Pollinator magnet',
    description: 'Its flowers feed bees and butterflies every spring.',
    canopy: '#e79bb4',
    trunk: '#7a5433',
  },
]

export function getTreeType(id: string): TreeType | undefined {
  return TREE_TYPES.find((t) => t.id === id)
}

/* --------------------------------------------------------- Hotspots */

export const HOTSPOTS: RestorationHotspot[] = [
  // Main Island
  {
    id: 'main-island-waste-1',
    areaId: 'main-island',
    kind: 'waste',
    label: 'Litter pile',
    description: 'Scattered bottles and wrappers smother the grass underneath.',
    cost: 20,
    x: 30,
    y: 58,
  },
  {
    id: 'main-island-waste-2',
    areaId: 'main-island',
    kind: 'waste',
    label: 'Dumped plastic',
    description: 'Single-use plastic caught in the roots — remove it before planting.',
    cost: 20,
    x: 68,
    y: 46,
  },
  {
    id: 'main-island-dead-1',
    areaId: 'main-island',
    kind: 'dead-tree',
    label: 'Withered tree',
    description: 'A dead tree stands bare. Clear it to make room for new growth.',
    cost: 30,
    x: 48,
    y: 34,
  },
  // Green Forest
  {
    id: 'green-forest-dead-1',
    areaId: 'green-forest',
    kind: 'dead-tree',
    label: 'Stump field',
    description: 'Felled trunks left behind after illegal logging.',
    cost: 30,
    x: 25,
    y: 52,
  },
  {
    id: 'green-forest-waste-1',
    areaId: 'green-forest',
    kind: 'waste',
    label: 'Illegal dumping',
    description: 'Household rubbish dumped between the remaining trunks.',
    cost: 25,
    x: 62,
    y: 40,
  },
  {
    id: 'green-forest-dead-2',
    areaId: 'green-forest',
    kind: 'dead-tree',
    label: 'Charred grove',
    description: 'A patch scorched by an old wildfire needs replanting.',
    cost: 35,
    x: 46,
    y: 68,
  },
  // Clean River
  {
    id: 'clean-river-water-1',
    areaId: 'clean-river',
    kind: 'polluted-water',
    label: 'Plastic slick',
    description: 'Floating plastic blocks sunlight from reaching the riverbed.',
    cost: 30,
    x: 30,
    y: 60,
  },
  {
    id: 'clean-river-water-2',
    areaId: 'clean-river',
    kind: 'polluted-water',
    label: 'Chemical runoff',
    description: 'Runoff from farms turns the water green and lifeless.',
    cost: 40,
    x: 60,
    y: 44,
  },
  {
    id: 'clean-river-water-3',
    areaId: 'clean-river',
    kind: 'polluted-water',
    label: 'Stagnant pool',
    description: 'A blocked channel where debris has collected for years.',
    cost: 35,
    x: 48,
    y: 72,
  },
  // Wildlife Sanctuary
  {
    id: 'wildlife-sanctuary-waste-1',
    areaId: 'wildlife-sanctuary',
    kind: 'waste',
    label: 'Snare debris',
    description: 'Old traps and litter endanger the animals that live here.',
    cost: 35,
    x: 34,
    y: 50,
  },
  {
    id: 'wildlife-sanctuary-dead-1',
    areaId: 'wildlife-sanctuary',
    kind: 'dead-tree',
    label: 'Fallen habitat',
    description: 'Replant this spot to give small mammals somewhere to shelter.',
    cost: 40,
    x: 64,
    y: 62,
  },
  // Sustainable City
  {
    id: 'sustainable-city-waste-1',
    areaId: 'sustainable-city',
    kind: 'waste',
    label: 'Overflowing bins',
    description: 'Waste collection has failed — a proper sorting point is needed.',
    cost: 30,
    x: 28,
    y: 56,
  },
  {
    id: 'sustainable-city-dead-1',
    areaId: 'sustainable-city',
    kind: 'dead-tree',
    label: 'Bare street',
    description: 'Rows of empty planters line the road, waiting for greenery.',
    cost: 35,
    x: 55,
    y: 40,
  },
  {
    id: 'sustainable-city-waste-2',
    areaId: 'sustainable-city',
    kind: 'waste',
    label: 'Construction rubble',
    description: 'Leftover material from old buildings needs clearing.',
    cost: 35,
    x: 72,
    y: 66,
  },
]

export function getAreaHotspots(areaId: string): RestorationHotspot[] {
  return HOTSPOTS.filter((h) => h.areaId === areaId)
}

/* ----------------------------------------------------------- Upgrades */

export interface RestorationUpgrade {
  id: string
  areaId: string
  name: string
  description: string
  cost: number
  icon: string
}

export const UPGRADES: RestorationUpgrade[] = [
  {
    id: 'main-island-community-garden',
    areaId: 'main-island',
    name: 'Community Garden',
    description: 'A shared vegetable patch that grows food with almost no transport miles.',
    cost: 60,
    icon: 'Sprout',
  },
  {
    id: 'green-forest-trail',
    areaId: 'green-forest',
    name: 'Nature Trail',
    description: 'A low-impact walking path that funds forest protection through eco-tourism.',
    cost: 70,
    icon: 'Footprints',
  },
  {
    id: 'clean-river-rainwater',
    areaId: 'clean-river',
    name: 'Rainwater Harvesting',
    description: 'Collects rain to refill the river and irrigate nearby crops.',
    cost: 80,
    icon: 'CloudRain',
  },
  {
    id: 'wildlife-sanctuary-reserve',
    areaId: 'wildlife-sanctuary',
    name: 'Protected Reserve',
    description: 'Legally protects the habitat so no development can clear it.',
    cost: 110,
    icon: 'ShieldCheck',
  },
  {
    id: 'sustainable-city-solar-farm',
    areaId: 'sustainable-city',
    name: 'Solar Farm',
    description: 'Powers the whole island with clean energy from the sun.',
    cost: 120,
    icon: 'Sun',
  },
  {
    id: 'sustainable-city-wind',
    areaId: 'sustainable-city',
    name: 'Wind Turbines',
    description: 'Three turbines turn the coastal breeze into electricity.',
    cost: 130,
    icon: 'Wind',
  },
]

export function getAreaUpgrades(areaId: string): RestorationUpgrade[] {
  return UPGRADES.filter((u) => u.areaId === areaId)
}

/* ----------------------------------------------------------- Wildlife */

export const WILDLIFE: WildlifeSpecies[] = [
  {
    id: 'honeybee',
    name: 'Honey Bee',
    fact: 'Bees pollinate about a third of the food we eat. Without them, many fruits and vegetables could not grow.',
    areaId: 'main-island',
    cost: 40,
  },
  {
    id: 'ladybird',
    name: 'Ladybird',
    fact: 'A single ladybird can eat thousands of plant pests, helping farmers avoid chemical pesticides.',
    areaId: 'main-island',
    cost: 30,
  },
  {
    id: 'red-squirrel',
    name: 'Red Squirrel',
    fact: 'Squirrels bury nuts and forget some of them — accidentally planting new trees every autumn.',
    areaId: 'green-forest',
    cost: 50,
  },
  {
    id: 'woodpecker',
    name: 'Woodpecker',
    fact: 'Woodpeckers drill into dead trees to find insects, creating nest holes that other birds later reuse.',
    areaId: 'green-forest',
    cost: 55,
  },
  {
    id: 'river-otter',
    name: 'River Otter',
    fact: 'Otters are a sign of a healthy river: they need clean water with plenty of fish to survive.',
    areaId: 'clean-river',
    cost: 70,
  },
  {
    id: 'kingfisher',
    name: 'Kingfisher',
    fact: 'This bright blue bird dives at high speed to catch fish, and nests in burrows along clean riverbanks.',
    areaId: 'clean-river',
    cost: 60,
  },
  {
    id: 'sea-turtle',
    name: 'Sea Turtle',
    fact: 'Sea turtles mistake plastic bags for jellyfish. Reducing plastic waste directly protects them.',
    areaId: 'wildlife-sanctuary',
    cost: 90,
  },
  {
    id: 'red-panda',
    name: 'Red Panda',
    fact: 'Red pandas eat mostly bamboo and are endangered because their forest habitat keeps disappearing.',
    areaId: 'wildlife-sanctuary',
    cost: 100,
  },
]

export function getAreaWildlife(areaId: string): WildlifeSpecies[] {
  return WILDLIFE.filter((w) => w.areaId === areaId)
}
