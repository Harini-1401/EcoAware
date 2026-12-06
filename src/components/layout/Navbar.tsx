import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Logo } from '@/components/layout/Logo'
import { Icon } from '@/components/common/Icon'
import { useGameState } from '@/hooks/useGameState'

export const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/eco-world', label: 'EcoWorld' },
  { to: '/missions', label: 'Eco Missions' },
  { to: '/mini-games', label: 'Mini Games' },
  { to: '/knowledge', label: 'Knowledge Hub' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/progress', label: 'My Progress' },
]

export function Navbar() {
  const { state, levelProgress } = useGameState()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-leaf/20 bg-cream-50/90 backdrop-blur-md">
      <div className="eco-container flex h-16 items-center justify-between gap-4">
        <NavLink to="/" className="flex shrink-0 items-center gap-2" aria-label="EcoAware home">
          <Logo className="h-9 w-9" />
          <span className="font-display text-xl font-extrabold tracking-tight text-forest">
            Eco<span className="text-leaf-600">Aware</span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm font-bold transition-colors ${
                  isActive ? 'bg-mint-100 text-forest-700' : 'text-forest/70 hover:bg-mint-100 hover:text-forest'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <PlayerChip />

          <NavLink
            to="/settings"
            aria-label="Settings"
            className={({ isActive }) =>
              `grid h-10 w-10 place-items-center rounded-full transition-colors ${
                isActive ? 'bg-mint text-forest' : 'text-forest/70 hover:bg-mint-100'
              }`
            }
          >
            <Icon name="Settings" size={19} />
          </NavLink>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full text-forest hover:bg-mint-100 lg:hidden"
          >
            <Icon name={open ? 'X' : 'Menu'} size={20} />
          </button>
        </div>
      </div>

      {/* Mobile balance strip is always visible so points stay accessible */}
      <div className="eco-container flex items-center justify-between gap-3 pb-2 lg:hidden">
        <span className="truncate text-xs font-bold text-forest/70">{state.profile.name}</span>
        <span className="flex items-center gap-2">
          <span className="eco-chip bg-mint-100 text-forest-700">
            <Icon name="Leaf" size={13} strokeWidth={2.6} /> {state.points.available} EP
          </span>
          <span className="eco-chip bg-forest text-cream-50">
            Lv {levelProgress.current.level} · {levelProgress.current.name}
          </span>
        </span>
      </div>

      {open && (
        <nav
          className="animate-fade-in border-t border-leaf/20 bg-cream-50 px-4 pb-4 lg:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="grid gap-1 pt-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-3 text-sm font-bold transition-colors ${
                      isActive ? 'bg-mint text-forest-900' : 'text-forest/80 hover:bg-mint-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

function PlayerChip() {
  const { state, levelProgress } = useGameState()
  return (
    <div className="hidden items-center gap-2 lg:flex">
      <span
        className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-extrabold text-forest shadow-soft"
        title="Available EcoPoints"
      >
        <Icon name="Leaf" size={15} className="text-leaf-600" strokeWidth={2.6} />
        {state.points.available}
        <span className="text-[0.7rem] font-bold text-forest/50">EP</span>
      </span>
      <span
        className="flex items-center gap-1.5 rounded-full bg-forest px-3 py-1.5 text-sm font-extrabold text-cream-50"
        title={`Level ${levelProgress.current.level} — ${levelProgress.current.name}`}
      >
        <Icon name="Star" size={14} className="text-sun" strokeWidth={2.6} />
        Lv {levelProgress.current.level}
      </span>
    </div>
  )
}
