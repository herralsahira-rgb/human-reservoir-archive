'use client'

import { useEffect, useRef, useState } from 'react'
import { initiateCheckout } from '@/lib/checkout'
import { GlitchText } from '@/components/glitch-text'
import { cn } from '@/lib/utils'

const HANDOFF_STEPS = [
  'SECURE CHECKOUT HANDOFF INITIALIZING...',
  'ENCRYPTING OBJECT MANIFEST...',
  'NEGOTIATING PRIVATE CHANNEL...',
  'TRANSFERRING CONTROL...',
]

interface HiddenCheckoutButtonProps {
  objectId: string
  disabled?: boolean
  /** label override; default is the classified buy text */
  label?: string
}

export function HiddenCheckoutButton({
  objectId,
  disabled = false,
  label = 'AUTHORIZE OBJECT',
}: HiddenCheckoutButtonProps) {
  const [step, setStep] = useState(-1)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    return () => timers.current.forEach(clearTimeout)
  }, [])

  const start = () => {
    if (disabled || step >= 0) return
    HANDOFF_STEPS.forEach((_, i) => {
      timers.current.push(setTimeout(() => setStep(i), i * 650))
    })
    // final handoff to the hidden commerce layer
    timers.current.push(
      setTimeout(() => {
        initiateCheckout(objectId)
        setStep(HANDOFF_STEPS.length)
      }, HANDOFF_STEPS.length * 650),
    )
  }

  const running = step >= 0

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={start}
        disabled={disabled || running}
        className={cn(
          'w-full border px-6 py-4 text-sm tracking-widest transition-colors',
          disabled
            ? 'cursor-not-allowed border-border text-muted-foreground'
            : 'border-warning/60 text-terminal hover:bg-warning hover:text-destructive-foreground',
          running && 'border-warning text-warning',
        )}
      >
        {disabled ? (
          'OBJECT LOCKED // ACCESS DENIED'
        ) : running ? (
          'HANDOFF IN PROGRESS...'
        ) : (
          <GlitchText>{label}</GlitchText>
        )}
      </button>

      {running && (
        <div className="mt-4 border border-border bg-secondary/30 p-4 text-xs leading-relaxed">
          {HANDOFF_STEPS.map((s, i) => (
            <p
              key={s}
              className={cn(
                i <= step ? 'fade-in text-terminal' : 'text-muted-foreground/30',
              )}
            >
              <span className="mr-2 text-muted-foreground">&gt;</span>
              {s}
              {i === step && i < HANDOFF_STEPS.length && (
                <span className="cursor-blink" />
              )}
            </p>
          ))}
          {step >= HANDOFF_STEPS.length && (
            <p className="fade-in mt-2 text-warning">
              <span className="mr-2 text-muted-foreground">&gt;</span>
              CHANNEL READY. AWAITING EXTERNAL CONFIRMATION.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
