import type { QuizQuestion } from '@/types'

/**
 * Eco Quiz question bank. Each round draws a randomised subset, so replaying
 * gives a fresh mix. Content is intentionally general and widely documented.
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-recycle-1',
    category: 'Waste Management',
    question: 'Which item can be recycled over and over without losing quality?',
    options: ['Glass bottle', 'Plastic straw', 'Paper napkin', 'Greasy pizza box'],
    correctIndex: 0,
    explanation: 'Glass can be melted and remoulded endlessly without any loss of quality.',
  },
  {
    id: 'q-recycle-2',
    category: 'Waste Management',
    question: 'What does the number inside a plastic recycling symbol mean?',
    options: ['Its weight', 'The plastic resin type', 'How often it was recycled', 'Its price'],
    correctIndex: 1,
    explanation: 'The resin code identifies the plastic type (PET, HDPE, etc.) so facilities can sort it.',
  },
  {
    id: 'q-recycle-3',
    category: 'Waste Management',
    question: 'Where should used batteries go?',
    options: ['General rubbish', 'Recycling bin', 'Hazardous / e-waste collection', 'Compost'],
    correctIndex: 2,
    explanation: 'Batteries contain heavy metals and must be taken to a hazardous or e-waste collection point.',
  },
  {
    id: 'q-recycle-4',
    category: 'Waste Management',
    question: 'Why should containers be rinsed before recycling?',
    options: [
      'To change their colour',
      'Food residue can contaminate a whole batch',
      'It is only for hygiene',
      'To add weight',
    ],
    correctIndex: 1,
    explanation: 'Food and liquids can spoil dry recycling, meaning a lot of it may be sent to landfill instead.',
  },
  {
    id: 'q-climate-1',
    category: 'Climate Awareness',
    question: 'What is the main greenhouse gas released by human activity?',
    options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Helium'],
    correctIndex: 1,
    explanation: 'Carbon dioxide from burning fossil fuels is the largest human-caused greenhouse gas.',
  },
  {
    id: 'q-climate-2',
    category: 'Climate Awareness',
    question: 'Which activity is the biggest source of global greenhouse emissions?',
    options: ['Burning fossil fuels for energy', 'Walking', 'Recycling paper', 'Reading books'],
    correctIndex: 0,
    explanation: 'Producing energy from coal, oil and gas is the single largest source of emissions worldwide.',
  },
  {
    id: 'q-climate-3',
    category: 'Climate Awareness',
    question: 'What does the "greenhouse effect" do?',
    options: [
      'Cools the planet',
      'Traps heat in the atmosphere',
      'Creates wind',
      'Stops all rain',
    ],
    correctIndex: 1,
    explanation: 'Greenhouse gases trap outgoing heat, warming the planet. A little is essential; too much is a problem.',
  },
  {
    id: 'q-climate-4',
    category: 'Climate Awareness',
    question: 'Which of these is a renewable energy source?',
    options: ['Coal', 'Natural gas', 'Wind', 'Petroleum'],
    correctIndex: 2,
    explanation: 'Wind is naturally replenished and produces no direct greenhouse gases.',
  },
  {
    id: 'q-water-1',
    category: 'Water Conservation',
    question: 'Which habit wastes the most water?',
    options: [
      'Leaving a tap dripping',
      'Drinking a glass of water',
      'Taking a short shower',
      'Boiling a kettle',
    ],
    correctIndex: 0,
    explanation: 'A dripping tap can waste thousands of litres over a year. Fixing leaks is a huge saving.',
  },
  {
    id: 'q-water-2',
    category: 'Water Conservation',
    question: 'When is the most water-efficient time to water plants?',
    options: ['Midday', 'Early morning or evening', 'During rain', 'At noon in summer'],
    correctIndex: 1,
    explanation: 'Winds and midday sun cause evaporation; early morning or evening gets more water to the roots.',
  },
  {
    id: 'q-water-3',
    category: 'Water Conservation',
    question: 'What is rainwater harvesting?',
    options: [
      'Pumping water from a river',
      'Collecting and storing rain for later use',
      'Boiling seawater',
      'Building a dam',
    ],
    correctIndex: 1,
    explanation: 'It captures rainwater from roofs and surfaces so it can be used for gardens, cleaning and more.',
  },
  {
    id: 'q-water-4',
    category: 'Water Conservation',
    question: 'What is groundwater?',
    options: [
      'Water in clouds',
      'Water stored in underground rock and soil',
      'Water in the sea',
      'Water in rivers only',
    ],
    correctIndex: 1,
    explanation: 'Groundwater fills the pores in soil and rock, forming aquifers we can pump for drinking water.',
  },
  {
    id: 'q-bio-1',
    category: 'Biodiversity',
    question: 'What does "endangered" mean?',
    options: ['Very common', 'At serious risk of extinction', 'Already extinct', 'Newly discovered'],
    correctIndex: 1,
    explanation: 'An endangered species faces a very high risk of extinction in the wild.',
  },
  {
    id: 'q-bio-2',
    category: 'Biodiversity',
    question: 'Which is the biggest threat to wildlife worldwide?',
    options: ['Habitat loss', 'Rain', 'Cold weather', 'Too many trees'],
    correctIndex: 0,
    explanation: 'Destroying and fragmenting habitats is the leading cause of species decline around the world.',
  },
  {
    id: 'q-bio-3',
    category: 'Biodiversity',
    question: 'In a food chain, plants are the…',
    options: ['Consumers', 'Producers', 'Predators', 'Decomposers'],
    correctIndex: 1,
    explanation: 'Plants are producers — they make their own food from sunlight and feed everything else.',
  },
  {
    id: 'q-bio-4',
    category: 'Biodiversity',
    question: 'Why are pollinators important?',
    options: [
      'They eat crops',
      'They help plants reproduce, giving us fruit and vegetables',
      'They warm the soil',
      'They clean water',
    ],
    correctIndex: 1,
    explanation: 'Pollinators like bees and butterflies move pollen between flowers — essential for many foods.',
  },
  {
    id: 'q-energy-1',
    category: 'Climate Awareness',
    question: 'Which home change saves the most energy over time?',
    options: ['A bigger TV', 'Better insulation', 'More lamps', 'A second fridge'],
    correctIndex: 1,
    explanation: 'Insulation keeps heat in, so heating systems work far less — saving lots of energy.',
  },
  {
    id: 'q-energy-2',
    category: 'Climate Awareness',
    question: 'Which bulb uses the least electricity?',
    options: ['Incandescent', 'Halogen', 'LED', 'They are all the same'],
    correctIndex: 2,
    explanation: 'LEDs make the same light with a small fraction of the energy and last much longer.',
  },
  {
    id: 'q-waste-5',
    category: 'Waste Management',
    question: 'What is composting?',
    options: [
      'Burning rubbish',
      'Breaking down organic waste into nutrient-rich soil',
      'Sorting plastic',
      'Landfilling metal',
    ],
    correctIndex: 1,
    explanation: 'Composting lets microbes turn food and garden scraps into soil, keeping them out of landfill.',
  },
  {
    id: 'q-pollution-1',
    category: 'Water Conservation',
    question: 'How can plastic in the ocean harm sea turtles?',
    options: [
      'It warms the water',
      'They mistake it for food like jellyfish',
      'It gives them shelter',
      'It has no effect',
    ],
    correctIndex: 1,
    explanation: 'Sea turtles often mistake plastic bags for jellyfish, which can be fatal.',
  },
  {
    id: 'q-sustain-1',
    category: 'Sustainable Living',
    question: 'Which way of travelling produces the least greenhouse gas per person?',
    options: ['Flying short-haul', 'Driving alone', 'Cycling', 'Riding a motorbike'],
    correctIndex: 2,
    explanation: 'Cycling produces zero emissions and needs no fuel at all.',
  },
  {
    id: 'q-sustain-2',
    category: 'Sustainable Living',
    question: 'What does "circular economy" aim to do?',
    options: [
      'Make and throw away quickly',
      'Keep materials in use by reusing, repairing and recycling',
      'Build more roads',
      'Ban all products',
    ],
    correctIndex: 1,
    explanation: 'A circular economy designs out waste, keeping materials in use for as long as possible.',
  },
  {
    id: 'q-forest-1',
    category: 'Biodiversity',
    question: 'Why is deforestation a climate problem?',
    options: [
      'Trees block the wind',
      'Trees store carbon that is released when cut or burned',
      'Trees cause rain',
      'It has no climate effect',
    ],
    correctIndex: 1,
    explanation: 'Forests lock away carbon. Clearing them releases that carbon and removes a future carbon sink.',
  },
  {
    id: 'q-plastic-1',
    category: 'Waste Management',
    question: 'Roughly how long can a plastic bottle take to break down in nature?',
    options: ['A few days', 'A few months', 'About a year', 'Hundreds of years'],
    correctIndex: 3,
    explanation: 'Plastic bottles can persist for centuries, slowly breaking into harmful microplastics.',
  },
]

/** Draw `count` random questions (optionally shuffled answer positions). */
export function pickQuizQuestions(count: number, shuffleOptions = true): QuizQuestion[] {
  const pool = [...QUIZ_QUESTIONS]
  // Fisher–Yates shuffle
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  const chosen = pool.slice(0, Math.min(count, pool.length))
  if (!shuffleOptions) return chosen
  return chosen.map((q) => {
    const pairs = q.options.map((label, index) => ({ label, correct: index === q.correctIndex }))
    for (let i = pairs.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pairs[i], pairs[j]] = [pairs[j], pairs[i]]
    }
    return {
      ...q,
      options: pairs.map((p) => p.label),
      correctIndex: pairs.findIndex((p) => p.correct),
    }
  })
}
