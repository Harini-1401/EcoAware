import { useMemo, useState } from 'react'
import type { EcoAreaId } from '@/types'
import { useGame } from '@/context/GameContext'
import { useGameState } from '@/hooks/useGameState'
import { ECO_AREAS, getArea } from '@/data/ecoAreas'
import { getAchievement } from '@/data/achievements'
import { MISSIONS } from '@/data/missions'
import {
  getAreaHotspots,
  getAreaUpgrades,
  getAreaWildlife,
  TREE_TYPES,
} from '@/data/restoration'
import { PageLayout, PageBanner } from '@/components/layout/PageLayout'
import { Card, SectionHeading } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { Badge } from '@/components/common/Badge'
import { Icon } from '@/components/common/Icon'
import { ProgressBar } from '@/components/common/ProgressBar'
import { RestorationCard } from '@/components/game/RestorationCard'
import { EcoWorldMap } from '@/components/game/EcoWorldMap'
import { IslandArea } from '@/components/game/IslandArea'
import { TreeSprite, WildlifeSprite } from '@/components/game/sprites'

const HOTSPOT_ICON: Record<string, string> = {
  waste: 'Trash2',
  'polluted-water': 'Droplet',
  'dead-tree': 'TreePine',
}

/** The interactive island restoration game — the heart of EcoAware. */
export default function EcoWorld() {
  const game = useGameState()
  const { state, restorationPercent, areaProgress } = game
  const {
    plantTree,
    cleanHotspot,
    unlockArea,
    protectWildlife,
    purchaseUpgrade,
    visitArea,
    pushToast,
  } = useGame()

  const [selectedAreaId, setSelectedAreaId] = useState<EcoAreaId>('main-island')
  const [plantingTypeId, setPlantingTypeId] = useState<string | null>(null)

  const area = getArea(selectedAreaId)
  const isUnlocked = state.island.unlockedAreaIds.includes(selectedAreaId)
  const areaInfo = areaProgress.find((p) => p.area.id === selectedAreaId)
  const hotspots = useMemo(() => getAreaHotspots(selectedAreaId), [selectedAreaId])
  const upgrades = useMemo(() => getAreaUpgrades(selectedAreaId), [selectedAreaId])
  const wildlife = useMemo(() => getAreaWildlife(selectedAreaId), [selectedAreaId])
  const areaTrees = state.island.plantedTrees.filter((t) => t.areaId === selectedAreaId)

  const handleSelectArea = (areaId: EcoAreaId) => {
    setSelectedAreaId(areaId)
    setPlantingTypeId(null)
    if (state.island.unlockedAreaIds.includes(areaId)) visitArea(areaId)
  }

  const handlePlantAt = (x: number, y: number) => {
    if (!plantingTypeId) return
    const result = plantTree(plantingTypeId, selectedAreaId, x, y)
    if (!result.ok) pushToast({ title: 'Cannot plant here', message: result.message, tone: 'warning' })
  }

  const handleClean = (hotspotId: string) => {
    const result = cleanHotspot(hotspotId)
    if (!result.ok) {
      if (!result.message.toLowerCase().includes('already clean')) {
        pushToast({ title: 'Not possible yet', message: result.message, tone: 'warning' })
      }
    }
  }

  const handleUnlock = (areaId: EcoAreaId) => {
    const result = unlockArea(areaId)
    if (!result.ok) pushToast({ title: 'Still locked', message: result.message, tone: 'warning' })
  }

  const handleProtect = (speciesId: string) => {
    const result = protectWildlife(speciesId)
    if (!result.ok) pushToast({ title: 'Not possible yet', message: result.message, tone: 'warning' })
  }

  const handleUpgrade = (upgradeId: string) => {
    const result = purchaseUpgrade(upgradeId)
    if (!result.ok) pushToast({ title: 'Not possible yet', message: result.message, tone: 'warning' })
  }

  return (
    <PageLayout
      banner={
        <PageBanner
          eyebrow="The restoration game"
          title="EcoWorld"
          subtitle="Clean up pollution, plant trees, protect wildlife and switch to clean energy. Every action here permanently changes the island."
          icon="Globe2"
          tone="forest"
        >
          <div className="w-full max-w-xs rounded-2xl bg-white/75 p-4 shadow-soft">
            <ProgressBar
              value={restorationPercent}
              tone="leaf"
              label="Island restoration"
              showValue
            />
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Badge tone="leaf" icon="MapPin">
                {state.island.unlockedAreaIds.length}/{ECO_AREAS.length} areas
              </Badge>
              <Badge tone="sun" icon="Leaf">
                {state.points.available} EP available
              </Badge>
            </div>
          </div>
        </PageBanner>
      }
    >
      {/* Map */}
      <section className="mb-8">
        <SectionHeading
          eyebrow="Island map"
          title="Choose an area to restore"
          subtitle="Tap a zone to travel there. Locked zones unlock with EcoPoints and by completing missions or achievements."
        />
        <EcoWorldMap selectedAreaId={selectedAreaId} onSelect={handleSelectArea} />
      </section>

      {/* Selected area */}
      {area && (
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-cream-50">
                <Icon name="MapPin" size={24} />
              </span>
              <div>
                <h2 className="text-2xl leading-tight">{area.name}</h2>
                <p className="text-sm text-forest/70">{area.tagline}</p>
              </div>
            </div>
            {isUnlocked ? (
              <div className="flex items-center gap-2">
                <Badge tone={areaInfo?.restored ? 'forest' : 'leaf'} icon={areaInfo?.restored ? 'CheckCircle2' : 'Sprout'}>
                  {areaInfo?.restored ? 'Fully restored' : `${areaInfo?.percent ?? 0}% restored`}
                </Badge>
                <Badge tone="muted" icon="TreePine">
                  {areaTrees.length} trees
                </Badge>
              </div>
            ) : (
              <Badge tone="danger" icon="Lock">
                Locked
              </Badge>
            )}
          </div>

          {isUnlocked ? (
            <div className="space-y-8">
              <IslandArea
                areaId={selectedAreaId}
                plantingTypeId={plantingTypeId}
                onPlantAt={handlePlantAt}
                onCleanHotspot={handleClean}
              />

              {/* Restoration tasks (accessible list of hotspots) */}
              {hotspots.length > 0 && (
                <Card>
                  <SectionHeading
                    eyebrow="Restoration tasks"
                    title="Clean up pollution"
                    subtitle="Each spot costs EcoPoints. You can also tap the markers directly on the island above."
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    {hotspots.map((spot) => {
                      const cleaned = state.island.cleanedHotspotIds.includes(spot.id)
                      const affordable = state.points.available >= spot.cost
                      return (
                        <div
                          key={spot.id}
                          className={`flex items-start gap-3 rounded-2xl border-2 p-3 ${
                            cleaned ? 'border-leaf/30 bg-[#eef7ec]' : 'border-leaf/20 bg-white'
                          }`}
                        >
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream-50 text-forest">
                            <Icon name={HOTSPOT_ICON[spot.kind] ?? 'Trash2'} size={20} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-extrabold text-forest">{spot.label}</p>
                            <p className="text-[0.78rem] leading-snug text-forest/65">{spot.description}</p>
                          </div>
                          {cleaned ? (
                            <span className="eco-chip bg-[#dcefd9] text-[#2c6a37]">
                              <Icon name="Check" size={12} strokeWidth={3} /> Clean
                            </span>
                          ) : (
                            <Button
                              size="sm"
                              variant="primary"
                              disabled={!affordable}
                              onClick={() => handleClean(spot.id)}
                              icon="Leaf"
                            >
                              {spot.cost}
                            </Button>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </Card>
              )}

              {/* Plant trees */}
              <Card>
                <SectionHeading
                  eyebrow="Reforestation"
                  title="Plant trees"
                  subtitle="Pick a species, then tap anywhere on the land in the island scene to plant it."
                />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {TREE_TYPES.map((tree) => {
                    const selected = plantingTypeId === tree.id
                    return (
                      <RestorationCard
                        key={tree.id}
                        title={tree.name}
                        description={tree.description}
                        cost={tree.cost}
                        affordable={state.points.available >= tree.cost}
                        selected={selected}
                        selectedLabel="Selected — tap the land"
                        onSelect={() => setPlantingTypeId(selected ? null : tree.id)}
                        onAction={() => setPlantingTypeId(tree.id)}
                        actionLabel={selected ? 'Planting…' : 'Choose'}
                        preview={<TreeSprite type={tree.id} height={46} />}
                      />
                    )
                  })}
                </div>
                {plantingTypeId && (
                  <p className="animate-fade-up mt-4 flex items-center gap-2 rounded-2xl bg-mint-100 px-4 py-3 text-sm font-bold text-forest">
                    <Icon name="Sprout" size={18} />
                    Planting mode is on — tap the land on the island above. Select the tree again to
                    stop.
                  </p>
                )}
              </Card>

              {/* Wildlife */}
              {wildlife.length > 0 && (
                <Card>
                  <SectionHeading
                    eyebrow="Biodiversity"
                    title="Protect wildlife"
                    subtitle="Bring native species back to this area. Each one signals a healthier ecosystem."
                  />
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {wildlife.map((species) => {
                      const owned = state.island.protectedWildlifeIds.includes(species.id)
                      return (
                        <RestorationCard
                          key={species.id}
                          title={species.name}
                          description={species.fact}
                          cost={species.cost}
                          affordable={state.points.available >= species.cost}
                          owned={owned}
                          onAction={() => handleProtect(species.id)}
                          actionLabel="Protect"
                          preview={<WildlifeSprite id={species.id} height={40} />}
                        />
                      )
                    })}
                  </div>
                </Card>
              )}

              {/* Upgrades */}
              {upgrades.length > 0 && (
                <Card>
                  <SectionHeading
                    eyebrow="Sustainable upgrades"
                    title="Build for the future"
                    subtitle="Long-term projects that make the island cleaner and greener."
                  />
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {upgrades.map((upgrade) => {
                      const owned = state.island.purchasedUpgradeIds.includes(upgrade.id)
                      return (
                        <RestorationCard
                          key={upgrade.id}
                          title={upgrade.name}
                          description={upgrade.description}
                          cost={upgrade.cost}
                          icon={upgrade.icon}
                          affordable={state.points.available >= upgrade.cost}
                          owned={owned}
                          onAction={() => handleUpgrade(upgrade.id)}
                          actionLabel="Build"
                        />
                      )
                    })}
                  </div>
                </Card>
              )}
            </div>
          ) : (
            <UnlockPanel areaId={selectedAreaId} onUnlock={() => handleUnlock(selectedAreaId)} />
          )}
        </section>
      )}
    </PageLayout>
  )
}

/* -------------------------------------------------------------- unlock */

interface UnlockPanelProps {
  areaId: EcoAreaId
  onUnlock: () => void
}

function UnlockPanel({ areaId, onUnlock }: UnlockPanelProps) {
  const { state } = useGameState()
  const area = getArea(areaId)
  if (!area) return null

  const missingMissions = (area.requiredMissionIds ?? []).filter(
    (id) => !state.completedMissionIds.includes(id),
  )
  const missingAchievements = (area.requiredAchievementIds ?? []).filter(
    (id) => !state.achievementIds.includes(id),
  )
  const shortfall = Math.max(0, area.unlockCost - state.points.available)
  const canUnlock = missingMissions.length === 0 && missingAchievements.length === 0 && shortfall === 0

  return (
    <Card className="mx-auto max-w-2xl text-center">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-forest/10 text-forest">
        <Icon name="Lock" size={26} />
      </div>
      <h3 className="mt-4 text-xl">{area.name} is locked</h3>
      <p className="mt-2 text-sm text-forest/70">{area.description}</p>

      <div className="mt-5 space-y-2 text-left">
        <RequirementRow
          met={shortfall === 0}
          label={`EcoPoints cost: ${area.unlockCost} EP`}
          detail={shortfall > 0 ? `You need ${shortfall} more` : 'Ready'}
        />
        {missingMissions.length === 0 &&
          (area.requiredMissionIds ?? []).map((id) => (
            <RequirementRow
              key={id}
              met
              label={`Mission: ${MISSIONS.find((m) => m.id === id)?.title ?? id}`}
              detail="Completed"
            />
          ))}
        {missingMissions.map((id) => (
          <RequirementRow
            key={id}
            met={false}
            label={`Mission: ${MISSIONS.find((m) => m.id === id)?.title ?? id}`}
            detail="Not completed yet"
          />
        ))}
        {(area.requiredAchievementIds ?? []).map((id) => (
          <RequirementRow
            key={id}
            met={state.achievementIds.includes(id)}
            label={`Achievement: ${getAchievement(id)?.name ?? id}`}
            detail={state.achievementIds.includes(id) ? 'Unlocked' : 'Locked'}
          />
        ))}
      </div>

      <div className="mt-6">
        <Button
          variant="primary"
          size="lg"
          icon="Lock"
          fullWidth
          disabled={!canUnlock}
          onClick={onUnlock}
        >
          {canUnlock ? `Unlock ${area.name} — ${area.unlockCost} EP` : 'Requirements not met'}
        </Button>
      </div>
    </Card>
  )
}

function RequirementRow({ met, label, detail }: { met: boolean; label: string; detail: string }) {
  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-3.5 py-2.5 ${
        met ? 'border-leaf/30 bg-[#eef7ec]' : 'border-leaf/20 bg-white'
      }`}
    >
      <span className="flex items-center gap-2 text-sm font-bold text-forest">
        <Icon
          name={met ? 'CheckCircle2' : 'XCircle'}
          size={17}
          className={met ? 'text-[#2c6a37]' : 'text-[#9c3a31]'}
        />
        {label}
      </span>
      <span className={`text-xs font-bold ${met ? 'text-[#2c6a37]' : 'text-[#9c3a31]'}`}>{detail}</span>
    </div>
  )
}
