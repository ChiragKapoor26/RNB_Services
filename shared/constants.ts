/**
 * Constants shared by the React app, the data files and the Express server.
 * Keep this file dependency-free (no Vite-only imports).
 */

export const SERVICE_SLUGS = [
  'building-supplies',
  'professional-services',
  'health-wellness',
  'artisan-carpenter',
  'events',
  'property-booking',
  'fixit-now',
  'good-to-eat',
  'good-to-eat-deals',
  'buy-any-car',
  'rent-and-lease',
  'rides-and-parcels',
  'shipping-logistics',
] as const

export type ServiceSlug = (typeof SERVICE_SLUGS)[number]

export const COUNTRY_CODES = ['ghana', 'canada'] as const
export type CountryCode = (typeof COUNTRY_CODES)[number]

/** The one service whose senders can also be in Nigeria. Nigeria is NOT a site-wide country (no prices, offices or toggle). */
export const SHIPPING_SERVICE: ServiceSlug = 'shipping-logistics'
export const ENQUIRY_COUNTRY_CODES = [...COUNTRY_CODES, 'nigeria'] as const
export type EnquiryCountryCode = (typeof ENQUIRY_COUNTRY_CODES)[number]

export const CHAT_MAX_CHARS = 500
export const CHAT_MAX_MESSAGES = 20
