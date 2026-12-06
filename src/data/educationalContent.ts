import type { KnowledgeTopic } from '@/types'

export const KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    id: 'waste-management',
    title: 'Waste Management',
    icon: 'Trash2',
    summary:
      'Waste management is how we collect, sort, recycle and safely dispose of the things we throw away.',
    whyItMatters:
      'Poor waste handling pollutes air, soil and water, harms wildlife and contributes to climate change through methane from landfill. Managing waste well saves resources and keeps communities healthy.',
    facts: [
      'The waste hierarchy — refuse, reduce, reuse, recycle, recover, dispose — puts avoiding waste first.',
      'Organic waste (food and garden scraps) rotting in landfill releases methane, a potent greenhouse gas.',
      'Recycling aluminium saves most of the energy needed to make it from raw ore.',
    ],
    examples: [
      'A household that separates paper, plastic, glass, metal and organic waste can recycle far more of it.',
      'Many cities now run separate organic-waste collections to turn food scraps into compost or biogas.',
    ],
    actions: [
      'Refuse single-use items whenever you can.',
      'Sort your waste into clean recycling and organic streams.',
      'Rinse containers and keep recycling dry.',
      'Compost food scraps instead of binning them.',
    ],
    relatedMissionIds: ['waste-segregation', 'recyclable-materials', 'reduce-single-use'],
    sources: [
      { label: 'UNEP — Global Waste Management Outlook', url: 'https://www.unep.org/resources/report/global-waste-management-outlook-2024' },
      { label: 'United Nations Environment Programme', url: 'https://www.unep.org/' },
    ],
  },
  {
    id: 'water-conservation',
    title: 'Water Conservation',
    icon: 'Droplets',
    summary:
      'Conserving water means using this finite, precious resource wisely so there is enough for people and nature.',
    whyItMatters:
      'Only a tiny share of the planet\'s water is fresh and accessible. Population growth, pollution and climate change all put pressure on supplies, so using water efficiently protects everyone.',
    facts: [
      'Most of Earth\'s water is salty ocean water; freshwater available for use is a very small fraction.',
      'A single dripping tap can waste thousands of litres in a year.',
      'Groundwater — water stored underground in aquifers — can be used up faster than rainfall refills it.',
    ],
    examples: [
      'Rainwater harvesting collects roof runoff for gardens and cleaning.',
      'Low-flow taps, showerheads and dual-flush toilets cut household use dramatically.',
    ],
    actions: [
      'Fix leaks promptly.',
      'Turn off the tap while brushing teeth or soaping dishes.',
      'Water plants early or late to reduce evaporation.',
      'Collect rainwater and reuse greywater where safe.',
    ],
    relatedMissionIds: ['water-habits', 'water-saving-practices', 'rainwater-harvesting'],
    sources: [
      { label: 'UN-Water — Water Facts', url: 'https://www.unwater.org/water-facts/' },
      { label: 'WHO — Drinking-water', url: 'https://www.who.int/news-room/fact-sheets/detail/drinking-water' },
    ],
  },
  {
    id: 'climate-change',
    title: 'Climate Change',
    icon: 'Thermometer',
    summary:
      'Climate change is the long-term warming of the planet caused mainly by human greenhouse-gas emissions.',
    whyItMatters:
      'Warmer temperatures drive stronger storms, droughts, floods, sea-level rise and threats to food and water — affecting people and wildlife everywhere.',
    facts: [
      'Greenhouse gases like carbon dioxide and methane trap heat in the atmosphere.',
      'The IPCC finds that human influence has unequivocally warmed the atmosphere, ocean and land.',
      'Burning fossil fuels for energy is the largest source of global greenhouse-gas emissions.',
    ],
    examples: [
      'The 2015 Paris Agreement sets a goal to limit warming well below 2°C, aiming for 1.5°C.',
      'Many cities are switching to renewable power and electric transport to cut emissions.',
    ],
    actions: [
      'Use energy efficiently at home.',
      'Travel by walking, cycling or public transport.',
      'Eat more plant-based meals and reduce food waste.',
      'Support renewable energy and speak up for climate action.',
    ],
    relatedMissionIds: ['greenhouse-gases', 'global-warming-causes', 'climate-habits'],
    sources: [
      { label: 'NASA — Climate Change: Vital Signs of the Planet', url: 'https://climate.nasa.gov/' },
      { label: 'IPCC — Climate Change Reports', url: 'https://www.ipcc.ch/' },
    ],
  },
  {
    id: 'biodiversity',
    title: 'Biodiversity Protection',
    icon: 'Leaf',
    summary:
      'Biodiversity is the variety of all life — genes, species and ecosystems — and it keeps nature working.',
    whyItMatters:
      'Healthy biodiversity gives us food, clean water, medicines, fertile soil and climate stability. When species and habitats disappear, these essential services are weakened.',
    facts: [
      'Habitat loss and degradation is the biggest driver of biodiversity decline worldwide.',
      'Pollinators such as bees and butterflies are essential for many of the crops we eat.',
      'Protecting connected habitats lets species move, feed and breed safely.',
    ],
    examples: [
      'Wildlife corridors such as hedgerows and riverbanks reconnect fragmented habitats.',
      'Community-run nature reserves protect local species and support sustainable livelihoods.',
    ],
    actions: [
      'Plant native flowers and trees.',
      'Avoid pesticides and preserve wild garden corners.',
      'Support protected areas and wildlife-friendly land use.',
      'Never buy wildlife products or keep wild animals as pets.',
    ],
    relatedMissionIds: ['endangered-species', 'habitat-destruction', 'ecosystem-balance'],
    sources: [
      { label: 'WWF — Biodiversity', url: 'https://www.worldwildlife.org/initiatives/wildlife-conservation' },
      { label: 'UNEP — Biodiversity', url: 'https://www.unep.org/explore-topics/biodiversity' },
    ],
  },
  {
    id: 'renewable-energy',
    title: 'Renewable Energy',
    icon: 'Sun',
    summary:
      'Renewable energy comes from natural sources that never run out, like sunlight, wind and water.',
    whyItMatters:
      'Renewables generate power without the carbon emissions of fossil fuels, and they reduce air pollution, cutting the main driver of climate change.',
    facts: [
      'Solar, wind and hydro power produce electricity without directly emitting greenhouse gases.',
      'Fossil fuels like coal and oil take millions of years to form, so they are not replaceable.',
      'Battery storage and grid upgrades help renewables power homes day and night.',
    ],
    examples: [
      'Rooftop solar panels let households generate their own clean electricity.',
      'Wind farms off windy coasts supply power to entire regions.',
    ],
    actions: [
      'Switch to a renewable electricity tariff if one is available.',
      'Use energy-efficient appliances and LED lighting.',
      'Support community solar and wind projects.',
      'Reduce your overall energy use.',
    ],
    relatedMissionIds: ['renewable-energy-intro', 'energy-conservation', 'climate-habits'],
    sources: [
      { label: 'IRENA — International Renewable Energy Agency', url: 'https://www.irena.org/' },
      { label: 'IEA — Renewables', url: 'https://www.iea.org/energy-system/renewables' },
    ],
  },
  {
    id: 'sustainable-living',
    title: 'Sustainable Living',
    icon: 'Home',
    summary:
      'Sustainable living means meeting your needs in ways that do not harm the planet or future generations.',
    whyItMatters:
      'Our everyday choices — what we buy, eat, wear and throw away — add up. Sustainable habits reduce pollution, waste and emissions, and often save money too.',
    facts: [
      'Reducing food waste prevents both the resources used to grow food and the methane it emits if landfilled.',
      'A circular economy keeps materials in use through reuse, repair and recycling.',
      'Durable, repairable products have a lower impact over their lifetime than cheap disposable ones.',
    ],
    examples: [
      'Meal planning and a shopping list cut both household food waste and spending.',
      'Repair cafés help people fix appliances instead of replacing them.',
    ],
    actions: [
      'Plan meals and use leftovers.',
      'Choose durable items and repair before replacing.',
      'Walk, cycle or use public transport.',
      'Buy less and choose well.',
    ],
    relatedMissionIds: ['reduce-food-waste', 'sustainable-transport', 'responsible-consumption'],
    sources: [
      { label: 'UNEP — Sustainable Lifestyles', url: 'https://www.unep.org/explore-topics/resource-efficiency' },
      { label: 'United Nations — Sustainable Development Goals', url: 'https://sdgs.un.org/goals' },
    ],
  },
  {
    id: 'deforestation',
    title: 'Deforestation',
    icon: 'TreePine',
    summary:
      'Deforestation is the large-scale removal of forests, usually to make way for farming, logging or development.',
    whyItMatters:
      'Forests store vast amounts of carbon, shelter most land species and regulate rainfall. Losing them fuels climate change, drives extinction and harms communities.',
    facts: [
      'Forests act as carbon sinks, absorbing carbon dioxide from the atmosphere.',
      'Clearing forests releases stored carbon, adding to greenhouse-gas emissions.',
      'Forest loss destroys habitats and increases soil erosion and flooding.',
    ],
    examples: [
      'Reforestation and agroforestry projects replant trees while supporting farmers.',
      'Sustainable certification schemes encourage responsibly sourced timber and products.',
    ],
    actions: [
      'Choose recycled or certified sustainable wood and paper.',
      'Plant and protect trees in your area.',
      'Reduce paper use and avoid unnecessary printing.',
      'Support reforestation organisations.',
    ],
    relatedMissionIds: ['habitat-destruction', 'ecosystem-balance', 'carbon-footprint'],
    sources: [
      { label: 'WWF — Forests', url: 'https://www.worldwildlife.org/initiatives/forests' },
      { label: 'FAO — The State of the World\'s Forests', url: 'https://www.fao.org/forestry/state-of-forests' },
    ],
  },
  {
    id: 'plastic-pollution',
    title: 'Plastic Pollution',
    icon: 'PackageOpen',
    summary:
      'Plastic pollution is the build-up of plastic waste in the environment, from single-use items to microplastics.',
    whyItMatters:
      'Plastic persists for centuries, harming wildlife that eats or gets tangled in it. It also breaks into microplastics that spread through water, soil and even our food chains.',
    facts: [
      'Single-use plastics such as bottles, bags and packaging make up a large share of plastic pollution.',
      'Plastic does not biodegrade; it breaks into ever-smaller microplastic fragments.',
      'Only a small proportion of all plastic ever produced has been recycled.',
    ],
    examples: [
      'Many countries have banned or taxed single-use plastic bags and cutlery.',
      'Beach clean-ups remove plastic before it reaches the open ocean.',
    ],
    actions: [
      'Carry a reusable bottle, bag and cutlery.',
      'Choose loose produce over pre-wrapped items.',
      'Rinse and recycle rigid plastic containers.',
      'Join a clean-up and refuse single-use plastic.',
    ],
    relatedMissionIds: ['reduce-single-use', 'reduce-plastic', 'ewaste-disposal'],
    sources: [
      { label: 'UNEP — Beat Plastic Pollution', url: 'https://www.unep.org/beatpollution/' },
      { label: 'UNEP — Global Plastics Outlook', url: 'https://www.oecd.org/en/publications/global-plastics-outlook_de747aef-en.html' },
    ],
  },
]

export function getKnowledgeTopic(id: string): KnowledgeTopic | undefined {
  return KNOWLEDGE_TOPICS.find((t) => t.id === id)
}
