import { Badge } from '@/components/common/Badge'
import { Button, LinkButton } from '@/components/common/Button'
import { Card, SectionHeading } from '@/components/common/Card'
import { Icon } from '@/components/common/Icon'
import { TreeSprite, WildlifeSprite } from '@/components/game/sprites'
import { getDailyMissions } from '@/data/dailyMissions'
import { ECO_AREAS } from '@/data/ecoAreas'
import { MINI_GAMES } from '@/data/miniGames'
import { MISSION_CATEGORIES, MISSIONS } from '@/data/missions'
import { useGameState } from '@/hooks/useGameState'
import type { Difficulty, MissionCategory } from '@/types'
import { todayKey } from '@/utils/dateUtils'
import { LEVELS } from '@/utils/gameLogic'

/* ---------------------------------------------------------- Local data */

const DIFFICULTY_TONE: Record<Difficulty, 'success' | 'sun' | 'danger'> = {
  Easy: 'success',
  Medium: 'sun',
  Hard: 'danger',
}

const CATEGORY_META: Record<MissionCategory, { icon: string; blurb: string }> = {
  'Waste Management': {
    icon: 'Recycle',
    blurb: 'Sort, reduce and recycle everyday waste the right way.',
  },
  'Water Conservation': {
    icon: 'Droplets',
    blurb: 'Save water at home and help keep rivers clean.',
  },
  'Climate Awareness': {
    icon: 'Thermometer',
    blurb: 'Understand greenhouse gases and take climate action.',
  },
  Biodiversity: {
    icon: 'PawPrint',
    blurb: 'Protect habitats and the species that depend on them.',
  },
  'Sustainable Living': {
    icon: 'Bike',
    blurb: 'Build simple habits for a lighter footprint.',
  },
}

const FEATURES: { icon: string; title: string; text: string }[] = [
  {
    icon: 'Play',
    title: 'Learn by doing',
    text: 'Interactive missions turn everyday eco knowledge into quick, memorable challenges.',
  },
  {
    icon: 'TreePine',
    title: 'Restore a real island',
    text: 'Spend EcoPoints to clean pollution, plant trees and bring wildlife back to life.',
  },
  {
    icon: 'Trophy',
    title: 'Grow and celebrate',
    text: 'Level up from Eco Beginner to Planet Champion as you collect achievements.',
  },
]

const STEPS: { icon: string; title: string; text: string }[] = [
  {
    icon: 'Flag',
    title: 'Complete missions',
    text: 'Answer quick questions and sort waste across five environmental topics.',
  },
  {
    icon: 'Leaf',
    title: 'Earn EcoPoints',
    text: 'Every mission and mini-game rewards EcoPoints you can spend on the island.',
  },
  {
    icon: 'Gamepad2',
    title: 'Play & restore',
    text: 'Take on mini-games, then clean hotspots and plant trees to heal the island.',
  },
  {
    icon: 'Globe2',
    title: 'Unlock ecosystems',
    text: 'Open new areas, protect wildlife and collect achievements as you progress.',
  },
]

const FACTS: { icon: string; title: string; text: string }[] = [
  {
    icon: 'Recycle',
    title: 'Glass recycles forever',
    text: 'Glass can be recycled endlessly without ever losing its quality.',
  },
  {
    icon: 'Droplets',
    title: 'Drips add up',
    text: 'A single dripping tap can waste thousands of litres of water over a year.',
  },
  {
    icon: 'TreePine',
    title: 'Forests store carbon',
    text: 'Forests absorb and store carbon dioxide, helping to slow climate change.',
  },
  {
    icon: 'PawPrint',
    title: 'Pollinators matter',
    text: 'Pollinators such as bees are essential for many of the crops we eat.',
  },
]

/* ------------------------------------------------------------- Page */

