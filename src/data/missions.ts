import type { EcoMission, MissionCategory } from '@/types'

export const MISSION_CATEGORIES: MissionCategory[] = [
  'Waste Management',
  'Water Conservation',
  'Climate Awareness',
  'Biodiversity',
  'Sustainable Living',
]

export const MISSIONS: EcoMission[] = [
  /* ================= Category A — Waste Management ================= */
  {
    id: 'recyclable-materials',
    title: 'Spot the Recyclables',
    description: 'Learn which everyday materials can be recycled into something new.',
    category: 'Waste Management',
    difficulty: 'Easy',
    estimatedMinutes: 3,
    reward: 30,
    icon: 'Recycle',
    steps: [
      {
        type: 'quiz',
        prompt: 'Which of these items is easiest to recycle again and again without losing quality?',
        options: ['Glass jar', 'Greasy pizza box', 'Used tissue', 'Plastic straw'],
        correctIndex: 0,
        explanation:
          'Glass can be recycled endlessly without losing quality. Greasy boxes, tissues and straws usually go to general waste.',
      },
      {
        type: 'truefalse',
        statement: 'Rinsing jars and cans before recycling helps them actually get recycled.',
        answer: true,
        explanation:
          'Food residue can contaminate a whole batch of recycling, so a quick rinse makes a real difference.',
      },
      {
        type: 'quiz',
        prompt: 'What does the recycling triangle with a number tell you?',
        options: [
          'How many times it has been recycled',
          'The type of plastic resin it is made from',
          'The price of the item',
          'The country it was made in',
        ],
        correctIndex: 1,
        explanation:
          'The number identifies the plastic resin type (e.g. PET #1, HDPE #2), which helps recycling facilities sort it.',
      },
    ],
  },
  {
    id: 'waste-segregation',
    title: 'Waste Segregation Basics',
    description: 'Sort household waste into the right streams so less ends up in landfill.',
    category: 'Waste Management',
    difficulty: 'Easy',
    estimatedMinutes: 4,
    reward: 35,
    icon: 'Trash2',
    steps: [
      {
        type: 'sort',
        prompt: 'Where does a clean cardboard box belong?',
        bins: ['Recycling', 'General waste', 'Organic', 'Hazardous'],
        correctBin: 'Recycling',
        explanation: 'Clean, dry cardboard is highly recyclable — flatten it to save space.',
      },
      {
        type: 'sort',
        prompt: 'Where do vegetable peelings belong?',
        bins: ['Recycling', 'General waste', 'Organic', 'Hazardous'],
        correctBin: 'Organic',
        explanation: 'Food scraps compost into nutrient-rich soil instead of releasing methane in landfill.',
      },
      {
        type: 'sort',
        prompt: 'Where should old batteries go?',
        bins: ['Recycling', 'General waste', 'Organic', 'Hazardous'],
        correctBin: 'Hazardous',
        explanation:
          'Batteries contain heavy metals. Take them to a hazardous-waste or e-waste collection point.',
      },
      {
        type: 'truefalse',
        statement: 'Wet or dirty items can go in with dry recycling without any problem.',
        answer: false,
        explanation:
          'Moisture and food spoil dry recycling. Keep it clean and dry for the best chance of it being recycled.',
      },
    ],
  },
  {
    id: 'reduce-single-use',
    title: 'Beat Single-Use Plastic',
    description: 'Swap throwaway items for reusable alternatives you can carry every day.',
    category: 'Waste Management',
    difficulty: 'Easy',
    estimatedMinutes: 3,
    reward: 30,
    icon: 'PackageOpen',
    steps: [
      {
        type: 'quiz',
        prompt: 'Which swap saves the most single-use plastic over a year?',
        options: [
          'Reusable water bottle instead of buying bottled water',
          'Using a paper straw',
          'Reusing a shopping bag once',
          'Buying a slightly bigger bottle',
        ],
        correctIndex: 0,
        explanation:
          'A reusable bottle can replace hundreds of single-use bottles a year — a huge, easy win.',
      },
      {
        type: 'truefalse',
        statement: 'Paper bags always have a lower environmental impact than plastic bags.',
        answer: false,
        explanation:
          'Paper bags take a lot of water and energy to make. The greenest option is a bag you reuse many times.',
      },
      {
        type: 'quiz',
        prompt: 'What does "refuse" mean in the waste hierarchy "Refuse, Reduce, Reuse, Recycle"?',
        options: [
          'Throw it away quickly',
          'Not taking the item in the first place',
          'Burning it safely',
          'Burying it',
        ],
        correctIndex: 1,
        explanation:
          'Refusing is the most powerful step — if you never take the single-use item, there is nothing to dispose of.',
      },
    ],
  },
  {
    id: 'biodegradable-waste',
    title: 'What Does "Biodegradable" Mean?',
    description: 'Understand how natural materials break down — and why it still matters where they end up.',
    category: 'Waste Management',
    difficulty: 'Medium',
    estimatedMinutes: 4,
    reward: 35,
    icon: 'Leaf',
    steps: [
      {
        type: 'quiz',
        prompt: 'Which item breaks down naturally the fastest in a home compost bin?',
        options: ['Banana peel', 'Plastic bottle', 'Glass jar', 'Aluminium can'],
        correctIndex: 0,
        explanation: 'Fruit and vegetable scraps break down in weeks; glass and metal do not biodegrade at all.',
      },
      {
        type: 'truefalse',
        statement: 'Anything labelled "biodegradable" will break down quickly anywhere, including landfill.',
        answer: false,
        explanation:
          'Biodegradable items usually need oxygen and microbes. Sealed landfill has neither, so they can persist for years.',
      },
      {
        type: 'sort',
        prompt: 'Sort a tea bag with a plastic seal.',
        bins: ['Organic', 'General waste', 'Glass', 'Metal'],
        correctBin: 'General waste',
        explanation:
          'Because of the plastic seal it will not fully compost. Loose-leaf tea is a compostable alternative.',
      },
    ],
  },
  {
    id: 'ewaste-disposal',
    title: 'The E-Waste Dilemma',
    description: 'Old phones and cables hide valuable metals — and harmful toxins.',
    category: 'Waste Management',
    difficulty: 'Medium',
    estimatedMinutes: 4,
    reward: 40,
    icon: 'Smartphone',
    steps: [
      {
        type: 'quiz',
        prompt: 'What is the best first step for an old working phone?',
        options: [
          'Throw it in general waste',
          'Reuse it, resell it or pass it on',
          'Bury it in the garden',
          'Store it forever in a drawer',
        ],
        correctIndex: 1,
        explanation:
          'Reusing or reselling extends a device\'s life and avoids the energy and mining needed to make a new one.',
      },
      {
        type: 'truefalse',
        statement: 'Electronic waste is one of the fastest-growing waste streams in the world.',
        answer: true,
        explanation:
          'The UN has reported e-waste as the fastest-growing domestic waste stream globally, with most not properly recycled.',
      },
      {
        type: 'quiz',
        prompt: 'Why must batteries and e-waste never go in normal rubbish?',
        options: [
          'They are too heavy',
          'They leak toxic metals and can cause fires',
          'They smell bad',
          'They take up too much space',
        ],
        correctIndex: 1,
        explanation:
          'Heavy metals can pollute soil and water, and damaged batteries can spark fires in collection trucks.',
      },
    ],
  },

  /* ================= Category B — Water Conservation ================= */
  {
    id: 'water-habits',
    title: 'Spot the Water Wasters',
    description: 'Identify everyday habits that quietly waste hundreds of litres.',
    category: 'Water Conservation',
    difficulty: 'Easy',
    estimatedMinutes: 3,
    reward: 30,
    icon: 'Droplets',
    steps: [
      {
        type: 'quiz',
        prompt: 'Which habit wastes the most water in a typical home?',
        options: ['A dripping tap left unfixed', 'A full glass of drinking water', 'Short showers', 'Boiling the kettle'],
        correctIndex: 0,
        explanation:
          'A single dripping tap can waste many litres a day — over a year that adds up to thousands of litres.',
      },
      {
        type: 'truefalse',
        statement: 'Turning off the tap while brushing your teeth saves water.',
        answer: true,
        explanation: 'It can save several litres every time, which adds up to thousands of litres per person per year.',
      },
      {
        type: 'sort',
        prompt: 'Classify "watering the garden at midday in summer".',
        bins: ['Water-wise', 'Water-wasteful'],
        correctBin: 'Water-wasteful',
        explanation:
          'Watering at midday loses a lot to evaporation. Early morning or evening is much more efficient.',
      },
    ],
  },
  {
    id: 'rainwater-harvesting',
    title: 'Catch the Rain',
    description: 'Discover how rainwater harvesting turns roofs into a free water source.',
    category: 'Water Conservation',
    difficulty: 'Medium',
    estimatedMinutes: 4,
    reward: 40,
    icon: 'CloudRain',
    steps: [
      {
        type: 'quiz',
        prompt: 'What is the main benefit of harvesting rainwater from a roof?',
        options: [
          'It makes the roof last longer',
          'It collects free water for gardens and flushing',
          'It stops all flooding',
          'It creates electricity',
        ],
        correctIndex: 1,
        explanation:
          'Harvested rainwater suits gardens, cleaning and toilet flushing, reducing demand on treated mains water.',
      },
      {
        type: 'truefalse',
        statement: 'Rainwater should always be drunk straight away without treatment.',
        answer: false,
        explanation:
          'Harvested rainwater can carry dust and microbes — it should be filtered and treated before drinking.',
      },
      {
        type: 'quiz',
        prompt: 'Which surface collects the most usable rainwater?',
        options: ['A gravel path', 'A grassy lawn', 'A clean roof or tarp', 'A sandy beach'],
        correctIndex: 2,
        explanation:
          'Hard, clean surfaces like roofs funnel water quickly into a tank; soil and sand just soak it up.',
      },
    ],
  },
  {
    id: 'groundwater',
    title: 'Groundwater: The Hidden Reserve',
    description: 'Learn how underground water stores are refilled — and how quickly we can drain them.',
    category: 'Water Conservation',
    difficulty: 'Medium',
    estimatedMinutes: 4,
    reward: 35,
    icon: 'Waves',
    steps: [
      {
        type: 'quiz',
        prompt: 'What is groundwater?',
        options: [
          'Water held in underground rock and soil',
          'Water in the ocean',
          'Water in clouds',
          'Water in rivers only',
        ],
        correctIndex: 0,
        explanation: 'Groundwater fills the tiny spaces in soil and rock, forming natural underground reservoirs called aquifers.',
      },
      {
        type: 'truefalse',
        statement: 'Groundwater can be used up faster than rainfall can replace it.',
        answer: true,
        explanation:
          'When we pump faster than recharge, aquifers shrink, land can sink, and wells run dry.',
      },
      {
        type: 'quiz',
        prompt: 'Which practice helps groundwater refill naturally?',
        options: [
          'Covering the ground with concrete',
          'Leaving green spaces and permeable surfaces',
          'Paving over gardens',
          'Channeling all rain into drains',
        ],
        correctIndex: 1,
        explanation:
          'Permeable soil lets rain soak down to recharge aquifers instead of running straight into drains.',
      },
    ],
  },
  {
    id: 'water-saving-practices',
    title: 'Smarter Water at Home',
    description: 'Choose the water-saving option in real household situations.',
    category: 'Water Conservation',
    difficulty: 'Easy',
    estimatedMinutes: 3,
    reward: 30,
    icon: 'ShowerHead',
    steps: [
      {
        type: 'sort',
        prompt: 'Classify "using a full washing machine instead of many half loads".',
        bins: ['Water-wise', 'Water-wasteful'],
        correctBin: 'Water-wise',
        explanation: 'Running full loads uses far less water and energy per item of clothing.',
      },
      {
        type: 'quiz',
        prompt: 'Which shower choice saves the most water?',
        options: [
          'A long power shower',
          'A short shower with a low-flow head',
          'Filling a big bathtub',
          'Leaving the shower running while you get dressed',
        ],
        correctIndex: 1,
        explanation: 'A short shower with a low-flow head can use a fraction of the water of a bath or power shower.',
      },
      {
        type: 'truefalse',
        statement: 'Fixing a leaking toilet is not worth the effort.',
        answer: false,
        explanation:
          'A leaking toilet can waste an enormous amount of water — fixing it is one of the highest-value repairs you can make.',
      },
    ],
  },
  {
    id: 'water-pollution',
    title: 'Keep Water Clean',
    description: 'Understand what pollutes our water — and how to stop it at the source.',
    category: 'Water Conservation',
    difficulty: 'Medium',
    estimatedMinutes: 4,
    reward: 35,
    icon: 'Droplet',
    steps: [
      {
        type: 'quiz',
        prompt: 'Which of these is a major source of water pollution?',
        options: [
          'Planting trees near a river',
          'Fertilisers and pesticides running off farmland',
          'Collecting rainwater',
          'Using a reusable bottle',
        ],
        correctIndex: 1,
        explanation:
          'Runoff carries nutrients and chemicals into rivers, causing algal blooms that starve water of oxygen.',
      },
      {
        type: 'truefalse',
        statement: 'Pouring paint or cooking oil down the drain is harmless.',
        answer: false,
        explanation:
          'These substances clog pipes and pollute waterways. Dispose of them at proper collection points.',
      },
      {
        type: 'sort',
        prompt: 'Classify "tipping cooking oil into the sink".',
        bins: ['Protects water', 'Pollutes water'],
        correctBin: 'Pollutes water',
        explanation:
          'Oil coats pipes and creatures; collect it and dispose of it responsibly instead.',
      },
    ],
  },

  /* ================= Category C — Climate Awareness ================= */
  {
    id: 'greenhouse-gases',
    title: 'The Greenhouse Effect',
    description: 'See how certain gases trap heat and warm our planet.',
    category: 'Climate Awareness',
    difficulty: 'Easy',
    estimatedMinutes: 4,
    reward: 35,
    icon: 'Thermometer',
    steps: [
      {
        type: 'quiz',
        prompt: 'What is the greenhouse effect?',
        options: [
          'Gases trapping heat in the atmosphere',
          'A type of garden building',
          'The warming of ocean currents only',
          'Rain falling on plants',
        ],
        correctIndex: 0,
        explanation:
          'Greenhouse gases let sunlight in but trap some outgoing heat, keeping Earth warm. Too many gases make it too warm.',
      },
      {
        type: 'truefalse',
        statement: 'The greenhouse effect is only harmful — we need none of it.',
        answer: false,
        explanation:
          'A natural greenhouse effect keeps Earth about 33°C warmer than it would otherwise be. The problem is the human-caused increase.',
      },
      {
        type: 'quiz',
        prompt: 'Which gas is released in the largest amounts by human activity?',
        options: ['Carbon dioxide (CO₂)', 'Helium', 'Oxygen', 'Neon'],
        correctIndex: 0,
        explanation:
          'CO₂ from burning fossil fuels is the biggest human-caused greenhouse gas by volume.',
      },
    ],
  },
  {
    id: 'global-warming-causes',
    title: 'Why Is the Planet Warming?',
    description: 'Trace the main human activities behind rising global temperatures.',
    category: 'Climate Awareness',
    difficulty: 'Medium',
    estimatedMinutes: 4,
    reward: 40,
    icon: 'Flame',
    steps: [
      {
        type: 'quiz',
        prompt: 'Which activity contributes most to global warming worldwide?',
        options: [
          'Burning fossil fuels for energy',
          'Planting trees',
          'Recycling paper',
          'Riding a bicycle',
        ],
        correctIndex: 0,
        explanation:
          'Burning coal, oil and gas for electricity, heat and transport is the largest source of CO₂ emissions.',
      },
      {
        type: 'truefalse',
        statement: 'Cutting down forests adds to global warming.',
        answer: true,
        explanation:
          'Trees store carbon. When they are cut or burned, that carbon is released and the forest can no longer absorb more.',
      },
      {
        type: 'quiz',
        prompt: 'What does "carbon footprint" mean?',
        options: [
          'The size of your shoes',
          'The total greenhouse gases a person or activity produces',
          'The amount of coal in the ground',
          'A type of pollution in cities',
        ],
        correctIndex: 1,
        explanation:
          'A carbon footprint totals the greenhouse gases released by a person, product or activity.',
      },
    ],
  },
  {
    id: 'renewable-energy-intro',
    title: 'Meet Renewable Energy',
    description: 'Explore clean power sources that never run out.',
    category: 'Climate Awareness',
    difficulty: 'Easy',
    estimatedMinutes: 3,
    reward: 35,
    icon: 'Sun',
    steps: [
      {
        type: 'sort',
        prompt: 'Classify "solar panels".',
        bins: ['Renewable', 'Fossil fuel', 'Neither'],
        correctBin: 'Renewable',
        explanation: 'Sunlight is naturally replenished, so solar power is renewable and produces no direct emissions.',
      },
      {
        type: 'quiz',
        prompt: 'Which of these is NOT a renewable energy source?',
        options: ['Wind', 'Coal', 'Solar', 'Hydro (water)'],
        correctIndex: 1,
        explanation: 'Coal is a fossil fuel formed over millions of years — it cannot be replaced at the rate we use it.',
      },
      {
        type: 'truefalse',
        statement: 'Renewable energy can help reduce air pollution as well as greenhouse gases.',
        answer: true,
        explanation:
          'Unlike fossil fuels, most renewables do not release soot or sulphur dioxide while generating electricity.',
      },
    ],
  },
  {
    id: 'carbon-footprint',
    title: 'Shrink Your Carbon Footprint',
    description: 'Find the actions that cut greenhouse gases the most.',
    category: 'Climate Awareness',
    difficulty: 'Medium',
    estimatedMinutes: 4,
    reward: 40,
    icon: 'Footprints',
    steps: [
      {
        type: 'quiz',
        prompt: 'Which single change usually cuts a person\'s carbon footprint the most?',
        options: [
          'Recycling more paper',
          'Flying less / travelling by public transport',
          'Turning off one light',
          'Using a reusable straw',
        ],
        correctIndex: 1,
        explanation:
          'Transport, especially flying and driving alone, is one of the largest personal emission sources.',
      },
      {
        type: 'truefalse',
        statement: 'Eating more plant-based meals can lower your carbon footprint.',
        answer: true,
        explanation:
          'Producing plant foods generally uses far less land, water and energy than raising livestock.',
      },
      {
        type: 'quiz',
        prompt: 'Why does wasting food increase emissions?',
        options: [
          'It releases no gases',
          'Wasted food still used energy, water and land to grow, and rots into methane',
          'It only affects prices',
          'It has no climate impact',
        ],
        correctIndex: 1,
        explanation:
          'Food waste in landfill produces methane, a potent greenhouse gas, and all the resources used to grow it are lost.',
      },
    ],
  },
  {
    id: 'climate-habits',
    title: 'Climate-Friendly Habits',
    description: 'Build routines that are kinder to the climate every day.',
    category: 'Climate Awareness',
    difficulty: 'Easy',
    estimatedMinutes: 3,
    reward: 35,
    icon: 'Wind',
    steps: [
      {
        type: 'sort',
        prompt: 'Classify "air-drying laundry instead of using a dryer".',
        bins: ['Climate-friendly', 'High emissions'],
        correctBin: 'Climate-friendly',
        explanation: 'Tumble dryers are energy-hungry; air-drying uses almost none.',
      },
      {
        type: 'quiz',
        prompt: 'Which home upgrade saves the most energy over time?',
        options: [
          'Insulating the roof and walls',
          'A bigger TV',
          'A second fridge',
          'Nicer light fittings',
        ],
        correctIndex: 0,
        explanation: 'Good insulation keeps heat in, so heating systems run far less.',
      },
      {
        type: 'truefalse',
        statement: 'One person\'s habits make no difference to the climate.',
        answer: false,
        explanation:
          'Combined, individual choices shift demand, shape markets and inspire others — collective action adds up fast.',
      },
    ],
  },

  /* ================= Category D — Biodiversity ================= */
  {
    id: 'endangered-species',
    title: 'Species on the Brink',
    description: 'Meet some endangered species and what threatens them.',
    category: 'Biodiversity',
    difficulty: 'Medium',
    estimatedMinutes: 4,
    reward: 40,
    icon: 'PawPrint',
    steps: [
      {
        type: 'quiz',
        prompt: 'What does "endangered" mean?',
        options: [
          'Very common',
          'At serious risk of extinction',
          'Already extinct',
          'Recently discovered',
        ],
        correctIndex: 1,
        explanation:
          'An endangered species faces a very high risk of extinction in the wild in the near future.',
      },
      {
        type: 'truefalse',
        statement: 'All endangered species live far away from people.',
        answer: false,
        explanation:
          'Many endangered species, from certain bees to frogs and birds, live close to towns and farmland.',
      },
      {
        type: 'quiz',
        prompt: 'Which is the biggest threat to most endangered species?',
        options: ['Habitat loss', 'Too much rain', 'Cold winters', 'Being photographed'],
        correctIndex: 0,
        explanation:
          'Habitat loss and degradation from land clearing, pollution and development is the leading threat worldwide.',
      },
    ],
  },
  {
    id: 'habitat-destruction',
    title: 'Homes Under Threat',
    description: 'See how losing habitats affects every living thing.',
    category: 'Biodiversity',
    difficulty: 'Medium',
    estimatedMinutes: 4,
    reward: 40,
    icon: 'Home',
    steps: [
      {
        type: 'sort',
        prompt: 'Classify "clearing a wetland for a car park".',
        bins: ['Helps biodiversity', 'Harms biodiversity'],
        correctBin: 'Harms biodiversity',
        explanation:
          'Wetlands are nurseries for fish, birds and insects; paving them destroys irreplaceable habitat.',
      },
      {
        type: 'truefalse',
        statement: 'Protecting a habitat protects every species that depends on it.',
        answer: true,
        explanation:
          'Species are linked. Protect the habitat and you protect the whole community that lives there.',
      },
      {
        type: 'quiz',
        prompt: 'What is a wildlife corridor?',
        options: [
          'A road for cars',
          'A strip of habitat connecting separated areas so animals can move safely',
          'A fence around a zoo',
          'A type of park bench',
        ],
        correctIndex: 1,
        explanation:
          'Corridors like hedgerows and riverbanks let animals travel, feed and breed between habitats.',
      },
    ],
  },
  {
    id: 'food-chains',
    title: 'Who Eats Whom?',
    description: 'Follow the flow of energy through an ecosystem.',
    category: 'Biodiversity',
    difficulty: 'Easy',
    estimatedMinutes: 3,
    reward: 35,
    icon: 'Link',
    steps: [
      {
        type: 'quiz',
        prompt: 'In a food chain, plants are called…',
        options: ['Consumers', 'Producers', 'Predators', 'Decomposers'],
        correctIndex: 1,
        explanation:
          'Plants are producers: they make their own food from sunlight and feed the rest of the chain.',
      },
      {
        type: 'sort',
        prompt: 'Classify "a mushroom breaking down dead leaves".',
        bins: ['Producer', 'Consumer', 'Decomposer'],
        correctBin: 'Decomposer',
        explanation:
          'Decomposers recycle nutrients back into the soil, keeping the whole ecosystem running.',
      },
      {
        type: 'truefalse',
        statement: 'If one species disappears, the rest of the food web is unaffected.',
        answer: false,
        explanation:
          'Removing one species can ripple through the chain, harming predators, prey and plants alike.',
      },
    ],
  },
  {
    id: 'ecosystem-balance',
    title: 'The Balance of Nature',
    description: 'Learn how ecosystems stay balanced — and what tips them over.',
    category: 'Biodiversity',
    difficulty: 'Hard',
    estimatedMinutes: 5,
    reward: 45,
    icon: 'Scale',
    steps: [
      {
        type: 'quiz',
        prompt: 'What is an invasive species?',
        options: [
          'A native plant',
          'A species introduced to a new place where it causes harm',
          'An extinct animal',
          'A migrating bird',
        ],
        correctIndex: 1,
        explanation:
          'Without natural predators, invasive species can spread fast, outcompeting native wildlife.',
      },
      {
        type: 'truefalse',
        statement: 'Pollinators like bees and butterflies are essential for many plants to reproduce.',
        answer: true,
        explanation:
          'Pollinators move pollen between flowers; without them, many fruits, nuts and vegetables could not form.',
      },
      {
        type: 'quiz',
        prompt: 'Why is biodiversity important for people?',
        options: [
          'It only matters to scientists',
          'It supports food, clean water, medicines and climate stability',
          'It has no real benefit',
          'It only affects wild animals',
        ],
        correctIndex: 1,
        explanation:
          'Healthy biodiversity underpins the food we eat, the air we breathe and the stability of our climate.',
      },
    ],
  },
  {
    id: 'wildlife-protection',
    title: 'Stand Up for Wildlife',
    description: 'Discover practical ways people protect animals and their homes.',
    category: 'Biodiversity',
    difficulty: 'Easy',
    estimatedMinutes: 3,
    reward: 35,
    icon: 'Shield',
    steps: [
      {
        type: 'sort',
        prompt: 'Classify "creating a protected nature reserve".',
        bins: ['Protects wildlife', 'Risks wildlife'],
        correctBin: 'Protects wildlife',
        explanation:
          'Reserves give species a safe space free from hunting, clearing and disturbance.',
      },
      {
        type: 'quiz',
        prompt: 'How can a home garden help wildlife?',
        options: [
          'Paving over everything',
          'Planting native flowers and leaving a wild corner',
          'Using more pesticides',
          'Removing all trees',
        ],
        correctIndex: 1,
        explanation:
          'Native plants feed local insects and birds, and a wild corner offers shelter — a mini habitat.',
      },
      {
        type: 'truefalse',
        statement: 'Keeping wild animals as exotic pets protects them.',
        answer: false,
        explanation:
          'The exotic pet trade often harms wild populations. Protecting animals means protecting them in the wild.',
      },
    ],
  },

  /* ================= Category E — Sustainable Living ================= */
  {
    id: 'reduce-food-waste',
    title: 'Save Every Meal',
    description: 'Cut food waste with planning, storage and clever use of leftovers.',
    category: 'Sustainable Living',
    difficulty: 'Easy',
    estimatedMinutes: 3,
    reward: 35,
    icon: 'Utensils',
    steps: [
      {
        type: 'quiz',
        prompt: 'What is the best way to cut household food waste?',
        options: [
          'Buying more fresh food than you need',
          'Planning meals and shopping with a list',
          'Throwing out anything past its "best before" date automatically',
          'Never cooking at home',
        ],
        correctIndex: 1,
        explanation:
          'Meal planning and a shopping list mean you buy what you will actually eat, so less is thrown away.',
      },
      {
        type: 'truefalse',
        statement: 'A "best before" date means the food is unsafe after that date.',
        answer: false,
        explanation:
          '"Best before" is about quality, not safety. "Use by" relates to safety and matters much more.',
      },
      {
        type: 'sort',
        prompt: 'Classify "composting vegetable scraps".',
        bins: ['Cuts waste', 'Increases waste'],
        correctBin: 'Cuts waste',
        explanation: 'Composting turns scraps into soil instead of methane-producing landfill.',
      },
    ],
  },
  {
    id: 'sustainable-transport',
    title: 'Get Around Greener',
    description: 'Compare transport options by their impact on the planet.',
    category: 'Sustainable Living',
    difficulty: 'Easy',
    estimatedMinutes: 3,
    reward: 35,
    icon: 'Bike',
    steps: [
      {
        type: 'quiz',
        prompt: 'Which way to travel has the lowest emissions per person?',
        options: ['Short-haul flight', 'Walking or cycling', 'Driving alone', 'Riding a motorbike'],
        correctIndex: 1,
        explanation: 'Walking and cycling produce no emissions at all and keep you fit too.',
      },
      {
        type: 'sort',
        prompt: 'Classify "catching the bus instead of driving".',
        bins: ['Lower impact', 'Higher impact'],
        correctBin: 'Lower impact',
        explanation:
          'Sharing a vehicle spreads its emissions across many passengers, so each trip costs the climate less.',
      },
      {
        type: 'truefalse',
        statement: 'Car-pooling reduces the number of vehicles on the road.',
        answer: true,
        explanation:
          'Sharing a ride means fewer cars, less fuel used, and less traffic and air pollution per person.',
      },
    ],
  },
  {
    id: 'reduce-plastic',
    title: 'Cut Plastic, Not Convenience',
    description: 'Find swaps that reduce plastic without making life harder.',
    category: 'Sustainable Living',
    difficulty: 'Medium',
    estimatedMinutes: 4,
    reward: 40,
    icon: 'Ban',
    steps: [
      {
        type: 'quiz',
        prompt: 'Which product causes the most plastic pollution per year globally?',
        options: [
          'Reusable shopping bags',
          'Single-use items like bottles, bags and packaging',
          'Glass jars',
          'Metal cutlery',
        ],
        correctIndex: 1,
        explanation:
          'Single-use plastics make up a large share of plastic pollution because they are used for minutes but last for centuries.',
      },
      {
        type: 'truefalse',
        statement: 'Recycling is the only solution to plastic pollution.',
        answer: false,
        explanation:
          'Recycling helps, but most plastic is never recycled. Reducing and reusing cut pollution at the source.',
      },
      {
        type: 'sort',
        prompt: 'Classify "choosing loose fruit instead of pre-wrapped fruit".',
        bins: ['Less plastic', 'More plastic'],
        correctBin: 'Less plastic',
        explanation: 'Loose produce skips the packaging entirely — simple and effective.',
      },
    ],
  },
  {
    id: 'responsible-consumption',
    title: 'Buy Less, Choose Well',
    description: 'Explore what responsible consumption really means.',
    category: 'Sustainable Living',
    difficulty: 'Medium',
    estimatedMinutes: 4,
    reward: 40,
    icon: 'ShoppingBag',
    steps: [
      {
        type: 'quiz',
        prompt: 'What is the most sustainable way to buy clothes?',
        options: [
          'Buying fast fashion every season',
          'Choosing durable items and wearing them for years',
          'Buying twice as much on sale',
          'Discarding worn items immediately',
        ],
        correctIndex: 1,
        explanation:
          'Durable, well-made clothing worn for a long time has a far lower impact than fast fashion.',
      },
      {
        type: 'truefalse',
        statement: 'Repairing an item instead of replacing it saves raw materials and energy.',
        answer: true,
        explanation: 'Repair extends a product\'s life and avoids all the resource use of making a new one.',
      },
      {
        type: 'quiz',
        prompt: 'What does "circular economy" describe?',
        options: [
          'Making and discarding as fast as possible',
          'Designing products so materials are reused, repaired and recycled',
          'A roundabout',
          'Buying in bulk only',
        ],
        correctIndex: 1,
        explanation:
          'A circular economy keeps materials in use for as long as possible, minimising waste and new extraction.',
      },
    ],
  },
  {
    id: 'energy-conservation',
    title: 'Power Down',
    description: 'Learn simple ways to use less energy at home.',
    category: 'Sustainable Living',
    difficulty: 'Easy',
    estimatedMinutes: 3,
    reward: 35,
    icon: 'Zap',
    steps: [
      {
        type: 'quiz',
        prompt: 'Which of these saves electricity?',
        options: [
          'Leaving devices on standby',
          'Switching off lights and devices not in use',
          'Heating every room all day',
          'Keeping the fridge door open',
        ],
        correctIndex: 1,
        explanation:
          'Turning things off, including standby devices, avoids "phantom" electricity use that adds up over time.',
      },
      {
        type: 'truefalse',
        statement: 'LED bulbs use much less electricity than old incandescent bulbs.',
        answer: true,
        explanation: 'LEDs produce the same light with a small fraction of the energy, and last far longer.',
      },
      {
        type: 'sort',
        prompt: 'Classify "washing clothes at a lower temperature".',
        bins: ['Saves energy', 'Wastes energy'],
        correctBin: 'Saves energy',
        explanation: 'Most of a washing machine\'s energy heats the water, so cooler washes cut energy use a lot.',
      },
    ],
  },
]

export function getMission(id: string): EcoMission | undefined {
  return MISSIONS.find((m) => m.id === id)
}

export function missionsByCategory(category: MissionCategory): EcoMission[] {
  return MISSIONS.filter((m) => m.category === category)
}
