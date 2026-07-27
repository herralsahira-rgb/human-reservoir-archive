import { cn } from '@/lib/utils'

interface VideoSlotProps {
  label?: string
  className?: string
}

/**
 * Placeholder for a looping archive video feed. Swap the inner block for a
 * <video> element when footage storage is provisioned.
 */
export function VideoSlot({ label = 'VIDEO_FEED', className }: VideoSlotProps) {
  return (
    <div
      className={cn(
        'relative flex aspect-video w-full items-center justify-center overflow-hidden border border-border bg-secondary/40',
        className,
      )}
    >
      {/* faux feed grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent 0 22px, oklch(1 0 0 / 0.04) 22px 23px), repeating-linear-gradient(90deg, transparent 0 22px, oklch(1 0 0 / 0.04) 22px 23px)',
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2 text-center">
        <span className="inline-flex items-center gap-2 text-xs text-warning">
          <span className="inline-block h-2 w-2 animate-pulse bg-warning" />
          REC
        </span>
        <span className="text-xs tracking-widest text-muted-foreground">
          {label} :: RESERVED
        </span>
        <span className="text-[10px] text-muted-foreground/70">
          NO SIGNAL // LOOP PENDING
        </span>
      </div>
    </div>
  )
}
