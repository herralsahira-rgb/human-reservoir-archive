import Image from 'next/image'
import Link from 'next/link'
import type { ArchiveItem } from '@/lib/data'
import { STATUS_STYLES } from '@/lib/data'
import { GlitchText } from '@/components/glitch-text'
import { cn } from '@/lib/utils'

export function ProductCard({ item }: { item: ArchiveItem }) {
  const deleted = item.status === 'DELETED'

  return (
    <article className="group flex flex-col border border-border bg-card transition-colors hover:border-foreground/60">
      {/* image slot */}
      <div className="relative aspect-square overflow-hidden border-b border-border bg-secondary/30">
        <Image
          src={item.image || '/subject-redacted.png'}
          alt={`Archive fragment ${item.hrId}`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className={cn(
            'object-cover opacity-70 grayscale transition-all duration-500 group-hover:opacity-90 group-hover:grayscale-0',
            deleted && 'opacity-30',
          )}
        />
        <div className="absolute left-2 top-2 bg-background/80 px-2 py-0.5 text-[10px] tracking-widest text-muted-foreground">
          {item.hrId}
        </div>
        <div
          className={cn(
            'absolute right-2 top-2 border bg-background/80 px-2 py-0.5 text-[10px] tracking-widest',
            STATUS_STYLES[item.status],
          )}
        >
          {item.status}
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-1 text-sm tracking-wide text-terminal">
          <GlitchText>{item.title}</GlitchText>
        </h3>
        <p className="mb-4 text-xs text-muted-foreground">{item.categoryTitle}</p>

        <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
          <span className="text-sm text-foreground tabular-nums">
            {item.price}
          </span>
          <Link
            href={`/product/${item.id}`}
            className="border border-foreground/40 px-3 py-1.5 text-[11px] tracking-widest text-foreground/80 transition-colors hover:border-terminal hover:bg-terminal hover:text-primary-foreground"
          >
            OPEN FILE &gt;
          </Link>
        </div>
      </div>
    </article>
  )
}
