import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMiniGame, WATER_SCENARIOS } from '@/data/miniGames'
import type { WaterScenario } from '@/types'
import { useGame } from '@/context/GameContext'
import { Icon } from '@/components/common/Icon'
import { Button, LinkButton } from '@/components/common/Button'
import { Badge } from '@/components/common/Badge'
import { ProgressBar } from '@/components/common/ProgressBar'

const META = getMiniGame('water-guardian')
const POINTS_PER_SCENARIO = 10

function shuffleScenarios(): WaterScenario[] {
  const copy = [...WATER_SCENARIOS]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function WaterGuardian() {
  const { recordMinigame, playSound, state } = useGame()
  const best = state.minigameBestScores['water-guardian']

  const [scenarios, setScenarios] = useState<WaterScenario[]>(() => shuffleScenarios())
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)
  const [awardMessage, setAwardMessage] = useState<string | null>(null)
  const awardedRef = useRef(false)

  const current = scenarios[index]
  const answered = selected !== null
  const total = scenarios.length
  const score = correctCount * POINTS_PER_SCENARIO
  const percentage = total === 0 ? 0 : Math.round((correctCount / total) * 100)

  useEffect(() => {
    if (!finished || awardedRef.current || !META) return
    awardedRef.current = true
    const accuracy = total === 0 ? 0 : correctCount / total
    const reward = Math.max(10, Math.round(META.reward * (0.4 + 0.6 * accuracy)))
    const result = recordMinigame('water-guardian', score, reward, { waterChallenge: true })
    setAwardMessage(result.message)
  }, [finished, total, correctCount, score, recordMinigame])

  const restart = useCallback(() => {
    setScenarios(shuffleScenarios())
    setIndex(0)
    setSelected(null)
    setCorrectCount(0)
    setFinished(false)
    setAwardMessage(null)
    awardedRef.current = false
  }, [])

  const handleSelect = (choiceIndex: number) => {
    if (answered) return
    setSelected(choiceIndex)
    if (current.choices[choiceIndex].correct) {
      setCorrectCount((c) => c + 1)
      playSound('correct')
    } else {
      playSound('wrong')
    }
  }

  const handleNext = () => {
    if (index + 1 >= total) {
      setFinished(true)
      return
    }
    setIndex((i) => i + 1)
    setSelected(null)
  }

  if (finished) {
    const strong = percentage >= 70
    return (
      <div className="eco-container py-10">
        <BackLink />
        <div className="eco-card mx-auto mt-6 max-w-xl p-6 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sky-100 text-[#2f6377]">
            <Icon name={strong ? 'Trophy' : 'Droplets'} size={30} />
          </div>
          <h1 className="mt-4 text-2xl">{strong ? 'Water Guardian!' : 'Well done'}</h1>
          <p className="mt-1.5 text-sm text-forest/70">
            {strong
              ? 'You make smart, water-wise choices in everyday life.'
              : 'Every drop counts — try again to sharpen your habits.'}
          </p>

          <div className="mx-auto mt-5 max-w-xs">
            <ProgressBar value={percentage} tone="sky" label="Score" showValue />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <Stat label="Score" value={score} />
            <Stat label="Correct" value={`${correctCount}/${total}`} />
            <Stat label="Best" value={Math.max(typeof best === 'number' ? best : 0, score)} />
          </div>

          {awardMessage && (
            <p className="animate-pop mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-[#dcefd9] px-4 py-2 text-sm font-extrabold text-[#2c6a37]">
              <Icon name="Leaf" size={16} /> {awardMessage}
            </p>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="outline" icon="RotateCcw" onClick={restart}>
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

  if (!current) {
    return (
      <div className="eco-container py-10">
        <BackLink />
        <div className="eco-card mx-auto mt-6 max-w-md p-8 text-center">
          <Icon name="Info" size={28} className="mx-auto text-forest/60" />
          <p className="mt-3 text-sm text-forest/70">No water scenarios are available right now.</p>
          <div className="mt-5">
            <LinkButton to="/mini-games" variant="primary">
              Back to mini-games
            </LinkButton>
          </div>
        </div>
      </div>
    )
  }

  const correctIndex = current.choices.findIndex((c) => c.correct)

  return (
    <div className="eco-container py-8">
      <BackLink />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Badge tone="forest" icon="Droplets">
          {META?.title ?? 'Water Guardian'}
        </Badge>
        <div className="flex items-center gap-2">
          <Badge tone="sky" icon="Target">
            {score} pts
          </Badge>
          <Badge tone="muted" icon="Calendar">
            {index + 1} of {total}
          </Badge>
        </div>
      </div>

      <ProgressBar className="mt-3" value={index} max={total} tone="sky" size="sm" />

      <div className="eco-card mt-5 overflow-hidden">
        <div className="flex items-center gap-3 border-b border-leaf/15 bg-sky-100/60 p-5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-[#2f6377] shadow-soft">
            <Icon name={current.icon} size={24} />
          </span>
          <h2 className="text-lg leading-snug sm:text-xl">{current.situation}</h2>
        </div>

        <div className="p-5">
          <p className="text-xs font-extrabold tracking-wide text-forest/55 uppercase">
            What is the most sustainable choice?
          </p>
          <div className="mt-3 grid gap-2.5">
            {current.choices.map((choice, choiceIndex) => {
              const isChosen = selected === choiceIndex
              const isCorrect = choice.correct
              let style = 'border-leaf/40 bg-white hover:border-leaf hover:bg-mint-100'
              if (answered && isCorrect) style = 'border-leaf bg-[#dcefd9]'
              else if (answered && isChosen) style = 'border-[#d08a80] bg-[#f7dcd8]'
              else if (answered) style = 'border-leaf/20 bg-white opacity-60'
              return (
                <button
                  key={choice.text}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelect(choiceIndex)}
                  className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold text-forest transition-colors ${style}`}
                >
                  <span>{choice.text}</span>
                  {answered && isCorrect && (
                    <Icon name="CheckCircle2" size={18} className="shrink-0 text-[#2c6a37]" />
                  )}
                  {answered && isChosen && !isCorrect && (
                    <Icon name="XCircle" size={18} className="shrink-0 text-[#9c3a31]" />
                  )}
                </button>
              )
            })}
          </div>

          {answered && (
            <div className="animate-fade-up mt-4 space-y-3">
              <div
                className={`rounded-2xl p-4 text-sm ${
                  selected === correctIndex
                    ? 'bg-[#e7f3e3] text-[#275c31]'
                    : 'bg-[#fbeecb] text-[#7a5a10]'
                }`}
              >
                <p className="flex items-center gap-2 font-extrabold">
                  <Icon name={selected === correctIndex ? 'CheckCircle2' : 'Lightbulb'} size={17} />
                  {selected === correctIndex ? 'Correct!' : 'The best choice was:'}
                </p>
                {selected !== correctIndex && (
                  <p className="mt-1 font-bold underline decoration-dotted">
                    {current.choices[correctIndex].text}
                  </p>
                )}
                <p className="mt-1.5 leading-relaxed">{current.explanation}</p>
              </div>
              <div className="flex items-start gap-2.5 rounded-2xl bg-sky-100/70 p-4 text-sm text-[#2f6377]">
                <Icon name="Droplet" size={18} className="mt-0.5 shrink-0" />
                <p className="leading-relaxed">
                  <span className="font-extrabold">Tip: </span>
                  {current.tip}
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <Button variant="primary" iconRight="ArrowRight" disabled={!answered} onClick={handleNext}>
              {index + 1 >= total ? 'See results' : 'Next situation'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- fragments */

function BackLink() {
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
      <p className="text-xl font-extrabold text-forest">{value}</p>
      <p className="text-[0.7rem] font-bold tracking-wide text-forest/55 uppercase">{label}</p>
    </div>
  )
}
