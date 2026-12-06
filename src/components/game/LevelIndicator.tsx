import { Icon } from '@/components/common/Icon'
import { ProgressBar } from '@/components/common/ProgressBar'
import { useGameState } from '@/hooks/useGameState'

/** Player level card: current level, name and progress to the next level. */
export function LevelIndicator({ className = '' }: { className?: string }) {
  const { levelProgress, state } = useGameState()
  const { current, next, percent, pointsToNext, isMax } = levelProgress

  return (
    <div className={`eco-card p-5 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-cream-50">
          <Icon name="Star" size={24} className="text-sun" />
        </span>
        <div className="leading-tight">
          <p className="text-xs font-bold tracking-wide text-forest/55 uppercase">
            Level {current.level}
          </p>
          <p className="font-display text-lg font-extrabold text-forest">{current.name}</p>
        </div>
      </div>

      <p className="mt-3 text-sm text-forest/70">{current.blurb}</p>

      <div className="mt-4">
        <ProgressBar
          value={percent}
          label={isMax ? 'Maximum level reached' : `Progress to ${next?.name}`}
          showValue
          tone="sun"
        />
        {!isMax && (
          <p className="mt-2 flex items-center gap-1.5 text-sm font-bold text-forest/70">
            <Icon name="TrendingUp" size={15} className="text-leaf-600" />
            {pointsToNext} more EcoPoints to reach {next?.name}
          </p>
        )}
      </div>

      <p className="mt-3 text-xs text-forest/50">
        Total earned: {state.points.lifetime} EP · Spent: {state.points.spent} EP
      </p>
    </div>
  )
}
