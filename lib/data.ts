// ---------------------------------------------------------------------------
// HUMAN RESERVOIR — ARCHIVE CORE / MOCK REGISTRY
// ---------------------------------------------------------------------------

export type AccessStatus =
  | 'AUTHORIZED'
  | 'CLASSIFIED'
  | 'UNKNOWN'
  | 'DELETED'
  | 'RESTRICTED'
  | 'SEALED'

export interface Category {
  slug: string
  code: string
  title: string
  description: string
  unitCount: number
  access: AccessStatus
}

export interface ArchiveItem {
  id: string // url-safe id used by /product/[id]
  hrId: string // display HR ID, e.g. HR/W/000_001
  title: string
  categorySlug: string
  categoryTitle: string
  status: AccessStatus
  price: string
  image: string
  description: string
}

export const CATEGORIES: Category[] = [
  {
    slug: 'worker',
    code: 'HR/W',
    title: 'WORKER',
    description: 'Industrial garments, labor units, identity fragments of service.',
    unitCount: 412,
    access: 'AUTHORIZED',
  },
  {
    slug: 'our2f',
    code: 'HR/O2F',
    title: 'OUR2F',
    description: 'Resistance clothing, dual identity system, unauthorized formation.',
    unitCount: 88,
    access: 'CLASSIFIED',
  },
  {
    slug: 'arena',
    code: 'HR/AR',
    title: 'ARENA',
    description: 'Combat and survival garments, sand-class hostile environment.',
    unitCount: 173,
    access: 'AUTHORIZED',
  },
  {
    slug: 'arktic-theatrum',
    code: 'HR/AT',
    title: 'ARKTIC THEATRUM',
    description: 'Cold biome survival fashion, underice archive.',
    unitCount: 64,
    access: 'CLASSIFIED',
  },
  {
    slug: 'elite',
    code: 'HR/E',
    title: 'ELITE',
    description: 'Luxury controlled identity wear, upper classification.',
    unitCount: 29,
    access: 'RESTRICTED',
  },
  {
    slug: 'authority',
    code: 'HR/A',
    title: 'AUTHORITY',
    description: 'Enforcement garments, issued identity wear for observers.',
    unitCount: 51,
    access: 'RESTRICTED',
  },
  {
    slug: 'seed',
    code: 'HR/S',
    title: 'SEED',
    description: 'Origin archive, early-stage identity files.',
    unitCount: 7,
    access: 'SEALED',
  },
  {
    slug: 'shh',
    code: 'HR/SHH',
    title: 'SHH...',
    description: 'Private restricted layer, access not publicly confirmed.',
    unitCount: 0,
    access: 'UNKNOWN',
  },
  {
    slug: 'useless',
    code: 'HR/U',
    title: 'USELESS',
    description: 'Discarded identity fragments, decommissioned garment units.',
    unitCount: 240,
    access: 'DELETED',
  },
  {
    slug: 'forgotten',
    code: 'HR/FG',
    title: 'FORGOTTEN',
    description: 'Lost files and memory residue.',
    unitCount: 116,
    access: 'UNKNOWN',
  },
  {
    slug: 'relic',
    code: 'HR/RL',
    title: 'RELIC',
    description: 'Eternal objects and archived remains.',
    unitCount: 12,
    access: 'SEALED',
  },
  {
    slug: 'underclass',
    code: 'HR/UC',
    title: 'UNDERCLASS',
    description: 'Below registry, unstable identification layer.',
    unitCount: 999,
    access: 'CLASSIFIED',
  },
]

