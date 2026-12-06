import type { MiniGameMeta, RecyclingBin, WasteItem, WaterScenario } from '@/types'

export const MINI_GAMES: MiniGameMeta[] = [
  {
    id: 'recycling-rush',
    title: 'Recycling Rush',
    shortDescription: 'Drag or tap waste into the correct bin.',
    description:
      'Sort a stream of everyday waste into the right bins before the timer runs out. Learn what really belongs in each stream.',
    difficulty: 'Easy',
    path: '/mini-games/recycling-rush',
    reward: 60,
    howToPlay: [
      'Drag a waste item onto the correct bin, or tap the item then tap a bin.',
      'You have a limited time — sort as many items as you can.',
      'Correct sorts score points; wrong sorts explain the right bin.',
      'Watch out: recycling rules differ from place to place.',
    ],
  },
  {
    id: 'eco-quiz',
    title: 'Eco Quiz Challenge',
    shortDescription: 'Test your environmental knowledge.',
    description:
      'Answer multiple-choice questions on recycling, climate, water, biodiversity, energy and pollution. Explanations come with every answer.',
    difficulty: 'Medium',
    path: '/mini-games/eco-quiz',
    reward: 70,
    howToPlay: [
      'Read each question and choose one of four answers.',
      'You get instant feedback plus an explanation.',
      'There is no time limit — take your time.',
      'Aim for a high percentage to earn bonus EcoPoints.',
    ],
  },
  {
    id: 'water-guardian',
    title: 'Water Guardian',
    shortDescription: 'Choose the most sustainable choice.',
    description:
      'Real-life water situations, each with several options. Pick the most sustainable action and learn a useful tip after every choice.',
    difficulty: 'Easy',
    path: '/mini-games/water-guardian',
    reward: 60,
    howToPlay: [
      'Read the situation and pick the most sustainable option.',
      'See instantly whether you were right, and why.',
      'Each answer comes with a practical water-saving tip.',
      'No timer — focus on learning.',
    ],
  },
]

export function getMiniGame(id: string): MiniGameMeta | undefined {
  return MINI_GAMES.find((g) => g.id === id)
}

/* ------------------------------------------------- Recycling Rush data */

export const RECYCLING_BINS: RecyclingBin[] = [
  { id: 'paper', label: 'Paper', color: '#7fb2c4', accepts: 'Clean paper, card, newspapers' },
  { id: 'plastic', label: 'Plastic', color: '#e8c66a', accepts: 'Rigid plastic bottles & containers' },
  { id: 'glass', label: 'Glass', color: '#65a66b', accepts: 'Glass bottles & jars' },
  { id: 'metal', label: 'Metal', color: '#9a704f', accepts: 'Drinks cans, tins, foil' },
  { id: 'organic', label: 'Organic', color: '#b9ddaa', accepts: 'Food scraps, garden waste' },
]

export const WASTE_ITEMS: WasteItem[] = [
  {
    id: 'plastic-bottle',
    name: 'Plastic Bottle',
    bin: 'plastic',
    glyph: 'bottle',
    note: 'Rinse it and leave the cap on if your area accepts it.',
  },
  {
    id: 'newspaper',
    name: 'Newspaper',
    bin: 'paper',
    glyph: 'paper',
    note: 'Keep it clean and dry — newspaper recycles easily.',
  },
  {
    id: 'banana-peel',
    name: 'Banana Peel',
    bin: 'organic',
    glyph: 'banana',
    note: 'Fruit scraps compost into soil instead of rotting in landfill.',
  },
  {
    id: 'glass-bottle',
    name: 'Glass Bottle',
    bin: 'glass',
    glyph: 'glass',
    note: 'Glass recycles endlessly without losing quality.',
  },
  {
    id: 'metal-can',
    name: 'Metal Can',
    bin: 'metal',
    glyph: 'can',
    note: 'Aluminium cans are one of the most valuable recyclables.',
  },
  {
    id: 'cardboard-box',
    name: 'Cardboard Box',
    bin: 'paper',
    glyph: 'box',
    note: 'Flatten boxes to save space in the recycling bin.',
  },
  {
    id: 'food-scraps',
    name: 'Food Scraps',
    bin: 'organic',
    glyph: 'food',
    note: 'Composting scraps cuts methane from landfill.',
  },
  {
    id: 'plastic-tub',
    name: 'Plastic Tub',
    bin: 'plastic',
    glyph: 'tub',
    note: 'Rigid tubs are usually recyclable — check the resin code.',
  },
  {
    id: 'tin-can',
    name: 'Tin Can',
    bin: 'metal',
    glyph: 'can',
    note: 'Steel food tins are magnetic and get recycled back into steel.',
  },
  {
    id: 'magazine',
    name: 'Magazine',
    bin: 'paper',
    glyph: 'paper',
    note: 'Glossy magazines are recyclable in most curbside programs.',
  },
  {
    id: 'jam-jar',
    name: 'Jam Jar',
    bin: 'glass',
    glyph: 'glass',
    note: 'Rinse jars so food residue does not spoil the batch.',
  },
  {
    id: 'apple-core',
    name: 'Apple Core',
    bin: 'organic',
    glyph: 'food',
    note: 'All fruit and vegetable scraps belong in the organic bin.',
  },
]

