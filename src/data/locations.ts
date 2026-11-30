import type { OfficeLocation } from './types'

/**
 * Office locations used by the "Where we operate" map, the contact page, the footer
 * and JSON-LD.
 *
 * TODO(client): phone numbers and opening hours are still needed for both offices.
 * The Ghana pin has no street address in Google Maps, so its address is the Plus Code.
 *
 * `mapUrl` (optional) is the office's own Google Maps share link. When set, the
 * directions / "Open in Google Maps" links and the footer address use it.
 */
export const locations: OfficeLocation[] = [
  {
    id: 'ghana',
    country: 'Ghana',
    city: 'Afienya',
    label: 'Ghana office',
    address: 'QXPJ+3J2 Afienya, Ghana',
    phone: '', // TODO(client)
    hours: 'Opening hours to be confirmed', // TODO(client) e.g. "Mon-Fri 9:00-17:00 GMT"
    lat: 5.78514,
    lng: -0.018488,
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=5.785140,-0.018488',
    isPlaceholder: false,
  },
  {
    id: 'canada',
    country: 'Canada',
    city: 'Edmonton',
    label: 'Canada office',
    address: '9008 51 Ave NW, Edmonton, AB T6E 5X4, Canada',
    phone: '', // TODO(client)
    hours: 'Opening hours to be confirmed', // TODO(client) e.g. "Mon-Fri 9:00-17:00 MT"
    lat: 53.4890385,
    lng: -113.4645115,
    mapUrl: 'https://maps.app.goo.gl/3sTR8Xop77xMftGA7?g_st=ac',
    isPlaceholder: false,
  },
]

export const getLocation = (id: OfficeLocation['id']) => locations.find((l) => l.id === id)!
