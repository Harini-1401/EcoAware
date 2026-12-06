import { useState } from 'react'
import { ACHIEVEMENTS } from '@/data/achievements'
import { useGameState } from '@/hooks/useGameState'
import { PageBanner, PageLayout } from '@/components/layout/PageLayout'
import { Card } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { ProgressBar } from '@/components/common/ProgressBar'
import { Icon } from '@/components/common/Icon'
import { AchievementBadge } from '@/components/game/AchievementBadge'

type Filter = 'all' | 'unlocked' | 'locked'

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'unlocked', label: 'Unlocked' },
  { id: 'locked', label: 'Locked' },
]

/** Gallery of every achievement, with progress, rewards and a filter. */
export default function Achievements() {
  const { state } = useGameState()
  const unlockedIds = state.achievementIds
  const [filter, setFilter] = useState<Filter>('all')

  const unlockedCount = ACHIEVEMENTS.filter((a) => unlockedIds.includes(a.id)).length
  const total = ACHIEVEMENTS.length
  const bonusAvailable = ACHIEVEMENTS.reduce((sum, a) => sum + a.reward, 0)
  const bonusEarned = ACHIEVEMENTS.filter((a) => unlockedIds.includes(a.id)).reduce(
    (sum, a) => sum + a.reward,
    0,
  )

  /* Unlocked first, then locked; original order kept within each group. */
  const ordered = [
    ...ACHIEVEMENTS.filter((a) => unlockedIds.includes(a.id)),
    ...ACHIEVEMENTS.filter((a) => !unlockedIds.includes(a.id)),
  ]

  const visible = ordered.filter((a) => {
    if (filter === 'unlocked') return unlockedIds.includes(a.id)
    if (filter === 'locked') return !unlockedIds.includes(a.id)
    return true
  })

  return (
    <PageLayout
      banner={
        <PageBanner
          eyebrow="Your milestones"
          title="Achievements"
          subtitle="Track the badges you've earned for protecting the planet — and see what to aim for next."
          icon="Trophy"
          tone="sun"
        />
      }
    >
      <Card className="mb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-extrabold tracking-[0.18em] text-leaf-600 uppercase">Unlocked</p>
            <p className="text-3xl font-extrabold text-forest">
              {unlockedCount}
              <span className="text-xl text-forest/50"> / {total}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="sun" icon="Sparkles">
              {bonusAvailable} EP available
            </Badge>
            <Badge tone="leaf" icon="Trophy">
              {bonusEarned} EP earned
            </Badge>
          </div>
        </div>
        <ProgressBar className="mt-4" value={unlockedCount} max={total} label="Completion" showValue tone="sun" />
      </Card>

      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((option) => (
          <Button
            key={option.id}
            size="sm"
            variant={filter === option.id ? 'primary' : 'outline'}
            onClick={() => setFilter(option.id)}
          >
            {option.label}
          </Button>
        ))}
      </div>

      {visible.length === 0 ? (
        <Card className="text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mint-100 text-forest">
            <Icon name="Trophy" size={26} />
          </div>
          <p className="mt-3 text-forest/70">
            {filter === 'unlocked'
              ? 'No achievements unlocked yet — complete a mission to earn your first badge!'
              : 'Nothing to show here yet. Come back once you have earned more badges.'}
          </p>
        </Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((achievement) => {
            const isUnlocked = unlockedIds.includes(achievement.id)
            return (
              <article
                key={achievement.id}
                className={`eco-card flex h-full flex-col p-5 ${
                  isUnlocked ? 'ring-2 ring-leaf/50' : 'bg-forest/5 opacity-80'
                }`}
              >
                <div className="flex items-start gap-4">
                  <AchievementBadge achievement={achievement} unlocked={isUnlocked} size={84} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg leading-tight">{achievement.name}</h3>
                      {isUnlocked ? (
                        <Badge tone="success" icon="Check">
                          Unlocked
                        </Badge>
                      ) : (
                        <Badge tone="muted" icon="Lock">
                          Locked
                        </Badge>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm text-forest/70">{achievement.description}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-forest/70">
                  <span className="font-bold text-forest">Condition: </span>
                  {achievement.condition}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                  <Badge tone="sun" icon="Leaf">
                    +{achievement.reward} EcoPoints
                  </Badge>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </PageLayout>
  )
}
