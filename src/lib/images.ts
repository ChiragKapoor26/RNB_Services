import { apps } from '@/data/apps'
import manifestJson from '@/data/imageManifest.json'
import type { Service } from '@/data/types'

/**
 * Photos are optional. `npm run photos` converts files from /_assets/photos/<slug>/ into
 * /public/images/<slug>/*.webp and writes src/data/imageManifest.json. Anything not in the
 * manifest renders a clean branded placeholder (see IMAGE_TODO.md).
 */
type Manifest = Record<string, { hero?: string; items?: Record<string, string> }>
const manifest = manifestJson as unknown as Manifest

/** `srcSet` lets big placements (the page hero) fetch the 1000px file while small cards keep the 480px one. */
export interface ServiceLogo {
  src: string
  srcSet: string
  alt: string
}

export function getServiceImage(slug: string, itemId?: string): string | null {
  const entry = manifest[slug]
  if (!entry) return null
  const file = itemId ? entry.items?.[itemId] : entry.hero
  return file ? `/images/${slug}/${file}` : null
}

/**
 * Services built around one of the R&B apps (`featuredApp`) show that app's logo as their cover
 * tile instead of the generic icon placeholder. Returns undefined for every other service.
 */
export function getServiceLogo(service: Pick<Service, 'featuredApp'>): ServiceLogo | undefined {
  const app = service.featuredApp ? apps.find((a) => a.id === service.featuredApp) : undefined
  if (!app) return undefined
  return { src: app.logoSmall, srcSet: `${app.logoSmall} 480w, ${app.logo} 1000w`, alt: `${app.name} logo` }
}
