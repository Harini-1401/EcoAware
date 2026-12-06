import { getTreeType } from '@/data/restoration'
import type { TreeTypeId } from '@/types'

/* ------------------------------------------------------------- Trees */

interface TreeSpriteProps {
  type: TreeTypeId
  /** Height in px */
  height?: number
  className?: string
}

/** Stylised tree illustration that varies by species. */
export function TreeSprite({ type, height = 76, className = '' }: TreeSpriteProps) {
  const tree = getTreeType(type)
  const canopy = tree?.canopy ?? '#65a66b'
  const trunk = tree?.trunk ?? '#7a5433'
  const dark = shade(canopy, -0.18)
  const light = shade(canopy, 0.2)

  return (
    <svg
      viewBox="0 0 40 60"
      height={height}
      style={{ height, width: 'auto' }}
      className={className}
      role="img"
      aria-label={`${tree?.name ?? 'Tree'} illustration`}
    >
      {type === 'pine' ? (
        <>
          <rect x="18" y="40" width="4" height="16" rx="2" fill={trunk} />
          <path d="M20 4 L32 24 H8 Z" fill={canopy} />
          <path d="M20 15 L35 38 H5 Z" fill={dark} />
          <path d="M20 24 L37 46 H3 Z" fill={canopy} />
        </>
      ) : type === 'palm' ? (
        <>
          <path d="M19 58 Q22 34 20 16" stroke={trunk} strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M20 16 Q6 8 2 16 Q10 18 20 18 Z" fill={canopy} />
          <path d="M20 16 Q34 6 39 15 Q30 19 20 18 Z" fill={light} />
          <path d="M20 16 Q16 2 24 2 Q26 10 21 17 Z" fill={dark} />
          <circle cx="20" cy="17" r="3" fill={trunk} />
        </>
      ) : (
        <>
          <rect x="18" y="38" width="4" height="20" rx="2" fill={trunk} />
          <circle cx="14" cy="30" r="10" fill={dark} />
          <circle cx="27" cy="32" r="9" fill={canopy} />
          <circle cx="20" cy="21" r="11" fill={canopy} />
          <circle cx="24" cy="24" r="6" fill={light} />
          {type === 'cherry' && (
            <>
              <circle cx="13" cy="35" r="2" fill="#fff7fb" opacity="0.85" />
              <circle cx="27" cy="27" r="2" fill="#fff7fb" opacity="0.85" />
              <circle cx="20" cy="16" r="1.8" fill="#fff7fb" opacity="0.85" />
            </>
          )}
        </>
      )}
    </svg>
  )
}

/* --------------------------------------------------------- Wildlife */

type Shape = 'bee' | 'ladybird' | 'bird' | 'mammal' | 'turtle' | 'panda'

const WILDLIFE_SHAPES: Record<string, { shape: Shape; body: string; accent: string }> = {
  honeybee: { shape: 'bee', body: '#f2c94c', accent: '#3a2f1a' },
  ladybird: { shape: 'ladybird', body: '#d64545', accent: '#2a1a1a' },
  'red-squirrel': { shape: 'mammal', body: '#c8722f', accent: '#8a4a1c' },
  woodpecker: { shape: 'bird', body: '#2f3540', accent: '#d94f3d' },
  'river-otter': { shape: 'mammal', body: '#8a6a4f', accent: '#5e4530' },
  kingfisher: { shape: 'bird', body: '#2f8fb3', accent: '#f2c94c' },
  'sea-turtle': { shape: 'turtle', body: '#4a9b6a', accent: '#2f6b4a' },
  'red-panda': { shape: 'panda', body: '#c8552f', accent: '#f4ebcb' },
}

interface WildlifeSpriteProps {
  id: string
  height?: number
  className?: string
}

