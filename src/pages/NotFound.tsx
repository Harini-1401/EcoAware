import { LinkButton } from '@/components/common/Button'

export default function NotFound() {
  return (
    <section className="eco-container flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <span className="animate-float">
        <svg
          viewBox="0 0 240 220"
          className="h-44 w-auto sm:h-56"
          role="img"
          aria-label="A compass with a leaf needle and a dashed trail"
        >
          <ellipse cx="120" cy="196" rx="80" ry="14" fill="#B9DDAA" opacity="0.45" />

          {/* Wandering dashed trail */}
          <path
            d="M28 186 Q86 150 74 108 Q66 76 118 62"
            fill="none"
            stroke="#9A704F"
            strokeWidth="4"
            strokeDasharray="1 12"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Compass body */}
          <circle cx="120" cy="104" r="74" fill="#FBF7EA" stroke="#174D36" strokeWidth="6" />
          <circle cx="120" cy="104" r="60" fill="none" stroke="#B9DDAA" strokeWidth="3" />

          {/* Cardinal ticks */}
          <g stroke="#174D36" strokeWidth="4" strokeLinecap="round">
            <line x1="120" y1="34" x2="120" y2="46" />
            <line x1="120" y1="162" x2="120" y2="174" />
            <line x1="50" y1="104" x2="62" y2="104" />
            <line x1="178" y1="104" x2="190" y2="104" />
          </g>

          {/* Leaf needle */}
          <path d="M120 104 L156 62 C170 88 156 116 128 116 Z" fill="#65A66B" />
          <path d="M120 104 L88 144 C76 118 88 92 114 94 Z" fill="#174D36" opacity="0.85" />
          <circle cx="120" cy="104" r="8" fill="#E8C66A" stroke="#174D36" strokeWidth="3" />
        </svg>
      </span>

      <h1 className="mt-6 text-6xl sm:text-7xl">404</h1>
      <p className="mt-2 font-display text-2xl font-bold text-forest sm:text-3xl">
        This trail leads nowhere.
      </p>
      <p className="mt-3 max-w-md text-forest/70">
        The page you were looking for may have been moved, renamed, or is still growing. Let us get
        you back on the path.
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <LinkButton to="/" icon="Home">
          Back to home
        </LinkButton>
        <LinkButton to="/eco-world" variant="secondary" icon="TreePine">
          Visit EcoWorld
        </LinkButton>
      </div>
    </section>
  )
}
