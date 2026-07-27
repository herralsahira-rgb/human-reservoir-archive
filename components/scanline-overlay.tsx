/**
 * Fixed full-viewport overlay that renders the CRT vignette + corner marks.
 * Scanlines / noise / scanbeam are applied via classes on the layout wrapper.
 */
export function ScanlineOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[62] select-none"
    >
      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 55%, oklch(0 0 0 / 0.55) 100%)',
        }}
      />
      {/* corner registration marks */}
      <div className="absolute left-3 top-3 h-3 w-3 border-l border-t border-foreground/30" />
      <div className="absolute right-3 top-3 h-3 w-3 border-r border-t border-foreground/30" />
      <div className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-foreground/30" />
      <div className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-foreground/30" />
    </div>
  )
}
