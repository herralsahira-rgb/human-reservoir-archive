import Link from 'next/link'
import type { Category } from '@/lib/data'
import { STATUS_STYLES } from '@/lib/data'
import { GlitchText } from '@/components/glitch-text'
import { cn } from '@/lib/utils'

export function ArchiveCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/archive/${category.slug}`}
      className="group relative flex flex-col justify-between border border-border bg-card p-5 transition-colors hover:border-foreground/60 focus:outline-none focus-visible:border-terminal"
    >
      {/* top row */}
      <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
        <span className="tracking-widest">{category.code}</span>
        <span
          className={cn(
            'border px-2 py-0.5 text-[10px] tracking-widest',
            STATUS_STYLES[category.access],
          )}
        >
          {category.access}
        </span>
      </div>

      <div>
        <h2 className="mb-2 text-lg tracking-wide text-terminal">
          <GlitchText>{category.title}</GlitchText>
        </h2>
        <p className="mb-6 text-sm leading-relaxed text-foreground/80">
          {category.description}
        </p>
      </div>

      {/* bottom row */}
      <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
        <span>
          UNITS:{' '}
          <span className="text-foreground tabular-nums">
            {String(category.unitCount).padStart(3, '0')}
          </span>
        </span>
        <span className="tracking-widest text-foreground/60 transition-colors group-hover:text-terminal">
          OPEN &gt;
        </span>
      </div>
    </Link>
  )
}
