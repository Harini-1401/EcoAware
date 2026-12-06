import { Icon } from '@/components/common/Icon'
import { useGameState } from '@/hooks/useGameState'

/** Compact EcoPoints summary showing spendable balance vs. lifetime earned. */
export function CurrencyBar({ className = '' }: { className?: string }) {
  const { state } = useGameState()
  return (
    <div className={`grid grid-cols-2 gap-3 ${className}`}>
      <div className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-soft">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint-100 text-forest">
          <Icon name="Leaf" size={20} />
        </span>
        <div className="leading-tight">
          <p className="text-[0.7rem] font-bold tracking-wide text-forest/55 uppercase">Available</p>
          <p className="font-display text-xl font-extrabold text-forest">{state.points.available}</p>
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-soft">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-sun-200 text-[#8a6a12]">
          <Icon name="TrendingUp" size={20} />
        </span>
        <div className="leading-tight">
          <p className="text-[0.7rem] font-bold tracking-wide text-forest/55 uppercase">Lifetime</p>
          <p className="font-display text-xl font-extrabold text-forest">{state.points.lifetime}</p>
        </div>
      </div>
    </div>
  )
}
