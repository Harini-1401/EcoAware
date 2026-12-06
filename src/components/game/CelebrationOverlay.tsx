import { useEffect } from 'react'
import { useGame } from '@/context/GameContext'
import { AchievementBadge } from '@/components/game/AchievementBadge'
import { Button } from '@/components/common/Button'

const CONFETTI_COLORS = ['#65a66b', '#e8c66a', '#b9dceb', '#b9ddaa', '#9a704f', '#f4ebcb']

/** Full-screen celebration shown when a new achievement is unlocked. */
export function CelebrationOverlay() {
  const { celebrations, dismissCelebration, playSound } = useGame()
  const current = celebrations[0]

  useEffect(() => {
    if (current) playSound('achievement')
    // Only react to a new celebration id.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.celebrationId])

  if (!current) return null

  return (
    <div
      className="fixed inset-0 z-[70] grid place-items-center bg-forest-900/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Achievement unlocked: ${current.name}`}
    >
      <div className="animate-pop relative w-full max-w-sm overflow-hidden rounded-3xl bg-white p-7 text-center shadow-pop">
        {/* Confetti */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 26 }).map((_, i) => (
            <span
              key={i}
              className="animate-float absolute block h-2.5 w-2.5 rounded-sm"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
                background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                animationDelay: `${(i % 8) * 0.25}s`,
                animationDuration: `${3 + (i % 4)}s`,
                opacity: 0.8,
              }}
            />
          ))}
        </div>

        <p className="relative text-xs font-extrabold tracking-[0.2em] text-leaf-600 uppercase">
          Achievement unlocked
        </p>

        <div className="relative mt-4 flex justify-center">
          <span className="animate-bob">
            <AchievementBadge achievement={current} unlocked size={110} />
          </span>
        </div>

        <h2 className="relative mt-4 text-2xl">{current.name}</h2>
        <p className="relative mt-2 text-sm text-forest/70">{current.description}</p>

        <p className="relative mt-4 inline-flex items-center gap-1.5 rounded-full bg-mint-100 px-4 py-1.5 text-sm font-extrabold text-forest-700">
          +{current.reward} EcoPoints bonus
        </p>

        <div className="relative mt-6">
          <Button variant="primary" fullWidth icon="Sparkles" onClick={() => dismissCelebration(current.celebrationId)}>
            Wonderful!
          </Button>
        </div>
      </div>
    </div>
  )
}
