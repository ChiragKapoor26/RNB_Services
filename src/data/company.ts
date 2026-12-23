import type { CountryCode } from './types'

/**
 * Company facts. Single source of truth for the site AND the RNB Bot's system prompt
 * (server/src/rnbBotPrompt.ts imports this file) - keep it free of Vite-only imports.
 *
 * TODO(client): fill in the empty contact fields below. Empty values are hidden in the UI.
 */
export const company = {
  name: 'R&B Services Online',
  shortName: 'R&B Services',
  domain: 'rnbservices.online',
  url: 'https://rnbservices.online',
  tagline: 'All in one app',
  description:
    'R&B Services connects everyday people in Ghana and Canada with trusted local providers - supplies, professionals, repairs, food, cars, rentals and rides - with no booking fee for customers.',

  /** How R&B makes money (client-confirmed) - used by the bot; keep the site copy in line with it */
  feeConcept:
    "R&B is a connector, not the provider. Booking is free for customers. Sellers and drivers pay R&B a commission, and other service providers, such as repair workers and artisans, pay a connection fee to sell their services on the platform. The provider's own price is agreed directly with you.",

  /** The ONLY places services are offered (client-confirmed) */
  countries: ['Ghana', 'Canada'] as const,

  // TODO(client): supply real contact details
  contact: {
    email: '', // e.g. hello@rnbservices.online
    phone: '', // e.g. +233 ...
    whatsapp: '233552029005', // Ghana WhatsApp. International format, digits only (no +, no 00)
  },

  social: {
    facebook: '',
    instagram: '',
    x: '',
    linkedin: '',
  },
} as const

export const countryMeta: Record<
  CountryCode,
  { label: string; currencySymbol: string; currencyCode: string; adjective: string }
> = {
  ghana: { label: 'Ghana', currencySymbol: 'GH₵', currencyCode: 'GHS', adjective: 'Ghanaian' },
  canada: { label: 'Canada', currencySymbol: 'CA$', currencyCode: 'CAD', adjective: 'Canadian' },
}

/** "Your country" on the enquiry form (Nigeria is offered for shipping enquiries only) */
export const enquiryCountryLabels: Record<CountryCode | 'nigeria', string> = {
  ghana: countryMeta.ghana.label,
  canada: countryMeta.canada.label,
  nigeria: 'Nigeria',
}
