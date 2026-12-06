import { useState } from 'react'
import type { GameSettings } from '@/types'
import { useGame } from '@/context/GameContext'
import { useGameState } from '@/hooks/useGameState'
import { PageLayout, PageBanner } from '@/components/layout/PageLayout'
import { Card, SectionHeading } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { Button, LinkButton } from '@/components/common/Button'
import { Icon } from '@/components/common/Icon'
import { Modal } from '@/components/common/Modal'
import { AchievementBadge } from '@/components/game/AchievementBadge'
import { ACHIEVEMENTS } from '@/data/achievements'
import { formatDate } from '@/utils/dateUtils'

interface ToggleRowProps {
  icon: string
  label: string
  description: string
  value: boolean
  onChange: () => void
}

/** Accessible on/off switch used for each preference. */
function ToggleRow({ icon, label, description, value, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mint-100 text-forest">
          <Icon name={icon} size={20} />
        </span>
        <div>
          <p className="font-bold text-forest">{label}</p>
          <p className="text-sm text-forest/65">{description}</p>
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        aria-label={label}
        onClick={onChange}
        className={`relative mt-1 h-7 w-12 shrink-0 rounded-full transition-colors ${
          value ? 'bg-leaf' : 'bg-forest/20'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow-soft transition-transform ${
            value ? 'translate-x-5' : ''
          }`}
        />
      </button>
    </div>
  )
}