export const ITEMS: ArchiveItem[] = [
  {
    id: 'hr-w-000-001',
    hrId: 'HR/W/000_001',
    title: 'AUTHORIZED SUBJECT TEE',
    categorySlug: 'worker',
    categoryTitle: 'WORKER',
    status: 'AUTHORIZED',
    price: '€90.00',
    image: '/subject-redacted.png',
    description:
      'Service-class upper garment. Issued to registered labor units during the third intake cycle. Cotton weave, reinforced collar, stamped subject barcode at left hem. Recovered in operational condition. Approved for public distribution under observation.',
  },
  {
    id: 'hr-w-000-002',
    hrId: 'HR/W/000_002',
    title: 'WORKER UNIT HOODIE',
    categorySlug: 'worker',
    categoryTitle: 'WORKER',
    status: 'AUTHORIZED',
    price: '€160.00',
    image: '/subject-redacted.png',
    description:
      'Heavy fleece labor shell. Hood lining contains residual identity thread. Worn at industrial perimeter stations. Two units exhibit thermal scarring consistent with extended service. Cleared for archive release.',
  },
  {
    id: 'hr-w-000-003',
    hrId: 'HR/W/000_003',
    title: 'LABOR INDEX TROUSER',
    categorySlug: 'worker',
    categoryTitle: 'WORKER',
    status: 'CLASSIFIED',
    price: '€140.00',
    image: '/subject-redacted.png',
    description:
      'Lower garment with embedded ration ledger pocket. Fabric memory indicates prolonged kneeling posture. Subject of origin unconfirmed. Access elevated pending review.',
  },
  {
    id: 'hr-o2f-000-001',
    hrId: 'HR/O2F/000_001',
    title: 'OUR2F RESISTANCE GARMENT',
    categorySlug: 'our2f',
    categoryTitle: 'OUR2F',
    status: 'CLASSIFIED',
    price: '€220.00',
    image: '/subject-redacted.png',
    description:
      'Dual-face outerwear. Inverts to conceal formation insignia. Linked to unauthorized assembly events. Possession outside the archive is not acknowledged. Handle as sensitive material.',
  },
  {
    id: 'hr-o2f-000-002',
    hrId: 'HR/O2F/000_002',
    title: 'SECOND-FACE MASK SHELL',
    categorySlug: 'our2f',
    categoryTitle: 'OUR2F',
    status: 'UNKNOWN',
    price: '€110.00',
    image: '/subject-redacted.png',
    description:
      'Soft facial covering. Removes biometric continuity. Recovered without subject. No registry match. Retained for pattern analysis.',
  },
  {
    id: 'hr-ar-000-001',
    hrId: 'HR/AR/000_001',
    title: 'ARENA SURVIVAL UNIT',
    categorySlug: 'arena',
    categoryTitle: 'ARENA',
    status: 'AUTHORIZED',
    price: '€280.00',
    image: '/subject-redacted.png',
    description:
      'Sand-class full kit. Abrasion plating across shoulders and shins. Hydration channels sealed. Used in hostile-environment exhibition rounds. Survival duration of prior wearer: undocumented.',
  },
  {
    id: 'hr-ar-000-002',
    hrId: 'HR/AR/000_002',
    title: 'DUST PROTOCOL WRAP',
    categorySlug: 'arena',
    categoryTitle: 'ARENA',
    status: 'AUTHORIZED',
    price: '€95.00',
    image: '/subject-redacted.png',
    description:
      'Head and respiratory wrap for particulate climates. Filter membrane partially spent. Carries arena entry token in sealed pocket. Cleared for release.',
  },
  {
    id: 'hr-at-000-001',
    hrId: 'HR/AT/000_001',
    title: 'ARKTIC THEATRUM COLD FILE',
    categorySlug: 'arktic-theatrum',
    categoryTitle: 'ARKTIC THEATRUM',
    status: 'CLASSIFIED',
    price: '€340.00',
    image: '/subject-redacted.png',
    description:
      'Underice survival coat. Internal cavity stores recovered memory cells. Recovered from the frozen theatrum tier. Thermal signature still faintly active on intake. Access restricted.',
  },
  {
    id: 'hr-e-000-001',
    hrId: 'HR/E/000_001',
    title: 'ELITE MEMORY WEAR',
    categorySlug: 'elite',
    categoryTitle: 'ELITE',
    status: 'RESTRICTED',
    price: '€690.00',
    image: '/subject-redacted.png',
    description:
      'Upper-classification garment woven with controlled recollection thread. Wearer identity is curated, not inherited. Distribution limited to confirmed observers. Do not reproduce.',
  },
  {
    id: 'hr-a-000-001',
    hrId: 'HR/A/000_001',
    title: 'AUTHORITY OBSERVATION JACKET',
    categorySlug: 'authority',
    categoryTitle: 'AUTHORITY',
    status: 'RESTRICTED',
    price: '€520.00',
    image: '/subject-redacted.png',
    description:
      'Issued enforcement outerwear. Collar houses passive observation array. Garment records ambient compliance. Worn only by ranked observers. Release requires authority clearance.',
  },
  {
    id: 'hr-s-000-001',
    hrId: 'HR/S/000_001',
    title: 'SEED ARCHIVE OBJECT',
    categorySlug: 'seed',
    categoryTitle: 'SEED',
    status: 'SEALED',
    price: '€000.00',
    image: '/subject-redacted.png',
    description:
      'Origin-tier identity object. Earliest recorded garment fragment in the reservoir. Material predates standard registry. Sealed. Viewing only.',
  },
  {
    id: 'hr-shh-000-001',
    hrId: 'HR/SHH/000_001',
    title: 'SHH... PRIVATE FILE',
    categorySlug: 'shh',
    categoryTitle: 'SHH...',
    status: 'UNKNOWN',
    price: '€???.??',
    image: '/subject-redacted.png',
    description:
      'This file is not publicly confirmed to exist. If you can read this record, your access level has been logged. No further detail will be rendered.',
  },
  {
    id: 'hr-u-000-001',
    hrId: 'HR/U/000_001',
    title: 'USELESS DECOMMISSIONED UNIT',
    categorySlug: 'useless',
    categoryTitle: 'USELESS',
    status: 'DELETED',
    price: '€10.00',
    image: '/subject-redacted.png',
    description:
      'Decommissioned garment fragment. Identity value expired. Retained for material reclamation only. Marked for deletion. Acquisition is not recommended.',
  },
  {
    id: 'hr-fg-000-001',
    hrId: 'HR/FG/000_001',
    title: 'RESIDUE MEMORY COAT',
    categorySlug: 'forgotten',
    categoryTitle: 'FORGOTTEN',
    status: 'UNKNOWN',
    price: '€75.00',
    image: '/subject-redacted.png',
    description:
      'Recovered from the lost tier. Subject name has decayed beyond recovery. Faint memory residue persists in the lining. Origin: forgotten.',
  },
  {
    id: 'hr-rl-000-001',
    hrId: 'HR/RL/000_001',
    title: 'ETERNAL RELIC SHROUD',
    categorySlug: 'relic',
    categoryTitle: 'RELIC',
    status: 'SEALED',
    price: '€1,200.00',
    image: '/subject-redacted.png',
    description:
      'Archived remains, classified eternal. Material does not degrade under standard conditions. One of twelve. Sealed under permanent observation.',
  },
  {
    id: 'hr-uc-000-001',
    hrId: 'HR/UC/000_001',
    title: 'UNDERCLASS UNSTABLE SHELL',
    categorySlug: 'underclass',
    categoryTitle: 'UNDERCLASS',
    status: 'CLASSIFIED',
    price: '€45.00',
    image: '/subject-redacted.png',
    description:
      'Below-registry garment. Identification layer is unstable and may reassign on contact. Wearer status cannot be guaranteed. Proceed at own classification risk.',
  },
]

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug)
}

export function getItemsByCategory(slug: string): ArchiveItem[] {
  return ITEMS.filter((i) => i.categorySlug === slug)
}

export function getItem(id: string): ArchiveItem | undefined {
  return ITEMS.find((i) => i.id === id)
}

export const STATUS_STYLES: Record<AccessStatus, string> = {
  AUTHORIZED: 'text-terminal border-border',
  CLASSIFIED: 'text-warning border-warning/50',
  UNKNOWN: 'text-muted-foreground border-border',
  DELETED: 'text-warning/70 border-warning/30 line-through',
  RESTRICTED: 'text-warning border-warning/50',
  SEALED: 'text-terminal/80 border-border',
}
