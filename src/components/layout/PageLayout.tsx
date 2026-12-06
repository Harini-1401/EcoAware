import type { ReactNode } from 'react'
import { Icon } from '@/components/common/Icon'

interface PageLayoutProps {
  children: ReactNode
  /** Optional hero banner rendered above the content */
  banner?: ReactNode
  className?: string
  /** Apply the standard container + vertical rhythm */
  contained?: boolean
}

/**
 * Shared page wrapper: consistent vertical rhythm, entrance animation and an
 * optional decorative banner. Pages render inside this so spacing stays even.
 */
export function PageLayout({ children, banner, className = '', contained = true }: PageLayoutProps) {
  return (
    <div className={`animate-fade-up ${className}`}>
      {banner}
      <div className={contained ? 'eco-container py-8 sm:py-10' : ''}>{children}</div>
    </div>
  )
}

interface PageBannerProps {
  eyebrow?: string
  title: string
  subtitle?: string
  icon?: string
  children?: ReactNode
  tone?: 'leaf' | 'sky' | 'forest' | 'sun' | 'earth'
}

const BANNER_TONES: Record<NonNullable<PageBannerProps['tone']>, string> = {
  leaf: 'from-mint-100 to-cream-50',
  sky: 'from-sky-100 to-cream-50',
  forest: 'from-mint to-cream-50',
  sun: 'from-[#fbeecb] to-cream-50',
  earth: 'from-[#f1e3d6] to-cream-50',
}

/** Reusable page hero band. */
export function PageBanner({
  eyebrow,
  title,
  subtitle,
  icon,
  children,
  tone = 'leaf',
}: PageBannerProps) {
  return (
    <div className={`border-b border-leaf/15 bg-gradient-to-br ${BANNER_TONES[tone]}`}>
      <div className="eco-container flex flex-col gap-5 py-9 sm:py-12 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          {eyebrow && (
            <span className="mb-2 inline-block text-xs font-extrabold tracking-[0.18em] text-leaf-600 uppercase">
              {eyebrow}
            </span>
          )}
          <h1 className="flex items-center gap-3 text-3xl sm:text-4xl">
            {icon && (
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/70 text-forest shadow-soft">
                <Icon name={icon} size={26} />
              </span>
            )}
            {title}
          </h1>
          {subtitle && <p className="mt-3 text-[1.02rem] text-forest/75">{subtitle}</p>}
        </div>
        {children && <div className="shrink-0">{children}</div>}
      </div>
    </div>
  )
}
