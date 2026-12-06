import type { MiniGameMeta } from '@/types'
import { useGame } from '@/context/GameContext'
import { PageLayout, PageBanner } from '@/components/layout/PageLayout'
import { Card, SectionHeading } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { LinkButton } from '@/components/common/Button'
import { Icon } from '@/components/common/Icon'
import { MINI_GAMES } from '@/data/miniGames'

const DIFFICULTY_TONE: Record<MiniGameMeta['difficulty'], 'success' | 'sun' | 'danger'> = {
  Easy: 'success',
  Medium: 'sun',
  Hard: 'danger',
}

/** Decorative inline-SVG art, one design per mini-game idea. */
function GameArt({ id }: { id: string }) {
  if (id === 'eco-quiz') {
    return (
      <svg viewBox="0 0 120 80" className="h-full w-full" role="img" aria-label="Quiz lightbulb">
        <circle cx="60" cy="33" r="18" fill="#f3dda0" stroke="#c9a53e" strokeWidth="3" />
        <path d="M53 51 h14 v7 a4 4 0 0 1 -4 4 h-6 a4 4 0 0 1 -4 -4 z" fill="#9a704f" />
        <path
          d="M60 6 v7 M36 12 l5 5 M84 12 l-5 5 M30 33 h7 M83 33 h7"
          stroke="#e8c66a"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M60 22 a8 8 0 0 0 -5 14 v4 h10 v-4 a8 8 0 0 0 -5 -14 z"
          fill="#fbf7ea"
          opacity="0.7"
        />
      </svg>
    )
  }

  if (id === 'water-guardian') {
    return (
      <svg viewBox="0 0 120 80" className="h-full w-full" role="img" aria-label="Water droplet">
        <path
          d="M60 12 C60 12 34 46 34 57 a26 26 0 0 0 52 0 C86 46 60 12 60 12 Z"
          fill="#7fb2c4"
          stroke="#5f9cb8"
          strokeWidth="3"
        />
        <path
          d="M60 26 C60 26 47 45 47 55 a13 13 0 0 0 26 0 C73 45 60 26 60 26 Z"
          fill="#b9dceb"
          opacity="0.7"
        />
        <circle cx="51" cy="52" r="4" fill="#ffffff" opacity="0.8" />
      </svg>
    )
  }

  // Recycling Rush — a row of coloured bins.
  return (
    <svg viewBox="0 0 120 80" className="h-full w-full" role="img" aria-label="Recycling bins">
      <g>
        <rect x="18" y="26" width="24" height="7" rx="3.5" fill="#174d36" />
        <path d="M21 33 h18 l-2.5 30 a4 4 0 0 1 -4 3.6 h-5 a4 4 0 0 1 -4 -3.6 z" fill="#65a66b" />
        <path d="M30 17 l5 7 h-10 z" fill="#174d36" />
      </g>
      <g>
        <rect x="48" y="26" width="24" height="7" rx="3.5" fill="#174d36" />
        <path d="M51 33 h18 l-2.5 30 a4 4 0 0 1 -4 3.6 h-5 a4 4 0 0 1 -4 -3.6 z" fill="#7fb2c4" />
        <path d="M60 17 l5 7 h-10 z" fill="#174d36" />
      </g>
      <g>
        <rect x="78" y="26" width="24" height="7" rx="3.5" fill="#174d36" />
        <path d="M81 33 h18 l-2.5 30 a4 4 0 0 1 -4 3.6 h-5 a4 4 0 0 1 -4 -3.6 z" fill="#e8c66a" />
        <path d="M90 17 l5 7 h-10 z" fill="#174d36" />
      </g>
    </svg>
  )
}

/** Mini-game selection hub. */
export default function MiniGames() {
  const { state } = useGame()

  return (
    <PageLayout
      banner={
        <PageBanner
          eyebrow="Play & learn"
          title="Mini Games"
          subtitle="Learn through play — quick, friendly challenges that turn eco-knowledge into a game."
          icon="Gamepad2"
          tone="sun"
        />
      }
    >
      <section className="mb-8">
        <SectionHeading
          eyebrow="All games"
          title="Pick a challenge"
          subtitle="Every game is a fast, playful way to practise what you learn in missions and the knowledge hub. Your best score is saved for each game."
        />
        <Card className="bg-mint-100/50">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-forest">
              <Icon name="Gamepad2" size={20} />
            </span>
            <p className="text-sm text-forest/70">
              Replaying a game still earns EcoPoints, but the biggest reward comes from your first
              playthrough. No timers on the quizzes and no downloads — everything runs right here.
            </p>
          </div>
        </Card>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {MINI_GAMES.map((game) => {
          const best = state.minigameBestScores[game.id]
          return (
            <article key={game.id} className="eco-card flex h-full flex-col overflow-hidden">
              <div className="bg-grid-soft flex h-32 items-center justify-center border-b border-leaf/15 p-4">
                <GameArt id={game.id} />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg leading-tight">{game.title}</h3>
                  <Badge tone={DIFFICULTY_TONE[game.difficulty]} icon="Gauge">
                    {game.difficulty}
                  </Badge>
                </div>
                <p className="mt-1.5 text-sm text-forest/70">{game.shortDescription}</p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="sun" icon="Leaf">
                    {game.reward} EP reward
                  </Badge>
                  <Badge tone="muted" icon="Trophy">
                    Best: {typeof best === 'number' ? best : 'Not played yet'}
                  </Badge>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-extrabold tracking-wide text-forest/55 uppercase">
                    How to play
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-forest/75">
                    {game.howToPlay.map((step, index) => (
                      <li key={index} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-5">
                  <LinkButton to={game.path} fullWidth icon="Play">
                    Play {game.title}
                  </LinkButton>
                </div>
              </div>
            </article>
          )
        })}
      </section>
    </PageLayout>
  )
}
