# IMAGE CREDITS

Every image used on the site must be listed here with its source and licence.

## Brand logos (client-supplied)

| File | Description | Source / licence |
|---|---|---|
| `public/brand/rnb-main.*` | R&B Services Online - blue shopping cart "e" logo | Supplied by the client - all rights reserved by R&B Services |
| `public/brand/rnb-user.*` | R&B User App logo | Supplied by the client |
| `public/brand/shipping-banner.webp`, `public/images/shipping-logistics/hero.webp` | SA Shipping & Logistics flyer on the Shipping page (two text lines edited to show both directions), and the ship/plane crop from it as the card photo (source: `_assets/banners/shipping-banner.jpg`) | Supplied by the client |
| `public/brand/rnb-seller.*` | R&B Seller App logo | Supplied by the client |
| `public/brand/rnb-runner.*` | R&B Runner app logo | Supplied by the client |
| `public/brand/runner-banner.webp` | Runner promo banner on the Rides & Parcels page (source: `_assets/banners/runner-banner.jpg`) | Supplied by the client |
| `public/favicon.png`, `apple-touch-icon.png`, `og-image.png` | Derived from the main logo | Supplied by the client |

## Photos

Hero photos supplied for ten services (Property Booking, Fix it Now, Health & Wellness, Artisan & Carpenter, Buy Any Car, Rent & Lease, Event Decor & Event Planning, Good to Eat, Professional Services, Building Supplies & Home Hardware), plus listing photos for all six Artisan & Carpenter items, all six Fix it Now items, all six Health & Wellness items, all six Buy Any Car items, all six Rent & Lease items, all six Property Booking items, all six Events items, all six Good to Eat items, all six Professional Services items and all six Building Supplies items (every other service's cards still show branded placeholders - see `IMAGE_TODO.md`).

> **⚠ Licence check needed before launch.** Nearly all of these files look like **watermarked preview images from stock-photo sites**
> (the carpenter and Good to Eat heroes clearly show tiled "Vecteezy" watermarks; the plumber photo has a faint watermark too).
> The six Health & Wellness listing photos are previews as well: `home-nursing` and `gp-telehealth` carry visible **Getty Images**
> watermarks, `massage-therapy` shows a **Shutterstock** caption strip, and `physiotherapy` has faint repeating marks.
> The six Buy Any Car listing photos have no watermark, but they look like web-search images (press, dealer and car-review photos)
> of unknown origin, so their licence is unconfirmed too. The Rent & Lease photos are mixed: `afienya-shop-space` carries a
> visible **Getty Images** watermark, `afienya-apartment-lease` has a faint repeating logo mark, and the hero plus the other four
> have no watermark but an unknown source.
> The Events hero has no watermark and is high-resolution, but its source is unknown and it shows an identifiable person (an event
> stylist at work): confirm the licence, and that she and the photographer agreed to its use, or replace it.
> The six Events listing photos are mixed: `photography-video` carries a visible **Getty Images** watermark, `balloon-floral-decor`
> and `catering-coordination` have faint repeating watermarks (they look like Dreamstime), and the other three have no watermark but
> an unknown source. `wedding-planning` shows identifiable people - confirm they agreed to its use.
> The six Good to Eat listing photos are mixed: `banku-tilapia` is a **Dreamstime** preview (tiled watermark plus a blue ID banner),
> `kelewele` has a faint repeating Dreamstime-style mark, `jollof-grilled-chicken` is a **Shutterstock** preview (the file includes a
> Shutterstock ID footer line), `waakye` has a transparent-PNG checkerboard baked into the picture (get the original with a plain
> background), and `suya-skewers` and `poutine` have no watermark but an unknown source.
> The Professional Services hero has no watermark, but its source is unknown and it shows identifiable people (a team portrait):
> confirm the licence and that they agreed to its use, or replace it. The site shows it as an *illustrative* image (see its alt
> text) - do not caption it as R&B's own team or as real providers.
> The six Professional Services listing photos are staged business scenes: `immigration-documentation` is a **Vecteezy** preview
> (tiled watermarks across the photo) and the other five have no watermark (checked with local-contrast enhancement) but an
> unknown source. Five show identifiable people (`legal-consultation` shows only hands) - confirm the licences and that the
> people agreed to their use when you replace them. They are shown as illustrative images, so never caption them as real
> providers or clients.
> The Building Supplies hero (replaced 2026-12-04) is a construction-site scene of two workers in hard hats reading a plan beside
> stacked rebar, blocks, bricks and cement bags. No watermark is visible at normal size, but its source is unknown and it shows
> identifiable people: confirm the licence and that they agreed to its use, or replace it. The bags carry a made-up-looking brand
> ("GENT 50kg"), so check it is not a real mark. It is also the first card of the desktop spotlight carousel.
> The six Building Supplies listing photos have no watermark (checked with local-contrast enhancement) but an unknown source; they
> look like online-shop / supplier product photos. Four things to know: `cement-50kg` shows a real brand (Empire Cement, "GS
> 1118-1:2024", "Made in Ghana") next to a sample price, and it also appears beside the Edmonton / CA$ price when the Canada toggle is
> on - confirm the brand owner is happy to appear, or use an unbranded bag; `paint-20l` shows buckets labelled "Polyurethane
> Waterproof Coating" (English and Chinese), a waterproofing product rather than the emulsion paint the listing describes;
> `electrical-wiring-kit` shows an inverter-style generator / load / grid wiring panel rather than a room wiring kit; and
> `power-drill-set` is only 225 x 225 px.
> The Property Booking hero has no visible watermark (checked with local-contrast enhancement), but its source is unknown and
> it shows a real, recognisable house: confirm the licence and the owner's permission, or replace it. The site shows it as an
> *illustrative* image - do not present it as an available listing or a host's property.
>
> The six Property Booking listing photos are mixed: `edmonton-condo` is an **iStock** preview (credit overlay and ID on the
> photo), `afienya-serviced-apartment` is an **Alamy** preview (tiled watermarks plus a black ID banner), and the other four
> show no watermark (checked with local-contrast enhancement) but have an unknown source. `edmonton-townhouse` and
> `edmonton-apartment` show identifiable people - confirm the licences and consent, or replace them. Some do not match their
> listing: `edmonton-apartment` is a street scene on a walking and cycling path (it may be Atlanta's BeltLine rather than
> a Canadian scene; the listing is an Edmonton apartment), `edmonton-townhouse` shows a person in front of apartment blocks rather than a townhouse,
> `afienya-studio` is an artist's studio that looks AI-generated, and `afienya-guest-house` features a swimming pool the
> listing does not offer. Never present any of them as the actual property or its host.
>
> Preview images are not licensed for commercial use. Buy/download the licensed originals (or use the client's own photos) and
> replace them: put the new file in `_assets/photos/<slug>/` named `hero.jpg` (or the item id, e.g. `home-nursing.jpg`),
> then run `npm run photos`. Only the file changes - the per-photo framing lives in `imageFocus` in `src/data/services.ts`.
>
> The six Fix it Now listing photos are mixed: `appliance-repair`, `ac-fridge-repair` and `electrician` carry faint repeating
> stock-site watermarks (a repeated mark shows across the washer, the air-conditioner and the fuse panel), `plumber` looks like
> an AI-generated or stock image, and `auto-mechanic-mobile` and `phone-laptop-repair` show no watermark; the source of all six
> is unknown. Five of the six show an identifiable person, so confirm the licence and consent, or replace them.
>
> The six Artisan & Carpenter listing photos are mixed: `painting-plastering` and `kitchen-cabinets` carry faint repeating
> stock-site watermarks (the kitchen one shows a partly legible "dr..." mark, so it looks like Dreamstime), `custom-furniture`
> looks AI-generated (a rendered carved figure and chair, so it is not a real workshop's work and must not be passed off as one),
> and `welding-metal-gates`, `tiling-flooring` and `door-window-fitting` show no obvious watermark; the source of all six is
> unknown. Four of the six show an identifiable person, so confirm the licence and consent, or replace them.
>
> Sizes: the Rent & Lease hero is only 239 x 192 px, the nurses hero 220 x 148 px and the `power-drill-set` listing photo
> 225 x 225 px (all three are shown 1.5-2.5x larger than that, so they look soft - replace these first). The Property Booking
> hero is a portrait photo of 480 x 640 px (about 1.2x enlarged in the desktop hero spot and cropped top and bottom), and the
> Property Booking listing photos are 547-733 px wide. The Professional Services
> hero is 525 x 350 px (about 1.3x enlarged in the desktop hero spot), the Good to Eat hero is 678 x 452 px, the Buy Any Car hero 597 x 335 px and
> the Building Supplies hero is 738 x 414 px (sharp on standard screens, soft on retina). The other listing photos are 400-611 px (Health &
> Wellness), 494-700 px (cars), 540-693 px (Rent & Lease), 468-738 px (Events), 440-738 px (Good to Eat), 547-678 px (Professional
> Services) and 451-680 px (Building Supplies) wide. The Fix it Now listing photos are 539-678 px wide. The Artisan & Carpenter listing photos are 365-678 px wide (`welding-metal-gates`
> is a portrait photo only 365 x 547 px, so it is the softest and is cropped hardest in the landscape card). Everything looks soft on high-density (retina) screens. Listing cards need
> roughly 700 px or more of width to stay sharp; heroes (shown up to ~560 px wide) are best at around 1100 px.

| File in `public/images/` | Supplied as | Used for | Source / photographer | Licence |
|---|---|---|---|---|
| `fixit-now/hero.webp` | `RNB_plumber.webp` | Fix it Now: Book a Repair Pro | Unknown stock preview (supplied by client) | **Not confirmed - replace with licensed copy** |
| `fixit-now/plumber.webp` | `6.jpg` | Fix it Now: Plumber | Unknown source (supplied by client); no watermark; looks AI-generated or stock; identifiable person fitting a sink trap; 613 x 349 px | **Not confirmed - replace with licensed copy** |
| `fixit-now/electrician.webp` | `5.jpg` | Fix it Now: Electrician | Unknown stock source (supplied by client); faint repeating watermark; identifiable person at a fuse panel | **Not confirmed - replace with licensed copy** |
| `fixit-now/ac-fridge-repair.webp` | `4.jpg` | Fix it Now: AC & fridge repair | Unknown stock source (supplied by client); faint repeating watermark; identifiable person servicing a wall AC unit | **Not confirmed - replace with licensed copy** |
| `fixit-now/phone-laptop-repair.webp` | `3.jpg` | Fix it Now: Phone & laptop repair | Unknown source (supplied by client); no watermark; hand with tweezers over an open phone board (no face) | **Not confirmed - replace with licensed copy** |
| `fixit-now/auto-mechanic-mobile.webp` | `1.jpg` | Fix it Now: Auto mechanic (mobile) | Unknown source (supplied by client); no watermark; identifiable mechanic under a car; only 539 x 359 px | **Not confirmed - replace with licensed copy** |
| `fixit-now/appliance-repair.webp` | `2.jpg` | Fix it Now: Appliance repair | Unknown stock source (supplied by client); faint repeating watermark; identifiable person repairing a washing machine | **Not confirmed - replace with licensed copy** |
| `health-wellness/hero.webp` | `RNB_Health_wellness.jpg` | Health & Wellness | Unknown stock preview (supplied by client) | **Not confirmed - replace with licensed copy** |
| `artisan-carpenter/hero.webp` | `RNB_carpenter.jpg` | Artisan & Carpenter | Vecteezy preview (watermarked, supplied by client) | **Not confirmed - replace with licensed copy** |
| `artisan-carpenter/custom-furniture.webp` | `12.jpg` | Artisan & Carpenter: Custom furniture | Unknown source (supplied by client); no watermark; looks AI-generated (rendered carved figure + chair); 626 x 351 px | **Not confirmed - replace with licensed copy** |
| `artisan-carpenter/door-window-fitting.webp` | `11.jpg` | Artisan & Carpenter: Door & window fitting | Unknown source (supplied by client); no obvious watermark; identifiable person fitting a window | **Not confirmed - replace with licensed copy** |
| `artisan-carpenter/kitchen-cabinets.webp` | `10.jpg` | Artisan & Carpenter: Kitchen cabinets | Unknown stock source (supplied by client); faint repeating watermark (looks like Dreamstime); fitted walnut kitchen, no people | **Not confirmed - replace with licensed copy** |
| `artisan-carpenter/tiling-flooring.webp` | `9.jpg` | Artisan & Carpenter: Tiling & flooring | Unknown source (supplied by client); no obvious watermark; identifiable person laying floor tiles; 547 x 365 px | **Not confirmed - replace with licensed copy** |
| `artisan-carpenter/painting-plastering.webp` | `8.jpg` | Artisan & Carpenter: Painting & plastering | Unknown stock source (supplied by client); faint repeating watermark; identifiable person with a paint roller and tray | **Not confirmed - replace with licensed copy** |
| `artisan-carpenter/welding-metal-gates.webp` | `7.jpg` | Artisan & Carpenter: Welding & metal gates | Unknown source (supplied by client); no obvious watermark; welder in goggles and hard hat (face partly covered); portrait photo only 365 x 547 px | **Not confirmed - replace with licensed copy** |
| `buy-any-car/hero.webp` | `7.jpg` | Buy Any Car | Unknown source (supplied by client); no watermark; shows a UK dealership forecourt with readable number plates | **Not confirmed - confirm the licence or replace** |
| `good-to-eat-deals/hero.webp` | `8.jpg` | Good to Eat (surplus food) | Unknown source (supplied by client); no watermark | **Not confirmed - confirm the licence or replace** |
| `good-to-eat-deals/end-of-day-meal.webp` | `9.jpg` | Good to Eat: End-of-day meal | Unknown source (supplied by client); no watermark | **Not confirmed - confirm the licence or replace** |
| `good-to-eat-deals/bakery-bag.webp` | `10.jpg` | Good to Eat: Bakery bag | Unknown source (supplied by client); no watermark | **Not confirmed - confirm the licence or replace** |
| `good-to-eat-deals/family-box.webp` | `11.jpg` | Good to Eat: Family dinner box | Unknown source (supplied by client); no watermark | **Not confirmed - confirm the licence or replace** |
| `good-to-eat-deals/fruit-veg-box.webp` | `12.jpg` | Good to Eat: Fruit and veg box | Unknown source (supplied by client); no watermark | **Not confirmed - confirm the licence or replace** |
| `property-booking/hero.webp` | chat attachment (original file name unknown) | Property Booking | Unknown source (supplied by client); no visible watermark; exterior of a real two-storey house; portrait photo only 480 x 640 px | **Not confirmed - confirm the licence and the owner's permission, or replace** |
| `property-booking/afienya-serviced-apartment.webp` | chat attachment, 5 of 6 | Property Booking: Serviced 2-bed apartment | Alamy preview (tiled watermarks + black banner; ID 3DA7F7P; supplied by client); twin bedroom | **Not confirmed - replace with licensed copy** |
| `property-booking/afienya-guest-house.webp` | chat attachment, 6 of 6 | Property Booking: Garden guest house | Unknown source (supplied by client); no visible watermark; house, garden and swimming pool; 547 x 365 px | **Not confirmed - replace with licensed copy** |
| `property-booking/afienya-studio.webp` | chat attachment, 4 of 6 | Property Booking: Compact studio | Unknown source (supplied by client); no visible watermark; looks AI-generated; artist's studio with a sea view | **Not confirmed - replace with licensed copy** |
| `property-booking/edmonton-condo.webp` | chat attachment, 3 of 6 | Property Booking: Downtown condo | iStock preview (watermarked; credit shown: Arpad Benedek; ID 635902374; supplied by client) | **Not confirmed - replace with licensed copy** |
| `property-booking/edmonton-townhouse.webp` | chat attachment, 2 of 6 | Property Booking: Townhouse stay | Unknown source (supplied by client); no visible watermark; identifiable person in front of apartment blocks; 547 x 365 px | **Not confirmed - confirm the licence and the person's consent, or replace** |
| `property-booking/edmonton-apartment.webp` | chat attachment, 1 of 6 | Property Booking: Furnished apartment | Unknown source (supplied by client); no visible watermark; street scene with identifiable people, location unconfirmed; 597 x 335 px | **Not confirmed - replace with licensed copy** |
| `rent-and-lease/hero.webp` | `14.jpg` | Rent & Lease | Unknown source (supplied by client); no watermark; only 239 x 192 px | **Not confirmed - replace with licensed copy** |
| `events/hero.webp` | `21.webp` | Event Decor & Event Planning | Unknown source (supplied by client); no watermark; professional event photo of an identifiable person | **Not confirmed - confirm the licence and the person's consent, or replace** |
| `good-to-eat/hero.webp` | `28.jpg` | Good to Eat | Vecteezy preview (tiled watermarks across the whole photo; supplied by client) | **Not confirmed - replace with licensed copy** |
| `building-supplies/hero.webp` | `1.jpg` (Dec 2026 replacement) | Building Supplies & Home Hardware | Unknown source (supplied by client); no watermark visible; construction-site scene with two identifiable people | **Not confirmed - confirm the licence and the people's consent, or replace** |
| `professional-services/hero.webp` | `35.jpg` | Professional Services | Unknown source (supplied by client); no watermark; team portrait of identifiable people | **Not confirmed - confirm the licence and the people's consent, or replace** |
| `professional-services/accountant-tax.webp` | `41.jpg` | Professional Services: Accountant & tax filing | Unknown source (supplied by client); no watermark; staged business meeting with identifiable people | **Not confirmed - replace with licensed copy** |
| `professional-services/legal-consultation.webp` | `40.jpg` | Professional Services: Legal consultation | Unknown source (supplied by client); no watermark; gavel, scales and hands only (no faces) | **Not confirmed - replace with licensed copy** |
| `professional-services/web-it-support.webp` | `39.jpg` | Professional Services: Web & IT support | Unknown source (supplied by client); no watermark; identifiable person at a desk | **Not confirmed - replace with licensed copy** |
| `professional-services/business-registration.webp` | `38.jpg` | Professional Services: Business registration consultant | Unknown source (supplied by client); no watermark; two identifiable people reviewing paperwork | **Not confirmed - replace with licensed copy** |
| `professional-services/architect-drafting.webp` | `37.jpg` | Professional Services: Architect & drafting | Unknown source (supplied by client); no watermark; identifiable person at a drafting table | **Not confirmed - replace with licensed copy** |
| `professional-services/immigration-documentation.webp` | `36.jpg` | Professional Services: Immigration & documentation help | Vecteezy preview (tiled watermarks across the whole photo; supplied by client); identifiable person | **Not confirmed - replace with licensed copy** |
| `building-supplies/cement-50kg.webp` | `49.jpg` | Building Supplies: Cement (50kg bag) | Unknown source (supplied by client); no watermark; shows a real brand (Empire Cement, Made in Ghana) | **Not confirmed - confirm the brand owner's OK, or use an unbranded bag** |
| `building-supplies/roofing-sheets.webp` | `48.jpg` | Building Supplies: Roofing sheets | Unknown source (supplied by client); no watermark; looks like a supplier-catalogue product photo | **Not confirmed - replace with licensed copy** |
| `building-supplies/power-drill-set.webp` | `47.jpg` | Building Supplies: Power drill set | Unknown source (supplied by client); no watermark; looks like an online-shop product photo; only 225 x 225 px | **Not confirmed - replace with a licensed, larger copy** |
| `building-supplies/paint-20l.webp` | `46.jpg` | Building Supplies: Paint (20L) | Unknown source (supplied by client); no watermark; buckets labelled "Polyurethane Waterproof Coating" (English + Chinese) - a waterproofing product, not emulsion paint | **Not confirmed - replace with licensed copy of wall paint** |
| `building-supplies/plumbing-fittings.webp` | `45.webp` | Building Supplies: Plumbing pipes & fittings | Unknown source (supplied by client); no watermark; stacked PVC pipes (no fittings visible) | **Not confirmed - replace with licensed copy** |
| `building-supplies/electrical-wiring-kit.webp` | `44.jpg` | Building Supplies: Electrical wiring kit | Unknown source (supplied by client); no watermark; an inverter-style generator / load / grid wiring panel | **Not confirmed - replace with licensed copy** |
| `health-wellness/gp-telehealth.webp` | `6.jpg` | Health & Wellness: GP / telehealth consultation | Getty Images preview (watermarked; credit shown: Sean Anthony Eddy; ID 2223908435; supplied by client) | **Not confirmed - replace with licensed copy** |
| `health-wellness/physiotherapy.webp` | `5.jpg` | Health & Wellness: Physiotherapy | Unknown stock preview (faint repeating marks; supplied by client) | **Not confirmed - replace with licensed copy** |
| `health-wellness/massage-therapy.webp` | `4.jpg` | Health & Wellness: Massage therapy | Shutterstock preview (caption strip shows ID 2222349701; supplied by client) | **Not confirmed - replace with licensed copy** |
| `health-wellness/nutrition-coaching.webp` | `3.jpg` | Health & Wellness: Nutrition coaching | Unknown stock preview (supplied by client) | **Not confirmed - replace with licensed copy** |
| `health-wellness/mental-wellness-counselling.webp` | `1.jpg` | Health & Wellness: Mental-wellness counselling | Unknown stock preview (supplied by client) | **Not confirmed - replace with licensed copy** |
| `health-wellness/home-nursing.webp` | `2.jpg` | Health & Wellness: Home nursing care | Getty Images preview (watermarked; credit shown: ljubaphoto; ID 1412633159; supplied by client) | **Not confirmed - replace with licensed copy** |
| `buy-any-car/toyota-corolla-2016.webp` | `10.jpg` | Buy Any Car: Toyota Corolla | Unknown source (supplied by client); no watermark; looks like a used-car listing photo | **Not confirmed - replace with licensed copy** |
| `buy-any-car/honda-civic-2018.webp` | `13.jpg` | Buy Any Car: Honda Civic | Unknown source (supplied by client); no watermark; car-review-style photo (Polish number plate visible) | **Not confirmed - replace with licensed copy** |
| `buy-any-car/hyundai-elantra-2017.webp` | `9.jpg` | Buy Any Car: Hyundai Elantra | Unknown source (supplied by client); no watermark; looks like a dealer / social-media listing photo | **Not confirmed - replace with licensed copy** |
| `buy-any-car/toyota-rav4-2017.webp` | `12.jpg` | Buy Any Car: Toyota RAV4 | Unknown source (supplied by client); no watermark | **Not confirmed - replace with licensed copy** |
| `buy-any-car/nissan-rogue-2016.webp` | `11.jpg` | Buy Any Car: Nissan Rogue | Unknown source (supplied by client); no watermark | **Not confirmed - replace with licensed copy** |
| `buy-any-car/ford-ranger-2015.webp` | `8.jpg` | Buy Any Car: Ford Ranger | Unknown source (supplied by client); no watermark; press-style photo of a Ranger Raptor (UK number plate visible) | **Not confirmed - replace with licensed copy** |
| `rent-and-lease/afienya-apartment-lease.webp` | `19.jpg` | Rent & Lease: Two-bedroom apartment | Unknown stock source (supplied by client); faint repeating logo watermark across the photo | **Not confirmed - replace with licensed copy** |
| `rent-and-lease/afienya-townhouse-lease.webp` | `16.jpg` | Rent & Lease: Family townhouse | Unknown source (supplied by client); no watermark | **Not confirmed - replace with licensed copy** |
| `rent-and-lease/afienya-shop-space.webp` | `15.jpg` | Rent & Lease: Street-front shop space | Getty Images preview (watermarked; credit shown: Mitch Diamond; ID 593432551; supplied by client) | **Not confirmed - replace with licensed copy** |
| `rent-and-lease/edmonton-office.webp` | `20.jpg` | Rent & Lease: Private small office | Unknown source (supplied by client); no watermark | **Not confirmed - replace with licensed copy** |
| `rent-and-lease/edmonton-co-living-room.webp` | `17.jpg` | Rent & Lease: Co-living room | Unknown source (supplied by client); no watermark | **Not confirmed - replace with licensed copy** |
| `rent-and-lease/edmonton-warehouse.webp` | `18.jpg` | Rent & Lease: Light-industrial warehouse | Unknown source (supplied by client); no watermark; black-and-white image | **Not confirmed - replace with licensed copy** |
| `events/wedding-planning.webp` | `27.jpg` | Events: Wedding planning | Unknown source (supplied by client); no watermark; wedding portrait of identifiable people | **Not confirmed - confirm the licence and the couple's consent, or replace** |
| `events/funeral-planning.webp` | `3.jpg` | Events: Funeral planning | Dreamstime preview (watermark across the photo; supplied by client) | **Not confirmed - replace with licensed copy** |
| `events/stage-backdrop-decor.webp` | `26.jpg` | Events: Stage & backdrop decor | Unknown source (supplied by client); no watermark | **Not confirmed - replace with licensed copy** |
| `events/balloon-floral-decor.webp` | `25.jpg` | Events: Balloon & floral decor | Unknown stock source (supplied by client); faint repeating watermark (looks like Dreamstime) | **Not confirmed - replace with licensed copy** |
| `events/catering-coordination.webp` | `24.jpg` | Events: Catering coordination | Unknown stock source (supplied by client); faint repeating watermark (looks like Dreamstime) | **Not confirmed - replace with licensed copy** |
| `events/photography-video.webp` | `23.jpg` | Events: Photography & video | Getty Images preview (watermarked; credit shown: Alexander Shelegov; ID 1335978911; supplied by client) | **Not confirmed - replace with licensed copy** |
| `events/sound-dj-mc.webp` | `22.jpg` | Events: Sound, DJ & MC | Unknown source (supplied by client); no watermark | **Not confirmed - replace with licensed copy** |
| `good-to-eat/jollof-grilled-chicken.webp` | `34.jpg` | Good to Eat: Jollof rice & grilled chicken | Shutterstock preview (the file includes a Shutterstock footer line; ID 2585552247; supplied by client) | **Not confirmed - replace with licensed copy** |
| `good-to-eat/waakye.webp` | `30.jpg` | Good to Eat: Waakye | Unknown source (supplied by client); transparent-PNG checkerboard baked into the picture | **Not confirmed - replace with a clean copy** |
| `good-to-eat/banku-tilapia.webp` | `29.jpg` | Good to Eat: Banku & tilapia | Dreamstime preview (tiled watermark + blue banner; credit shown: Mieszko9; ID 398333746; supplied by client) | **Not confirmed - replace with licensed copy** |
| `good-to-eat/kelewele.webp` | `33.jpg` | Good to Eat: Kelewele | Unknown stock source (supplied by client); faint repeating watermark (looks like Dreamstime) | **Not confirmed - replace with licensed copy** |
| `good-to-eat/poutine.webp` | `32.jpg` | Good to Eat: Poutine | Unknown source (supplied by client); no watermark | **Not confirmed - replace with licensed copy** |
| `good-to-eat/suya-skewers.webp` | `31.jpg` | Good to Eat: Suya skewers | Unknown source (supplied by client); no watermark | **Not confirmed - replace with licensed copy** |

The original hero files are kept, under the names they were supplied with, in `_assets/photos/_originals/`.
The six Artisan & Carpenter listing photos were supplied as `7.jpg` - `12.jpg` (a later batch, reusing file names of earlier ones - the
"Supplied as" column is only meaningful per batch); the unmodified files sit in `_assets/photos/artisan-carpenter/` under their listing ids.
The six Fix it Now listing photos were supplied as `1.jpg` - `6.jpg` (a second batch with the same file names as the Health & Wellness one); the
unmodified files sit in `_assets/photos/fixit-now/` under their listing ids (see the "Supplied as" column).
The six Health & Wellness listing photos were supplied as `1.jpg` - `6.jpg`; the unmodified files now sit in
`_assets/photos/health-wellness/` under their item ids (the "Supplied as" column says which was which).
The Buy Any Car hero was supplied as `7.jpg`; the unmodified file is `_assets/photos/buy-any-car/hero.jpg`.
The six Buy Any Car listing photos were supplied as `8.jpg` - `13.jpg`; the unmodified files sit in
`_assets/photos/buy-any-car/` under their listing ids (see the "Supplied as" column).
The Rent & Lease hero was supplied as `14.jpg`; the unmodified file is `_assets/photos/rent-and-lease/hero.jpg`.
The six Rent & Lease listing photos were supplied as `15.jpg` - `20.jpg`; the unmodified files sit in
`_assets/photos/rent-and-lease/` under their listing ids (see the "Supplied as" column).
The Property Booking hero was supplied as a chat attachment; the file as received is `_assets/photos/property-booking/hero.jpg`.
The six Property Booking listing photos were supplied as chat attachments; the files as received sit in
`_assets/photos/property-booking/` under their listing ids ("Supplied as" gives their order in that message).
The Events hero was supplied as `21.webp` at 1732 x 1155 px (`npm run photos` shrinks anything wider than 1200 px to keep pages
fast); the unmodified file is `_assets/photos/events/hero.webp`.
The six Events listing photos were supplied as `22.jpg` - `27.jpg`; the unmodified files sit in `_assets/photos/events/`
under their listing ids (see the "Supplied as" column).
The Good to Eat hero was supplied as `28.jpg`; the unmodified file is `_assets/photos/good-to-eat/hero.jpg`.
The six Good to Eat listing photos were supplied as `29.jpg` - `34.jpg`; the unmodified files sit in
`_assets/photos/good-to-eat/` under their listing ids (see the "Supplied as" column).
The Professional Services hero was supplied as `35.jpg`; the unmodified file is `_assets/photos/professional-services/hero.jpg`.
The six Professional Services listing photos were supplied as `36.jpg` - `41.jpg`; the unmodified files sit in
`_assets/photos/professional-services/` under their listing ids (see the "Supplied as" column).
The Building Supplies hero was replaced on 2026-12-04 with a client-supplied `1.jpg` (the earlier `43.webp` was removed); the unmodified file is `_assets/photos/building-supplies/hero.jpg`.
The six Building Supplies listing photos were supplied as `44.jpg` - `49.jpg` (`45.webp` is a WebP); the unmodified files sit in
`_assets/photos/building-supplies/` under their listing ids (see the "Supplied as" column).

When you add more photos, record each one in the table above (one row per file in `public/images/`), e.g.:

| File in `public/images/` | Supplied as | Used for | Source / photographer | Licence (e.g. Unsplash License, Pexels License, CC0, client-owned) |
|---|---|---|---|---|
| _example:_ `good-to-eat/hero.webp` | `jollof.jpg` | Good to Eat | _Name - https://..._ | _Unsplash License_ |

Notes
- Unsplash / Pexels / Pixabay licences allow free commercial use without attribution, but keep this record anyway.
- Do not present stock photos as real customers, staff, vehicles or offices.
- For real client photos (team, vehicles, offices) record "Client-owned" and get written permission from anyone who is recognisable.
