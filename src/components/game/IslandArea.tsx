import { useMemo, useState, type MouseEvent } from 'react'
import type { EcoArea, EcoAreaId } from '@/types'
import { getArea } from '@/data/ecoAreas'
import { getAreaHotspots, getAreaWildlife } from '@/data/restoration'
import { useGameState } from '@/hooks/useGameState'
import { Icon } from '@/components/common/Icon'
import { HotspotArt, TreeSprite, WildlifeSprite, shade } from '@/components/game/sprites'

interface IslandAreaProps {
  areaId: EcoAreaId
  /** Tree type currently selected for planting (null = not planting) */
  plantingTypeId: string | null
  onPlantAt: (x: number, y: number) => void
  onCleanHotspot: (hotspotId: string) => void
}

/** Deterministic pseudo-random positions along a gentle arc for wildlife. */
function wildlifePosition(index: number, total: number): { x: number; y: number } {
  const spread = total <= 1 ? 0 : index / (total - 1)
  const x = 22 + spread * 56 + (index % 2 === 0 ? -4 : 4)
  const y = 62 + Math.sin(spread * Math.PI) * -8 + (index % 2) * 5
  return { x, y }
}

/**
 * The interactive restoration stage for a single area. Renders the illustrated
 * background, pollution hotspots, planted trees and protected wildlife — all
 * driven by persistent game state so the scene visibly changes as you progress.
 */
