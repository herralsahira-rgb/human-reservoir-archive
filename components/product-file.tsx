import Image from 'next/image'
import Link from 'next/link'
import type { ArchiveItem } from '@/lib/data'
import { STATUS_STYLES } from '@/lib/data'
import { GlitchText } from '@/components/glitch-text'
import { VideoSlot } from '@/components/video-slot'
import { HiddenCheckoutButton } from '@/components/hidden-checkout-button'
import { cn } from '@/lib/utils'

export function ProductFile({ item }: { item: ArchiveItem }) {
  const locked =
    item.status === 'DELETED' ||
    item.status === 'SEALED' ||
    item.status === 'RESTRICTED'

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      {/* breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <Link href="/archive" className="hover:text-terminal">
          ARCHIVE
        </Link>
        <span>/</span>
        <Link
          href={`/archive/${item.categorySlug}`}
          className="hover:text-terminal"
        >
          {item.categoryTitle}
        </Link>
        <span>/</span>
        <span className="text-foreground">{item.hrId}</span>
      </div>

      {/* large HR ID */}
      <header className="mb-8 border-b border-border pb-6">
        <p className="mb-2 text-xs tracking-widest text-warning">
          CLASSIFIED FILE RECORD
        </p>
        <h1 className="text-balance text-3xl tracking-tight text-terminal sm:text-5xl">
          <GlitchText active>{item.hrId}</GlitchText>
        </h1>
      </header>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* media column */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden border border-border bg-secondary/30">
            <Image
              src={item.image || '/subject-redacted.png'}
              alt={`Archive record ${item.hrId}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-80 grayscale"
              priority
            />
            <div className="absolute bottom-2 left-2 bg-background/80 px-2 py-0.5 text-[10px] tracking-widest text-muted-foreground">
              IMG_SLOT // {item.hrId}
            </div>
          </div>
          <VideoSlot label={`LOOP_${item.hrId}`} />
        </div>

        {/* record column */}
        <div className="flex flex-col">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl tracking-wide text-terminal">{item.title}</h2>
            <span
              className={cn(
                'border px-2 py-0.5 text-[10px] tracking-widest',
                STATUS_STYLES[item.status],
              )}
            >
              {item.status}
            </span>
          </div>

          <dl className="mb-6 space-y-2 border-y border-border py-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">CATEGORY</dt>
              <dd className="text-foreground">{item.categoryTitle}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">RECORD ID</dt>
              <dd className="text-foreground">{item.hrId}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">VALUATION</dt>
              <dd className="text-terminal tabular-nums">{item.price}</dd>
            </div>
          </dl>

          <div className="mb-8">
            <p className="mb-2 text-xs tracking-widest text-muted-foreground">
              ARCHIVE RECORD
            </p>
            <p className="text-sm leading-relaxed text-foreground/85">
              {item.description}
            </p>
          </div>

          <div className="mt-auto">
            <HiddenCheckoutButton objectId={item.id} disabled={locked} />
            <p className="mt-3 text-center text-[10px] tracking-widest text-muted-foreground">
              {locked
                ? 'OBJECT NOT RELEASED FOR ACQUISITION'
                : 'ACQUISITION ROUTES THROUGH A SECURE EXTERNAL CHANNEL'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
