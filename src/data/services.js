import { HINDI } from './services.hi.js'

// All English service text lives here, and the Hindi version is in services.hi.js.
// `flight` is the aircraft used for flying times on the enquiry page. Without it, the better one for the route is used.
const ENGLISH = [
  {
    slug: 'private-jet-charter',
    name: 'Private Jet Charter',
    short: 'Your own aircraft, on your own timetable.',
    image: 'jet',
    flight: 'jet',
    alt: 'White private jet on the apron at sunset with its steps down',
    lede: 'Fly direct to the airport closest to your meeting, leave when you’re ready, and be home the same night.',
    points: {
      title: 'A jet is the right choice when',
      items: [
        'You have two or three cities to cover in one day',
        'There’s no direct airline flight, or the timings don’t work',
        'Your team needs to talk freely on the way',
        'You’re travelling with family, older relatives or a lot of luggage',
      ],
    },
    table: {
      title: 'Which size of aircraft?',
      columns: ['Aircraft', 'Seats', 'Suits'],
      rows: [
        ['Turboprop', '6 to 9', 'Short runways, and hops of up to about two hours'],
        ['Light jet', '5 to 7', 'Quick trips between cities'],
        ['Midsize jet', '7 to 9', 'Most domestic routes, with more cabin and baggage space'],
        ['Large jet', '10 to 16', 'Long routes, bigger groups and trips abroad'],
      ],
      note: 'Typical figures, to help you choose. What we offer for your trip depends on the aircraft available that day.',
    },
    notes: {
      title: 'What goes into the price',
      items: [
        ['Flying time', 'Usually the biggest part of the bill. Distance and aircraft size decide it.'],
        ['Bringing the aircraft to you', 'If it’s parked in another city, it has to fly in first and go home afterwards.'],
        ['Airports and crew', 'Landing, parking and handling charges, plus the crew’s stay if you keep the aircraft overnight.'],
      ],
    },
  },
  {
    slug: 'helicopter-charter',
    name: 'Helicopter Charter',
    short: 'Short hops, straight past the slow road.',
    image: 'helicopter',
    flight: 'helicopter',
    alt: 'Dark blue helicopter in flight against an evening sky',
    lede: 'Skip the drive. Land at a helipad, or a cleared site, close to where you’re going.',
    points: {
      title: 'A helicopter is the right choice when',
      items: [
        'The trip is short, up to roughly 400 km',
        'There’s no airport nearby: hill towns, estates, project sites',
        'The road would take half the day',
        'You want to arrive at the venue itself',
      ],
    },
    table: {
      title: 'Jet or helicopter?',
      columns: ['', 'Jet', 'Helicopter'],
      rows: [
        ['Best distance', '200 km and up', 'Up to about 400 km'],
        ['Lands at', 'Airports with a suitable runway', 'Airports, helipads and cleared sites'],
        ['Night flying', 'Yes, where the airport allows it', 'Rarely'],
        ['Typical seats', '5 to 16', '4 to 12'],
      ],
      note: 'General guidance. We’ll confirm what’s possible for your route and date.',
    },
    notes: {
      title: 'Good to know before you book',
      items: [
        ['Daylight and weather', 'Helicopters mostly fly by day and in clear weather, so we plan around sunrise, sunset and visibility.'],
        ['Landing sites', 'Away from an airport or helipad, a landing site needs permission. Tell us the place early and we’ll check what’s possible.'],
        ['Weight', 'We’ll ask how much passengers and bags weigh, because it decides the helicopter and the fuel. Soft bags load more easily than hard cases.'],
      ],
    },
  },
  {
    slug: 'air-ambulance',
    name: 'Air Ambulance',
    short: 'When a patient can’t wait for the road.',
    image: 'ambulance',
    alt: 'White jet with a blue medical cross on its side, parked at night',
    lede: 'When a patient needs a hospital in another city, we plan the aircraft, the medical care on board and the ambulances at both ends as one trip.',
    alert: 'In an emergency, call 112 first. This website only sends an email, so it is not the fastest way to get help.',
    points: {
      title: 'When an air ambulance helps',
      items: [
        'The right hospital or specialist is in another city',
        'The road would take too long, or be too hard on the patient',
        'The patient can’t sit up in a normal airline seat',
        'Someone was taken ill while travelling and needs to come home',
      ],
    },
    notes: {
      title: 'What to have ready',
      items: [
        ['The patient’s condition', 'The diagnosis, and whether oxygen, a ventilator or a stretcher is needed. This decides the medical team and equipment.'],
        ['Both hospitals', 'The doctor treating the patient now, and the hospital that has agreed to admit them.'],
        ['Fit to fly', 'A doctor needs to confirm that the patient can fly. Keep the medical papers and an ID close at hand.'],
      ],
    },
  },
  {
    slug: 'pilgrimage-by-helicopter',
    name: 'Pilgrimage by Air',
    short: 'Vaishno Devi, Kedarnath and the Char Dham.',
    image: 'pilgrimage',
    alt: 'Helicopter flying towards a hill temple in front of snow-covered mountains',
    lede: 'Private charter trips to Vaishno Devi, Kedarnath and the Char Dham, so the family spends its time at the temple and not on the road.',
    points: {
      title: 'Journeys we plan',
      items: [
        'Vaishno Devi: fly to Jammu, then on to Katra',
        'Kedarnath, usually starting from Dehradun',
        'Char Dham: Yamunotri, Gangotri, Kedarnath and Badrinath in one trip',
        'Trips with parents and grandparents, at a pace that suits them',
      ],
    },
    notes: {
      title: 'Good to know before you plan',
      items: [
        ['Shuttle tickets are separate', 'We arrange private charters. Seats on the regular helicopter shuttles to Kedarnath and Vaishno Devi are sold only on the official websites.'],
        ['Season', 'The Char Dham temples are open from about late April or May until October or November. Vaishno Devi is open all year.'],
        ['Mountain weather', 'Hill flights depend on clear skies and can be delayed or stopped at short notice. Keep a spare day in your plan.'],
      ],
    },
  },
  {
    slug: 'wedding-helicopter',
    name: 'Wedding Helicopter & Flower Shower',
    short: 'A grand entry, and petals from the sky.',
    image: 'wedding',
    alt: 'Helicopter dropping flower petals over a lit palace at dusk',
    flight: 'helicopter',
    lede: 'Bring the bride or groom in by helicopter, or shower the baraat and the guests with flowers from above.',
    points: {
      title: 'What we can plan',
      items: [
        'The entry: the groom, the bride or the couple arriving by helicopter',
        'The vidaai, with the couple leaving by air',
        'A flower shower over the baraat, the mandap or the guests',
        'Flower showers for religious processions, inaugurations and other big days',
      ],
    },
    notes: {
      title: 'What to settle early',
      items: [
        ['Landing site', 'An open, level ground close to the venue, clear of wires, trees and tents. Send us the location and we’ll check it.'],
        ['Permissions', 'Landing at a venue and dropping flowers both need permission, so tell us the date as soon as it’s fixed.'],
        ['Daylight', 'Helicopters mostly fly by day. If the function is in the evening, plan the entry before sunset.'],
      ],
    },
  },
  {
    slug: 'election-helicopter',
    name: 'Election Helicopter',
    short: 'More rallies in a day, less time on the road.',
    image: 'election',
    alt: 'Helicopter above a large crowd waving plain flags at sunset',
    flight: 'helicopter',
    lede: 'Helicopters for election campaigns, so candidates and speakers can reach several meetings in one day.',
    points: {
      title: 'What we plan for',
      items: [
        'Several rallies in different places on the same day',
        'Towns and villages far from an airport',
        'Leaders and speakers joining from another city by jet',
        'A helicopter kept for you across the campaign dates',
      ],
    },
    notes: {
      title: 'What helps us plan',
      items: [
        ['The day’s programme', 'Every stop, in order, with the time needed at each one. We’ll tell you what fits into daylight.'],
        ['Helipads and permissions', 'Each landing site needs permission from the local administration. The earlier you share the list, the better.'],
        ['Book early', 'Helicopters get booked quickly once election dates are announced.'],
      ],
    },
  },
  {
    slug: 'luxury-travel-solutions',
    name: 'Luxury Travel Solutions',
    short: 'Cars, stays and meals, arranged around the flight.',
    image: 'travel',
    alt: 'Traveller in a dark suit walking towards the steps of a private jet',
    lede: 'The flight is one part of the trip. Tell us the rest and we’ll plan it around your departure.',
    points: {
      title: 'What we can arrange',
      items: [
        'A car to the aircraft, and another waiting when you land',
        'Hotels and villas, timed to match your flights',
        'Meals on board, including vegetarian, Jain and other preferences',
        'Help at the airport for children, older travellers and wheelchair users',
        'A helicopter for the last stretch after a jet',
      ],
    },
    notes: {
      title: 'How it works',
      items: [
        ['One plan', 'Flights, cars and stays in a single plan, in order, instead of five separate bookings.'],
        ['One contact', 'If something moves, you tell one person and they move the rest.'],
        ['Your preferences', 'Food, seating, privacy. Tell us once and we’ll pass it on.'],
      ],
    },
  },
  {
    slug: 'special-event-vip-travel',
    name: 'Special Event & VIP Travel',
    short: 'Weddings, delegations and big days, moved on time.',
    image: 'event',
    alt: 'Domed palaces lit up against the sky at dusk',
    lede: 'Weddings, launches, match days and official visits: the days when many people need to arrive at the right time.',
    points: {
      title: 'What we plan for',
      items: [
        'Weddings: flights for family and guests',
        'Company events, roadshows and investor visits',
        'Delegations and official visits',
        'Sport, concerts and festivals',
      ],
    },
    notes: {
      title: 'What helps us plan',
      items: [
        ['Numbers and cities', 'How many people, from which cities, and when the last of them must arrive.'],
        ['Dates', 'Wedding season and big match days fill up early, for aircraft and for parking. The sooner we know, the more choice you have.'],
        ['Privacy', 'Tell us if the visit needs to stay quiet or has its own security team, and who we should speak to.'],
      ],
    },
  },
]

const BY_LANG = {
  en: ENGLISH,
  hi: ENGLISH.map((service) => ({ ...service, ...HINDI[service.slug] })),
}

export const SLUGS = ENGLISH.map((service) => service.slug)
export const getServices = (lang) => BY_LANG[lang]
export const findService = (slug, lang = 'en') => BY_LANG[lang].find((service) => service.slug === slug)
