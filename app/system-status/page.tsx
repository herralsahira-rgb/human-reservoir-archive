import type { Metadata } from 'next'
import { SystemLog, type LogLine } from '@/components/system-log'
import { GlitchText } from '@/components/glitch-text'
import { CATEGORIES, ITEMS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'System Status — Human Reservoir',
  description: 'Core subsystem diagnostics for the Human Reservoir archive.',
}

const STATUS_LINES: LogLine[] = [
  { text: 'MEMORY INDEX ONLINE', tone: 'terminal', status: 'ONLINE', statusTone: 'terminal' },
  { text: 'PRODUCT REGISTRY READY', tone: 'terminal', status: 'READY', statusTone: 'terminal' },
  { text: 'SHOPIFY CHECKOUT LAYER', tone: 'default', status: 'PLACEHOLDER', statusTone: 'warning' },
  { text: 'NFC ARCHIVE FIELD', tone: 'default', status: 'RESERVED', statusTone: 'muted' },
  { text: 'VIDEO STORAGE', tone: 'default', status: 'RESERVED', statusTone: 'muted' },
  { text: 'AUTHORITY OBSERVATION', tone: 'warning', status: 'ACTIVE', statusTone: 'warning' },
]

const DIAG_LINES: LogLine[] = [
  { text: 'CORE TEMP NOMINAL', tone: 'muted' },
  { text: 'ENCRYPTION HANDSHAKE STABLE', tone: 'muted' },
  { text: 'PUBLIC PROTOCOLS BYPASSED', tone: 'muted' },
  { text: 'VIEWER CLASSIFICATION: UNAUTHORIZED', tone: 'warning' },
]

export default function SystemStatusPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 fade-in">
      <header className="mb-10 border-b border-border pb-6">
        <p className="mb-2 text-xs tracking-widest text-warning">
          CORE DIAGNOSTICS // OBSERVATION LOGGED
        </p>
        <h1 className="text-balance text-3xl tracking-tight text-terminal sm:text-4xl">
          <GlitchText active>SYSTEM STATUS</GlitchText>
        </h1>
      </header>

      {/* metrics */}
      <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'CATEGORIES', value: CATEGORIES.length },
          { label: 'FRAGMENTS', value: ITEMS.length },
          {
            label: 'REGISTRY UNITS',
            value: CATEGORIES.reduce((s, c) => s + c.unitCount, 0),
          },
          { label: 'UPTIME', value: '∞' },
        ].map((m) => (
          <div key={m.label} className="border border-border bg-card p-4">
            <p className="text-2xl text-terminal tabular-nums">{m.value}</p>
            <p className="mt-1 text-[10px] tracking-widest text-muted-foreground">
              {m.label}
            </p>
          </div>
        ))}
      </div>

      {/* subsystem log */}
      <section className="mb-8 border border-border bg-card p-6">
        <p className="mb-4 text-xs tracking-widest text-muted-foreground">
          SUBSYSTEM REGISTRY
        </p>
        <SystemLog lines={STATUS_LINES} animate speed={420} cursor />
      </section>

      {/* diagnostics */}
      <section className="border border-border bg-card p-6">
        <p className="mb-4 text-xs tracking-widest text-muted-foreground">
          DIAGNOSTIC FEED
        </p>
        <SystemLog lines={DIAG_LINES} />
      </section>

      <p className="mt-8 text-center text-[10px] tracking-widest text-muted-foreground">
        ALL ACTIVITY ON THIS NODE IS RECORDED UNDER AUTHORITY OBSERVATION
      </p>
    </div>
  )
}
