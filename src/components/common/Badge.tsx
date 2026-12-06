import type { ReactNode } from 'react'
import { Icon } from '@/components/common/Icon'

type Tone = 'leaf' | 'sky' | 'sun' | 'earth' | 'forest' | 'muted' | 'danger' | 'success'

const TONES: Record<Tone, string> = {
  leaf: 'bg-mint-100 text-forest-700',
  sky: 'bg-sky-100 text-[#2f6377]',
  sun: 'bg-[#fbeecb] text-[#8a6a12]',
  earth: 'bg-[#f1e3d6] text-[#7a5334]',
  forest: 'bg-forest text-cream-50',
  muted: 'bg-forest/8 text-forest/70',
  danger: 'bg-[#f7dcd8] text-[#9c3a31]',
  success: 'bg-[#dcefd9] text-[#2c6a37]',
}

interface BadgeProps {
  children: ReactNode
  tone?: Tone
  icon?: string
  className?: string
}

export function Badge({ children, tone = 'leaf', icon, className = '' }: BadgeProps) {
  return (
    <span className={`eco-chip ${TONES[tone]} ${className}`}>
      {icon && <Icon name={icon} size={13} strokeWidth={2.4} />}
      {children}
    </span>
  )
}
