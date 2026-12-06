interface LogoProps {
  className?: string
}

/** EcoAware logo: a stylised planet with a growing leaf. Pure inline SVG. */
export function Logo({ className = 'h-9 w-9' }: LogoProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="EcoAware logo">
      <defs>
        <linearGradient id="logoGlobe" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#65A66B" />
          <stop offset="100%" stopColor="#174D36" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill="url(#logoGlobe)" />
      <path
        d="M12 30c3-6 8-9 14-9 4 0 7 1 10 3-3 1-5 3-6 6-2 5-7 8-13 7-3-1-5-4-5-7z"
        fill="#B9DDAA"
        opacity="0.85"
      />
      <path
        d="M24 20c0-6 5-10 12-10-1 7-5 11-12 12z"
        fill="#F4EBCB"
      />
      <path d="M24 20v14" stroke="#F4EBCB" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M24 27c-3 0-5-2-6-5 4 0 6 2 6 5z" fill="#E8C66A" />
      <circle cx="33" cy="14" r="2.6" fill="#E8C66A" />
    </svg>
  )
}
