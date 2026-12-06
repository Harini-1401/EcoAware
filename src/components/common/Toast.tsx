import { useGame } from '@/context/GameContext'
import { Icon } from '@/components/common/Icon'
import type { Toast } from '@/types'

const TONE_STYLES: Record<Toast['tone'], { bg: string; icon: string; iconBg: string }> = {
  success: { bg: 'border-[#bcdcb4]', icon: 'text-[#2c6a37]', iconBg: 'bg-[#dcefd9]' },
  info: { bg: 'border-sky/70', icon: 'text-[#2f6377]', iconBg: 'bg-sky-100' },
  warning: { bg: 'border-sun-200', icon: 'text-[#8a6a12]', iconBg: 'bg-[#fbeecb]' },
  error: { bg: 'border-[#e7b6b0]', icon: 'text-[#9c3a31]', iconBg: 'bg-[#f7dcd8]' },
  reward: { bg: 'border-leaf/50', icon: 'text-forest-700', iconBg: 'bg-mint-100' },
  achievement: { bg: 'border-sun', icon: 'text-[#8a6a12]', iconBg: 'bg-[#fbeecb]' },
}

function defaultIcon(tone: Toast['tone']): string {
  switch (tone) {
    case 'success':
      return 'CheckCircle2'
    case 'error':
      return 'XCircle'
    case 'warning':
      return 'AlertTriangle'
    case 'achievement':
      return 'Trophy'
    case 'reward':
      return 'Sparkles'
    default:
      return 'Info'
  }
}

/** Fixed stack of toast notifications, backed by the game context. */
export function ToastViewport() {
  const { toasts, dismissToast } = useGame()

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4 sm:right-4 sm:bottom-4 sm:left-auto sm:items-end"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => {
        const style = TONE_STYLES[toast.tone]
        return (
          <div
            key={toast.id}
            className={`animate-fade-up pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border-2 bg-white/98 p-3.5 shadow-card ${style.bg}`}
            role="status"
          >
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${style.iconBg}`}>
              <Icon name={toast.icon ?? defaultIcon(toast.tone)} size={18} className={style.icon} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-extrabold text-forest">{toast.title}</p>
              {toast.message && <p className="mt-0.5 text-[0.82rem] text-forest/70">{toast.message}</p>}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-full p-1 text-forest/40 transition-colors hover:bg-forest/8 hover:text-forest"
            >
              <Icon name="X" size={15} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
