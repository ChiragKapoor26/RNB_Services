import type { AppInfo } from './types'

/**
 * The three R&B apps. Store links are config placeholders - leave them empty
 * and the UI shows "Coming soon"; paste the real URLs once the apps are live.
 */
export const apps: AppInfo[] = [
  {
    id: 'user',
    name: 'R&B User App',
    audience: 'For everyone who needs a service',
    description:
      'Browse supplies, professionals, repairs, food, cars, rentals and rides in one place - and connect with a trusted local provider in a few taps.',
    logo: '/brand/rnb-user.webp',
    logoSmall: '/brand/rnb-user-sm.webp',
    accent: 'green',
    stores: {
      ios: 'https://apps.apple.com/in/app/rnb-user/id6748535317',
      android: 'https://play.google.com/store/apps/details?id=com.rnbservices.userapp&hl=en_IN',
    },
    screenTitle: 'What do you need today?',
    screenLines: ['Building supplies', 'Book a repair pro', 'Order your favourite food', 'Rides & parcels'],
  },
  {
    id: 'seller',
    name: 'R&B Seller App',
    audience: 'For shops, vendors and home-chefs',
    description:
      'R&B Seller is a powerful platform for vendors to grow their business by reaching more customers online. Whether selling food, groceries or e-commerce products, the app offers easy management of orders, inventory and deliveries. It’s the ideal solution for seamless selling and increased profits.',
    // ?v= busts the 30-day /brand cache: bump it whenever this logo changes.
    logo: '/brand/rnb-seller.webp?v=2',
    logoSmall: '/brand/rnb-seller-sm.webp?v=2',
    accent: 'amber',
    stores: {
      ios: 'https://apps.apple.com/in/app/rnb-seller/id6748548722',
      android: 'https://play.google.com/store/apps/details?id=com.rnbservicesseller.sellerapp&hl=en_IN',
    },
    screenTitle: 'Your shop, near everyone',
    screenLines: ['New orders', 'Inventory', 'Deliveries', 'Commission'],
  },
  {
    id: 'runner',
    name: 'R&B Runner',
    audience: 'For taxi drivers and parcel couriers',
    description:
      'Accept ride and parcel requests from your area, see the route up front, and drive when it suits you with the R&B Runner, R&B Ride and R&B Parcel Express network.',
    logo: '/brand/rnb-runner.webp',
    logoSmall: '/brand/rnb-runner-sm.webp',
    accent: 'orange',
    stores: {
      ios: '', // TODO(client): App Store URL
      android: 'https://play.google.com/store/apps/details?id=com.rnbservicesdriver.driverapp&hl=en_IN',
    },
    screenTitle: 'Ready to drive?',
    screenLines: ['Incoming requests', 'Today\'s trips', 'Parcel pick-ups', 'Go online'],
  },
]
