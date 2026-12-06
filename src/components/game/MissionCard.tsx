import type { EcoMission } from '@/types'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { Icon } from '@/components/common/Icon'

const DIFFICULTY_TONE: Record<EcoMission['difficulty'], 'success' | 'sun' | 'danger'> = {
  Easy: 'success',
  Medium: 'sun',
  Hard: 'danger',
}

interface MissionCardProps {
  mission: EcoMission
  completed: boolean
  onStart: (mission: EcoMission) => void
}

/** Mission tile with all required metadata and a working start button. */
export function MissionCard({ mission, completed, onStart }: MissionCardProps) {
  return (
    <article
      className={`eco-card flex h-full flex-col p-5 transition-transform duration-200 hover:-translate-y-1 hover:shadow-pop ${
        completed ? 'ring-2 ring-leaf/40' : ''
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${
            completed ? 'bg-mint text-forest-700' : 'bg-mint-100 text-forest'
          }`}
        >
          <Icon name={mission.icon} size={24} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg leading-tight">{mission.title}</h3>
          <p className="mt-1 text-sm text-forest/70">{mission.description}</p>
        </div>
        {completed && (
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-leaf text-white" title="Completed">
            <Icon name="Check" size={16} strokeWidth={3.2} />
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge tone="leaf" icon="Layers">
          {mission.category}
        </Badge>
        <Badge tone={DIFFICULTY_TONE[mission.difficulty]} icon="Gauge">
          {mission.difficulty}
        </Badge>
        <Badge tone="muted" icon="Calendar">
          {mission.estimatedMinutes} min
        </Badge>
        <Badge tone="sun" icon="Leaf">
          {mission.reward} EP
        </Badge>
      </div>

      <div className="mt-auto pt-4">
        <Button
          variant={completed ? 'outline' : 'primary'}
          fullWidth
          icon={completed ? 'RotateCcw' : 'Play'}
          onClick={() => onStart(mission)}
        >
          {completed ? 'Replay (no reward)' : 'Start mission'}
        </Button>
      </div>
    </article>
  )
}
