import type { ElementType } from 'react'
import { cn } from '@/lib/utils'

interface GlitchTextProps {
  children: string
  as?: ElementType
  className?: string
  /** force the glitch animation on without hover */
  active?: boolean
}

export function GlitchText({
  children,
  as: Tag = 'span',
  className,
  active = false,
}: GlitchTextProps) {
  return (
    <Tag
      className={cn('glitch', className)}
      data-text={children}
      data-active={active ? 'true' : undefined}
    >
      {children}
    </Tag>
  )
}