export function IslandArea({ areaId, plantingTypeId, onPlantAt, onCleanHotspot }: IslandAreaProps) {
  const { state } = useGameState()
  const area = getArea(areaId) as EcoArea
  const hotspots = getAreaHotspots(areaId)
  const wildlife = getAreaWildlife(areaId).filter((w) =>
    state.island.protectedWildlifeIds.includes(w.id),
  )
  const trees = state.island.plantedTrees.filter((t) => t.areaId === areaId)
  const [hoverClean, setHoverClean] = useState<string | null>(null)

  const waterHotspots = hotspots.filter((h) => h.kind === 'polluted-water')
  const cleanedWater = waterHotspots.filter((h) =>
    state.island.cleanedHotspotIds.includes(h.id),
  ).length
  const waterClean = waterHotspots.length > 0 && cleanedWater === waterHotspots.length
  const dirty = hotspots.length - hotspots.filter((h) => state.island.cleanedHotspotIds.includes(h.id)).length
  const isPlanting = Boolean(plantingTypeId)

  const handleStageClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!isPlanting) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    // Keep trees inside the ground band, away from the very top/bottom edge.
    onPlantAt(Math.min(94, Math.max(6, x)), Math.min(88, Math.max(38, y)))
  }

  const remaining = useMemo(
    () => hotspots.filter((h) => !state.island.cleanedHotspotIds.includes(h.id)),
    [hotspots, state.island.cleanedHotspotIds],
  )

  return (
    <div>
      <div
        className={`relative w-full overflow-hidden rounded-3xl border-4 border-white shadow-card ${
          isPlanting ? 'cursor-crosshair' : ''
        }`}
        style={{ aspectRatio: '8 / 5' }}
        onClick={handleStageClick}
        role={isPlanting ? 'button' : undefined}
        aria-label={isPlanting ? 'Tap to plant a tree' : undefined}
      >
        <AreaBackground areaId={areaId} waterClean={waterClean} restored={dirty === 0} />

        {/* Protected wildlife */}
        {wildlife.map((species, index) => {
          const pos = wildlifePosition(index, wildlife.length)
          return (
            <div
              key={species.id}
              className="animate-bob absolute z-10"
              style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: 'translate(-50%, -60%)' }}
              title={species.name}
            >
              <WildlifeSprite id={species.id} height={40} />
            </div>
          )
        })}

        {/* Planted trees */}
        {trees.map((tree, index) => (
          <div
            key={tree.id}
            className="animate-rise absolute z-10"
            style={{
              left: `${tree.x}%`,
              top: `${tree.y}%`,
              transform: 'translate(-50%, -100%)',
              animationDelay: `${Math.min(index * 40, 400)}ms`,
            }}
          >
            <TreeSprite type={tree.type} height={64} />
          </div>
        ))}

        {/* Pollution hotspots */}
        {remaining.map((spot) => (
          <button
            key={spot.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onCleanHotspot(spot.id)
            }}
            onMouseEnter={() => setHoverClean(spot.id)}
            onMouseLeave={() => setHoverClean(null)}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-2xl transition-transform hover:scale-110 focus-visible:scale-110"
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            aria-label={`Clean ${spot.label} for ${spot.cost} EcoPoints`}
            title={`${spot.label} — ${spot.cost} EP`}
          >
            <span className="relative block">
              <span className="absolute -inset-1 animate-pulse-ring rounded-full bg-sun/40" />
              <HotspotArt kind={spot.kind} size={52} />
              <span className="absolute -right-1 -bottom-1 flex items-center gap-0.5 rounded-full bg-forest px-1.5 py-0.5 text-[0.6rem] font-extrabold text-cream-50 shadow-soft">
                <Icon name="Leaf" size={9} strokeWidth={3} />
                {spot.cost}
              </span>
            </span>
            {hoverClean === spot.id && (
              <span className="absolute bottom-full left-1/2 z-30 mb-2 w-44 -translate-x-1/2 rounded-xl bg-forest-900/95 px-3 py-2 text-center text-[0.72rem] leading-snug font-bold text-cream-50 shadow-pop">
                {spot.label}: {spot.description}
              </span>
            )}
          </button>
        ))}

        {/* Planting hint */}
        {isPlanting && (
          <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 flex justify-center">
            <span className="animate-pop rounded-full bg-forest/90 px-4 py-2 text-xs font-extrabold text-cream-50 shadow-pop">
              Tap anywhere on the land to plant
            </span>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold text-forest/70">
        <span className="eco-chip bg-mint-100 text-forest-700">
          <Icon name="TreePine" size={12} /> {trees.length} trees
        </span>
        <span className="eco-chip bg-[#dcefd9] text-[#2c6a37]">
          <Icon name="CheckCircle2" size={12} /> {hotspots.length - remaining.length}/{hotspots.length} spots cleaned
        </span>
        {wildlife.length > 0 && (
          <span className="eco-chip bg-[#f1e3d6] text-[#7a5334]">
            <Icon name="PawPrint" size={12} /> {wildlife.length} species protected
          </span>
        )}
        {dirty === 0 && hotspots.length > 0 && (
          <span className="eco-chip bg-forest text-cream-50">
            <Icon name="Sparkles" size={12} /> {area.name} restored
          </span>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------- Backgrounds */

interface BackgroundProps {
  areaId: EcoAreaId
  waterClean: boolean
  restored: boolean
}

/** Layered SVG illustration for each area. Colours shift as it is restored. */
function AreaBackground({ areaId, waterClean, restored }: BackgroundProps) {
  const theme = getArea(areaId)?.theme ?? { ground: '#d9c79a', accent: '#b9ddaa', sky: '#b9dceb' }
  const ground = theme.ground
  const restoredGround = restored ? '#8fbe72' : ground
  const water = waterClean ? '#7fc4e0' : '#93a05f'
  const skyTop = theme.sky
  const skyBottom = '#f6f1de'

  return (
    <svg
      viewBox="0 0 160 100"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sky-${areaId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBottom} />
        </linearGradient>
        <linearGradient id={`ground-${areaId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={shade(restoredGround, 0.12)} />
          <stop offset="100%" stopColor={shade(restoredGround, -0.14)} />
        </linearGradient>
      </defs>

      <rect width="160" height="100" fill={`url(#sky-${areaId})`} />

      {/* Sun */}
      <circle cx="128" cy="20" r="11" fill="#f7dd8a" opacity="0.95" />

      {/* Clouds */}
      <g fill="#ffffff" opacity="0.85">
        <ellipse cx="34" cy="20" rx="14" ry="7" />
        <ellipse cx="46" cy="22" rx="11" ry="6" />
        <ellipse cx="98" cy="15" rx="12" ry="6" />
      </g>

      {/* Distant hills */}
      <path d="M0 54 Q30 40 60 52 T120 48 T160 52 V100 H0 Z" fill={shade(ground, 0.22)} />

      {areaId === 'clean-river' ? (
        <>
          <path d="M0 62 Q40 50 80 60 T160 56 V100 H0 Z" fill={`url(#ground-${areaId})`} />
          <path
            d="M-5 78 Q40 62 80 74 T165 70 V100 H-5 Z"
            fill={water}
            className="animate-[sway-water_6s_ease-in-out_infinite]"
          />
          <path
            d="M-5 84 Q40 70 80 82 T165 78"
            stroke={shade(water, waterClean ? 0.4 : -0.2)}
            strokeWidth="1.6"
            fill="none"
            opacity="0.7"
          />
          {!waterClean && (
            <>
              <ellipse cx="50" cy="86" rx="10" ry="3.4" fill="#5f6b3d" opacity="0.55" />
              <ellipse cx="110" cy="80" rx="8" ry="3" fill="#5f6b3d" opacity="0.5" />
            </>
          )}
          {waterClean && (
            <>
              <path d="M40 88 q6 -4 12 0" stroke="#ffffff" strokeWidth="1.4" fill="none" opacity="0.8" />
              <path d="M100 82 q6 -4 12 0" stroke="#ffffff" strokeWidth="1.4" fill="none" opacity="0.8" />
            </>
          )}
        </>
      ) : (
        <>
          {/* Main land mass */}
          <path
            d="M0 66 Q28 52 58 62 Q86 50 118 60 Q142 54 160 64 V100 H0 Z"
            fill={`url(#ground-${areaId})`}
          />
          <path
            d="M0 78 Q40 70 80 78 T160 76 V100 H0 Z"
            fill={shade(restoredGround, -0.08)}
            opacity="0.7"
          />
        </>
      )}

      {/* Area-specific structures */}
      {areaId === 'green-forest' && (
        <g opacity={restored ? 0.5 : 0.35} fill={restored ? '#4f8f4a' : '#7a8a63'}>
          <path d="M18 66 l6 -14 6 14 z" />
          <path d="M30 64 l5 -12 5 12 z" />
          <path d="M132 64 l6 -14 6 14 z" />
          <path d="M120 66 l5 -12 5 12 z" />
        </g>
      )}
      {areaId === 'sustainable-city' && (
        <g opacity="0.9">
          <rect x="20" y="46" width="12" height="22" rx="2" fill="#c9d3d8" />
          <rect x="36" y="40" width="14" height="28" rx="2" fill="#b6c2c8" />
          <rect x="116" y="44" width="13" height="24" rx="2" fill="#c9d3d8" />
          <rect x="133" y="50" width="11" height="18" rx="2" fill="#b6c2c8" />
          <g fill="#e8c66a">
            <rect x="22" y="50" width="3" height="3" />
            <rect x="28" y="50" width="3" height="3" />
            <rect x="38" y="44" width="3" height="3" />
            <rect x="44" y="44" width="3" height="3" />
          </g>
        </g>
      )}
      {areaId === 'wildlife-sanctuary' && (
        <g fill={restored ? '#6b8f4f' : '#9aa06e'} opacity="0.9">
          <path d="M40 68 l3 -8 3 8 z" />
          <path d="M120 66 l3 -9 3 9 z" />
        </g>
      )}
      {areaId === 'main-island' && (
        <g fill={restored ? '#7fbf63' : '#a8a878'} opacity="0.8">
          <ellipse cx="60" cy="88" rx="8" ry="2.6" />
          <ellipse cx="104" cy="92" rx="10" ry="3" />
        </g>
      )}
    </svg>
  )
}
