'use client'

import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface UploadSlotProps {
  label: string
  accept: string
  hint?: string
  onFile?: (name: string | null) => void
}

/**
 * Local-only file slot. Reads the selected file name for display; does not
 * persist or upload anything (mock admin state).
 */
export function UploadSlot({ label, accept, hint, onFile }: UploadSlotProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [fileName, setFileName] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.files?.[0]?.name ?? null
    setFileName(name)
    onFile?.(name)
  }

  return (
    <div>
      <p className="mb-2 text-xs tracking-widest text-muted-foreground">
        {label}
      </p>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={cn(
          'flex aspect-video w-full flex-col items-center justify-center gap-2 border border-dashed border-border bg-secondary/30 px-4 text-center transition-colors hover:border-foreground/60',
          fileName && 'border-solid border-terminal/50',
        )}
      >
        <span className="text-xs tracking-widest text-foreground/70">
          {fileName ? 'FILE STAGED' : '+ DROP / SELECT'}
        </span>
        <span className="max-w-full truncate text-[11px] text-muted-foreground">
          {fileName ?? hint ?? 'NO DATA'}
        </span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="sr-only"
      />
    </div>
  )
}
