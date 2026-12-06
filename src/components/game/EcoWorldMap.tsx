import type { EcoArea, EcoAreaId } from '@/types'
import { ECO_AREAS } from '@/data/ecoAreas'
import { useGameState } from '@/hooks/useGameState'
import { Icon } from '@/components/common/Icon'

const ZONE_POSITIONS: Record<EcoAreaId, { x: number; y: number }> = {
  'green-forest': { x: 24, y: 34 },
  'clean-river': { x: 74, y: 30 },
  'main-island': { x: 48, y: 54 },
  'wildlife-sanctuary': { x: 24, y: 76 },
  'sustainable-city': { x: 74, y: 74 },
}

const AREA_ICONS: Record<EcoAreaId, string> = {
  'main-island': 'Home',
  'green-forest': 'TreePine',
  'clean-river': 'Waves',
  'wildlife-sanctuary': 'PawPrint',
  'sustainable-city': 'Sun',
}

interface EcoWorldMapProps {
  selectedAreaId: EcoAreaId
  onSelect: (areaId: EcoAreaId) => void
}

/**
 * Illustrated overview map of the island. Each zone is an interactive node that
 * shows its lock state and restoration progress. Unlocking an area visibly
 * changes its node and makes it selectable.
 */
export function EcoWorldMap({ selectedAreaId, onSelect }: EcoWorldMapProps) {
  const { areaProgress, state } = useGameState()

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border-4 border-white shadow-card">
      <div className="relative" style={{ aspectRatio: '4 / 3' }}>
        {/* Sky + sea + island illustration */}
        <svg viewBox="0 0 160 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="map-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b9dceb" />
              <stop offset="100%" stopColor="#e8f2e2" />
            </linearGradient>
            <linearGradient id="map-sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9ccfe3" />
              <stop offset="100%" stopColor="#6fb6d4" />
            </linearGradient>
            <linearGradient id="map-land" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cfe0a8" />
              <stop offset="100%" stopColor="#a9c98a" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" fill="url(#map-sky)" />
          <circle cx="132" cy="20" r="10" fill="#f7dd8a" />
          <g fill="#ffffff" opacity="0.85">
            <ellipse cx="36" cy="18" rx="13" ry="6" />
            <ellipse cx="26" cy="22" rx="9" ry="5" />
          </g>
          <rect y="52" width="160" height="68" fill="url(#map-sea)" />
          <g stroke="#ffffff" strokeWidth="0.8" opacity="0.5" fill="none">
            <path d="M8 66 q6 -3 12 0" />
            <path d="M120 60 q6 -3 12 0" />
            <path d="M20 96 q6 -3 12 0" />
            <path d="M126 100 q6 -3 12 0" />
          </g>
          <path
            d="M80 18 C118 20 150 44 148 74 C146 102 112 112 80 112 C48 112 14 102 12 74 C10 44 42 20 80 18 Z"
            fill="url(#map-land)"
          />
          {/* Paths between zones */}
          <g stroke="#ffffff" strokeWidth="1.4" strokeDasharray="3 3" opacity="0.7" fill="none">
            <path d="M38 41 Q60 46 77 65" />
            <path d="M118 36 Q100 46 80 63" />
            <path d="M38 90 Q52 78 74 66" />
            <path d="M118 88 Q104 78 84 67" />
          </g>
        </svg>

        {/* Zone nodes */}
        {ECO_AREAS.map((area: EcoArea) => {
          const pos = ZONE_POSITIONS[area.id]
          const progress = areaProgress.find((p) => p.area.id === area.id)
          const unlocked = state.island.unlockedAreaIds.includes(area.id)
          const restored = state.island.restoredAreaIds.includes(area.id)
          const isSelected = selectedAreaId === area.id
          const percent = progress?.percent ?? 0

          return (
            <button
              key={area.id}
              type="button"
              onClick={() => onSelect(area.id)}
              aria-pressed={isSelected}
              aria-label={`${area.name}${unlocked ? '' : ' — locked'}`}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 focus-visible:scale-105"
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            >
              <span
                className={`flex flex-col items-center gap-1 transition-transform ${
                  isSelected ? 'scale-105' : 'hover:scale-105'
                }`}
              >
                <span
                  className={`relative grid h-14 w-14 place-items-center rounded-full border-4 shadow-soft transition-colors sm:h-16 sm:w-16 ${
                    restored
                      ? 'border-sun bg-forest text-cream-50'
                      : unlocked
                        ? 'border-white bg-leaf text-white'
                        : 'border-white/80 bg-forest/45 text-cream-50/90'
                  } ${isSelected ? 'ring-4 ring-sun/70' : ''}`}
                >
                  <Icon name={unlocked ? AREA_ICONS[area.id] : 'Lock'} size={26} />
                  {unlocked && !restored && (
                    <span className="absolute -right-1 -bottom-1 grid h-6 w-6 place-items-center rounded-full bg-white text-[0.6rem] font-extrabold text-forest shadow">
                      {percent}%
                    </span>
                  )}
                  {restored && (
                    <span className="absolute -right-1 -bottom-1 grid h-6 w-6 place-items-center rounded-full bg-sun text-forest shadow">
                      <Icon name="Check" size={13} strokeWidth={3.4} />
                    </span>
                  )}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[0.66rem] font-extrabold shadow-soft sm:text-xs ${
                    isSelected ? 'bg-forest text-cream-50' : 'bg-white/95 text-forest'
                  }`}
                >
                  {area.name}
                </span>
                {!unlocked && (
                  <span className="rounded-full bg-forest-900/85 px-2 py-0.5 text-[0.6rem] font-bold text-cream-50">
                    {area.unlockCost} EP
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