/** Player profile and game settings, all stored locally in the browser. */
export default function Settings() {
  const { state, setName, updateSettings, resetGame, playSound, pushToast } = useGame()
  const { levelProgress } = useGameState()

  const [nameDraft, setNameDraft] = useState(state.profile.name)
  const [prefs, setPrefs] = useState<GameSettings>(state.settings)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const trimmed = nameDraft.trim()
  const nameUnchanged = trimmed === '' || trimmed === state.profile.name
  const unlockedAchievements = ACHIEVEMENTS.filter((a) => state.achievementIds.includes(a.id))

  function setPref(patch: Partial<GameSettings>) {
    setPrefs((prev) => ({ ...prev, ...patch }))
    updateSettings(patch)
  }

  function handleSaveName() {
    if (nameUnchanged) return
    setName(trimmed)
    pushToast({
      title: 'Name saved',
      message: `${trimmed} is ready to explore.`,
      tone: 'success',
      icon: 'Check',
    })
  }

  function handleReset() {
    resetGame()
    setConfirmOpen(false)
  }

  return (
    <PageLayout
      banner={
        <PageBanner
          eyebrow="Your account"
          title="Settings"
          subtitle="Choose how EcoAware looks, sounds and plays — and manage your local profile."
          icon="Settings"
          tone="earth"
        />
      }
    >
      {/* Profile --------------------------------------------------------- */}
      <section className="mb-10">
        <SectionHeading
          eyebrow="Profile"
          title="Your profile"
          subtitle="Personalise how you appear in the game."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <h3 className="text-lg">Display name</h3>
            <p className="mt-1 text-sm text-forest/65">
              This name is shown on your progress and achievements.
            </p>
            <label htmlFor="display-name" className="mt-4 block text-sm font-bold text-forest/80">
              Name
            </label>
            <input
              id="display-name"
              className="eco-field mt-1.5"
              type="text"
              value={nameDraft}
              maxLength={24}
              placeholder="Eco Explorer"
              onChange={(e) => setNameDraft(e.target.value)}
            />
            <div className="mt-3 flex items-center gap-3">
              <Button onClick={handleSaveName} disabled={nameUnchanged} icon="Check">
                Save name
              </Button>
              <span className="text-xs text-forest/55">Up to 24 characters.</span>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg">Profile summary</h3>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest font-display text-lg font-extrabold text-cream-50">
                {state.profile.name.charAt(0).toUpperCase()}
              </span>
              <div className="leading-tight">
                <p className="font-display text-lg font-extrabold text-forest">
                  {state.profile.name}
                </p>
                <p className="text-sm text-forest/65">
                  Level {levelProgress.current.level} · {levelProgress.current.name}
                </p>
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-mint-100/70 p-3">
                <dt className="text-[0.7rem] font-bold tracking-wide text-forest/55 uppercase">
                  Joined
                </dt>
                <dd className="text-sm font-bold text-forest">
                  {formatDate(state.profile.joinedAt)}
                </dd>
              </div>
              <div className="rounded-2xl bg-mint-100/70 p-3">
                <dt className="text-[0.7rem] font-bold tracking-wide text-forest/55 uppercase">
                  Achievements
                </dt>
                <dd className="text-sm font-bold text-forest">
                  {state.achievementIds.length} / {ACHIEVEMENTS.length}
                </dd>
              </div>
              <div className="rounded-2xl bg-mint-100/70 p-3">
                <dt className="text-[0.7rem] font-bold tracking-wide text-forest/55 uppercase">
                  Missions done
                </dt>
                <dd className="text-sm font-bold text-forest">{state.stats.missionsCompleted}</dd>
              </div>
              <div className="rounded-2xl bg-mint-100/70 p-3">
                <dt className="text-[0.7rem] font-bold tracking-wide text-forest/55 uppercase">
                  Lifetime points
                </dt>
                <dd className="text-sm font-bold text-forest">{state.points.lifetime}</dd>
              </div>
            </dl>
          </Card>
        </div>

        <Card className="mt-4">
          <h3 className="text-lg">Your badges</h3>
          {unlockedAchievements.length === 0 ? (
            <div className="mt-3 flex flex-col items-start gap-3 rounded-2xl bg-mint-100/60 p-5">
              <p className="text-sm text-forest/70">
                No badges yet — complete missions and mini-games to earn achievements.
              </p>
              <LinkButton to="/achievements" size="sm" icon="Trophy">
                See what you can earn
              </LinkButton>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-5">
              {unlockedAchievements.map((achievement) => (
                <div key={achievement.id} className="flex flex-col items-center text-center">
                  <AchievementBadge achievement={achievement} unlocked size={56} />
                  <p className="mt-1.5 text-xs font-bold text-forest">{achievement.name}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </section>

      {/* Preferences ----------------------------------------------------- */}
      <section className="mb-10">
        <SectionHeading
          eyebrow="Preferences"
          title="Game preferences"
          subtitle="Turn these on or off at any time — changes save instantly."
        />
        <Card padded={false}>
          <div className="divide-y divide-forest/10 px-5 sm:px-6">
            <ToggleRow
              icon="Volume2"
              label="Sound effects"
              description="Play gentle audio cues for rewards, planting and achievements."
              value={prefs.soundEnabled}
              onChange={() => {
                const next = !prefs.soundEnabled
                setPref({ soundEnabled: next })
                if (next) playSound('click')
              }}
            />
            <ToggleRow
              icon="Sparkles"
              label="Animations"
              description="Show decorative motion, transitions and celebratory effects."
              value={prefs.animationsEnabled}
              onChange={() => setPref({ animationsEnabled: !prefs.animationsEnabled })}
            />
            <ToggleRow
              icon="Eye"
              label="Reduced motion"
              description="Minimise movement and animation for a calmer, more accessible experience."
              value={prefs.reducedMotion}
              onChange={() => setPref({ reducedMotion: !prefs.reducedMotion })}
            />
          </div>
        </Card>
      </section>

      {/* Reset ----------------------------------------------------------- */}
      <section className="mb-10">
        <SectionHeading
          eyebrow="Danger zone"
          title="Reset progress"
          subtitle="Start your eco adventure from the very beginning."
        />
        <Card className="border-[#f0c6c0]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-bold text-forest">Reset game progress</p>
              <p className="mt-1 text-sm text-forest/65">
                Permanently erases your EcoPoints, missions, restored areas, achievements and
                activity log.
              </p>
            </div>
            <Button variant="danger" icon="RotateCcw" onClick={() => setConfirmOpen(true)}>
              Reset game progress
            </Button>
          </div>
        </Card>
      </section>

      {/* Info ------------------------------------------------------------ */}
      <Card className="bg-mint-100/50">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-forest">
            <Icon name="Info" size={20} />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-bold text-forest">No account needed</p>
              <Badge tone="sky" icon="Shield">
                Stored locally
              </Badge>
            </div>
            <p className="mt-1 text-sm text-forest/70">
              EcoAware needs no account or login. Your progress is saved locally in this browser
              only — clearing your browser data will erase it.
            </p>
          </div>
        </div>
      </Card>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Reset game progress?"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" icon="RotateCcw" onClick={handleReset}>
              Yes, reset everything
            </Button>
          </>
        }
      >
        <p className="text-sm text-forest/75">
          Are you sure? This permanently deletes your EcoPoints, completed missions, restored areas,
          achievements and activity log. This cannot be undone.
        </p>
      </Modal>
    </PageLayout>
  )
}
