import type { Metadata } from 'next'
import { CATEGORIES, ITEMS } from '@/lib/data'
import { ArchiveCard } from '@/components/archive-card'
import { GlitchText } from '@/components/glitch-text'

export const metadata: Metadata = {
  title: 'Archive Core — Human Reservoir',
  description: 'Classified category index of the Human Reservoir registry.',
}

export default function ArchivePage() {
  const totalUnits = CATEGORIES.reduce((sum, c) => sum + c.unitCount, 0)

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 fade-in">
      {/* header */}
      <header className="mb-10 border-b border-border pb-6">
        <p className="mb-2 text-xs tracking-widest text-warning">
          ACCESS GRANTED // UNAUTHORIZED VIEWER UNDER OBSERVATION
        </p>
        <h1 className="mb-4 text-balance text-3xl tracking-tight text-terminal sm:text-4xl">
          <GlitchText active>ARCHIVE CORE</GlitchText>
        </h1>
        <dl className="flex flex-wrap gap-x-8 gap-y-2 text-xs text-muted-foreground">
          <div>
            CATEGORIES:{' '}
            <span className="text-foreground tabular-nums">
              {CATEGORIES.length}
            </span>
          </div>
          <div>
            INDEXED FRAGMENTS:{' '}
            <span className="text-foreground tabular-nums">{ITEMS.length}</span>
          </div>
          <div>
            REGISTRY UNITS:{' '}
            <span className="text-foreground tabular-nums">
              {totalUnits.toLocaleString()}
            </span>
          </div>
          <div>
            STATUS: <span className="text-terminal">CORE ONLINE</span>
          </div>
        </dl>
      </header>

      {/* category grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CATEGORIES.map((category) => (
          <ArchiveCard key={category.slug} category={category} />
        ))}
      </div>
    </div>
  )
}
