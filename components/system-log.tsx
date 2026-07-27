'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export interface LogLine {
  text: string
  /** visual tone */
  tone?: 'default' | 'terminal' | 'warning' | 'muted'
  /** trailing status token rendered right-aligned, e.g. ONLINE */
  status?: string
  statusTone?: 'default' | 'terminal' | 'warning' | 'muted'
}

const TONE: Record<NonNullable<LogLine['tone']>, string> = {
  default: 'text-foreground',
  terminal: 'text-terminal',
  warning: 'text-warning',
  muted: 'text-muted-foreground',
}

interface SystemLogProps {
  lines: LogLine[]
  /** reveal lines one-by-one */
  animate?: boolean
  /** ms between lines when animating */
  speed?: number
  className?: string
  prefix?: string
  /** keep blinking cursor on last visible line */
  cursor?: boolean
}

export function SystemLog({
  lines,
  animate = false,
  speed = 360,
  className,
  prefix = '>',
  cursor = false,
}: SystemLogProps) {
  const [visible, setVisible] = useState(animate ? 0 : lines.length)

  useEffect(() => {
    if (!animate) {
      setVisible(lines.length)
      return
    }
    setVisible(0)
    let i = 0
    const id = setInterval(() => {
      i += 1
      setVisible(i)
      if (i >= lines.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [animate, speed, lines])

  return (
    <div className={cn('space-y-1 text-sm leading-relaxed', className)}>
      {lines.slice(0, visible).map((line, idx) => {
        const isLast = idx === visible - 1
        return (
          <div
            key={idx}
            className="fade-in flex items-baseline justify-between gap-4"
          >
            <span className={cn('flex-1', TONE[line.tone ?? 'default'])}>
              <span className="mr-2 text-muted-foreground">{prefix}</span>
              {line.text}
              {cursor && isLast && visible >= lines.length && (
                <span className="cursor-blink" aria-hidden="true" />
              )}
            </span>
            {line.status && (
              <span
                className={cn(
                  'shrink-0 tabular-nums',
                  TONE[line.statusTone ?? 'terminal'],
                )}
              >
                [{line.status}]
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
