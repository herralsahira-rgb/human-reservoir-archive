'use client'

import { useEffect, useState } from 'react'
import { SystemLog, type LogLine } from '@/components/system-log'

const DEFAULT_LINES: LogLine[] = [
  { text: 'SEARCHING POSSIBLE_SUBJECT...', tone: 'terminal' },
  { text: 'INDEXING GARMENT FRAGMENTS...', tone: 'default' },
  { text: 'DECRYPTING REGISTRY...', tone: 'muted' },
]

interface SearchTransitionProps {
  children: React.ReactNode
  /** total time the search overlay stays before revealing content (ms) */
  duration?: number
  lines?: LogLine[]
}

export function SearchTransition({
  children,
  duration = 1900,
  lines = DEFAULT_LINES,
}: SearchTransitionProps) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const id = setTimeout(() => setReady(true), duration)
    return () => clearTimeout(id)
  }, [duration])

  if (!ready) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-7xl items-center px-4">
        <div className="w-full max-w-xl">
          <SystemLog lines={lines} animate speed={460} cursor />
        </div>
      </div>
    )
  }

  return <div className="fade-in">{children}</div>
}
