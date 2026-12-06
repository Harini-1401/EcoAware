import type { Achievement } from '@/types'
import { Icon } from '@/components/common/Icon'

const TONE_COLORS: Record<Achievement['tone'], { ring: string; badge: string; face: string }> = {
  leaf: { ring: '#559159', badge: '#65a66b', face: '#e6f2df' },
  sky: { ring: '#5f9cb8', badge: '#7fb2c4', face: '#e4f2f8' },
  sun: { ring: '#c9a53e', badge: '#e8c66a', face: '#fbeecb' },
  earth: { ring: '#7a5334', badge: '#9a704f', face: '#f1e3d6' },
  forest: { ring: '#143f2c', badge: '#174d36', face: '#cfe0c4' },
}

interface AchievementBadgeProps {
  achievement: Achievement
  unlocked: boolean
  size?: number
}

/** Medal illustration rendered with inline SVG; greyscale when locked. */
export function AchievementBadge({ achievement, unlocked, size = 76 }: AchievementBadgeProps) {
  const tone = TONE_COLORS[achievement.tone]
  return (
    <span
      className="relative inline-grid place-items-center"
      style={{ width: size, height: size }}
      title={achievement.name}
    >
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
        {/* ribbon */}
        <path d="M22 4 L32 22 L42 4 L46 12 L32 34 L18 12 Z" fill={unlocked ? tone.badge : '#9fb0a6'} />
        <circle
          cx="32"
          cy="42"
          r="19"
          fill={unlocked ? tone.face : '#eef2f0'}
          stroke={unlocked ? tone.ring : '#c3ccc7'}
          strokeWidth="4"
        />
        {unlocked && <circle cx="32" cy="42" r="13" fill="#ffffff" opacity="0.55" />}
      </svg>
      <span className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2">
        <Icon
          name={unlocked ? achievement.icon : 'Lock'}
          size={size * 0.34}
          strokeWidth={2.2}
          className={unlocked ? 'text-forest' : 'text-forest/35'}
        />
      </span>
    </span>
  )
}
