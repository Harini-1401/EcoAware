import { useMemo, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import type { DailyMission, DailyMissionTarget, EcoMission, MissionCategory } from '@/types'
import { useGameState } from '@/hooks/useGameState'
import { getMission, MISSION_CATEGORIES, MISSIONS } from '@/data/missions'
import { getDailyMissions } from '@/data/dailyMissions'
import { MINI_GAMES } from '@/data/miniGames'
import { PageLayout, PageBanner } from '@/components/layout/PageLayout'
import { Card, SectionHeading } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { Icon } from '@/components/common/Icon'
import { ProgressBar } from '@/components/common/ProgressBar'
import { MissionCard } from '@/components/game/MissionCard'
import { MissionPlayer } from '@/components/game/MissionPlayer'

type Filter = MissionCategory | 'All'

const CATEGORY_ICON: Record<MissionCategory, string> = {
  'Waste Management': 'Recycle',
  'Water Conservation': 'Droplets',
  'Climate Awareness': 'Globe2',
  Biodiversity: 'PawPrint',
  'Sustainable Living': 'Sprout',
}

function targetRoute(target: DailyMissionTarget): string {
  switch (target.type) {
    case 'route':
      return target.to
    case 'knowledge':
      return `/knowledge/${target.topicId}`
    case 'game':
      return MINI_GAMES.find((g) => g.id === target.gameId)?.path ?? '/mini-games'
    case 'mission':
      return '/missions'
  }
}

function targetLabel(target: DailyMissionTarget): string {
  switch (target.type) {
    case 'route':
      return 'Open'
    case 'knowledge':
      return 'Read topic'
    case 'game':
      return 'Play game'
    case 'mission':
      return 'Open mission'
  }
}

export default function EcoMissions() {
  const { state, completeDaily, missionsCompleted, missionTotal, missionsPercent } = useGameState()
  const [filter, setFilter] = useState<Filter>('All')
  const [selectedMission, setSelectedMission] = useState<EcoMission | null>(null)
  const navigate = useNavigate()

  const dailyMissions = useMemo(() => getDailyMissions(state.daily.date), [state.daily.date])
  const completedToday = state.daily.completedIds

  const visibleMissions = useMemo(
    () => (filter === 'All' ? MISSIONS : MISSIONS.filter((m) => m.category === filter)),
    [filter],
  )

  const handleDailyAction = (mission: DailyMission) => {
    if (mission.target.type === 'mission') {
      const target = getMission(mission.target.missionId)
      if (target) {
        setSelectedMission(target)
        return
      }
    }
    navigate(targetRoute(mission.target))
  }

  const handleClaimDaily = (mission: DailyMission) => {
    completeDaily(mission.id, mission.reward)
  }

  return (
    <PageLayout
      banner={
        <PageBanner
          eyebrow="Learn by doing"
          title="Eco Missions"
          subtitle="Guided, interactive missions across five categories. Every mission teaches a real environmental idea and rewards EcoPoints."
          icon="Compass"
          tone="leaf"
        >
          <div className="w-full max-w-xs rounded-2xl bg-white/75 p-4 shadow-soft">
            <ProgressBar
              value={missionsPercent}
              tone="leaf"
              label={`${missionsCompleted}/${missionTotal} missions`}
              showValue
            />
          </div>
        </PageBanner>
      }
    >
      {/* Daily challenges */}
      <section className="mb-10">
        <SectionHeading
          eyebrow="Today only"
          title="Daily eco challenges"
          subtitle="A fresh set of small challenges appears each day and resets at midnight. Missing a day never penalises you."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dailyMissions.map((mission) => {
            const done = completedToday.includes(mission.id)
            return (
              <Card key={mission.id} className={done ? 'ring-2 ring-leaf/40' : ''}>
                <div className="flex items-start justify-between gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-sun/40 text-[#8a6a12]">
                    <Icon name="Calendar" size={20} />
                  </span>
                  <Badge tone={done ? 'success' : 'sun'} icon={done ? 'Check' : 'Leaf'}>
                    {done ? 'Done' : `+${mission.reward}`}
                  </Badge>
                </div>
                <h3 className="mt-3 text-base leading-tight">{mission.title}</h3>
                <p className="mt-1 text-[0.82rem] text-forest/70">{mission.description}</p>

                <div className="mt-4 flex flex-col gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    icon="ArrowRight"
                    onClick={() => handleDailyAction(mission)}
                  >
                    {targetLabel(mission.target)}
                  </Button>
                  <Button
                    variant={done ? 'ghost' : 'primary'}
                    size="sm"
                    fullWidth
                    disabled={done}
                    icon={done ? 'Check' : 'Leaf'}
                    onClick={() => handleClaimDaily(mission)}
                  >
                    {done ? 'Claimed today' : `Mark complete (+${mission.reward})`}
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Mission browser */}
      <section>
        <SectionHeading
          eyebrow="All missions"
          title="Browse eco missions"
          subtitle="Filter by category to focus on the topic you care about most."
        />

        <div className="mb-5 flex flex-wrap gap-2">
          <FilterChip active={filter === 'All'} onClick={() => setFilter('All')} icon="Grid3x3">
            All ({MISSIONS.length})
          </FilterChip>
          {MISSION_CATEGORIES.map((category) => (
            <FilterChip
              key={category}
              active={filter === category}
              onClick={() => setFilter(category)}
              icon={CATEGORY_ICON[category]}
            >
              {category}
            </FilterChip>
          ))}
        </div>

        {visibleMissions.length === 0 ? (
          <Card className="text-center">
            <Icon name="Info" size={26} className="mx-auto text-forest/50" />
            <p className="mt-3 text-sm text-forest/70">No missions in this category yet.</p>
          </Card>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleMissions.map((mission) => (
              <MissionCard
                key={mission.id}
                mission={mission}
                completed={state.completedMissionIds.includes(mission.id)}
                onStart={setSelectedMission}
              />
            ))}
          </div>
        )}
      </section>

      <MissionPlayer mission={selectedMission} onClose={() => setSelectedMission(null)} />
    </PageLayout>
  )
}

function FilterChip({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean
  onClick: () => void
  icon: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`eco-chip transition-colors ${
        active ? 'bg-forest text-cream-50' : 'bg-forest/8 text-forest/75 hover:bg-mint-100'
      }`}
    >
      <Icon name={icon} size={14} strokeWidth={2.4} />
      {children}
    </button>
  )
}
