import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  CATEGORIES,
  getCategory,
  getItemsByCategory,
  STATUS_STYLES,
} from '@/lib/data'
import { ProductCard } from '@/components/product-card'
import { GlitchText } from '@/components/glitch-text'
import { SearchTransition } from '@/components/search-transition'
import { cn } from '@/lib/utils'

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category } = await params
  const cat = getCategory(category)
  if (!cat) return { title: 'Unknown File — Human Reservoir' }
  return {
    title: `${cat.title} — Human Reservoir`,
    description: cat.description,
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const cat = getCategory(category)
  if (!cat) notFound()

  const items = getItemsByCategory(category)

  return (
    <SearchTransition>
      <div className="mx-auto w-full max-w-7xl px-4 py-10">
        {/* breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-xs text-muted-foreground">
          <Link href="/archive" className="hover:text-terminal">
            ARCHIVE
          </Link>
          <span>/</span>
          <span className="text-foreground">{cat.title}</span>
        </div>

        {/* header */}
        <header className="mb-10 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs tracking-widest text-muted-foreground">
              {cat.code}
            </p>
            <h1 className="mb-3 text-balance text-3xl tracking-tight text-terminal sm:text-4xl">
              <GlitchText active>{cat.title}</GlitchText>
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-foreground/80">
              {cat.description}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 text-xs">
            <span className="text-muted-foreground">
              UNITS{' '}
              <span className="text-foreground tabular-nums">
                {cat.unitCount}
              </span>
            </span>
            <span
              className={cn(
                'border px-2 py-0.5 tracking-widest',
                STATUS_STYLES[cat.access],
              )}
            >
              {cat.access}
            </span>
          </div>
        </header>

        {/* items */}
        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="border border-border bg-card p-10 text-center">
            <p className="text-sm text-warning">NO GARMENT FRAGMENTS INDEXED</p>
            <p className="mt-2 text-xs text-muted-foreground">
              This layer is not publicly confirmed. Records may be sealed,
              redacted, or pending intake.
            </p>
          </div>
        )}
      </div>
    </SearchTransition>
  )
}
