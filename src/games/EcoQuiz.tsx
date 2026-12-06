import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { pickQuizQuestions } from '@/data/quizQuestions'
import { getMiniGame } from '@/data/miniGames'
import type { QuizQuestion } from '@/types'
import { useGame } from '@/context/GameContext'
import { Icon } from '@/components/common/Icon'
import { Button, LinkButton } from '@/components/common/Button'
import { Badge } from '@/components/common/Badge'
import { ProgressBar } from '@/components/common/ProgressBar'

const META = getMiniGame('eco-quiz')
const QUESTION_COUNT = 8

export default function EcoQuiz() {
  const { recordQuiz, playSound, state } = useGame()
  const { quiz } = state

  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    pickQuizQuestions(QUESTION_COUNT, true),
  )
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)
  const [awardMessage, setAwardMessage] = useState<string | null>(null)
  const awardedRef = useRef(false)

  const current = questions[index]
  const answered = selected !== null
  const total = questions.length
  const percentage = total === 0 ? 0 : Math.round((correctCount / total) * 100)

  const restart = useCallback(() => {
    setQuestions(pickQuizQuestions(QUESTION_COUNT, true))
    setIndex(0)
    setSelected(null)
    setCorrectCount(0)
    setFinished(false)
    setAwardMessage(null)
    awardedRef.current = false
  }, [])

  useEffect(() => {
    if (!finished || awardedRef.current) return
    awardedRef.current = true
    const result = recordQuiz({ percentage, correct: correctCount, total })
    setAwardMessage(result.message)
  }, [finished, percentage, correctCount, total, recordQuiz])

  const handleSelect = (optionIndex: number) => {
    if (answered) return
    setSelected(optionIndex)
    const isCorrect = optionIndex === current.correctIndex
    if (isCorrect) setCorrectCount((c) => c + 1)
    playSound(isCorrect ? 'correct' : 'wrong')
  }

  const handleNext = () => {
    if (index + 1 >= total) {
      setFinished(true)
      return
    }
    setIndex((i) => i + 1)
    setSelected(null)
  }

  const categoryNote = useMemo(() => current?.category ?? '', [current])

  if (finished) {
    const strong = percentage >= 80
    const message =
      percentage === 100
        ? 'Perfect score — you are an eco expert!'
        : strong
          ? 'Great work — you know your environmental facts.'
          : percentage >= 50
            ? 'Nice start. Review the explanations and try again.'
            : 'Good try — every question is a chance to learn something new.'
    return (
      <div className="eco-container py-10">
        <BackLink />
        <div className="eco-card mx-auto mt-6 max-w-xl p-6 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint text-forest">
            <Icon name={strong ? 'Trophy' : 'Lightbulb'} size={30} />
          </div>
          <h1 className="mt-4 text-2xl">Quiz complete</h1>
          <p className="mt-1.5 text-sm text-forest/70">{message}</p>

          <div className="mx-auto mt-5 max-w-xs">
            <ProgressBar value={percentage} tone="leaf" label="Score" showValue />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <Stat label="Correct" value={`${correctCount}/${total}`} />
            <Stat label="Best" value={`${Math.max(quiz.bestPercentage, percentage)}%`} />
            <Stat label="Attempts" value={quiz.attempts + 1} />
          </div>

          {awardMessage && (
            <p className="animate-pop mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-[#dcefd9] px-4 py-2 text-sm font-extrabold text-[#2c6a37]">
              <Icon name="Leaf" size={16} /> {awardMessage}
            </p>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="outline" icon="RotateCcw" onClick={restart}>
              New round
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
          <p className="mt-3 text-sm text-forest/70">No questions are available right now.</p>
          <div className="mt-5">
            <LinkButton to="/mini-games" variant="primary">
              Back to mini-games
            </LinkButton>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="eco-container py-8">
      <BackLink />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Badge tone="forest" icon="Lightbulb">
          {META?.title ?? 'Eco Quiz Challenge'}
        </Badge>
        <div className="flex items-center gap-2">
          <Badge tone="leaf" icon="CheckCircle2">
            {correctCount} correct
          </Badge>
          <Badge tone="muted" icon="Calendar">
            Question {index + 1} of {total}
          </Badge>
        </div>
      </div>

      <ProgressBar className="mt-3" value={index} max={total} tone="leaf" size="sm" />

      <div className="eco-card mt-5 p-5 sm:p-7">
        <span className="text-xs font-extrabold tracking-wide text-leaf-600 uppercase">
          {categoryNote}
        </span>
        <h2 className="mt-1.5 text-xl leading-snug sm:text-2xl">{current.question}</h2>

        <div className="mt-5 grid gap-2.5">
          {current.options.map((option, optionIndex) => {
            const isChosen = selected === optionIndex
            const isCorrect = optionIndex === current.correctIndex
            let style = 'border-leaf/40 bg-white hover:border-leaf hover:bg-mint-100'
            if (answered && isCorrect) style = 'border-leaf bg-[#dcefd9]'
            else if (answered && isChosen) style = 'border-[#d08a80] bg-[#f7dcd8]'
            else if (answered) style = 'border-leaf/20 bg-white opacity-60'
            return (
              <button
                key={option}
                type="button"
                disabled={answered}
                onClick={() => handleSelect(optionIndex)}
                className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold text-forest transition-colors ${style}`}
              >
                <span>{option}</span>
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
          <div
            className={`animate-fade-up mt-4 rounded-2xl p-4 text-sm ${
              selected === current.correctIndex
                ? 'bg-[#e7f3e3] text-[#275c31]'
                : 'bg-[#fbeecb] text-[#7a5a10]'
            }`}
          >
            <p className="flex items-center gap-2 font-extrabold">
              <Icon name={selected === current.correctIndex ? 'CheckCircle2' : 'Lightbulb'} size={17} />
              {selected === current.correctIndex ? 'Correct!' : 'Not quite — here is why:'}
            </p>
            <p className="mt-1.5 leading-relaxed">{current.explanation}</p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <Button
            variant="primary"
            iconRight="ArrowRight"
            disabled={!answered}
            onClick={handleNext}
          >
            {index + 1 >= total ? 'See results' : 'Next question'}
          </Button>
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
