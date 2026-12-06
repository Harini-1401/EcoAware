import { useNavigate, useParams } from 'react-router-dom'
import type { EcoMission } from '@/types'
import { KNOWLEDGE_TOPICS, getKnowledgeTopic } from '@/data/educationalContent'
import { getMission } from '@/data/missions'
import { PageBanner, PageLayout } from '@/components/layout/PageLayout'
import { Card, SectionHeading } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { LinkButton } from '@/components/common/Button'
import { Icon } from '@/components/common/Icon'

/**
 * Educational hub mounted at both `/knowledge` and `/knowledge/:topicId`.
 * Renders a browsable index of topics when no id is present, and a full guide
 * for a single topic otherwise.
 */
export default function KnowledgeHub() {
  const { topicId } = useParams<{ topicId?: string }>()
  const navigate = useNavigate()

  const topic = topicId ? getKnowledgeTopic(topicId) : undefined

  /* ------------------------------------------------------------ Index */
  if (!topicId) {
    return (
      <PageLayout
        banner={
          <PageBanner
            eyebrow="Learn & explore"
            title="Knowledge Hub"
            subtitle="Explore trusted environmental topics and turn what you learn into real-world action."
            icon="BookOpen"
            tone="sky"
          />
        }
      >
        <SectionHeading
          eyebrow="Topics"
          title="Pick a topic to explore"
          subtitle="Each guide explains why the issue matters, the facts behind it, real examples and the actions you can take."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {KNOWLEDGE_TOPICS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(`/knowledge/${item.id}`)}
              className="eco-card flex h-full flex-col p-5 text-left transition-transform duration-200 hover:-translate-y-1 hover:shadow-pop"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-100 text-forest">
                <Icon name={item.icon} size={24} />
              </span>
              <h3 className="mt-4 text-lg leading-tight">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm text-forest/70">{item.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-leaf-600">
                Read guide
                <Icon name="ArrowRight" size={16} />
              </span>
            </button>
          ))}
        </div>

        <p className="mt-6 flex items-start gap-2 text-sm text-forest/60">
          <Icon name="Info" size={16} className="mt-0.5 shrink-0" />
          Facts in these guides are drawn from recognised organisations such as the UN, WHO, NASA, IPCC, WWF and
          IRENA. See each topic's further reading for the exact sources.
        </p>
      </PageLayout>
    )
  }

  /* --------------------------------------------------- Topic not found */
  if (!topic) {
    return (
      <PageLayout
        banner={
          <PageBanner
            eyebrow="Knowledge Hub"
            title="Topic not found"
            subtitle="We couldn't find the guide you were looking for."
            icon="AlertTriangle"
            tone="sun"
          >
            <LinkButton to="/knowledge" variant="outline" icon="ChevronLeft">
              Back to all topics
            </LinkButton>
          </PageBanner>
        }
      >
        <Card className="text-center">
          <p className="text-forest/70">
            That topic doesn't exist or may have moved. Browse the full list to find what you need.
          </p>
          <div className="mt-5 flex justify-center">
            <LinkButton to="/knowledge" icon="BookOpen">
              Browse all topics
            </LinkButton>
          </div>
        </Card>
      </PageLayout>
    )
  }

  /* ---------------------------------------------------------- Detail */
  const relatedMissions = topic.relatedMissionIds
    .map((id) => getMission(id))
    .filter((mission): mission is EcoMission => mission !== undefined)

  return (
    <PageLayout
      banner={
        <PageBanner
          eyebrow="Knowledge Hub"
          title={topic.title}
          subtitle={topic.summary}
          icon={topic.icon}
          tone="sky"
        >
          <LinkButton to="/knowledge" variant="outline" icon="ChevronLeft">
            Back to all topics
          </LinkButton>
        </PageBanner>
      }
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <h2 className="text-xl">Why it matters</h2>
            <p className="mt-2 text-forest/80">{topic.whyItMatters}</p>
          </Card>

          <Card>
            <h2 className="text-xl">Important facts</h2>
            <ul className="mt-3 space-y-2.5">
              {topic.facts.map((fact) => (
                <li key={fact} className="flex items-start gap-2.5 text-forest/80">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint-100 text-forest-700">
                    <Icon name="Info" size={14} />
                  </span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="text-xl">Real-world examples</h2>
            <ul className="mt-3 space-y-2.5">
              {topic.examples.map((example) => (
                <li key={example} className="flex items-start gap-2.5 text-forest/80">
                  <Icon name="Globe2" size={18} className="mt-0.5 shrink-0 text-leaf-600" />
                  <span>{example}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="text-xl">Actions you can take</h2>
            <ul className="mt-3 space-y-2.5">
              {topic.actions.map((action) => (
                <li key={action} className="flex items-start gap-2.5 text-forest/80">
                  <Icon name="CheckCircle2" size={18} className="mt-0.5 shrink-0 text-leaf-600" />
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-2">
              <Icon name="Target" size={20} className="text-forest" />
              <h2 className="text-lg">Related missions</h2>
            </div>

            {relatedMissions.length > 0 ? (
              <ul className="mt-3 space-y-3">
                {relatedMissions.map((mission) => (
                  <li key={mission.id} className="rounded-2xl border border-leaf/20 bg-mint-100/40 p-3">
                    <p className="font-bold text-forest">{mission.title}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <Badge tone="leaf" icon="Layers">
                        {mission.category}
                      </Badge>
                      <Badge tone="sun" icon="Leaf">
                        {mission.reward} EP
                      </Badge>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-forest/60">No linked missions for this topic yet.</p>
            )}

            <div className="mt-4">
              <LinkButton to="/missions" icon="Play" fullWidth>
                Go to missions
              </LinkButton>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2">
              <Icon name="Newspaper" size={20} className="text-forest" />
              <h2 className="text-lg">Further reading</h2>
            </div>
            <ul className="mt-3 space-y-2.5">
              {topic.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 text-forest/80 hover:text-leaf-600"
                  >
                    <Icon name="Link" size={16} className="mt-0.5 shrink-0" />
                    <span className="underline decoration-leaf/40 underline-offset-2">{source.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-forest/50">
              These links open in a new tab and point to each organisation's own published material.
            </p>
          </Card>
        </div>
      </div>
    </PageLayout>
  )
}