export default function Home() {
  const { state, levelProgress } = useGameState()

  const today = todayKey()
  const dailyMissions = getDailyMissions(today)
  const dailyCompleted = state.daily.date === today ? state.daily.completedIds : []
  const currentLevel = levelProgress.current.level

  return (
    <div>
      {/* ============================================================ Hero */}
      <section className="relative overflow-hidden border-b border-leaf/15">
        <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-70" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-mint/40 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-10 -right-20 h-64 w-64 rounded-full bg-sky/40 blur-2xl"
          aria-hidden="true"
        />

        <div className="eco-container relative grid gap-10 py-12 md:grid-cols-2 md:items-center md:py-16">
          <div className="animate-fade-up">
            <Badge tone="leaf" icon="Sparkles">
              EcoAware — Save the Planet
            </Badge>
            <h1 className="mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Small Actions.
              <br />
              Big Impact.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-forest/75">
              EcoAware turns learning about the environment into an adventure. Complete missions,
              play mini-games and spend your EcoPoints to restore a polluted island — one habitat at
              a time.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton to="/eco-world" size="lg" icon="Play" iconRight="ArrowRight">
                Start Your Eco Journey
              </LinkButton>
              <Button
                variant="outline"
                size="lg"
                icon="Compass"
                onClick={() =>
                  document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Explore the Game
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              <Badge tone="sky" icon="MapPin">
                {ECO_AREAS.length} ecosystems to restore
              </Badge>
              <Badge tone="sun" icon="Flag">
                {MISSIONS.length} missions to master
              </Badge>
              <Badge tone="leaf" icon="Gamepad2">
                {MINI_GAMES.length} mini-games
              </Badge>
            </div>
          </div>

          <HeroIllustration />
        </div>
      </section>

      {/* ================================================== What is EcoAware */}
      <section id="how-it-works" className="eco-container scroll-mt-20 py-12 sm:py-16">
        <SectionHeading
          eyebrow="The idea"
          title="What is EcoAware?"
          subtitle="A hands-on game about the environment. You learn real facts, then put them to work healing a damaged island and the wildlife that lives there."
          align="center"
        />
        <div className="grid gap-5 sm:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card key={feature.title} interactive className="text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mint-100 text-forest">
                <Icon name={feature.icon} size={28} />
              </span>
              <h3 className="mt-4 text-lg">{feature.title}</h3>
              <p className="mt-2 text-sm text-forest/70">{feature.text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ============================================== How the game works */}
      <section className="border-y border-leaf/15 bg-mint-100/40 py-12 sm:py-16">
        <div className="eco-container">
          <SectionHeading
            eyebrow="How it works"
            title="Four steps to a greener island"
            subtitle="From your very first mission to a thriving ecosystem."
            align="center"
          />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <Card className="h-full">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest font-display font-extrabold text-cream-50">
                      {index + 1}
                    </span>
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint-100 text-forest">
                      <Icon name={step.icon} size={22} />
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-forest/70">{step.text}</p>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================================================== Challenge areas */}
      <section className="eco-container py-12 sm:py-16">
        <SectionHeading
          eyebrow="Challenge areas"
          title="Environmental challenge categories"
          subtitle="Five topics, each packed with quick missions you can finish in minutes."
          action={
            <LinkButton to="/missions" variant="outline" size="sm" iconRight="ArrowRight">
              Browse missions
            </LinkButton>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MISSION_CATEGORIES.map((category) => {
            const meta = CATEGORY_META[category]
            return (
              <Card key={category} interactive>
                <div className="flex items-start gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mint-100 text-forest">
                    <Icon name={meta.icon} size={24} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg leading-tight">{category}</h3>
                    <p className="mt-1 text-sm text-forest/70">{meta.blurb}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      {/* ==================================================== Mini-games */}
      <section className="border-y border-leaf/15 bg-mint-100/40 py-12 sm:py-16">
        <div className="eco-container">
          <SectionHeading
            eyebrow="Play"
            title="Featured mini-games"
            subtitle="Short, replayable challenges that reinforce what you learn."
            action={
              <LinkButton to="/mini-games" variant="outline" size="sm" iconRight="ArrowRight">
                All mini-games
              </LinkButton>
            }
          />
          <div className="grid gap-5 md:grid-cols-3">
            {MINI_GAMES.map((game) => (
              <Card key={game.id} interactive className="flex h-full flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-cream-50">
                    <Icon name="Gamepad2" size={24} />
                  </span>
                  <Badge tone={DIFFICULTY_TONE[game.difficulty]} icon="Gauge">
                    {game.difficulty}
                  </Badge>
                </div>
                <h3 className="mt-4 text-lg">{game.title}</h3>
                <p className="mt-1.5 text-sm text-forest/70">{game.shortDescription}</p>
                <div className="mt-auto pt-4">
                  <LinkButton to={game.path} variant="secondary" fullWidth icon="Play">
                    Play
                  </LinkButton>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================ Daily eco mission */}
      <section className="eco-container py-12 sm:py-16">
        <SectionHeading
          eyebrow="Today"
          title="Daily eco mission"
          subtitle="A fresh set of challenges every day — complete them for bonus EcoPoints."
          action={
            <LinkButton to="/missions" variant="outline" size="sm" iconRight="ArrowRight">
              Go to missions
            </LinkButton>
          }
        />
        <Card padded={false} className="overflow-hidden">
          <ul className="divide-y divide-leaf/15">
            {dailyMissions.map((mission) => {
              const done = dailyCompleted.includes(mission.id)
              return (
                <li
                  key={mission.id}
                  className={`flex items-center gap-3 p-4 sm:p-5 ${done ? 'bg-mint-100/50' : ''}`}
                >
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
                      done ? 'bg-leaf text-white' : 'bg-mint-100 text-forest'
                    }`}
                  >
                    <Icon name={done ? 'Check' : 'Target'} size={20} strokeWidth={done ? 3 : 2} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className={`font-bold ${done ? 'text-forest/60 line-through' : 'text-forest'}`}>
                      {mission.title}
                    </p>
                    <p className="text-sm text-forest/60">{mission.description}</p>
                  </div>
                  <Badge tone={done ? 'success' : 'sun'} icon={done ? 'CheckCircle2' : 'Leaf'}>
                    {done ? 'Done' : `+${mission.reward} EP`}
                  </Badge>
                </li>
              )
            })}
          </ul>
        </Card>
      </section>

      {/* ============================================== Progression levels */}
      <section className="border-y border-leaf/15 bg-mint-100/40 py-12 sm:py-16">
        <div className="eco-container">
          <SectionHeading
            eyebrow="Your journey"
            title="Player progression levels"
            subtitle="Earn lifetime EcoPoints to climb from Eco Beginner to Planet Champion."
            action={
              <LinkButton to="/progress" variant="outline" size="sm" iconRight="ArrowRight">
                Track progress
              </LinkButton>
            }
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {LEVELS.map((level) => {
              const active = level.level === currentLevel
              return (
                <li key={level.level}>
                  <Card className={`h-full ${active ? 'ring-2 ring-leaf shadow-pop' : ''}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`grid h-11 w-11 place-items-center rounded-2xl font-display font-extrabold ${
                          active ? 'bg-forest text-cream-50' : 'bg-mint-100 text-forest'
                        }`}
                      >
                        {level.level}
                      </span>
                      {active && (
                        <Badge tone="leaf" icon="Star">
                          You
                        </Badge>
                      )}
                    </div>
                    <h3 className="mt-3 text-base">{level.name}</h3>
                    <p className="mt-1 text-xs font-bold tracking-wide text-forest/50 uppercase">
                      {level.minPoints}+ EP
                    </p>
                    <p className="mt-2 text-sm text-forest/70">{level.blurb}</p>
                  </Card>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* =================================================== Impact facts */}
      <section className="eco-container py-12 sm:py-16">
        <SectionHeading
          eyebrow="Why it matters"
          title="Environmental impact facts"
          subtitle="Small habits, repeated by many people, add up to real change."
          align="center"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((fact) => (
            <Card key={fact.title} className="h-full">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-100 text-[#2f6377]">
                <Icon name={fact.icon} size={24} />
              </span>
              <h3 className="mt-4 text-base">{fact.title}</h3>
              <p className="mt-1.5 text-sm text-forest/70">{fact.text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ========================================================== CTA */}
      <section className="eco-container pb-14">
        <div className="relative overflow-hidden rounded-3xl bg-forest px-6 py-12 text-center shadow-card sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-20" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-leaf/30 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-sun">
              <Icon name="Sparkles" size={30} />
            </span>
            <h2 className="mt-4 text-3xl text-cream-50 sm:text-4xl">Ready to restore the island?</h2>
            <p className="mt-3 text-cream-50/80">
              Your first mission takes just a few minutes. Start now and watch a polluted island
              come back to life.
            </p>
            <div className="mt-6 flex justify-center">
              <LinkButton to="/eco-world" variant="sun" size="lg" icon="Play" iconRight="ArrowRight">
                Start Your Eco Journey
              </LinkButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ---------------------------------------------------- Hero illustration */

function HeroIllustration() {
  return (
    <div className="relative mx-auto aspect-[11/10] w-full max-w-lg overflow-hidden rounded-3xl border border-leaf/20 shadow-card">
      <svg
        viewBox="0 0 440 400"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="A restored green island with trees, a pond and sunshine"
      >
        <defs>
          <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E4F2F8" />
            <stop offset="100%" stopColor="#E6F2DF" />
          </linearGradient>
          <radialGradient id="hero-hill" cx="0.5" cy="0.15" r="0.9">
            <stop offset="0%" stopColor="#86BD8B" />
            <stop offset="100%" stopColor="#559159" />
          </radialGradient>
          <linearGradient id="hero-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B9DCEB" />
            <stop offset="100%" stopColor="#7FB2C4" />
          </linearGradient>
        </defs>

        <rect width="440" height="400" fill="url(#hero-sky)" />

        {/* Sun */}
        <circle cx="352" cy="78" r="52" fill="#E8C66A" opacity="0.22" />
        <circle cx="352" cy="78" r="34" fill="#E8C66A" />
        <g stroke="#E8C66A" strokeWidth="6" strokeLinecap="round" opacity="0.55">
          <line x1="352" y1="18" x2="352" y2="4" />
          <line x1="412" y1="78" x2="426" y2="78" />
          <line x1="295" y1="30" x2="285" y2="20" />
          <line x1="409" y1="30" x2="419" y2="20" />
        </g>

        {/* Clouds */}
        <g fill="#FFFFFF" opacity="0.9" className="animate-float">
          <ellipse cx="110" cy="80" rx="46" ry="22" />
          <ellipse cx="146" cy="70" rx="34" ry="18" />
          <ellipse cx="78" cy="88" rx="30" ry="16" />
        </g>
        <g fill="#FFFFFF" opacity="0.75" className="animate-float-slow">
          <ellipse cx="300" cy="150" rx="34" ry="16" />
          <ellipse cx="326" cy="144" rx="24" ry="13" />
        </g>

        {/* Hills */}
        <path d="M0 300 Q120 190 240 268 T440 250 L440 400 L0 400 Z" fill="#86BD8B" />
        <path d="M0 400 L0 320 Q140 240 260 316 Q352 372 440 330 L440 400 Z" fill="url(#hero-hill)" />

        {/* Pond */}
        <ellipse cx="288" cy="344" rx="96" ry="26" fill="url(#hero-water)" />
        <ellipse cx="288" cy="344" rx="96" ry="26" fill="none" stroke="#8FC6D6" strokeWidth="3" opacity="0.7" />
        <path
          d="M214 342 q14 -8 28 0 q14 8 28 0 q14 -8 28 0 q14 8 28 0"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          opacity="0.7"
          strokeLinecap="round"
        />

        {/* Earth path */}
        <path d="M150 400 Q200 366 250 352 Q300 340 330 400 Z" fill="#C9A97A" opacity="0.6" />
      </svg>

      {/* Foreground sprites */}
      <div className="absolute" style={{ left: '12%', bottom: '20%' }}>
        <TreeSprite type="pine" height={92} className="animate-sway" />
      </div>
      <div className="absolute" style={{ left: '44%', bottom: '26%' }}>
        <TreeSprite type="mango" height={104} className="animate-sway" />
      </div>
      <div className="absolute" style={{ left: '72%', bottom: '18%' }}>
        <TreeSprite type="oak" height={88} className="animate-sway" />
      </div>
      <div className="absolute" style={{ right: '8%', top: '22%' }}>
        <WildlifeSprite id="honeybee" height={40} className="animate-bob" />
      </div>
      <div className="absolute" style={{ right: '28%', top: '34%' }}>
        <WildlifeSprite id="ladybird" height={30} className="animate-bob" />
      </div>
    </div>
  )
}
