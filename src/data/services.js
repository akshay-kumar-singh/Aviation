// All service text lives here, so changes from the client only need this file.
export const SERVICES = [
  {
    slug: 'private-jet-charter',
    name: 'Private Jet Charter',
    short: 'Your own aircraft, on your own timetable.',
    image: 'jet',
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
        'Weddings: family and guest flights, and arrivals by helicopter',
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

export const findService = (slug) => SERVICES.find((service) => service.slug === slug)
