import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { RecyclingBinId, WasteItem } from '@/types'
import { getMiniGame, RECYCLING_BINS, WASTE_ITEMS } from '@/data/miniGames'
import { useGame } from '@/context/GameContext'
import { Icon } from '@/components/common/Icon'
import { Button, LinkButton } from '@/components/common/Button'
import { Badge } from '@/components/common/Badge'
import { ProgressBar } from '@/components/common/ProgressBar'

const META = getMiniGame('recycling-rush')
const TOTAL_ITEMS = 10
const ROUND_SECONDS = 75
const POINTS_PER_ITEM = 10

/* --------------------------------------------------------------- helpers */

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function WasteGlyph({ glyph }: { glyph: string }) {
  const shell = { width: 56, height: 56, viewBox: '0 0 48 48' } as const
  switch (glyph) {
    case 'bottle':
      return (
        <svg {...shell} aria-hidden="true">
          <rect x="20" y="4" width="8" height="6" rx="2" fill="#3f7d92" />
          <path d="M18 13 h12 v23 a6 6 0 0 1 -6 6 a6 6 0 0 1 -6 -6 z" fill="#8fc7d8" />
          <rect x="19" y="24" width="10" height="5" fill="#ffffff" opacity="0.55" />
        </svg>
      )
    case 'glass':
      return (
        <svg {...shell} aria-hidden="true">
          <rect x="21" y="4" width="6" height="8" fill="#2f6b4a" />
          <path d="M19 14 q0 -4 5 -4 q5 0 5 4 v18 a5 5 0 0 1 -5 5 a5 5 0 0 1 -5 -5 z" fill="#8fd0a8" />
          <rect x="20" y="20" width="8" height="6" fill="#ffffff" opacity="0.5" />
        </svg>
      )
    case 'can':
      return (
        <svg {...shell} aria-hidden="true">
          <rect x="16" y="11" width="16" height="26" rx="3" fill="#c3cad0" />
          <ellipse cx="24" cy="12" rx="8" ry="3.4" fill="#e2e7ea" />
          <rect x="16" y="21" width="16" height="4" fill="#d64545" />
          <rect x="16" y="28" width="16" height="3" fill="#9fb0ba" />
        </svg>
      )
    case 'paper':
      return (
        <svg {...shell} aria-hidden="true">
          <rect x="10" y="9" width="28" height="30" rx="3" fill="#eef3f6" stroke="#b9c7cf" strokeWidth="2" />
          <rect x="15" y="16" width="18" height="3" rx="1.5" fill="#9fb3bd" />
          <rect x="15" y="23" width="18" height="3" rx="1.5" fill="#c3d0d7" />
          <rect x="15" y="30" width="12" height="3" rx="1.5" fill="#c3d0d7" />
        </svg>
      )
    case 'box':
      return (
        <svg {...shell} aria-hidden="true">
          <path d="M11 18 l13 -7 l13 7 v13 l-13 7 l-13 -7 z" fill="#c79a63" />
          <path d="M11 18 l13 7 l13 -7" fill="none" stroke="#a97c48" strokeWidth="2" />
          <path d="M24 25 v13" stroke="#a97c48" strokeWidth="2" />
        </svg>
      )
    case 'banana':
      return (
        <svg {...shell} aria-hidden="true">
          <path
            d="M12 20 C13 33 26 40 37 33 C27 31 20 25 18 14 C15 16 13 17 12 20 Z"
            fill="#e8c66a"
            stroke="#c9a53e"
            strokeWidth="1.6"
          />
        </svg>
      )
    case 'tub':
      return (
        <svg {...shell} aria-hidden="true">
          <rect x="10" y="11" width="28" height="5" rx="2.5" fill="#c9a53e" />
          <path d="M12 16 h24 l-3 22 a4 4 0 0 1 -4 3.5 h-10 a4 4 0 0 1 -4 -3.5 z" fill="#e8c66a" />
        </svg>
      )
    default:
      return (
        <svg {...shell} aria-hidden="true">
          <path
            d="M24 15 c-4 -6 -14 -4 -14 6 c0 8 7 14 10 14 c1 0 2 -1 4 -1 c2 0 3 1 4 1 c3 0 10 -6 10 -14 c0 -10 -10 -12 -14 -6 z"
            fill="#d64545"
          />
          <path d="M24 15 v-6" stroke="#5e8a3c" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M24 11 q6 -4 8 0 q-4 4 -8 0 z" fill="#65a66b" />
        </svg>
      )
  }
}

