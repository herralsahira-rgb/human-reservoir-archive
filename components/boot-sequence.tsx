'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { GlitchText } from '@/components/glitch-text'
import { cn } from '@/lib/utils'

const BOOT_LINES: { text: string; tone?: 'terminal' | 'warning' | 'muted' }[] = [
  { text: 'HUMAN RESERVOIR INITIALIZING...', tone: 'terminal' },
  { text: 'BYPASSING PUBLIC PROTOCOLS...' },
  { text: 'SCANNING USER IDENTITY...' },
  { text: 'ACCESS LEVEL: UNKNOWN', tone: 'muted' },
  { text: 'CLASSIFICATION: UNAUTHORIZED VIEWER', tone: 'warning' },
  { text: 'WARNING: CLASSIFIED MATERIALS AHEAD', tone: 'warning' },
  { text: 'LOADING MEMORY FRAGMENTS...', tone: 'terminal' },
]

const TONE = {
  terminal: 'text-terminal',
  warning: 'text-warning',
  muted: 'text-muted-foreground',
  default: 'text-foreground',
} as const

export function BootSequence() {
  const [visible, setVisible] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      i += 1
      setVisible(i)
      if (i >= BOOT_LINES.length) {
        clearInterval(id)
        setTimeout(() => setDone(true), 500)
      }
    }, 520)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] w-full items-center justify-center px-4 py-16">
      <div className="w-full max-w-3xl">
        {/* file header */}
        <div className="mb-8 flex items-center justify-between border-b border-border pb-3 text-xs text-muted-foreground">
          <span>FILE://HR.CORE/BOOT</span>
          <span className="text-warning">UNAUTHORIZED VIEWER</span>
        </div>

        <h1 className="mb-8 text-balance text-3xl tracking-tight text-terminal sm:text-5xl">
          <GlitchText active>HUMAN RESERVOIR</GlitchText>
        </h1>

        {/* boot log */}
        <div className="min-h-[15rem] space-y-1.5 text-sm sm:text-base">
          {BOOT_LINES.slice(0, visible).map((line, idx) => (
            <p
              key={idx}
              className={cn('fade-in', TONE[line.tone ?? 'default'])}
            >
              <span className="mr-2 text-muted-foreground">&gt;</span>
              {line.text}
            </p>
          ))}
          {!done && visible >= BOOT_LINES.length && (
            <p className="text-terminal">
              <span className="mr-2 text-muted-foreground">&gt;</span>
              <span className="cursor-blink" />
            </p>
          )}
        </div>

        {/* CTA + status */}
        <div
          className={cn(
            'mt-10 flex flex-col gap-6 border-t border-border pt-6 transition-opacity duration-700 sm:flex-row sm:items-center sm:justify-between',
            done ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        >
          <Link
            href="/archive"
            className="group inline-flex items-center justify-center gap-3 border border-foreground/40 bg-background px-6 py-4 text-sm tracking-widest text-terminal transition-colors hover:border-terminal hover:bg-terminal hover:text-primary-foreground"
          >
            <span aria-hidden="true">[</span>
            <GlitchText className="font-medium">ENTER ARCHIVE CORE</GlitchText>
            <span aria-hidden="true">]</span>
          </Link>

          <p className="text-xs text-muted-foreground sm:text-sm">
            STATUS:{' '}
            <span className="text-terminal">SEARCHING POSSIBLE_SUBJECT</span>
            <span className="cursor-blink" />
          </p>
        </div>
      </div>
    </div>
  )
}
