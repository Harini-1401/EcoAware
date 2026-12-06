import { Link } from 'react-router-dom'
import { Logo } from '@/components/layout/Logo'
import { Icon } from '@/components/common/Icon'
import { NAV_ITEMS } from '@/components/layout/Navbar'

export function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-leaf/25 bg-forest text-cream-50">
      <div className="eco-container grid gap-8 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <Logo className="h-9 w-9" />
            <span className="font-display text-xl font-extrabold">
              Eco<span className="text-mint">Aware</span>
            </span>
          </div>
          <p className="mt-3 max-w-md text-sm text-cream-50/80">
            Small actions, big impact. Every mission, mini-game and tree you plant in EcoAware is a
            chance to learn about protecting our real planet.
          </p>
          <p className="mt-4 flex items-start gap-2 text-sm font-bold text-mint">
            <Icon name="Leaf" size={18} className="mt-0.5 shrink-0" />
            Reduce. Reuse. Recycle. Then do it again tomorrow.
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg text-cream-50">Explore</h3>
          <ul className="mt-3 grid gap-2 text-sm">
            {NAV_ITEMS.slice(1, 5).map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-cream-50/80 transition-colors hover:text-mint">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-cream-50">More</h3>
          <ul className="mt-3 grid gap-2 text-sm">
            {NAV_ITEMS.slice(5).map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-cream-50/80 transition-colors hover:text-mint">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/settings" className="text-cream-50/80 transition-colors hover:text-mint">
                Settings
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-50/15">
        <div className="eco-container flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream-50/70 sm:flex-row">
          <p>EcoAware — an educational game. Progress is stored only in your browser.</p>
          <p>Environmental facts drawn from UNEP, WWF, NASA Climate, IPCC & WHO.</p>
        </div>
      </div>
    </footer>
  )
}
