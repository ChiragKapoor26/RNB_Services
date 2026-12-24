import type { CountryCode, ServiceSlug } from '../../shared/constants'

export type { CountryCode, ServiceSlug }

export type Accent = 'blue' | 'orange' | 'amber' | 'green'

/** Keys map to lucide icons in src/components/ui/Icon.tsx */
export type IconName =
  | 'hardhat'
  | 'briefcase'
  | 'heart-pulse'
  | 'hammer'
  | 'party'
  | 'building'
  | 'wrench'
  | 'utensils'
  | 'car'
  | 'motorbike'
  | 'key'
  | 'taxi'
  | 'basket'
  | 'user'
  | 'cart'
  | 'parcel'
  | 'truck'
  | 'ship'
  | 'plane'
  | 'flower'
  | 'leaf'
  | 'scissors'
  | 'map-pin'
  | 'shield'
  | 'coins'
  | 'zap'
  | 'handshake'
  | 'download'
  | 'search'

/** A price + place label for ONE country. Price is in that country's currency. */
export interface Offer {
  price: number
  /** e.g. "per 50kg bag", "per night", "per month" */
  unit?: string
  /** Short location label shown beside the price, e.g. "Ghana" */
  place: string
}

export interface ServiceItem {
  /** Also the image file name: /images/<slug>/<id>.webp */
  id: string
  title: string
  description: string
  tag: string
  /** Placeholder icon when there is no photo and the service's own icon would not suit this item */
  icon?: IconName
  offers: Partial<Record<CountryCode, Offer>>
  /** Short factual chips: beds/baths, year/mileage, lease term... */
  details?: string[]
  /** Generic, non-personal vendor descriptor for food/sample vendors */
  vendor?: string
  /** CSS object-position for this item's photo, so both the 4:3 card and the square phone thumbnail keep the subject in frame (e.g. '50% 15%') */
  imageFocus?: string
}

export interface HowStep {
  title: string
  text: string
}

export interface ProviderInfo {
  name: string
  tagline: string
  route: string
  /** Numbers as displayed; they are North American, so links prefix +1 */
  phone: string
  whatsapp: string
  email: string
}

export interface Service {
  slug: ServiceSlug
  title: string
  /** Short label for nav + chips */
  shortTitle: string
  /** One line for overview cards */
  summary: string
  accent: Accent
  icon: IconName
  /** CSS object-position for this service's photo, so crops keep the subject (e.g. '25% 40%') */
  imageFocus?: string
  intro: [string, string]
  steps: [HowStep, HowStep, HowStep]
  feeNote: string
  /** Replaces the default line under the listings heading */
  itemsSubtitle?: string
  /** Optional safety/disclaimer callout shown on the page */
  notice?: { title: string; text: string }
  /** Sub-brands (Rides & Parcels) or freight types (Shipping & Logistics) */
  subServices?: { name: string; description: string; icon: IconName }[]
  /** Heading above `subServices` */
  subServicesTitle?: string
  /** A named partner business, with its own published contact details (supplied by the client) */
  provider?: ProviderInfo
  /** Which app logo to feature on this service page - also used as its cover tile on the Home cards */
  featuredApp?: 'runner' | 'seller' | 'user'
  /** Wide promo artwork shown uncropped under the intro. It carries its own text, so `alt` must repeat it. */
  banner?: { src: string; alt: string; width: number; height: number }
  /** Sample listings - empty for a service run by a named `provider` (we never invent a real business's prices) */
  items: ServiceItem[]
}

export interface AppInfo {
  id: 'user' | 'seller' | 'runner'
  name: string
  audience: string
  description: string
  logo: string
  logoSmall: string
  accent: Accent
  /** Store links - leave empty until the apps are published ("Coming soon") */
  stores: { ios: string; android: string }
  screenTitle: string
  screenLines: string[]
}

export interface OfficeLocation {
  id: CountryCode
  country: string
  label: string
  address: string
  phone: string
  hours: string
  lat: number
  lng: number
  /** Google Maps share link for the office; without it, map links are built from the coordinates / country */
  mapUrl?: string
  /** True until the client supplies the real address */
  isPlaceholder: boolean
}

export interface FaqItem {
  q: string
  a: string
}
