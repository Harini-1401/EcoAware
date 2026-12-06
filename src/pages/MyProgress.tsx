import { useGameState } from '@/hooks/useGameState'
import { PageLayout, PageBanner } from '@/components/layout/PageLayout'
import { Card, SectionHeading } from '@/components/common/Card'
import { ProgressBar } from '@/components/common/ProgressBar'
import { Badge } from '@/components/common/Badge'
import { LinkButton } from '@/components/common/Button'
import { Icon } from '@/components/common/Icon'
import { LevelIndicator } from '@/components/game/LevelIndicator'
import { CurrencyBar } from '@/components/game/CurrencyBar'
import { AchievementBadge } from '@/components/game/AchievementBadge'
import { ACHIEVEMENTS } from '@/data/achievements'
import { getMission } from '@/data/missions'
import { formatActivityTime } from '@/utils/dateUtils'

interface StatTile {
  label: string
  value: number
  icon: string
}

/** Player progress dashboard — every value comes straight from the game state. */
export default function MyProgress() {
  const { state, areaProgress, missionsCompleted, missionTotal, restorationPercent } =
    useGameState()

  const statTiles: StatTile[] = [
    { label: 'Available EcoPoints', value: state.points.available, icon: 'Leaf' },
    { label: 'Lifetime EcoPoints', value: state.points.lifetime, icon: 'TrendingUp' },
    { label: 'Missions completed', value: state.stats.missionsCompleted, icon: 'CheckCircle2' },
    { label: 'Mini-games completed', value: state.stats.minigamesCompleted, icon: 'Gamepad2' },
    { label: 'Correct quiz answers', value: state.stats.quizCorrectAnswers, icon: 'Lightbulb' },
    { label: 'Trees planted', value: state.stats.treesPlanted, icon: 'TreePine' },
    { label: 'Waste items sorted', value: state.stats.wasteSorted, icon: 'Recycle' },
    { label: 'Water challenges', value: state.stats.waterChallengesCompleted, icon: 'Droplets' },
    { label: 'Areas restored', value: state.stats.areasRestored, icon: 'Sparkles' },
    { label: 'Achievements unlocked', value: state.achievementIds.length, icon: 'Trophy' },
  ]

  const completedMissions = state.completedMissionIds.flatMap((id) => {
    const mission = getMission(id)
    return mission ? [mission] : []
  })

  const recentActivity = state.activity.slice(0, 10)

  return (
    <PageLayout
      banner={
        <PageBanner
          eyebrow="Your journey"
          title="My Progress"
          subtitle="A full snapshot of your in-game journey — missions, restoration, achievements and recent activity."
          icon="TrendingUp"
          tone="leaf"
        />
      }
    >
      {/* Overview --------------------------------------------------------- */}
      <section className="mb-10">
        <SectionHeading
          eyebrow="Overview"
          title="Your impact so far"
          subtitle="These are your EcoAware game statistics — every mission, game and tree you complete adds up."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <LevelIndicator />
          <CurrencyBar className="content-start" />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {statTiles.map((tile) => (
            <div key={tile.label} className="eco-card flex flex-col items-start gap-2 p-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint-100 text-forest">
                <Icon name={tile.icon} size={20} />
              </span>
              <p className="font-display text-2xl font-extrabold text-forest">{tile.value}</p>
              <p className="text-xs font-semibold text-forest/60">{tile.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission progress ------------------------------------------------ */}
      <section className="mb-10">
        <SectionHeading
          eyebrow="Missions"
          title="Mission progress"
          subtitle="Your completion rate across every environmental mission."
          action={
            <LinkButton to="/missions" variant="outline" size="sm" icon="Compass">
              Browse missions
            </LinkButton>
          }
        />
        <Card>
          <ProgressBar
            value={missionsCompleted}
            max={missionTotal}
            label={`${missionsCompleted} of ${missionTotal} missions completed`}
            showValue
          />

          <h3 className="mt-6 text-lg">Mission completion history</h3>
          {completedMissions.length === 0 ? (
            <div className="mt-3 flex flex-col items-start gap-3 rounded-2xl bg-mint-100/60 p-5">
              <p className="text-sm text-forest/70">
                You have not completed any missions yet. Start one to see it logged here.
              </p>
              <LinkButton to="/missions" size="sm" icon="Play">
                Start your first mission
              </LinkButton>
            </div>
          ) : (
            <ul className="mt-2 divide-y divide-forest/10">
              {completedMissions.map((mission) => (
                <li key={mission.id} className="flex items-center gap-3 py-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mint-100 text-forest">
                    <Icon name={mission.icon} size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-forest">{mission.title}</p>
                    <p className="text-xs text-forest/60">{mission.category}</p>
                  </div>
                  <Badge tone="sun" icon="Leaf">
                    +{mission.reward} EP
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </section>

      {/* Island restoration --------------------------------------------- */}
      <section className="mb-10">
        <SectionHeading
          eyebrow="Restoration"
          title="Island restoration"
          subtitle="Each area heals as you clean its hotspots. Restore them all to revive the island."
        />
        <Card className="mb-4">
          <ProgressBar
            value={restorationPercent}
            label="Overall restoration"
            showValue
            tone="forest"
          />
        </Card>
        <div className="grid gap-3 sm:grid-cols-2">
          {areaProgress.map(({ area, percent, cleanedHotspots, totalHotspots, unlocked, restored }) => {
            const status = restored ? 'Restored' : unlocked ? 'Restoring' : 'Locked'
            const tone = restored ? 'success' : unlocked ? 'leaf' : 'muted'
            return (
              <Card key={area.id} className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-mint-100 text-forest">
                      <Icon name={unlocked ? 'Leaf' : 'Lock'} size={18} />
                    </span>
                    <p className="truncate font-bold text-forest">{area.name}</p>
                  </div>
                  <Badge tone={tone}>{status}</Badge>
                </div>
                <ProgressBar
                  className="mt-3"
                  value={percent}
                  label={`${cleanedHotspots}/${totalHotspots} hotspots cleaned`}
                  showValue
                  size="sm"
                />
              </Card>
            )
          })}
        </div>
      </section>

      {/* Achievements ---------------------------------------------------- */}
      <section className="mb-10">
        <SectionHeading
          eyebrow="Achievements"
          title="Achievement overview"
          subtitle={`${state.achievementIds.length} of ${ACHIEVEMENTS.length} achievements unlocked.`}
          action={
            <LinkButton to="/achievements" variant="outline" size="sm" icon="Trophy">
              View all
            </LinkButton>
          }
        />
        <Card>
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-5">
            {ACHIEVEMENTS.map((achievement) => {
              const unlocked = state.achievementIds.includes(achievement.id)
              return (
                <div key={achievement.id} className="flex flex-col items-center text-center">
                  <AchievementBadge achievement={achievement} unlocked={unlocked} size={56} />
                  <p
                    className={`mt-1.5 text-xs font-bold ${
                      unlocked ? 'text-forest' : 'text-forest/45'
                    }`}
                  >
                    {achievement.name}
                  </p>
                </div>
              )
            })}
          </div>
        </Card>
      </section>

      {/* Recent activity ------------------------------------------------- */}
      <section>
        <SectionHeading
          eyebrow="Activity"
          title="Recent activity"
          subtitle="Your latest actions, newest first."
        />
        <Card>
          {recentActivity.length === 0 ? (
            <p className="py-6 text-center text-sm text-forest/60">
              No activity yet — start a mission or mini-game to begin your log.
            </p>
          ) : (
            <ol className="space-y-1">
              {recentActivity.map((entry) => (
                <li key={entry.id} className="flex items-start gap-3 py-2.5">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-leaf" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-forest">{entry.message}</p>
                    <p className="text-xs text-forest/55">{formatActivityTime(entry.at)}</p>
                  </div>
                  {typeof entry.points === 'number' && (
                    <span
                      className={`shrink-0 text-sm font-extrabold ${
                        entry.points >= 0 ? 'text-leaf-600' : 'text-[#b4453b]'
                      }`}
                    >
                      {entry.points >= 0 ? `+${entry.points}` : `${entry.points}`}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          )}
        </Card>
      </section>
    </PageLayout>
  )
}