/** Small animal illustration used in the sanctuary habitats. */
export function WildlifeSprite({ id, height = 44, className = '' }: WildlifeSpriteProps) {
  const conf = WILDLIFE_SHAPES[id] ?? { shape: 'mammal' as Shape, body: '#8a8a8a', accent: '#5a5a5a' }
  const { body, accent, shape } = conf

  return (
    <svg
      viewBox="0 0 40 40"
      height={height}
      style={{ height, width: 'auto' }}
      className={className}
      role="img"
      aria-label={`${id.replace(/-/g, ' ')} illustration`}
    >
      {shape === 'bee' && (
        <>
          <ellipse cx="16" cy="16" rx="8" ry="10" fill={body} opacity="0.5" transform="rotate(-20 16 16)" />
          <ellipse cx="18" cy="16" rx="10" ry="7" fill={body} />
          <rect x="14" y="9.5" width="2.4" height="13" rx="1" fill={accent} />
          <rect x="19" y="9.5" width="2.4" height="13" rx="1" fill={accent} />
          <circle cx="10" cy="14" r="2.2" fill={accent} />
        </>
      )}
      {shape === 'ladybird' && (
        <>
          <ellipse cx="20" cy="22" rx="11" ry="12" fill={body} />
          <circle cx="20" cy="12" r="5.5" fill={accent} />
          <circle cx="15" cy="20" r="2" fill={accent} />
          <circle cx="25" cy="20" r="2" fill={accent} />
          <circle cx="18" cy="27" r="2" fill={accent} />
          <circle cx="24" cy="28" r="2" fill={accent} />
        </>
      )}
      {shape === 'bird' && (
        <>
          <ellipse cx="18" cy="22" rx="11" ry="9" fill={body} />
          <circle cx="28" cy="14" r="7" fill={body} />
          <path d="M34 14 L39 16 L34 18 Z" fill={accent} />
          <path d="M8 20 Q16 12 24 20 Q16 26 8 20 Z" fill={accent} opacity="0.85" />
          <circle cx="30" cy="12" r="1.6" fill="#fff" />
        </>
      )}
      {shape === 'mammal' && (
        <>
          <ellipse cx="24" cy="24" rx="12" ry="9" fill={body} />
          <circle cx="13" cy="18" r="8" fill={body} />
          <path d="M8 12 Q6 6 11 8 Z" fill={accent} />
          <path d="M18 12 Q20 6 22 9 Z" fill={accent} />
          <path d="M34 22 Q40 18 38 30 Q34 30 33 26 Z" fill={accent} />
          <circle cx="10" cy="17" r="1.7" fill="#2a1a1a" />
          <circle cx="16" cy="17" r="1.7" fill="#2a1a1a" />
        </>
      )}
      {shape === 'turtle' && (
        <>
          <ellipse cx="18" cy="22" rx="12" ry="10" fill={body} />
          <ellipse cx="18" cy="22" rx="8" ry="6.5" fill={accent} opacity="0.6" />
          <circle cx="31" cy="20" r="4.5" fill={body} />
          <circle cx="32.5" cy="19" r="1.1" fill="#2a1a1a" />
          <ellipse cx="8" cy="15" rx="4" ry="2.6" fill={body} transform="rotate(-25 8 15)" />
          <ellipse cx="8" cy="30" rx="4" ry="2.6" fill={body} transform="rotate(25 8 30)" />
          <ellipse cx="28" cy="31" rx="4" ry="2.6" fill={body} transform="rotate(30 28 31)" />
        </>
      )}
      {shape === 'panda' && (
        <>
          <circle cx="20" cy="22" r="12" fill={body} />
          <circle cx="9" cy="12" r="5" fill={accent} />
          <circle cx="31" cy="12" r="5" fill={accent} />
          <circle cx="20" cy="24" r="9" fill={accent} opacity="0.9" />
          <circle cx="15" cy="20" r="2" fill="#2a1a1a" />
          <circle cx="25" cy="20" r="2" fill="#2a1a1a" />
          <ellipse cx="20" cy="26" rx="2.6" ry="2" fill="#2a1a1a" />
        </>
      )}
    </svg>
  )
}

/* -------------------------------------------------------- Hotspots */

interface HotspotArtProps {
  kind: 'waste' | 'polluted-water' | 'dead-tree'
  size?: number
}

/** Visual pollution art drawn behind a hotspot button. */
export function HotspotArt({ kind, size = 56 }: HotspotArtProps) {
  return (
    <svg
      viewBox="0 0 60 60"
      height={size}
      style={{ height: size, width: 'auto' }}
      aria-hidden="true"
      className="drop-shadow-sm"
    >
      {kind === 'waste' && (
        <>
          <ellipse cx="30" cy="52" rx="22" ry="5" fill="#000" opacity="0.12" />
          <rect x="14" y="34" width="10" height="18" rx="3" fill="#c9d6dd" />
          <rect x="24" y="30" width="9" height="22" rx="3" fill="#e8b04f" />
          <circle cx="40" cy="46" r="7" fill="#a8b7a0" />
          <rect x="34" y="24" width="12" height="9" rx="2" fill="#d3dbe0" transform="rotate(-12 40 28)" />
          <path d="M12 30 l6 -4 4 6" stroke="#7f8c94" strokeWidth="2" fill="none" />
        </>
      )}
      {kind === 'polluted-water' && (
        <>
          <ellipse cx="30" cy="34" rx="24" ry="12" fill="#7c8a5a" />
          <ellipse cx="30" cy="33" rx="24" ry="12" fill="#93a05f" opacity="0.7" />
          <path d="M12 32 q6 -5 12 0 q6 5 12 0 q6 -5 12 0" stroke="#5f6b3d" strokeWidth="2.4" fill="none" />
          <circle cx="22" cy="30" r="3.4" fill="#5f6b3d" opacity="0.7" />
          <circle cx="38" cy="35" r="2.6" fill="#5f6b3d" opacity="0.7" />
        </>
      )}
      {kind === 'dead-tree' && (
        <>
          <ellipse cx="30" cy="52" rx="20" ry="5" fill="#000" opacity="0.12" />
          <path d="M30 52 V20" stroke="#8a7351" strokeWidth="5" strokeLinecap="round" />
          <path d="M30 30 L18 20 M30 26 L42 18 M30 38 L20 32" stroke="#8a7351" strokeWidth="4" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}

/* ----------------------------------------------------------- Utils */

/** Lighten (amount > 0) or darken (amount < 0) a hex colour. */
export function shade(hex: string, amount: number): string {
  const clean = hex.replace('#', '')
  const num = parseInt(clean.length === 3 ? clean.repeat(2) : clean, 16)
  let r = (num >> 16) & 255
  let g = (num >> 8) & 255
  let b = num & 255
  if (amount >= 0) {
    r = Math.round(r + (255 - r) * amount)
    g = Math.round(g + (255 - g) * amount)
    b = Math.round(b + (255 - b) * amount)
  } else {
    r = Math.round(r * (1 + amount))
    g = Math.round(g * (1 + amount))
    b = Math.round(b * (1 + amount))
  }
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
}
