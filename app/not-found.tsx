import Link from 'next/link'
import { GlitchText } from '@/components/glitch-text'

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center px-4 py-20 fade-in">
      <div className="w-full max-w-lg">
        <p className="mb-2 text-xs tracking-widest text-warning">
          ERROR 404 // FILE NOT IN REGISTRY
        </p>
        <h1 className="mb-4 text-3xl tracking-tight text-terminal sm:text-4xl">
          <GlitchText active>RECORD MISSING</GlitchText>
        </h1>
        <p className="mb-8 text-sm leading-relaxed text-foreground/80">
          The requested fragment has been redacted, deleted, or never existed
          within the Human Reservoir core. This access attempt has been logged.
        </p>
        <Link
          href="/archive"
          className="inline-block border border-foreground/40 px-6 py-3 text-sm tracking-widest text-terminal transition-colors hover:border-terminal hover:bg-terminal hover:text-primary-foreground"
        >
          <GlitchText>RETURN TO ARCHIVE CORE</GlitchText>
        </Link>
      </div>
    </div>
  )
}
