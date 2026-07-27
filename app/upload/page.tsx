'use client'

import { useState } from 'react'
import { CATEGORIES } from '@/lib/data'
import { UploadSlot } from '@/components/upload-slot'
import { GlitchText } from '@/components/glitch-text'
import { cn } from '@/lib/utils'

interface DraftRecord {
  title: string
  hrId: string
  category: string
  price: string
  description: string
  image: string | null
  video: string | null
  ts: string
}

export default function UploadPage() {
  const [title, setTitle] = useState('')
  const [hrId, setHrId] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0].slug)
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState<string | null>(null)
  const [video, setVideo] = useState<string | null>(null)
  const [records, setRecords] = useState<DraftRecord[]>([])

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    const record: DraftRecord = {
      title: title || 'UNTITLED FRAGMENT',
      hrId: hrId || 'HR/??/000_000',
      category,
      price: price || '€000.00',
      description: description || 'NO RECORD PROVIDED.',
      image,
      video,
      ts: new Date().toISOString().slice(11, 19),
    }
    setRecords((prev) => [record, ...prev])
    setTitle('')
    setHrId('')
    setPrice('')
    setDescription('')
    setImage(null)
    setVideo(null)
  }

  const fieldClass =
    'w-full border border-border bg-secondary/30 px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-terminal'
  const labelClass = 'mb-2 block text-xs tracking-widest text-muted-foreground'

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 fade-in">
      <header className="mb-10 border-b border-border pb-6">
        <p className="mb-2 text-xs tracking-widest text-warning">
          AUTHORITY CONSOLE // INTAKE TERMINAL
        </p>
        <h1 className="text-balance text-3xl tracking-tight text-terminal sm:text-4xl">
          <GlitchText active>REGISTER FRAGMENT</GlitchText>
        </h1>
        <p className="mt-3 text-xs text-muted-foreground">
          Local intake only. Records are held in volatile session memory and are
          not committed to the core registry.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* form */}
        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className={labelClass} htmlFor="title">
              TITLE
            </label>
            <input
              id="title"
              className={fieldClass}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="AUTHORIZED SUBJECT TEE"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="hrId">
                HR ID
              </label>
              <input
                id="hrId"
                className={fieldClass}
                value={hrId}
                onChange={(e) => setHrId(e.target.value)}
                placeholder="HR/W/000_004"
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="price">
                PRICE
              </label>
              <input
                id="price"
                className={fieldClass}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="€90.00"
              />
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="category">
              CATEGORY
            </label>
            <select
              id="category"
              className={cn(fieldClass, 'appearance-none')}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug} className="bg-background">
                  {c.code} — {c.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <UploadSlot
              label="IMAGE SLOT"
              accept="image/*"
              hint="PNG / JPG"
              onFile={setImage}
            />
            <UploadSlot
              label="VIDEO SLOT"
              accept="video/*"
              hint="MP4 LOOP"
              onFile={setVideo}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="description">
              ARCHIVE RECORD
            </label>
            <textarea
              id="description"
              rows={4}
              className={cn(fieldClass, 'resize-none leading-relaxed')}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Controlled archive description..."
            />
          </div>

          <button
            type="submit"
            className="w-full border border-foreground/40 px-6 py-3 text-sm tracking-widest text-terminal transition-colors hover:border-terminal hover:bg-terminal hover:text-primary-foreground"
          >
            <GlitchText>SAVE TO LOCAL REGISTRY</GlitchText>
          </button>
        </form>

        {/* staged records */}
        <div>
          <p className="mb-4 text-xs tracking-widest text-muted-foreground">
            STAGED RECORDS [{records.length}]
          </p>
          {records.length === 0 ? (
            <div className="border border-dashed border-border p-8 text-center text-xs text-muted-foreground">
              NO LOCAL RECORDS STAGED
            </div>
          ) : (
            <ul className="space-y-3">
              {records.map((r, idx) => (
                <li
                  key={idx}
                  className="fade-in border border-border bg-card p-4 text-sm"
                >
                  <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{r.hrId}</span>
                    <span>{r.ts}</span>
                  </div>
                  <p className="text-terminal">{r.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {r.category.toUpperCase()} :: {r.price}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-foreground/70">
                    {r.description}
                  </p>
                  <p className="mt-2 text-[10px] tracking-widest text-muted-foreground/70">
                    IMG: {r.image ?? 'NONE'} / VID: {r.video ?? 'NONE'}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
