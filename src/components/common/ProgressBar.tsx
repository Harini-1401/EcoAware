import { useEffect, useState } from 'react'

interface ProgressBarProps {
  value: number
  max?: number
  label?: string
  showValue?: boolean
  tone?: 'leaf' | 'sky' | 'sun' | 'forest'
  size?: 'sm' | 'md'
  className?: string
}

const TONE_STYLES: Record<NonNullable<ProgressBarProps['tone']>, string> = {
  leaf: 'bg-leaf',
  sky: 'bg-[#6fb0c9]',
  sun: 'bg-sun',
  forest: 'bg-forest',
}

/** Animated progress bar. Also exposed as an accessible progressbar. */
export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  tone = 'leaf',
  size = 'md',
  className = '',
}: ProgressBarProps) {
  const percent = max <= 0 ? 0 : Math.min(100, Math.max(0, Math.round((value / max) * 100)))
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setAnimated(percent))
    return () => window.cancelAnimationFrame(frame)
  }, [percent])

  return (
    <div className={className}>
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between text-sm font-bold text-forest/80">
          {label && <span>{label}</span>}
          {showValue && <span>{percent}%</span>}
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-forest/10 ${size === 'sm' ? 'h-2' : 'h-3'}`}
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'progress'}
      >
        <div
          className={`h-full rounded-full ${TONE_STYLES[tone]} transition-[width] duration-700 ease-out`}
          style={{ width: `${animated}%` }}
        />
      </div>
    </div>
  )
}
