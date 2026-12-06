import type { ReactNode } from 'react'
import { Button } from '@/components/common/Button'
import { Icon } from '@/components/common/Icon'

interface RestorationCardProps {
  title: string
  description: string
  cost: number
  icon?: string
  /** Optional illustration (e.g. a tree sprite) */
  preview?: ReactNode
  affordable: boolean
  owned?: boolean
  selected?: boolean
  selectedLabel?: string
  actionLabel: string
  onAction: () => void
  onSelect?: () => void
}

/**
 * Reusable card for a purchasable restoration action (tree, wildlife, upgrade).
 * Shows the EcoPoints cost and disables the action when unaffordable.
 */
export function RestorationCard({
  title,
  description,
  cost,
  icon,
  preview,
  affordable,
  owned = false,
  selected = false,
  selectedLabel = 'Selected',
  actionLabel,
  onAction,
  onSelect,
}: RestorationCardProps) {
  return (
    <article
      className={`eco-card flex h-full flex-col p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-pop ${
        selected ? 'ring-2 ring-leaf' : ''
      }`}
    >
      <div className="flex items-start gap-3">
        {preview ? (
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-cream-50">{preview}</span>
        ) : (
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mint-100 text-forest">
            <Icon name={icon ?? 'Sparkles'} size={22} />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="text-base leading-tight">{title}</h3>
          <p className="mt-1 text-[0.82rem] text-forest/70">{description}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <span
          className={`eco-chip ${affordable || owned ? 'bg-mint-100 text-forest-700' : 'bg-[#f7dcd8] text-[#9c3a31]'}`}
        >
          <Icon name="Leaf" size={13} strokeWidth={2.6} />
          {cost} EP
        </span>
        {owned ? (
          <span className="eco-chip bg-[#dcefd9] text-[#2c6a37]">
            <Icon name="Check" size={13} strokeWidth={3} /> Built
          </span>
        ) : !affordable ? (
          <span className="text-[0.72rem] font-bold text-[#9c3a31]">Not enough points</span>
        ) : null}
      </div>

      <div className="mt-auto flex gap-2 pt-3">
        {onSelect && (
          <Button
            variant={selected ? 'secondary' : 'outline'}
            size="sm"
            fullWidth
            onClick={onSelect}
            icon={selected ? 'Check' : undefined}
          >
            {selected ? selectedLabel : 'Select'}
          </Button>
        )}
        <Button
          variant="primary"
          size="sm"
          fullWidth={!onSelect}
          disabled={owned || !affordable}
          onClick={onAction}
          icon={owned ? 'Check' : 'Plus'}
        >
          {owned ? 'Complete' : actionLabel}
        </Button>
      </div>
    </article>
  )
}
