import type { ServiceSlug } from './types'

/** Copy for the Home page and shared section headings. Components must not hardcode copy. */
export const home = {
  hero: {
    eyebrow: 'Afienya  ·  Edmonton',
    // The headline is set on three lines; `emphasis` lines are shown in italic brand blue.
    titleParts: [
      { text: 'Everything you need', emphasis: false },
      { text: 'Booked and Delivered', emphasis: true },
      { text: 'in one App', emphasis: false },
    ],
    subtitle:
      'Supplies, professionals, repairs, food, cars, rentals and rides - from trusted local providers, with no booking fee.',
    primaryCta: 'Explore services',
    secondaryCta: 'Chat with RNB Bot',
    scrollHint: 'Scroll to explore',
    fallbackAlt: 'The R&B User, Seller and Runner app logos',
  },

  how: {
    eyebrow: 'How it works',
    title: 'From “I need…” to “sorted” in three steps.',
    steps: [
      {
        title: 'Tell us what you need',
        text: 'Browse the services or chat with RNB Bot. Share what you are looking for and where you are.',
      },
      {
        title: 'We connect you',
        text: 'We introduce you to a trusted local provider who can help - a supplier, a professional, a driver or a chef.',
      },
      {
        title: 'Agree & get it done',
        text: "You agree the details and price directly with the provider, and R&B charges you no booking fee. That's it.",
      },
    ],
  },

  services: {
    eyebrow: 'Services',
    title: 'Eleven ways we make life easier.',
    subtitle: 'Pick a service to see how it works and browse sample listings.',
  },

  spotlight: {
    eyebrow: 'Featured',
    title: 'In the spotlight',
    subtitle: 'A few of the things people connect with R&B for.',
    cta: 'Explore this service',
    pause: 'Pause',
    play: 'Play',
    pauseLabel: 'Pause the sliding animation',
    playLabel: 'Resume the sliding animation',
    slugs: [
      'building-supplies',
      'fixit-now',
      'good-to-eat',
      'buy-any-car',
      'property-booking',
      'rides-and-parcels',
    ] as ServiceSlug[],
  },

  phones: {
    eyebrow: 'The apps',
    title: 'Three apps. One family.',
    subtitle: 'Scroll to meet the R&B User, Seller and Runner apps.',
  },

  apps: {
    eyebrow: 'Get the apps',
    title: 'Built for everyone in the marketplace.',
    subtitle: 'Whether you need a service, sell one or drive for us, there is an R&B app for you.',
    comingSoon: 'Coming soon',
    apple: 'App Store',
    google: 'Google Play',
  },

  map: {
    eyebrow: 'Where we operate',
    title: 'Local in Afienya. Local in Edmonton.',
    subtitle: 'Switch countries to see where to find us.',
    directions: 'Get directions',
    openInMaps: 'Open in Google Maps',
    placeholderNote: 'Exact address, phone and hours coming soon.',
    loading: 'Loading map…',
    staticLabel: 'Find us on the map',
    fallbackNote: 'Interactive map unavailable - add a Google Maps key to enable it.',
  },

  why: {
    eyebrow: 'Why R&B',
    title: 'Simple, honest and local.',
    subtitle: 'We are a connector - which means you get the right provider and a price you agree directly.',
    pillars: [
      {
        icon: 'handshake',
        title: 'We connect, you decide',
        text: 'R&B introduces you to local providers. You choose, and agree price and details directly with them.',
      },
      {
        icon: 'coins',
        title: 'No booking fee',
        text: 'You pay R&B nothing to book. We earn from sellers, drivers and service providers instead.',
        // the "How R&B earns" box covers this right below it - skipped on phones to keep the page short
        desktopOnly: true,
      },
      {
        icon: 'shield',
        title: 'Trust, built in',
        text: 'We encourage checking credentials and agreeing details in writing - and we are here if you need a hand.',
      },
      {
        icon: 'map-pin',
        title: 'Truly local',
        text: 'Real providers in Afienya, Ghana and Edmonton, Canada.',
      },
    ] as { icon: 'handshake' | 'coins' | 'shield' | 'map-pin'; title: string; text: string; desktopOnly?: boolean }[],
    feeBox: {
      title: 'How R&B earns',
      lines: [
        'You pay no booking fee.',
        'Sellers and drivers pay R&B a commission.',
        'Other service providers, such as repair workers and artisans, pay a connection fee.',
        "The provider's own price is agreed directly with you.",
      ],
    },
  },

  stats: {
    items: [
      { value: 11, suffix: '', label: 'Service categories' },
      { value: 2, suffix: '', label: 'Countries' },
      { value: 2, suffix: '', label: 'Launch cities' },
      { value: 3, suffix: '', label: 'Apps in the R&B family' },
    ],
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Your Questions, Answered',
  },

  cta: {
    title: 'Ready when you are.',
    text: 'Tell us what you need and we will connect you with a trusted local provider.',
    primary: 'Send an enquiry',
    secondary: 'Ask RNB Bot',
  },
}
