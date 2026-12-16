import type { OfficeLocation } from './types'

/**
 * Office locations used by the "Where we operate" map, the contact page, the footer
 * and JSON-LD.
 *
 * TODO(client): the Canada office still needs a phone number.
 * Both offices: "Open 24 hours", as given by the client - confirm whether that is every day of the week.
 * The Ghana pin has no street address in Google Maps, so its address is the Plus Code.
 *
 * `mapUrl` (optional) is the office's own Google Maps share link. When set, the
 * directions / "Open in Google Maps" links and the footer address use it.
 */
export const locations: OfficeLocation[] = [
  {
    id: 'ghana',
    country: 'Ghana',
    label: 'Ghana office',
    address: 'QXPJ+3J2 Afienya, Ghana',
    phone: '+233 55 219 1115',
    hours: 'Open 24 hours',
    lat: 5.78514,
    lng: -0.018488,
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=5.785140,-0.018488',
    isPlaceholder: false,
  },
  {
    id: 'canada',
    country: 'Canada',
    label: 'Canada office',
    address: '9008 51 Ave NW, Edmonton, AB T6E 5X4, Canada',
    phone: '', // TODO(client)
    hours: 'Open 24 hours',
    lat: 53.4890385,
    lng: -113.4645115,
    mapUrl: 'https://maps.app.goo.gl/3sTR8Xop77xMftGA7?g_st=ac',
    isPlaceholder: false,
  },
]

export const getLocation = (id: OfficeLocation['id']) => locations.find((l) => l.id === id)!
