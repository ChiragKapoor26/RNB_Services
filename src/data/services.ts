import type { Offer, Service, ServiceSlug } from './types'

/**
 * The 13 R&B services. Most have 6 items; Events, Rent & Lease and Artisan have 7, and those run by a named `provider` have none.
 *
 * - All items are SAMPLE / illustrative listings - prices are indicative "from" prices
 *   in local currency (GH₵ for Ghana, CA$ for Canada). The provider's own price is
 *   always agreed directly with the customer.
 * - No real people, phone numbers or reviews are invented here. Vendors are described
 *   generically (e.g. "Home-chef kitchen").
 * - Item `id` doubles as the image file name: /images/<slug>/<id>.webp  (hero: hero.webp)
 * - Services are offered ONLY in Ghana and Canada.
 */

const gh = (price: number, place: string, unit?: string): Offer => ({ price, place, unit })
const ca = (price: number, place: string, unit?: string): Offer => ({ price, place, unit })

const STANDARD_FEE =
  "R&B charges you nothing to book. The provider's own price is agreed directly."

export const services: Service[] = [
  // ---------------------------------------------------------------- 1
  {
    slug: 'building-supplies',
    title: 'Building Supplies & Home Hardware',
    shortTitle: 'Building Supplies',
    summary: 'Cement, roofing, tools, paint and fittings from suppliers near your site.',
    accent: 'amber',
    icon: 'hardhat',
    imageFocus: '68% 0%', // 16:9 site photo: both workers sit at ~55-82% across with hard hats at the very top, so bias right and never trim the top
    intro: [
      'Building or renovating should not mean driving across town comparing prices. R&B connects you with trusted local suppliers of cement, roofing, tools, paint, plumbing and electrical materials in Ghana and Canada.',
      'Tell us what you need and where your site is. We introduce you to nearby suppliers so you can confirm stock, price and delivery directly with them.',
    ],
    steps: [
      { title: 'Tell us what you need', text: 'Choose an item or describe your materials list and delivery location.' },
      { title: 'Get connected', text: 'We introduce you to a nearby supplier who has your items.' },
      { title: 'Agree & receive', text: 'Confirm price and delivery with the supplier - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    items: [
      {
        id: 'cement-50kg',
        title: 'Cement (50kg bag)',
        description: 'Portland cement for foundations, blocks and plastering. Bulk and pallet orders welcome.',
        tag: 'Materials',
        offers: { ghana: gh(95, 'Ghana', 'per bag'), canada: ca(19, 'Canada', 'per bag') },
        details: ['50kg bag', 'Bulk pricing on request'],
        imageFocus: '50% 30%', // tall photo: keeps the "Empire Cement" title banner + crest in the wide card (and the full label in the square phone thumbnail)
      },
      {
        id: 'roofing-sheets',
        title: 'Roofing sheets',
        description: 'Long-span aluminium and galvanised roofing sheets in several gauges and colours.',
        tag: 'Roofing',
        offers: { ghana: gh(210, 'Ghana', 'per sheet'), canada: ca(48, 'Canada', 'per sheet') },
        details: ['Multiple gauges', 'Cut-to-length available'],
      },
      {
        id: 'power-drill-set',
        title: 'Power drill set',
        description: 'Cordless drill with batteries, charger and a starter bit set in a carry case.',
        tag: 'Tools',
        offers: { ghana: gh(560, 'Ghana'), canada: ca(99, 'Canada') },
        details: ['Cordless', 'Bit set included'],
      },
      {
        id: 'paint-20l',
        title: 'Paint (20L)',
        description: 'Premium emulsion paint for interior and exterior walls, with a wide colour range.',
        tag: 'Paint',
        offers: { ghana: gh(780, 'Ghana', 'per 20L'), canada: ca(159, 'Canada', 'per 20L') },
        details: ['Interior / exterior', 'Colour matching'],
      },
      {
        id: 'plumbing-fittings',
        title: 'Plumbing pipes & fittings',
        description: 'PVC and PPR pipes, elbows, valves and fittings for new builds and repairs.',
        tag: 'Plumbing',
        offers: { ghana: gh(180, 'Ghana', 'starter kit'), canada: ca(54, 'Canada', 'starter kit') },
        details: ['PVC & PPR', 'Fittings kit'],
      },
      {
        id: 'electrical-wiring-kit',
        title: 'Electrical wiring kit',
        description: 'Cable, switches, sockets and breakers sized for a room or small-home installation.',
        tag: 'Electrical',
        offers: { ghana: gh(420, 'Ghana', 'per kit'), canada: ca(110, 'Canada', 'per kit') },
        details: ['Certified components', 'Installer referral available'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2
  {
    slug: 'professional-services',
    title: 'Professional Services',
    shortTitle: 'Professional Services',
    summary: 'Accountants, legal help, IT support, architects and documentation specialists.',
    accent: 'blue',
    icon: 'briefcase',
    intro: [
      'Whether you are starting a business, filing taxes or planning a build, the right professional saves time and money. R&B connects you with independent professionals in Ghana and Canada.',
      'Describe what you need and we will introduce you to a provider who handles it. You agree scope and fees directly - we simply make the introduction.',
    ],
    steps: [
      { title: 'Describe your need', text: 'Pick a service and tell us a little about your situation and timeline.' },
      { title: 'Meet your professional', text: 'We connect you with a suitable provider for an initial conversation.' },
      { title: 'Agree scope & price', text: 'Confirm what is included with the provider - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    notice: {
      title: 'General information only',
      text: 'R&B connects you with independent professionals and does not provide legal, tax or immigration advice itself. Please confirm each provider’s registration or licence before engaging them.',
    },
    items: [
      {
        id: 'accountant-tax',
        title: 'Accountant & tax filing',
        description: 'Bookkeeping, annual returns and tax filing for individuals and small businesses.',
        tag: 'Finance',
        offers: { ghana: gh(450, 'Ghana', 'per filing'), canada: ca(129, 'Canada', 'per filing') },
        details: ['Individuals & SMEs', 'Annual returns'],
        imageFocus: '70% 50%', // the advisor's face + the document he is holding (the client's blurred head is at the left)
      },
      {
        id: 'legal-consultation',
        title: 'Legal consultation',
        description: 'A first conversation with an independent legal professional about contracts, property or disputes.',
        tag: 'Legal',
        offers: { ghana: gh(380, 'Ghana', 'per 30 min'), canada: ca(150, 'Canada', 'per 30 min') },
        details: ['Initial consultation', 'In person or online'],
        imageFocus: '15% 50%', // keeps the gavel + scales (at the left of this photo) in the square phone thumbnail
      },
      {
        id: 'web-it-support',
        title: 'Web & IT support',
        description: 'Websites, email setup, Wi-Fi, devices and day-to-day IT help for homes and small offices.',
        tag: 'Technology',
        offers: { ghana: gh(260, 'Ghana', 'per hour'), canada: ca(75, 'Canada', 'per hour') },
        details: ['Remote or on-site', 'Home & small office'],
      },
      {
        id: 'business-registration',
        title: 'Business registration consultant',
        description: 'Guidance through registering a company or sole proprietorship and getting tax-ready.',
        tag: 'Business',
        offers: { ghana: gh(950, 'Ghana', 'package'), canada: ca(320, 'Canada', 'package') },
        details: ['Registration paperwork', 'Tax set-up guidance'],
        imageFocus: '65% 50%', // both faces stay in frame in the square phone thumbnail
      },
      {
        id: 'architect-drafting',
        title: 'Architect & drafting',
        description: 'House plans, permit drawings and renovation layouts from experienced drafters and architects.',
        tag: 'Design',
        offers: { ghana: gh(1800, 'Ghana', 'per drawing set'), canada: ca(480, 'Canada', 'per drawing set') },
        details: ['Permit drawings', 'Renovation layouts'],
      },
      {
        id: 'immigration-documentation',
        title: 'Immigration & documentation help',
        description: 'Help organising forms, supporting documents and applications with a qualified consultant.',
        tag: 'Documents',
        offers: { ghana: gh(520, 'Ghana', 'per consultation'), canada: ca(210, 'Canada', 'per consultation') },
        details: ['Document checklists', 'Application support'],
      },
    ],
  },

  // ---------------------------------------------------------------- 3
  {
    slug: 'health-wellness',
    title: 'Health & Wellness',
    shortTitle: 'Health & Wellness',
    summary: 'Consultations, physiotherapy, massage, nutrition, counselling and home nursing.',
    accent: 'green',
    icon: 'heart-pulse',
    imageFocus: '50% 30%',
    intro: [
      'Looking after your health should be simple. R&B connects you with licensed independent practitioners in Ghana and Canada - from telehealth consultations to physiotherapy and home nursing.',
      'Choose a service and tell us when and where. We introduce you to a practitioner and you agree the appointment and fee directly with them.',
    ],
    steps: [
      { title: 'Choose a service', text: 'Pick the care you are looking for and your preferred time and place.' },
      { title: 'Get introduced', text: 'We connect you with an independent, registered practitioner near you.' },
      { title: 'Confirm your appointment', text: 'Agree the visit and price with the practitioner - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    notice: {
      title: 'Not medical advice',
      text: 'The information on this site is not medical advice. In an emergency, call your local emergency number immediately (112 or 999 in Ghana, 911 in Canada).',
    },
    items: [
      {
        id: 'home-nursing',
        title: 'Home nursing care',
        description: 'Qualified nurses for wound care, post-operative support and elder care at home.',
        tag: 'Home care',
        offers: { ghana: gh(480, 'Ghana', 'per visit'), canada: ca(90, 'Canada', 'per hour') },
        details: ['Qualified nurses', 'Visit or longer shifts'],
        imageFocus: '45% 40%',
      },
      {
        id: 'gp-telehealth',
        title: 'GP / telehealth consultation',
        description: 'A video or phone consultation with a registered general practitioner for everyday concerns.',
        tag: 'Consultation',
        offers: { ghana: gh(220, 'Ghana', 'per consult'), canada: ca(65, 'Canada', 'per consult') },
        details: ['Video or phone', 'Registered GPs'],
        imageFocus: '47% 50%',
      },
      {
        id: 'physiotherapy',
        title: 'Physiotherapy',
        description: 'Assessment and treatment for injuries, back pain and recovery after surgery.',
        tag: 'Rehab',
        offers: { ghana: gh(320, 'Ghana', 'per session'), canada: ca(110, 'Canada', 'per session') },
        details: ['Clinic or home visit', 'Injury & recovery'],
        imageFocus: '50% 15%', // tall photo: keep the therapist's face + the leg stretch in a landscape card
      },
      {
        id: 'nutrition-coaching',
        title: 'Nutrition coaching',
        description: 'Practical eating plans built around your goals, budget and the foods you love.',
        tag: 'Nutrition',
        offers: { ghana: gh(290, 'Ghana', 'per session'), canada: ca(95, 'Canada', 'per session') },
        details: ['Personalised plan', 'Online or in person'],
        imageFocus: '85% 50%',
      },
      {
        id: 'mental-wellness-counselling',
        title: 'Mental-wellness counselling',
        description: 'Confidential, supportive conversations with a trained counsellor.',
        tag: 'Counselling',
        offers: { ghana: gh(350, 'Ghana', 'per session'), canada: ca(135, 'Canada', 'per session') },
        details: ['Confidential', 'Online or in person'],
        imageFocus: '40% 40%',
      },
      {
        id: 'massage-therapy',
        title: 'Massage therapy',
        description: 'Relaxation and therapeutic massage from qualified therapists, in clinic or at home.',
        tag: 'Wellness',
        offers: { ghana: gh(260, 'Ghana', 'per hour'), canada: ca(98, 'Canada', 'per hour') },
        details: ['60-minute sessions', 'Clinic or mobile'],
        imageFocus: '12% 50%',
      },
    ],
  },

  // ---------------------------------------------------------------- 4
  {
    slug: 'artisan-carpenter',
    title: 'Artisan & Carpenter',
    shortTitle: 'Artisan & Carpenter',
    summary: 'Skilled carpenters, tilers, painters, welders and barbers near you.',
    accent: 'orange',
    icon: 'hammer',
    imageFocus: '25% 40%',
    intro: [
      'Good craftsmanship is built on trust. R&B connects you with skilled carpenters, fitters, tilers, painters, welders and barbers in Ghana and Canada who take pride in their work.',
      'Share your measurements, photos or ideas and we introduce you to an artisan near you. You agree the design, timeline and price directly.',
    ],
    steps: [
      { title: 'Share your project', text: 'Tell us what you want built or fitted, with sizes or photos if you have them.' },
      { title: 'Meet your artisan', text: 'We connect you with a skilled local craftsperson for a quote.' },
      { title: 'Agree & build', text: 'Confirm design, timeline and price with the artisan - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    items: [
      {
        id: 'custom-furniture',
        title: 'Custom furniture',
        description: 'Beds, wardrobes, dining sets and office desks made to your size and style.',
        tag: 'Carpentry',
        imageFocus: '66% 50%', // the carved figure + the chair, together, in both the wide card and the square thumbnail
        offers: { ghana: gh(2800, 'Ghana', 'per piece'), canada: ca(650, 'Canada', 'per piece') },
        details: ['Made to measure', 'Choice of timber & finish'],
      },
      {
        id: 'door-window-fitting',
        title: 'Door & window fitting',
        description: 'Supply and professional fitting of timber, aluminium and steel doors and windows.',
        tag: 'Fitting',
        imageFocus: '65% 40%', // him (face + the window handle) in the middle of the frame, window panes either side
        offers: { ghana: gh(650, 'Ghana', 'per opening'), canada: ca(190, 'Canada', 'per opening') },
        details: ['Supply & fit', 'Timber, aluminium, steel'],
      },
      {
        id: 'kitchen-cabinets',
        title: 'Kitchen cabinets',
        description: 'Fitted kitchen cabinets and worktops designed around your space and budget.',
        tag: 'Kitchens',
        imageFocus: '55% 50%', // the sink run + the built-in ovens (the hob at the far left is what the square thumbnail drops)
        offers: { ghana: gh(6500, 'Ghana', 'per kitchen'), canada: ca(2600, 'Canada', 'per kitchen') },
        details: ['Design & install', 'Worktops available'],
      },
      {
        id: 'tiling-flooring',
        title: 'Tiling & flooring',
        description: 'Floor and wall tiling, laminate and vinyl flooring with clean, level finishes.',
        tag: 'Finishing',
        imageFocus: '30% 50%', // the tiler at the left + the tiles he is levelling (the bucket at the far left is what the square thumbnail drops)
        offers: { ghana: gh(65, 'Ghana', 'per m²'), canada: ca(9, 'Canada', 'per sq ft') },
        details: ['Floors & walls', 'Labour or supply & fit'],
      },
      {
        id: 'painting-plastering',
        title: 'Painting & plastering',
        description: 'Interior and exterior painting and smooth plastering for homes and shops.',
        tag: 'Finishing',
        imageFocus: '57% 50%', // his smile (with the hard hat) + the roller and paint tray
        offers: { ghana: gh(38, 'Ghana', 'per m²'), canada: ca(3.5, 'Canada', 'per sq ft') },
        details: ['Interior & exterior', 'Surface preparation'],
      },
      {
        id: 'welding-metal-gates',
        title: 'Welding & metal gates',
        description: 'Gates, burglar-proofing, railings and custom steelwork fabricated and installed.',
        tag: 'Metalwork',
        imageFocus: '50% 30%', // tall photo: keeps the hard hat + goggles and the cutting torch in a landscape card (sparks are the part trimmed)
        offers: { ghana: gh(2400, 'Ghana', 'per gate'), canada: ca(850, 'Canada', 'per gate') },
        details: ['Gates & railings', 'Fabricate & install'],
      },
      {
        id: 'barbering',
        title: 'Barbering',
        description: 'Haircuts, shaves and beard trims from skilled barbers, at the shop or at your home.',
        tag: 'Grooming',
        icon: 'scissors',
        offers: { ghana: gh(40, 'Ghana', 'per cut'), canada: ca(30, 'Canada', 'per cut') },
        details: ['Haircuts & beard trims', 'Shop or home visit'],
      },
    ],
  },

  // ---------------------------------------------------------------- 5
  {
    slug: 'events',
    title: 'Event Decor & Event Planning',
    shortTitle: 'Events',
    summary: 'Weddings, funerals, decor, catering, photography and entertainment.',
    accent: 'amber',
    icon: 'party',
    imageFocus: '30% 15%', // keeps the stylist (with headroom above her hair) + the decorated table in frame in every crop
    intro: [
      'From traditional weddings and funerals to birthdays and corporate functions, R&B connects you with planners, decorators, caterers, photographers and entertainers for every occasion.',
      'Tell us the date, venue and style you have in mind. We introduce you to the right people and you agree the details directly with each one.',
    ],
    steps: [
      { title: 'Share your event', text: 'Tell us the date, venue, guest count and the feel you want.' },
      { title: 'Meet your team', text: 'We connect you with planners, decorators and vendors who fit your budget.' },
      { title: 'Agree the details', text: 'Confirm packages with each provider - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    items: [
      {
        id: 'wedding-planning',
        title: 'Wedding planning',
        description: 'Full or partial planning for traditional, white and destination weddings.',
        tag: 'Planning',
        offers: { ghana: gh(5500, 'Ghana', 'per event'), canada: ca(2100, 'Canada', 'per event') },
        details: ['Full or partial', 'Day-of coordination'],
        imageFocus: '50% 6%', // tall photo: keep both faces (with headroom) in a landscape card
      },
      {
        id: 'funeral-planning',
        title: 'Funeral planning',
        description: 'Planning and decor for funerals and memorials, including canopies, chairs, flowers and coordination on the day.',
        tag: 'Funeral',
        icon: 'flower',
        offers: { ghana: gh(4500, 'Ghana', 'per event'), canada: ca(1800, 'Canada', 'per event') },
        details: ['Decor & seating', 'Day-of coordination'],
        imageFocus: '55% 30%', // keeps the mourner's face and the white flowers in frame
      },
      {
        id: 'stage-backdrop-decor',
        title: 'Stage & backdrop decor',
        description: 'Stage design, draping and statement backdrops for ceremonies and receptions.',
        tag: 'Decor',
        offers: { ghana: gh(2600, 'Ghana', 'per event'), canada: ca(950, 'Canada', 'per event') },
        details: ['Stage & draping', 'Custom backdrops'],
      },
      {
        id: 'balloon-floral-decor',
        title: 'Balloon & floral decor',
        description: 'Balloon arches, centrepieces and fresh or faux floral arrangements.',
        tag: 'Decor',
        offers: { ghana: gh(1300, 'Ghana', 'per event'), canada: ca(420, 'Canada', 'per event') },
        details: ['Arches & centrepieces', 'Fresh or faux florals'],
      },
      {
        id: 'catering-coordination',
        title: 'Catering coordination',
        description: 'We help you shortlist caterers and menus that suit your guests and budget.',
        tag: 'Catering',
        offers: { ghana: gh(65, 'Ghana', 'per guest'), canada: ca(30, 'Canada', 'per guest') },
        details: ['Menu shortlisting', 'Local & continental dishes'],
      },
      {
        id: 'photography-video',
        title: 'Photography & video',
        description: 'Photographers and videographers to capture the moments that matter.',
        tag: 'Media',
        offers: { ghana: gh(2100, 'Ghana', 'per event'), canada: ca(780, 'Canada', 'per event') },
        details: ['Photo & film', 'Edited gallery'],
        imageFocus: '10% 50%', // the photographer is at the left of this photo
      },
      {
        id: 'sound-dj-mc',
        title: 'Sound, DJ & MC',
        description: 'Sound systems, DJs and MCs to keep the energy right from start to finish.',
        tag: 'Entertainment',
        offers: { ghana: gh(1600, 'Ghana', 'per event'), canada: ca(540, 'Canada', 'per event') },
        details: ['PA & lighting', 'DJ & MC'],
      },
    ],
  },

  // ---------------------------------------------------------------- 6
  {
    slug: 'property-booking',
    title: 'Property Booking',
    shortTitle: 'Property Booking',
    summary: 'Short-stay apartments, guest houses and serviced homes in Ghana and Canada.',
    accent: 'blue',
    icon: 'building',
    imageFocus: '50% 26%', // tall photo: keeps the roof (with a little sky) down to the doors in the wide crops
    intro: [
      'Need somewhere to stay for a night, a week or a month? R&B connects you directly with the landlords of short-stay homes and serviced properties in Ghana and Canada.',
      'We go straight to the landlord because some providers advertise properties that do not exist and cheat customers. Tell us your dates, guests and area, and you confirm availability, the rate and house rules with the landlord. View the property before you pay.',
    ],
    steps: [
      { title: 'Tell us your dates', text: 'Share your city, dates and number of guests.' },
      { title: 'Meet the landlord', text: 'We connect you directly with a landlord whose property fits.' },
      { title: 'Confirm your stay', text: 'View the property, then agree the rate and house rules with the landlord - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    notice: {
      title: 'Protect yourself from fraud',
      text: 'Never pay for a property you have not seen or verified. Ask for proof that the landlord owns it. The properties below are illustrative samples.',
    },
    items: [
      {
        id: 'afienya-serviced-apartment',
        title: 'Serviced 2-bed apartment',
        description: 'Bright serviced apartment with backup power, Wi-Fi and secure parking.',
        tag: 'Apartment',
        offers: { ghana: gh(750, 'Ghana', 'per night') },
        details: ['2 beds', '2 baths', 'Sleeps 4'],
        imageFocus: '30% 50%', // both beds + the lamp stay in the square phone thumbnail
      },
      {
        id: 'afienya-guest-house',
        title: 'Garden guest house',
        description: 'Quiet three-bedroom guest house with a shaded garden, ideal for families.',
        tag: 'House',
        offers: { ghana: gh(520, 'Ghana', 'per night') },
        details: ['3 beds', '2 baths', 'Sleeps 6'],
      },
      {
        id: 'afienya-studio',
        title: 'Compact studio',
        description: 'Compact, comfortable studio, well suited to a short stay.',
        tag: 'Studio',
        offers: { ghana: gh(380, 'Ghana', 'per night') },
        details: ['1 bed', '1 bath', 'Sleeps 2'],
        imageFocus: '55% 50%', // the sea window with both easels in the 4:3 card
      },
      {
        id: 'edmonton-condo',
        title: 'Downtown condo',
        description: 'Modern one-bedroom condo steps from transit and cafés.',
        tag: 'Condo',
        offers: { canada: ca(145, 'Canada', 'per night') },
        details: ['1 bed', '1 bath', 'Sleeps 3'],
      },
      {
        id: 'edmonton-townhouse',
        title: 'Townhouse stay',
        description: 'Two-storey townhouse with a full kitchen and parking, close to the city centre.',
        tag: 'Townhouse',
        offers: { canada: ca(170, 'Canada', 'per night') },
        details: ['2 beds', '1.5 baths', 'Sleeps 5'],
      },
      {
        id: 'edmonton-apartment',
        title: 'Furnished apartment',
        description: 'Furnished two-bedroom apartment with a balcony, close to restaurants and public transit.',
        tag: 'Apartment',
        offers: { canada: ca(155, 'Canada', 'per night') },
        details: ['2 beds', '1 bath', 'Sleeps 4'],
        imageFocus: '75% 50%', // the apartment blocks at the right + the people on the path
      },
    ],
  },

  // ---------------------------------------------------------------- 7
  {
    slug: 'fixit-now',
    title: 'Fix it Now: Book a Repair Pro',
    shortTitle: 'Fix it Now',
    summary: 'Plumbers, electricians, mechanics and device repairers, booked in minutes.',
    accent: 'orange',
    icon: 'wrench',
    imageFocus: '68% 40%',
    intro: [
      'A leaking pipe, a dead fridge or a phone that will not charge - Fix it Now gets a repair pro on the way. R&B connects you with vetted independent repairers near you in Ghana and Canada.',
      'Describe the problem and your location, and we introduce you to a pro who can help. You agree the call-out and repair cost directly.',
    ],
    steps: [
      { title: 'Describe the problem', text: 'Pick the type of repair, add a few details and your address.' },
      { title: 'Meet your pro', text: 'We connect you with a nearby repairer who is available soon.' },
      { title: 'Agree & get fixed', text: 'Confirm the call-out and price with the pro - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    items: [
      {
        id: 'plumber',
        title: 'Plumber',
        description: 'Leaks, blocked drains, taps, toilets and water-heater fixes.',
        tag: 'Plumbing',
        imageFocus: '42% 50%', // the sink trap + his face and hands (wide photo) stay in the square phone thumbnail
        offers: { ghana: gh(150, 'Ghana', 'call-out'), canada: ca(95, 'Canada', 'call-out') },
        details: ['Emergency call-outs', 'Residential & small commercial'],
      },
      {
        id: 'electrician',
        title: 'Electrician',
        description: 'Faults, rewiring, sockets, lighting and consumer-unit repairs.',
        tag: 'Electrical',
        imageFocus: '40% 20%', // keeps the hard hat (with headroom) + his face and the screwdriver hand in frame
        offers: { ghana: gh(180, 'Ghana', 'call-out'), canada: ca(110, 'Canada', 'call-out') },
        details: ['Fault finding', 'Safe, tidy work'],
      },
      {
        id: 'ac-fridge-repair',
        title: 'AC & fridge repair',
        description: 'Servicing, gas top-ups and repairs for air conditioners, fridges and freezers.',
        tag: 'Cooling',
        imageFocus: '45% 40%', // his smile + the screwdriver at the AC panel (they are far apart in the square thumbnail)
        offers: { ghana: gh(260, 'Ghana', 'per visit'), canada: ca(125, 'Canada', 'per visit') },
        details: ['Servicing & gas', 'Home & shop units'],
      },
      {
        id: 'phone-laptop-repair',
        title: 'Phone & laptop repair',
        description: 'Cracked screens, batteries, charging ports and software issues.',
        tag: 'Devices',
        imageFocus: '30% 50%', // the open circuit board + tweezers (the screwdriver at the right is the part cropped in the square thumbnail)
        offers: { ghana: gh(120, 'Ghana', 'diagnosis'), canada: ca(70, 'Canada', 'diagnosis') },
        details: ['Screens & batteries', 'Same-day options'],
      },
      {
        id: 'auto-mechanic-mobile',
        title: 'Auto mechanic (mobile)',
        description: 'A mechanic comes to you for diagnostics, servicing and common repairs.',
        tag: 'Vehicles',
        imageFocus: '47% 50%', // his face + the wrench above him, centred
        offers: { ghana: gh(320, 'Ghana', 'call-out'), canada: ca(125, 'Canada', 'call-out') },
        details: ['Mobile service', 'Diagnostics & servicing'],
      },
      {
        id: 'appliance-repair',
        title: 'Appliance repair',
        description: 'Washing machines, cookers, microwaves, TVs and other household appliances.',
        tag: 'Appliances',
        imageFocus: '70% 50%', // the washer drum + his face and the control panel he is pointing at (wide photo)
        offers: { ghana: gh(200, 'Ghana', 'per visit'), canada: ca(100, 'Canada', 'per visit') },
        details: ['Washers, cookers, TVs', 'Parts sourced locally'],
      },
    ],
  },

  // ---------------------------------------------------------------- 8
  {
    slug: 'good-to-eat',
    title: 'Order Your Favourite Food',
    shortTitle: 'Order Your Favourite Food',
    summary: 'Local favourites from restaurants and home-chefs near you.',
    accent: 'green',
    icon: 'utensils',
    imageFocus: '35% 40%', // keeps as many of the four friends' faces in frame as the narrower crops allow
    intro: [
      'From smoky jollof to crispy poutine, Order Your Favourite Food connects you with restaurants and home-chef kitchens serving the dishes you crave in Ghana and Canada.',
      'Pick a dish and your area. We introduce you to a nearby vendor and you confirm the menu, price and pick-up or delivery directly.',
    ],
    steps: [
      { title: 'Pick a dish', text: 'Choose what you are hungry for and tell us your area.' },
      { title: 'Meet the kitchen', text: 'We connect you with a restaurant or home-chef nearby.' },
      { title: 'Order & enjoy', text: 'Confirm price and delivery with the vendor - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    notice: {
      title: 'Sample vendors',
      text: 'The dishes and kitchens shown are illustrative samples. Menus, prices and allergen information are confirmed directly with each vendor.',
    },
    items: [
      {
        id: 'jollof-grilled-chicken',
        title: 'Jollof rice & grilled chicken',
        description: 'Smoky party-style jollof with spiced grilled chicken, shito and salad.',
        tag: 'Ghanaian classic',
        offers: { ghana: gh(85, 'Ghana', 'per plate'), canada: ca(19, 'Canada', 'per plate') },
        vendor: 'Sample restaurant kitchen',
      },
      {
        id: 'waakye',
        title: 'Waakye',
        description: 'Rice and beans with spaghetti, gari, egg, fish or meat and the full works.',
        tag: 'Street-food favourite',
        offers: { ghana: gh(45, 'Ghana', 'per plate') },
        vendor: 'Sample home-chef kitchen',
      },
      {
        id: 'banku-tilapia',
        title: 'Banku & tilapia',
        description: 'Fermented corn-and-cassava banku with grilled tilapia, pepper sauce and onions.',
        tag: 'Grill & fish',
        offers: { ghana: gh(120, 'Ghana', 'per plate') },
        vendor: 'Sample grill spot',
      },
      {
        id: 'kelewele',
        title: 'Kelewele',
        description: 'Ginger-spiced fried plantain cubes - sweet, spicy and perfect with groundnuts.',
        tag: 'Snack',
        offers: { ghana: gh(30, 'Ghana', 'per portion'), canada: ca(9, 'Canada', 'per portion') },
        vendor: 'Sample snack stall',
      },
      {
        id: 'poutine',
        title: 'Poutine',
        description: 'Crispy fries, squeaky cheese curds and hot gravy - a Canadian comfort classic.',
        tag: 'Canadian classic',
        offers: { canada: ca(12, 'Canada', 'per serving') },
        vendor: 'Sample diner',
      },
      {
        id: 'suya-skewers',
        title: 'Suya skewers',
        description: 'Peppery grilled beef skewers with yaji spice, sliced onions and tomatoes.',
        tag: 'Grill',
        offers: { ghana: gh(60, 'Ghana', 'per 5 skewers'), canada: ca(16, 'Canada', 'per 5 skewers') },
        vendor: 'Sample grill vendor',
      },
    ],
  },

  // ---------------------------------------------------------------- 9
  {
    slug: 'good-to-eat-deals',
    title: 'Good to Eat',
    shortTitle: 'Good to Eat',
    summary: 'Buy unsold food from local restaurants at a big discount and help prevent waste.',
    accent: 'green',
    icon: 'leaf',
    imageFocus: '50% 60%', // the trays of food; the dark wall at the top is what gets trimmed
    intro: [
      'Good food should not end up in the bin. Good to Eat lets you buy what local restaurants, bakeries and kitchens have not sold that day, at a much lower price than usual.',
      'You save money, the business recovers some of its cost and less food goes to waste. Tell us your area, and we connect you with a nearby seller so you can confirm what is available and when to collect it.',
    ],
    steps: [
      { title: 'Find a deal', text: 'Choose a bag or meal and tell us your area.' },
      { title: 'Reserve it', text: 'We connect you with a seller who has unsold food that day. Confirm the price and collection time.' },
      { title: 'Collect & enjoy', text: 'Pick up your food in the agreed time window - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    notice: {
      title: 'Check before you eat',
      text: 'Ask the seller when the food was made, how to store it and which allergens it contains. Eat or chill it promptly. The listings shown are illustrative samples and availability changes daily.',
    },
    items: [
      {
        id: 'surprise-bag',
        title: 'Surprise food bag',
        description: 'A mix of the good food left unsold that day. The contents vary, which is part of the fun.',
        tag: 'Surprise',
        offers: { ghana: gh(35, 'Ghana', 'per bag'), canada: ca(6, 'Canada', 'per bag') },
        details: ['Contents vary', 'Collect same day'],
        vendor: 'Sample restaurant',
      },
      {
        id: 'end-of-day-meal',
        title: 'End-of-day meal',
        description: 'A ready-cooked plate from the lunch or dinner service, offered at a lower price before closing.',
        tag: 'Hot meal',
        offers: { ghana: gh(40, 'Ghana', 'per plate'), canada: ca(8, 'Canada', 'per plate') },
        details: ['Limited portions', 'Collect before closing'],
        vendor: 'Sample restaurant',
      },
      {
        id: 'bakery-bag',
        title: 'Bakery bag',
        description: 'Bread, buns and pastries baked that day and still unsold.',
        tag: 'Bakery',
        offers: { ghana: gh(25, 'Ghana', 'per bag'), canada: ca(5, 'Canada', 'per bag') },
        details: ['Baked that day', 'Great for breakfast'],
        vendor: 'Sample bakery',
      },
      {
        id: 'family-box',
        title: 'Family dinner box',
        description: 'Several portions of the day\u2019s unsold dishes packed together for the household.',
        tag: 'Family',
        offers: { ghana: gh(110, 'Ghana', 'per box'), canada: ca(16, 'Canada', 'per box') },
        details: ['Feeds 3 to 4', 'Collect same day'],
        vendor: 'Sample home-chef kitchen',
      },
      {
        id: 'snack-pack',
        title: 'Snack pack',
        description: 'Pies, pastries and small bites left over from the day, packed to go.',
        tag: 'Snack',
        offers: { ghana: gh(20, 'Ghana', 'per pack'), canada: ca(4, 'Canada', 'per pack') },
        details: ['Ready to eat', 'Limited numbers'],
        vendor: 'Sample snack shop',
      },
      {
        id: 'fruit-veg-box',
        title: 'Fruit and veg box',
        description: 'Produce that is ripe or looks a little odd but is still good to use.',
        tag: 'Fresh produce',
        offers: { ghana: gh(45, 'Ghana', 'per box'), canada: ca(7, 'Canada', 'per box') },
        details: ['Use soon', 'Seasonal mix'],
        vendor: 'Sample grocer',
      },
    ],
  },

  // ---------------------------------------------------------------- 10
  {
    slug: 'buy-any-car',
    title: 'Buy Any Car',
    shortTitle: 'Buy Any Car',
    summary: 'Find a quality second-hand car from local sellers in Ghana and Canada.',
    accent: 'blue',
    icon: 'car',
    imageFocus: '45% 65%', // the front row of cars (red hatchback + the saloon beside it)
    intro: [
      'Buying a car is a big decision. R&B connects you with local sellers of second-hand cars, SUVs and pickups in Ghana and Canada, so you can compare options and talk to sellers directly.',
      'Tell us your budget, body type and city. We introduce you to sellers with matching vehicles; you agree viewing, price and paperwork directly.',
    ],
    steps: [
      { title: 'Share your budget', text: 'Tell us the type of car, your budget and your city.' },
      { title: 'Meet the seller', text: 'We connect you with sellers who have matching vehicles.' },
      { title: 'Inspect & agree', text: 'View the car and agree the price with the seller - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    notice: {
      title: 'Independent inspection recommended',
      text: 'Always have a trusted, independent mechanic inspect a vehicle - and check ownership papers - before you pay a deposit or buy. Listings below are illustrative samples.',
    },
    items: [
      {
        id: 'toyota-corolla-2016',
        title: 'Toyota Corolla',
        description: 'Fuel-efficient family saloon with a clean interior and full service history.',
        tag: 'Saloon',
        offers: { ghana: gh(118000, 'Ghana') },
        details: ['2016', '98,000 km', 'Automatic', 'Petrol'],
        imageFocus: '50% 55%',
      },
      {
        id: 'honda-civic-2018',
        title: 'Honda Civic',
        description: 'Sporty, reliable compact with a smooth CVT and modern safety features.',
        tag: 'Saloon',
        offers: { canada: ca(19500, 'Canada') },
        details: ['2018', '82,000 km', 'Automatic (CVT)', 'Petrol'],
        imageFocus: '45% 50%',
      },
      {
        id: 'hyundai-elantra-2017',
        title: 'Hyundai Elantra',
        description: 'Comfortable and economical, popular with ride-hailing and families alike.',
        tag: 'Saloon',
        offers: { ghana: gh(96000, 'Ghana') },
        details: ['2017', '76,000 km', 'Automatic', 'Petrol'],
        imageFocus: '50% 75%', // tall photo: keep the car, not the sky
      },
      {
        id: 'toyota-rav4-2017',
        title: 'Toyota RAV4',
        description: 'Spacious all-wheel-drive SUV, trusted for winter roads and long trips.',
        tag: 'SUV',
        offers: { canada: ca(24900, 'Canada') },
        details: ['2017', '112,000 km', 'Automatic', 'AWD'],
        imageFocus: '48% 50%',
      },
      {
        id: 'nissan-rogue-2016',
        title: 'Nissan Rogue',
        description: 'Roomy crossover with a quiet cabin and comfortable ride.',
        tag: 'SUV',
        offers: { canada: ca(17800, 'Canada') },
        details: ['2016', '120,000 km', 'Automatic', 'AWD'],
        imageFocus: '100% 50%', // the front (grille + badge) is at the right edge of this photo
      },
      {
        id: 'ford-ranger-2015',
        title: 'Ford Ranger',
        description: 'Tough double-cab pickup for work, roads and rougher terrain.',
        tag: 'Pickup',
        offers: { ghana: gh(185000, 'Ghana') },
        details: ['2015', '140,000 km', 'Manual', 'Diesel'],
        imageFocus: '40% 50%',
      },
    ],
  },

  // ---------------------------------------------------------------- 11
  {
    slug: 'rent-and-lease',
    title: 'Rent & Lease',
    shortTitle: 'Rent & Lease',
    summary: 'Long-term apartments, student hostels, shops, offices and warehouses from local landlords.',
    accent: 'green',
    icon: 'key',
    imageFocus: '50% 36%', // both faces + the documents stay in frame in the wide (16:10) crops
    intro: [
      'Looking for a home, a shop or an office for the long term? R&B connects you directly with local landlords offering rentals, leases and university student hostels in Ghana and Canada.',
      'We go straight to the landlord because some providers advertise properties that do not exist and cheat customers. Share what you need, your budget and preferred area, and you agree viewing, terms and lease details with the landlord. View the property before you pay.',
    ],
    steps: [
      { title: 'Describe your space', text: 'Tell us the type of space, budget, area and when you need it. Students, tell us your university.' },
      { title: 'Meet the landlord', text: 'We connect you directly with landlords who have matching places.' },
      { title: 'View & agree', text: 'Visit and agree the lease terms with the landlord - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    notice: {
      title: 'Protect yourself from fraud',
      text: 'Never pay for a property you have not seen or verified. Ask for proof that the landlord owns it, and read the full lease before paying any deposit. The rentals below are illustrative samples.',
    },
    items: [
      {
        id: 'afienya-apartment-lease',
        title: 'Two-bedroom apartment',
        description: 'Secure gated apartment with water storage, parking and reliable internet nearby.',
        tag: 'Apartment',
        offers: { ghana: gh(6500, 'Ghana', 'per month') },
        details: ['12-month lease', '2 beds', '2 baths'],
        imageFocus: '15% 50%', // the man on the sofa is at the left of this photo
      },
      {
        id: 'afienya-townhouse-lease',
        title: 'Family townhouse',
        description: 'Three-bedroom townhouse in a quiet estate with a compound and security.',
        tag: 'Townhouse',
        offers: { ghana: gh(5200, 'Ghana', 'per month') },
        details: ['12-month lease', '3 beds', '2 baths'],
        imageFocus: '75% 40%', // keeps all three faces in the square phone thumbnail
      },
      {
        id: 'afienya-shop-space',
        title: 'Street-front shop space',
        description: 'Ground-floor retail unit with good foot traffic and shutter security.',
        tag: 'Shop space',
        offers: { ghana: gh(4800, 'Ghana', 'per month') },
        details: ['24-month lease', '45 m²'],
      },
      {
        id: 'edmonton-office',
        title: 'Private small office',
        description: 'Furnished private office for 2-4 people with meeting-room access.',
        tag: 'Office',
        offers: { canada: ca(1850, 'Canada', 'per month') },
        details: ['12-month lease', 'Up to 4 desks'],
        imageFocus: '80% 45%',
      },
      {
        id: 'edmonton-co-living-room',
        title: 'Co-living room',
        description: 'Furnished private bedroom in a shared house with utilities and Wi-Fi included.',
        tag: 'Co-living',
        offers: { canada: ca(950, 'Canada', 'per month') },
        details: ['6-month lease', 'Utilities included'],
        imageFocus: '42% 50%', // the room: window light, the couple and the bed
      },
      {
        id: 'edmonton-warehouse',
        title: 'Light-industrial warehouse',
        description: 'Clear-span warehouse unit with a loading door, yard and office space.',
        tag: 'Warehouse',
        offers: { canada: ca(3400, 'Canada', 'per month') },
        details: ['36-month lease', '280 m²'],
      },
      {
        id: 'student-hostel',
        title: 'University student hostel',
        description: 'Shared or single rooms near campus for university students, with a study space, Wi-Fi and security. Booked by the semester.',
        tag: 'Student hostel',
        offers: { ghana: gh(2500, 'Ghana', 'per semester'), canada: ca(2400, 'Canada', 'per semester') },
        details: ['Near campus', 'Shared or single', 'Wi-Fi'],
      },
    ],
  },

  // ---------------------------------------------------------------- 12
  {
    slug: 'rides-and-parcels',
    title: 'Rides & Parcels',
    shortTitle: 'Rides & Parcels',
    summary: 'R&B Runner, R&B Ride, R&B Parcel Express and Loading Trucks - moving people and goods.',
    accent: 'orange',
    icon: 'taxi',
    featuredApp: 'runner',
    subServicesTitle: 'Four services, one network',
    banner: {
      src: '/brand/runner-banner.webp',
      alt: 'Runner: book rides, deliver orders, move anything. A white car, the Runner app on a phone and a delivery rider on a scooter, above the words Ride Booking, Food Delivery and Parcel Delivery.',
      width: 1024,
      height: 500,
    },
    intro: [
      'Need to get somewhere - or get something delivered or moved? Rides & Parcels brings together four R&B services: R&B Runner for classic taxi rides, R&B Ride for everyday trips, R&B Parcel Express for home parcel pick-up and delivery, and Loading Trucks for heavy or bulky loads.',
      'Request a ride or parcel and we connect you with a nearby driver from the R&B Runner app network. You agree the fare directly with the driver.',
    ],
    steps: [
      { title: 'Tell us where', text: 'Choose a ride, a parcel or a loading truck, then add your pick-up and drop-off.' },
      { title: 'Meet your driver', text: 'We connect you with a nearby R&B driver or courier.' },
      { title: 'Agree & go', text: 'Confirm the fare with the driver - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    subServices: [
      {
        name: 'R&B Runner',
        description: 'Classic taxi rides for airport runs, intercity trips and when you want a dependable ride.',
        icon: 'taxi',
      },
      {
        name: 'R&B Ride',
        description: 'Everyday rides around town - to work, the market, school or a night out.',
        icon: 'motorbike',
      },
      {
        name: 'R&B Parcel Express',
        description: 'Home parcel pick-up and delivery, same-day or scheduled, for people and businesses.',
        icon: 'parcel',
      },
      {
        name: 'Loading Trucks',
        description: 'Hire a truck and driver to move furniture, goods, building materials and other heavy or bulky loads.',
        icon: 'truck',
      },
    ],
    items: [
      {
        id: 'airport-transfer',
        title: 'Airport transfer',
        description: 'Meet-and-greet pick-ups and drop-offs, with flight-time monitoring.',
        tag: 'R&B Runner',
        offers: { ghana: gh(240, 'Ghana - Kotoka Airport (ACC)', 'per trip'), canada: ca(68, 'Canada - Airport (YEG)', 'per trip') },
        details: ['Door to terminal', 'Luggage friendly'],
      },
      {
        id: 'city-ride',
        title: 'City ride',
        description: 'Quick, everyday rides across town, whenever you need to be somewhere.',
        tag: 'R&B Ride',
        offers: { ghana: gh(35, 'Ghana', 'per ride'), canada: ca(13, 'Canada', 'per ride') },
        details: ['On-demand', 'Short & medium trips'],
      },
      {
        id: 'intercity-trip',
        title: 'Intercity trip',
        description: 'Comfortable long-distance rides to other cities with experienced drivers.',
        tag: 'R&B Runner',
        offers: { ghana: gh(1300, 'Ghana', 'per trip'), canada: ca(430, 'Canada', 'per trip') },
        details: ['Pre-booked', 'Door to door'],
      },
      {
        id: 'same-day-parcel',
        title: 'Same-day parcel',
        description: 'Pick-up from your door and delivery across the city on the same day.',
        tag: 'R&B Parcel Express',
        offers: { ghana: gh(45, 'Ghana', 'per parcel'), canada: ca(16, 'Canada', 'per parcel') },
        details: ['Door-to-door', 'Same-day'],
      },
      {
        id: 'scheduled-pickup',
        title: 'Scheduled pick-up',
        description: 'Book a ride or parcel collection for a set time - great for early starts.',
        tag: 'R&B Ride',
        offers: { ghana: gh(60, 'Ghana', 'per pick-up'), canada: ca(22, 'Canada', 'per pick-up') },
        details: ['Book ahead', 'Recurring options'],
      },
      {
        id: 'business-courier',
        title: 'Business courier',
        description: 'Regular document and parcel runs for shops, offices and online sellers.',
        tag: 'R&B Parcel Express',
        offers: { ghana: gh(280, 'Ghana', 'per week'), canada: ca(95, 'Canada', 'per week') },
        details: ['Weekly plans', 'Multiple stops'],
      },
    ],
  },

  // ---------------------------------------------------------------- 13
  {
    slug: 'shipping-logistics',
    title: 'Shipping & Logistics',
    shortTitle: 'Shipping',
    summary: 'Sea, air and land freight between Canada and Ghana or Nigeria, in both directions.',
    accent: 'blue',
    icon: 'ship',
    intro: [
      'Sending goods between countries should not be a puzzle. Through R&B you can reach SA Shipping & Logistics, which ships both ways between Edmonton, Alberta and Ghana or Nigeria by sea and by air, with land freight to move your goods.',
      'Tell us what you are sending, roughly how big and heavy it is, and where it needs to go. You confirm the rate, schedule and paperwork directly with the shipping team.',
    ],
    steps: [
      { title: 'Describe your shipment', text: 'What you are sending, its size or weight, and where it is going from and to.' },
      { title: 'Get a quote', text: 'The shipping team advises on sea or air freight, timing and cost.' },
      { title: 'Hand over & ship', text: 'Agree the price and drop-off or pick-up with the provider - with no booking fee.' },
    ],
    feeNote: STANDARD_FEE,
    notice: {
      title: 'Check before you ship',
      text: 'Confirm rates, transit times, restricted items, customs duties and insurance with the provider before handing over your goods.',
    },
    banner: {
      src: '/brand/shipping-banner.webp',
      alt: 'SA Shipping & Logistics: Your shipment our commitment. Sea freight, air freight and land transport, shipping to and from Nigeria and Ghana, between Edmonton, Alberta and both countries. Phone 587-501-3006, WhatsApp 587-635-6673, email info.shippinglogistics@gmail.com.',
      width: 1600,
      height: 914,
    },
    provider: {
      name: 'SA Shipping & Logistics',
      tagline: 'Your shipment, our commitment.',
      route: 'Both ways: Edmonton, Alberta \u2194 Ghana & Nigeria',
      phone: '587-501-3006',
      whatsapp: '587-635-6673',
      email: 'info.shippinglogistics@gmail.com',
    },
    subServicesTitle: 'Three ways to send your goods',
    subServices: [
      { name: 'Sea freight', description: 'For large and heavy items, such as household goods, appliances and business stock, when cost matters more than speed.', icon: 'ship' },
      { name: 'Air freight', description: 'For documents, parcels and urgent or lighter shipments that need to arrive sooner.', icon: 'plane' },
      { name: 'Land freight', description: 'Road transport to get your goods between pick-up points, warehouses, ports and airports.', icon: 'truck' },
    ],
    items: [],
  },
]

export const getService = (slug: string): Service | undefined => services.find((s) => s.slug === slug)

export const serviceSlugs: ServiceSlug[] = services.map((s) => s.slug)
