import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ITEMS, getItem } from '@/lib/data'
import { ProductFile } from '@/components/product-file'
import { SearchTransition } from '@/components/search-transition'

export function generateStaticParams() {
  return ITEMS.map((i) => ({ id: i.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const item = getItem(id)
  if (!item) return { title: 'Unknown File — Human Reservoir' }
  return {
    title: `${item.hrId} — Human Reservoir`,
    description: `${item.title} :: classified archive record.`,
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const item = getItem(id)
  if (!item) notFound()

  return (
    <SearchTransition duration={1400}>
      <ProductFile item={item} />
    </SearchTransition>
  )
}
