import { useMemo, useState } from 'react'
import type { EcoMission, MissionStep } from '@/types'
import { useGame } from '@/context/GameContext'
import { Modal } from '@/components/common/Modal'
import { Button } from '@/components/common/Button'
import { Icon } from '@/components/common/Icon'
import { ProgressBar } from '@/components/common/ProgressBar'
import { Badge } from '@/components/common/Badge'

interface MissionPlayerProps {
  mission: EcoMission | null
  onClose: () => void
}

interface RenderedStep {
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
  kind: MissionStep['type']
}

/** Normalises the three step types into a common multiple-choice shape. */
function renderStep(step: MissionStep): RenderedStep {
  if (step.type === 'quiz') {
    return {
      prompt: step.prompt,
      options: step.options,
      correctIndex: step.correctIndex,
      explanation: step.explanation,
      kind: step.type,
    }
  }
  if (step.type === 'sort') {
    return {
      prompt: step.prompt,
      options: step.bins,
      correctIndex: step.bins.indexOf(step.correctBin),
      explanation: step.explanation,
      kind: step.type,
    }
  }
  return {
    prompt: step.statement,
    options: ['True', 'False'],
    correctIndex: step.answer ? 0 : 1,
    explanation: step.explanation,
    kind: step.type,
  }
}

const STEP_LABEL: Record<MissionStep['type'], string> = {
  quiz: 'Choose the best answer',
  sort: 'Pick the right bin or category',
  truefalse: 'True or false?',
}

/** Guided, interactive mission experience driven by the mission's steps. */
export function MissionPlayer({ mission, onClose }: MissionPlayerProps) {
  const { completeMission, playSound, state } = useGame()
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)

  const steps = useMemo(() => (mission ? mission.steps.map(renderStep) : []), [mission])

  if (!mission) return null

  const alreadyDone = state.completedMissionIds.includes(mission.id)
  const step = steps[index]
  const isLast = index === steps.length - 1
  const answered = selected !== null

  const reset = () => {
    setIndex(0)
    setSelected(null)
    setCorrectCount(0)
    setFinished(false)
  }

  const handleSelect = (optionIndex: number) => {
    if (answered) return
    setSelected(optionIndex)
    const correct = optionIndex === step.correctIndex
    if (correct) setCorrectCount((c) => c + 1)
    playSound(correct ? 'correct' : 'wrong')
  }

  const handleNext = () => {
    if (!isLast) {
      setIndex((i) => i + 1)
      setSelected(null)
    } else {
      setFinished(true)
    }
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const claimed = alreadyDone

  return (
    <Modal
      open={Boolean(mission)}
      onClose={handleClose}
      title={finished ? 'Mission complete' : mission.title}
      size="lg"
    >
      {!finished ? (
        <>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge tone="leaf" icon="Layers">
              {mission.category}
            </Badge>
            <Badge tone="muted" icon="Calendar">
              Step {index + 1} of {steps.length}
            </Badge>
            <Badge tone="sun" icon="Leaf">
              {mission.reward} EP
            </Badge>
          </div>
          <ProgressBar value={index} max={steps.length} tone="leaf" size="sm" />

          <div className="mt-5">
            <p className="mb-1 text-xs font-extrabold tracking-wide text-leaf-600 uppercase">
              {STEP_LABEL[step.kind]}
            </p>
            <h3 className="text-xl leading-snug">{step.prompt}</h3>

            <div className="mt-4 grid gap-2.5">
              {step.options.map((option, optionIndex) => {
                const isChosen = selected === optionIndex
                const isCorrect = optionIndex === step.correctIndex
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
                  selected === step.correctIndex
                    ? 'bg-[#e7f3e3] text-[#275c31]'
                    : 'bg-[#fbeecb] text-[#7a5a10]'
                }`}
              >
                <p className="flex items-center gap-2 font-extrabold">
                  <Icon name={selected === step.correctIndex ? 'CheckCircle2' : 'Lightbulb'} size={17} />
                  {selected === step.correctIndex ? 'Correct!' : 'Not quite — here is why:'}
                </p>
                <p className="mt-1.5 leading-relaxed">{step.explanation}</p>
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-between gap-3">
            <Button variant="ghost" onClick={handleClose}>
              Exit
            </Button>
            <Button variant="primary" disabled={!answered} onClick={handleNext} iconRight="ArrowRight">
              {isLast ? 'See results' : 'Next step'}
            </Button>
          </div>
        </>
      ) : (
        <MissionResult
          mission={mission}
          correctCount={correctCount}
          total={steps.length}
          alreadyDone={claimed}
          onClaim={() => completeMission(mission.id)}
          onRetry={reset}
          onClose={handleClose}
        />
      )}
    </Modal>
  )
}

interface MissionResultProps {
  mission: EcoMission
  correctCount: number
  total: number
  alreadyDone: boolean
  onClaim: () => { ok: boolean; message: string }
  onRetry: () => void
  onClose: () => void
}

function MissionResult({
  mission,
  correctCount,
  total,
  alreadyDone,
  onClaim,
  onRetry,
  onClose,
}: MissionResultProps) {
  const [claimMessage, setClaimMessage] = useState<string | null>(null)
  const [awarded, setAwarded] = useState(false)

  const handleClaim = () => {
    const result = onClaim()
    setClaimMessage(result.message)
    if (result.ok) setAwarded(true)
  }

  return (
    <div className="text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint text-forest">
        <Icon name="Award" size={30} />
      </div>
      <h3 className="mt-4 text-2xl">Well done!</h3>
      <p className="mt-2 text-sm text-forest/70">
        You answered {correctCount} of {total} steps correctly.
      </p>

      {awarded && (
        <p className="animate-pop mx-auto mt-4 inline-flex items-center gap-2 rounded-full bg-[#dcefd9] px-4 py-2 text-sm font-extrabold text-[#2c6a37]">
          <Icon name="Leaf" size={16} /> +{mission.reward} EcoPoints earned
        </p>
      )}

      {!awarded && claimMessage && (
        <p className="mt-4 rounded-2xl bg-[#fbeecb] px-4 py-2 text-sm font-bold text-[#7a5a10]">
          {claimMessage}
        </p>
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button variant="outline" icon="RotateCcw" onClick={onRetry}>
          Try again
        </Button>
        {!awarded && !alreadyDone ? (
          <Button variant="primary" icon="Leaf" onClick={handleClaim}>
            Claim {mission.reward} EcoPoints
          </Button>
        ) : (
          <Button variant="primary" onClick={onClose}>
            Back to missions
          </Button>
        )}
      </div>
    </div>
  )
}
