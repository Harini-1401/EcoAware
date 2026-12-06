import { Link } from 'react-router-dom'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Icon } from '@/components/common/Icon'

type Variant = 'primary' | 'secondary' | 'sun' | 'ghost' | 'outline' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-forest text-cream-50 hover:bg-forest-600 shadow-[0_10px_24px_-10px_rgba(23,77,54,0.7)]',
  secondary: 'bg-mint text-forest-900 hover:bg-leaf-400',
  sun: 'bg-sun text-forest-900 hover:bg-sun-200',
  ghost: 'bg-transparent text-forest hover:bg-mint-100',
  outline: 'bg-white/70 text-forest border-2 border-leaf/50 hover:border-leaf hover:bg-white',
  danger: 'bg-[#b4453b] text-white hover:bg-[#9c3a31]',
}

const SIZES: Record<Size, string> = {
  sm: 'text-sm px-3.5 py-1.5',
  md: 'text-[0.95rem] px-5 py-2.5',
  lg: 'text-lg px-7 py-3.5',
}

interface BaseProps {
  children?: ReactNode
  variant?: Variant
  size?: Size
  icon?: string
  iconRight?: string
  className?: string
  fullWidth?: boolean
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  className = '',
  fullWidth = false,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`eco-btn ${VARIANTS[variant]} ${SIZES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {icon && <Icon name={icon} size={size === 'lg' ? 20 : 17} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'lg' ? 20 : 17} />}
    </button>
  )
}

interface LinkButtonProps extends BaseProps {
  to: string
}

export function LinkButton({
  children,
  to,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  className = '',
  fullWidth = false,
}: LinkButtonProps) {
  return (
    <Link
      to={to}
      className={`eco-btn ${VARIANTS[variant]} ${SIZES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {icon && <Icon name={icon} size={size === 'lg' ? 20 : 17} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'lg' ? 20 : 17} />}
    </Link>
  )
}