/* ------------------------------------------------------------------ game */

type Status = 'ready' | 'playing' | 'done'

export default function RecyclingRush() {
  const { recordMinigame, playSound, state } = useGame()
  const best = state.minigameBestScores['recycling-rush']

  const [status, setStatus] = useState<Status>('ready')
  const [queue, setQueue] = useState<WasteItem[]>(() => shuffle(WASTE_ITEMS).slice(0, TOTAL_ITEMS))
  const [index, setIndex] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [wrong, setWrong] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; title: string; note: string } | null>(null)
  const [selected, setSelected] = useState(false)
  const [dragOver, setDragOver] = useState<RecyclingBinId | null>(null)
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS)
  const [awardMessage, setAwardMessage] = useState<string | null>(null)

  const advanceRef = useRef<number | null>(null)
  const awardedRef = useRef(false)

  const score = correct * POINTS_PER_ITEM
  const current = queue[index]
  const answered = correct + wrong
  const accuracy = answered === 0 ? 0 : Math.round((correct / answered) * 100)

  const clearAdvance = useCallback(() => {
    if (advanceRef.current !== null) {
      window.clearTimeout(advanceRef.current)
      advanceRef.current = null
    }
  }, [])

  const finish = useCallback(() => {
    clearAdvance()
    setStatus('done')
  }, [clearAdvance])

  const start = useCallback(() => {
    setQueue(shuffle(WASTE_ITEMS).slice(0, TOTAL_ITEMS))
    setIndex(0)
    setCorrect(0)
    setWrong(0)
    setFeedback(null)
    setSelected(false)
    setTimeLeft(ROUND_SECONDS)
    setAwardMessage(null)
    awardedRef.current = false
    setStatus('playing')
  }, [])

  /* Countdown timer — only ticks while playing. */
  useEffect(() => {
    if (status !== 'playing') return
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(id)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [status])

  useEffect(() => {
    if (status === 'playing' && timeLeft === 0) finish()
  }, [status, timeLeft, finish])

  useEffect(() => () => clearAdvance(), [clearAdvance])

  /* Award the reward exactly once when the round ends. */
  useEffect(() => {
    if (status !== 'done' || awardedRef.current || !META) return
    awardedRef.current = true
    const accuracyRatio = answered === 0 ? 0 : correct / answered
    const reward = Math.max(10, Math.round(META.reward * (0.4 + 0.6 * accuracyRatio)))
    const result = recordMinigame('recycling-rush', score, reward, { wasteSorted: correct })
    setAwardMessage(result.message)
  }, [status, answered, correct, score, recordMinigame])

  const handleSort = useCallback(
    (binId: RecyclingBinId) => {
      if (status !== 'playing' || !current || feedback) return
      setSelected(false)
      const isCorrect = current.bin === binId
      const binLabel = RECYCLING_BINS.find((b) => b.id === current.bin)?.label ?? 'the correct bin'
      if (isCorrect) {
        setCorrect((c) => c + 1)
        setFeedback({ ok: true, title: 'Correct!', note: current.note })
        playSound('correct')
      } else {
        setWrong((w) => w + 1)
        setFeedback({
          ok: false,
          title: `Not quite — that belongs in ${binLabel}.`,
          note: current.note,
        })
        playSound('wrong')
      }
      const nextIndex = index + 1
      advanceRef.current = window.setTimeout(() => {
        setFeedback(null)
        if (nextIndex >= queue.length) finish()
        else setIndex(nextIndex)
      }, isCorrect ? 850 : 1700)
    },
    [status, current, feedback, index, queue.length, finish, playSound],
  )

  const progressLabel = useMemo(() => {
    const sorted = Math.min(index + (feedback ? 1 : 0), queue.length)
    return `${sorted} / ${queue.length} sorted`
  }, [index, feedback, queue.length])

  /* ---------------------------------------------------------------- UI */

  if (status === 'ready') {
    return (
      <div className="eco-container py-10">
        <GameBackLink />
        <div className="eco-card mx-auto mt-6 max-w-xl overflow-hidden">
          <div className="bg-grid-soft border-b border-leaf/15 p-6 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white text-forest shadow-soft">
              <Icon name="Recycle" size={32} />
            </div>
            <h1 className="mt-3 text-3xl">{META?.title ?? 'Recycling Rush'}</h1>
            <p className="mt-2 text-sm text-forest/70">{META?.description}</p>
          </div>
          <div className="p-6">
            <p className="text-xs font-extrabold tracking-wide text-forest/55 uppercase">How to play</p>
            <ul className="mt-2 space-y-2 text-sm text-forest/80">
              <li className="flex gap-2">
                <Icon name="Check" size={16} className="mt-0.5 shrink-0 text-leaf" />
                Drag the item onto a bin, or simply tap a bin to drop it in.
              </li>
              <li className="flex gap-2">
                <Icon name="Check" size={16} className="mt-0.5 shrink-0 text-leaf" />
                Sort {TOTAL_ITEMS} items before the {ROUND_SECONDS}-second timer runs out.
              </li>
              <li className="flex gap-2">
                <Icon name="Check" size={16} className="mt-0.5 shrink-0 text-leaf" />
                Every correct sort scores {POINTS_PER_ITEM} points; wrong sorts show the right bin.
              </li>
            </ul>
            <div className="mt-5">
              <Button variant="primary" fullWidth size="lg" icon="Play" onClick={start}>
                Start sorting
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (status === 'done') {
    const strong = accuracy >= 80
    return (
      <div className="eco-container py-10">
        <GameBackLink />
        <div className="eco-card mx-auto mt-6 max-w-xl p-6 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint text-forest">
            <Icon name={strong ? 'Trophy' : 'Recycle'} size={30} />
          </div>
          <h1 className="mt-4 text-2xl">{strong ? 'Brilliant sorting!' : 'Round complete'}</h1>
          <p className="mt-1.5 text-sm text-forest/70">
            {strong
              ? 'You have a sharp eye for recycling streams.'
              : 'Keep practising — every round teaches you the bins.'}
          </p>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <Stat label="Score" value={score} />
            <Stat label="Correct" value={correct} />
            <Stat label="Accuracy" value={`${accuracy}%`} />
          </div>

          {awardMessage && (
            <p className="animate-pop mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-[#dcefd9] px-4 py-2 text-sm font-extrabold text-[#2c6a37]">
              <Icon name="Leaf" size={16} /> {awardMessage}
            </p>
          )}
          <p className="mt-2 text-xs font-bold text-forest/55">
            Best score: {Math.max(typeof best === 'number' ? best : 0, score)}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="outline" icon="RotateCcw" onClick={start}>
              Play again
            </Button>
            <LinkButton to="/mini-games" variant="primary">
              Back to mini-games
            </LinkButton>
          </div>
        </div>
      </div>
    )
  }

  /* status === 'playing' */
  return (
    <div className="eco-container py-8">
      <GameBackLink />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Badge tone="forest" icon="Recycle">
            Recycling Rush
          </Badge>
          <Badge tone="muted" icon="Layers">
            {progressLabel}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="sun" icon="Target">
            {score} pts
          </Badge>
          <Badge tone={timeLeft <= 15 ? 'danger' : 'sky'} icon="Gauge">
            {timeLeft}s
          </Badge>
        </div>
      </div>

      <ProgressBar
        className="mt-3"
        value={timeLeft}
        max={ROUND_SECONDS}
        tone={timeLeft <= 15 ? 'sun' : 'leaf'}
        size="sm"
      />

      {/* Item stage */}
      <div className="mt-6 flex flex-col items-center">
        <p className="text-xs font-extrabold tracking-wide text-forest/55 uppercase">
          Which bin does this belong in?
        </p>
        {current && (
          <button
            type="button"
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('text/plain', current.id)
              e.dataTransfer.effectAllowed = 'move'
              setSelected(true)
            }}
            onDragEnd={() => setSelected(false)}
            onClick={() => setSelected((s) => !s)}
            aria-label={`${current.name}. Select then choose a bin, or drag onto a bin.`}
            className={`eco-card mt-3 flex w-full max-w-sm cursor-grab flex-col items-center gap-2 p-6 transition-all active:cursor-grabbing ${
              selected ? 'ring-2 ring-leaf' : ''
            }`}
          >
            <WasteGlyph glyph={current.glyph} />
            <span className="text-lg font-extrabold text-forest">{current.name}</span>
            <span className="text-xs font-bold text-forest/50">
              {selected ? 'Now tap a bin below' : 'Drag me, or tap me then tap a bin'}
            </span>
          </button>
        )}
      </div>

      {/* Feedback */}
      <div className="mt-4 min-h-[64px]">
        {feedback && (
          <div
            className={`animate-fade-up mx-auto max-w-lg rounded-2xl p-4 text-sm ${
              feedback.ok ? 'bg-[#e7f3e3] text-[#275c31]' : 'bg-[#fbeecb] text-[#7a5a10]'
            }`}
            role="status"
          >
            <p className="flex items-center gap-2 font-extrabold">
              <Icon name={feedback.ok ? 'CheckCircle2' : 'Lightbulb'} size={17} />
              {feedback.title}
            </p>
            <p className="mt-1.5 leading-relaxed">{feedback.note}</p>
          </div>
        )}
      </div>

      {/* Bins */}
      <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {RECYCLING_BINS.map((bin) => (
          <button
            key={bin.id}
            type="button"
            onClick={() => handleSort(bin.id)}
            onDragOver={(e) => {
              e.preventDefault()
              setDragOver(bin.id)
            }}
            onDragLeave={() => setDragOver((d) => (d === bin.id ? null : d))}
            onDrop={(e) => {
              e.preventDefault()
              setDragOver(null)
              handleSort(bin.id)
            }}
            disabled={Boolean(feedback)}
            className={`group flex flex-col items-center gap-2 rounded-2xl border-2 p-3 text-center transition-all disabled:opacity-60 ${
              dragOver === bin.id
                ? 'scale-[1.03] border-forest bg-mint-100'
                : 'border-leaf/25 bg-white hover:-translate-y-1 hover:border-leaf'
            }`}
          >
            <span
              className="grid h-12 w-12 place-items-center rounded-xl text-white shadow-soft"
              style={{ backgroundColor: bin.color }}
            >
              <Icon name="Trash2" size={22} />
            </span>
            <span className="text-sm font-extrabold text-forest">{bin.label}</span>
            <span className="text-[0.68rem] leading-tight text-forest/55">{bin.accepts}</span>
          </button>
        ))}
      </div>

      <p className="mt-4 text-center text-xs text-forest/50">
        Tip: recycling rules vary by area — rinse containers and follow your local guidance.
      </p>
    </div>
  )
}

/* ------------------------------------------------------------- fragments */

function GameBackLink() {
  return (
    <Link
      to="/mini-games"
      className="inline-flex items-center gap-1.5 text-sm font-bold text-forest/70 transition-colors hover:text-forest"
    >
      <Icon name="ChevronLeft" size={16} />
      Back to mini-games
    </Link>
  )
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl bg-cream-50 p-3">
      <p className="text-2xl font-extrabold text-forest">{value}</p>
      <p className="text-[0.7rem] font-bold tracking-wide text-forest/55 uppercase">{label}</p>
    </div>
  )
}