/* -------------------------------------------------- Water Guardian data */

export const WATER_SCENARIOS: WaterScenario[] = [
  {
    id: 'teeth',
    situation: 'You are brushing your teeth for two minutes.',
    icon: 'Smile',
    choices: [
      { text: 'Leave the tap running the whole time', correct: false },
      { text: 'Turn the tap off until you rinse', correct: true },
      { text: 'Run the tap at half strength', correct: false },
    ],
    explanation: 'Turning off the tap while brushing can save several litres every single time.',
    tip: 'A cup of water for rinsing uses far less than letting the tap run.',
  },
  {
    id: 'car',
    situation: 'Your car is dusty and you want it clean.',
    icon: 'Car',
    choices: [
      { text: 'Use a hose for as long as you like', correct: false },
      { text: 'Use a bucket and a sponge, then rinse briefly', correct: true },
      { text: 'Wash it during the hottest part of the day', correct: false },
    ],
    explanation: 'A bucket uses a fraction of the water of a running hose.',
    tip: 'Washing in the shade also stops water evaporating before it works.',
  },
  {
    id: 'shower',
    situation: 'You are taking your daily shower.',
    icon: 'ShowerHead',
    choices: [
      { text: 'Take a long, hot power shower', correct: false },
      { text: 'Take a short shower and turn it off while soaping', correct: true },
      { text: 'Fill a large bathtub instead', correct: false },
    ],
    explanation: 'Short showers use much less water than baths or long power showers.',
    tip: 'Try a 4-minute shower with a low-flow head to save water and energy.',
  },
  {
    id: 'plants',
    situation: 'Your garden needs watering on a hot day.',
    icon: 'Sprout',
    choices: [
      { text: 'Water at midday with a sprinkler', correct: false },
      { text: 'Water early morning or evening, near the roots', correct: true },
      { text: 'Give a light sprinkle several times a day', correct: false },
    ],
    explanation: 'Watering early or late reduces evaporation, so more reaches the roots.',
    tip: 'Collect rainwater or use greywater from rinsing vegetables for your plants.',
  },
  {
    id: 'leak',
    situation: 'You notice a tap dripping in the bathroom.',
    icon: 'Wrench',
    choices: [
      { text: 'Ignore it — it is only a few drops', correct: false },
      { text: 'Fix it or report it straight away', correct: true },
      { text: 'Put a bucket under it and forget', correct: false },
    ],
    explanation: 'A dripping tap can waste thousands of litres a year. Fixing it is quick and high-impact.',
    tip: 'Check for leaks regularly and replace worn washers promptly.',
  },
  {
    id: 'rain',
    situation: 'Heavy rain is forecast for your neighbourhood.',
    icon: 'CloudRain',
    choices: [
      { text: 'Let it all run into the drains', correct: false },
      { text: 'Set up a rain barrel / water butt to collect it', correct: true },
      { text: 'Cover the garden in plastic', correct: false },
    ],
    explanation: 'Harvested rainwater is free and perfect for gardens and cleaning.',
    tip: 'A single water butt can store hundreds of litres for dry spells.',
  },
  {
    id: 'dishes',
    situation: 'You are washing up after dinner.',
    icon: 'Utensils',
    choices: [
      { text: 'Leave the tap running while washing each plate', correct: false },
      { text: 'Fill one sink (or bowl) to wash, then rinse quickly', correct: true },
      { text: 'Wash everything under a strong running tap', correct: false },
    ],
    explanation: 'Filling a basin uses far less water than a continuously running tap.',
    tip: 'Scrape plates into the organic bin first so the wash water stays cleaner longer.',
  },
  {
    id: 'toilet',
    situation: 'You are replacing an old toilet.',
    icon: 'Home',
    choices: [
      { text: 'Choose any model — they are all the same', correct: false },
      { text: 'Choose a low-flow / dual-flush model', correct: true },
      { text: 'Choose the biggest tank available', correct: false },
    ],
    explanation: 'Low-flow and dual-flush toilets use far less water per flush.',
    tip: 'A cistern displacement device can also reduce water per flush.',
  },
]
