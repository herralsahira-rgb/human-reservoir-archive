'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/', label: 'CORE' },
  { href: '/archive', label: 'ARCHIVE' },
  { href: '/upload', label: 'UPLOAD' },
  { href: '/system-status', label: 'STATUS' },
]

export function Navbar() {
  const pathname = usePathname()
  const [clock, setClock] = useState('--:--:--')

  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toISOString().slice(11, 19).replace(/:/g, ':'),
      )
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="relative z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <nav className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs sm:text-sm">
        <Link href="/" className="group flex items-center gap-2">
          <span className="inline-block h-2 w-2 bg-warning" aria-hidden="true" />
          <span className="text-terminal tracking-widest">HUMAN_RESERVOIR</span>
          <span className="hidden text-muted-foreground sm:inline">
            / ARCHIVE_CORE
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <ul className="flex items-center gap-3 sm:gap-5">
            {LINKS.map((link) => {
              const active =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'tracking-widest transition-colors hover:text-terminal',
                      active ? 'text-terminal' : 'text-muted-foreground',
                    )}
                  >
                    {active ? '> ' : ''}
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
          <span className="hidden font-mono text-muted-foreground tabular-nums md:inline">
            {clock}
          </span>
        </div>
      </nav>
    </header>
  )
}
