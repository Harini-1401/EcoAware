import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  /** Adds a subtle lift + border highlight on hover */
  interactive?: boolean
  padded?: boolean
}

/** Rounded, soft-shadowed surface used throughout the game. */
export function Card({
  children,
  interactive = false,
  padded = true,
  className = '',
  ...rest
}: CardProps) {
  return (
    <div
      className={`eco-card ${padded ? 'p-5 sm:p-6' : ''} ${
        interactive ? 'transition-transform duration-200 hover:-translate-y-1 hover:shadow-pop' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  action?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action,
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-6 flex flex-col gap-3 sm:flex-row sm:items-end ${
        align === 'center' ? 'text-center sm:flex-col sm:items-center' : 'sm:justify-between'
      }`}
    >
      <div className={align === 'center' ? 'mx-auto max-w-2xl' : ''}>
        {eyebrow && (
          <span className="mb-1.5 inline-block text-xs font-extrabold tracking-[0.18em] text-leaf-600 uppercase">
            {eyebrow}
          </span>
        )}
        <h2 className="text-2xl sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-2xl text-[0.95rem] text-forest/70">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
