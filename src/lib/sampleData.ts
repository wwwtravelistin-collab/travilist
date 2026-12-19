import { Trip, Destination, Category, Banner, SiteSettings } from '../types/travel';

export const DEFAULT_LOGO_URL =
  'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgbH-4bgHiWlRJBTYFKz86v9mO-9ig3idUWLyqNaL1cW6Ur4jpUcDVZ4AfuZSlgyz9AhBOnCjVibU49ii92w9TScjmlUbvsYLoq6WsrROIIEaSZ52vH9NVRiKxWaru1IbNRPy2xKCdOEJxKrjSdgo5UJjEphgRo7PuJdx56Glwh7F4fVR0fyCWlw1fzQtU/s1600/image.png';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: 'The Travelist',
  tagline: 'Curated Road Trips, High-Altitude Expeditions & Unscripted Journeys',
  logoUrl: DEFAULT_LOGO_URL,
  whatsappNumber: '+91 7987395846',
  contactPhone: '+91 7987395846',
  contactEmail: 'explore@thetravelist.in',
  address: 'Indiranagar, Bengaluru, Karnataka & New Delhi, India',
  instagramUrl: 'https://www.instagram.com/thetravelist.in/',
  instagramHandle: '@thetravelist.in',
  heroHeadline: 'Life is Short. Travel Deep.',
  heroSubheadline: 'Small group expeditions, handpicked stays, and soulful road journeys across the Himalayas, Northeast, and beyond.',
  defaultCurrency: '₹',
  footerText: 'The Travelist designs experiential journeys for curious souls who crave untamed nature, rich storytelling, and genuine camaraderie on the road.',
  announcementText: '✨ 2026 Himalayan & Northeast Expedition Batches Now Open!',
  announcementCtaText: 'Explore Dates →',
  announcementTripSlug: '',
  suggestionsEyebrow: 'Handpicked & Curated',
  suggestionsTitle: 'Featured Expeditions',
  suggestionsDescription: 'Road trips, high-altitude passes, and pristine rainforest trails crafted by seasoned travel captains.',
  suggestedTripIds: [],
  canonicalBaseUrl: '',
  seoTitle: 'The Travelist | Domestic & International Tour Packages',
  seoDescription: 'Discover exciting domestic and international tour packages with The Travelist. Explore group tours, customized holidays, destinations and travel experiences across India and around the world.',
  seoKeywords: 'The Travelist, Travel Packages in India, Domestic Tour Packages, International Tour Packages, Group Tour Packages, Customized Holiday Packages, Affordable Tour Packages, Holiday Packages',
  defaultNoIndex: false
};

export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'banner-spiti',
    title: 'The Great Spiti Valley 4x4 Overland',
    subtitle: 'Cross Kunzum Pass, camp by the turquoise shores of Chandratal, and send postcards from the highest post office on Earth.',
    imageUrl: 'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=1920&q=80',
    ctaText: 'Explore Spiti Expedition',
    ctaLink: '/trips/spiti-valley-overland-expedition',
    isActive: true,
    order: 1,
    createdAt: '2026-01-10T00:00:00.000Z'
  },
  {
    id: 'banner-meghalaya',
    title: 'Meghalaya: Living Bridges & Crystal Waters',
    subtitle: 'Hike through living root bridges, cliff jump into crystalline rivers of Dawki, and chase roaring waterfalls in Cherrapunji.',
    imageUrl: 'https://images.unsplash.com/photo-1590740608678-b32810e82c5f?auto=format&fit=crop&w=1920&q=80',
    ctaText: 'View Meghalaya Trail',
    ctaLink: '/trips/meghalaya-living-root-bridges',
    isActive: true,
    order: 2,
    createdAt: '2026-01-11T00:00:00.000Z'
  },
  {
    id: 'banner-ladakh',
    title: 'Ladakh: The Land of High Passes',
    subtitle: 'Ride through Khardung La, camp under billions of stars in Nubra Valley, and witness the shifting blues of Pangong Tso.',
    imageUrl: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1920&q=80',
    ctaText: 'Discover Ladakh Batches',
    ctaLink: '/trips/ladakh-high-altitude-odyssey',
    isActive: true,
    order: 3,
    createdAt: '2026-01-12T00:00:00.000Z'
  }
];

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-himalayan',
    name: 'Himalayan Expeditions',
    slug: 'himalayan-expeditions',
    description: 'High-altitude passes, remote mountain valleys, and alpine road trips.',
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'cat-road-trips',
    name: 'Road Trips & Overlanding',
    slug: 'road-trips',
    description: 'Cinematic highway trails in rugged 4x4 vehicles and tempo cruisers.',
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'cat-northeast',
    name: 'Northeast Offbeat',
    slug: 'northeast-offbeat',
    description: 'Living bridges, mist-cloaked rainforests, and tribal culture.',
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'cat-backpacking',
    name: 'Backpacking & Group Trips',
    slug: 'backpacking',
    description: 'Solo-friendly small-group journeys designed for young wanderers.',
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'cat-coastal',
    name: 'Coastal & Heritage',
    slug: 'coastal-heritage',
    description: 'Calm backwaters, golden sand deserts, and ancient temple ruins.',
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'cat-international',
    name: 'International Escapes',
    slug: 'international-escapes',
    description: 'Curated pocket-friendly cross-border expeditions.',
    createdAt: '2026-01-01T00:00:00.000Z'
  }
];

export const INITIAL_DESTINATIONS: Destination[] = [
  {
    id: 'dest-spiti',
    name: 'Spiti Valley',
    slug: 'spiti-valley',
    stateOrCountry: 'Himachal Pradesh, India',
    description: 'The cold desert mountain valley known for moonscapes, 1000-year-old Buddhist monasteries, and star-studded galactic skies.',
    coverImage: 'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=800&q=80',
    highlights: ['Key Monastery', 'Chandratal Lake', 'Hikkim World’s Highest Post Office', 'Kunzum Pass'],
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'dest-meghalaya',
    name: 'Meghalaya',
    slug: 'meghalaya',
    stateOrCountry: 'Northeast India',
    description: 'The Adobe of Clouds. Home to emerald rivers, mysterious limestone caves, and ancient bio-engineered living root bridges.',
    coverImage: 'https://images.unsplash.com/photo-1590740608678-b32810e82c5f?auto=format&fit=crop&w=800&q=80',
    highlights: ['Double Decker Root Bridge', 'Dawki Umngot River', 'Nohkalikai Falls', 'Krang Shuri'],
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'dest-ladakh',
    name: 'Ladakh',
    slug: 'ladakh',
    stateOrCountry: 'Ladakh (UT), India',
    description: 'Raw, rugged, and spiritual. The roof of the world featuring shimmering alpine lakes, dramatic prayer flags, and desert dunes.',
    coverImage: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80',
    highlights: ['Pangong Tso', 'Nubra Valley Hunder Dunes', 'Khardung La Pass', 'Turtuk Border Village'],
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'dest-kerala',
    name: 'Kerala',
    slug: 'kerala',
    stateOrCountry: 'South India',
    description: 'God’s Own Country with emerald tea plantations in Munnar, spice sanctuaries in Thekkady, and tranquil Alleppey canals.',
    coverImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    highlights: ['Munnar Tea Gardens', 'Alleppey Houseboat', 'Varkala Cliff', 'Periyar Wildlife'],
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'dest-rajasthan',
    name: 'Rajasthan',
    slug: 'rajasthan',
    stateOrCountry: 'Western India',
    description: 'Golden sand dunes, majestic hill forts, folk melodies, and astronomical desert sunsets in Jaisalmer and Jodhpur.',
    coverImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
    highlights: ['Jaisalmer Sam Dunes', 'Mehrangarh Fort', 'Blue City Walks', 'Desert Camp & Stargazing'],
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'dest-vietnam',
    name: 'Vietnam',
    slug: 'vietnam',
    stateOrCountry: 'Southeast Asia',
    description: 'Limestone karsts jutting out of turquoise emerald seas, lantern-lit alleys of Hoi An, and sensory street food in Hanoi.',
    coverImage: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
    highlights: ['Ha Long Bay Cruise', 'Hoi An Ancient Lantern Town', 'Ninh Binh River Rowboats', 'Train Street Hanoi'],
    createdAt: '2026-01-01T00:00:00.000Z'
  }
];

export const INITIAL_TRIPS: Trip[] = [
  {
    id: 'trip-spiti-valley',
    title: 'Spiti Valley: The 4x4 Himalayan Circuit',
    slug: 'spiti-valley-overland-expedition',
    destination: 'Spiti Valley',
    destinationId: 'dest-spiti',
    category: 'Himalayan Expeditions',
    isInternational: false,
    shortDescription: 'Traverse the middle land between Tibet and India. Cross 15,000 ft mountain passes, camp beside the crescent moon lake of Chandratal, and visit ancient clifftop monasteries.',
    description: 'An iconic overland circuit taking you from the lush green pine forests of Shimla to the barren, majestic moonscapes of Spiti. We travel in small, curated groups of 10-12 like-minded wanderers with our seasoned mountain captains. Experience village homestays, fossil hunting in Langza, tasting seabuckthorn tea, and standing on the edge of the world at Dhankar.',
    coverImage: 'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80'
    ],
    startDate: '2026-11-08',
    endDate: '2026-11-15',
    departureDates: ['2026-11-08', '2026-11-22', '2026-12-06', '2026-12-20'],
    durationDays: 8,
    durationNights: 7,
    departurePoint: 'Delhi (Majnu Ka Tilla) / Chandigarh',
    routeStops: ['Delhi', 'Shimla', 'Kalpa', 'Nako', 'Tabo', 'Kaza', 'Key Monastery', 'Hikkim', 'Chandratal', 'Manali'],
    mapUrl: 'https://www.google.com/maps/dir/Delhi/Shimla/Kalpa/Kaza/Chandra+Taal/Manali/Delhi',
    itinerary: [
      {
        day: 1,
        title: 'Delhi to Shimla / Narkanda',
        description: 'Board our luxury tempo traveler from Delhi evening. Drive into the crisp lower Himalayan foothills through the Apple heartland of Narkanda.',
        meals: 'Dinner on arrival',
        stay: 'Cozy Valley Resort in Narkanda',
        highlights: ['Overnight highway transit', 'Sunrise in the apple orchards']
      },
      {
        day: 2,
        title: 'Narkanda to Kalpa (Kinnaur Valley)',
        description: 'Drive along the roaring Sutlej River through the famous Kinnaur rock-cut highway. Reach the idyllic village of Kalpa facing the sacred Kinner Kailash peak.',
        meals: 'Breakfast & Dinner',
        stay: 'Traditional Wooden Lodge in Kalpa',
        highlights: ['Suicide Point Cliff', 'Sunset glow over Mount Kinner Kailash']
      },
      {
        day: 3,
        title: 'Kalpa to Kaza via Nako Lake & Gue Mummy',
        description: 'Enter the desert mountains. Visit the emerald green high-altitude Nako Lake and the 500-year-old naturally preserved monk mummy in Gue village.',
        meals: 'Breakfast & Dinner',
        stay: 'Homestay / Boutique Hotel in Kaza',
        highlights: ['Gue Monk Mummy shrine', 'Spiti River Confluence']
      },
      {
        day: 4,
        title: 'Kaza Local: Key Monastery, Kibber & Chicham Bridge',
        description: 'Visit the world-renowned 1000-year-old Key Gompa. Cross Chicham Bridge—Asia’s highest suspension bridge at 13,596 ft—over a 1,000 ft deep gorge.',
        meals: 'Breakfast & Dinner',
        stay: 'Boutique Hotel in Kaza',
        highlights: ['Meditation halls of Key Gompa', 'Chicham Bridge adrenaline view']
      },
      {
        day: 5,
        title: 'Highest Villages Circuit: Hikkim, Komic & Langza',
        description: 'Send a handwritten postcard to your loved ones from Hikkim (14,567 ft). Visit Komic (highest motorable village) and the giant Buddha statue watching over Langza.',
        meals: 'Breakfast & Dinner',
        stay: 'Boutique Hotel in Kaza',
        highlights: ['Posting letters at Hikkim Post Office', 'Fossil searching in Langza', 'Stargazing at 14,000 ft']
      },
      {
        day: 6,
        title: 'Kaza to Chandratal via Kunzum Pass (15,060 ft)',
        description: 'Drive over the mighty Kunzum La prayer flag stupa. Hike 2 km to the crescent-shaped sacred Chandratal lake. Camp in alpine tents under the Milky Way.',
        meals: 'Breakfast & Camp Dinner',
        stay: 'Luxury Swiss Camp / Alpine Dome near Chandratal',
        highlights: ['Kunzum Pass prayer ceremony', 'Sunset reflection over Chandratal Lake', 'Astrophotography session']
      },
      {
        day: 7,
        title: 'Chandratal to Manali via Atal Tunnel',
        description: 'Navigate the rugged riverbed crossings of Batal and Chhatru. Cross into Solang Valley through the engineering marvel of Atal Tunnel. Evening at Old Manali cafes.',
        meals: 'Breakfast & Celebration Dinner',
        stay: 'Boutique Riverside Stay in Old Manali',
        highlights: ['Off-road stream crossings', 'Celebration campfire in Old Manali']
      },
      {
        day: 8,
        title: 'Manali Leisure & Departure to Delhi',
        description: 'Morning walk through Hadimba pine forests and cafe hopping in Old Manali. Board the evening Volvo back to Delhi with unforgettable lifetime memories.',
        meals: 'Breakfast',
        stay: 'Overnight journey back home',
        highlights: ['Cafe culture', 'Souvenir shopping', 'Return to Delhi']
      }
    ],
    pricePerPerson: 24999,
    packageOptions: [
      { id: 'quad', name: 'Quad Sharing (4 per room/camp)', price: 22499, description: 'Budget friendly for groups of friends' },
      { id: 'triple', name: 'Triple Sharing (3 per room/camp)', price: 24999, description: 'Standard recommendation' },
      { id: 'double', name: 'Double Sharing (2 per room/camp)', price: 27999, description: 'Ideal for couples & solo travelers with private room' }
    ],
    inclusions: [
      'Delhi to Delhi round-trip transit in sanitized Force Urbania / Tempo Traveler',
      '7 Nights stay in handpicked boutique hotels, wooden chalets & luxury dome camps',
      '14 Meals (7 Breakfasts & 7 Dinners, fresh & hot local / Indian menu)',
      'Experienced Travelist Road Captain & high-altitude certified wilderness guide',
      'All inner line permits, green fees, and toll taxes',
      'Oxygen cylinder & comprehensive first-aid medical kit onboard 24/7',
      'Bonfire and stargazing sessions (weather permitting)'
    ],
    exclusions: [
      'Lunch, snacks, and aerated beverages',
      'Any personal expenses, tips, or laundry',
      'Monastery camera fees or adventure activities (ATV, zipline)',
      'Travel insurance (recommended to obtain separately)',
      'Any emergency evacuation costs due to weather landslides'
    ],
    accommodation: 'Clean, verified homestays, heritage mountain lodges, and Swiss dome tents with attached washrooms (where terrain permits).',
    meals: 'Daily hot breakfasts and hearty dinners featuring fresh local Himalayan vegetables, dal, rice, rotis, eggs, and local delicacies.',
    thingsToCarry: 'Warm thermal inner layers, windproof fleece jacket, heavy down jacket, waterproof trekking shoes, sunglasses (UV 400), sunscreen SPF 50+, power bank, postpaid BSNL/Jio SIM card.',
    difficulty: 'Moderate',
    seatCapacity: 14,
    availableSeats: 4,
    bookingStatus: 'limited',
    cancellationPolicy: 'Full refund if cancelled 30+ days prior to departure. 50% refund between 15-29 days. Non-refundable if cancelled less than 15 days before departure.',
    faqs: [
      {
        question: 'Is Spiti safe for first-time solo travelers?',
        answer: 'Absolutely. Over 60% of our travelers are solo travelers, and around 50% are solo women. We foster an inclusive, safe, and respectful community atmosphere guided by trained captains.'
      },
      {
        question: 'How do you deal with Altitude Sickness (AMS)?',
        answer: 'Our itinerary starts via Shimla, giving your body 3 full days to naturally acclimatize before reaching 12,000+ feet. We carry medical oxygen and oximeters at all times.'
      },
      {
        question: 'Which mobile networks work in Spiti?',
        answer: 'Jio and BSNL postpaid/prepaid offer decent connectivity in Kaza. Airtel has limited reception. Expect minimal or zero network in Chandratal.'
      }
    ],
    isDraft: false,
    isFeatured: true,
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z'
  },
  {
    id: 'trip-meghalaya-trail',
    title: 'Meghalaya: Living Root Bridges & Crystal Waters',
    slug: 'meghalaya-living-root-bridges',
    destination: 'Meghalaya',
    destinationId: 'dest-meghalaya',
    category: 'Northeast Offbeat',
    isInternational: false,
    shortDescription: 'Trek to the ancient Jingkieng Nongriat double-decker root bridge, boat on the crystal-clear glass waters of Dawki, and explore secret cave cascades.',
    description: 'Immerse yourself in the prehistoric rainforests of the Khasi and Jaintia hills. This curated expedition takes you off the tourist radar into pristine bamboo trails, natural infinity pools, and sacred forests guarded by local indigenous folklore.',
    coverImage: 'https://images.unsplash.com/photo-1590740608678-b32810e82c5f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1590740608678-b32810e82c5f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1518457607834-6e8d80c183c5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80'
    ],
    startDate: '2026-11-14',
    endDate: '2026-11-19',
    departureDates: ['2026-11-14', '2026-11-28', '2026-12-12', '2026-12-26'],
    durationDays: 6,
    durationNights: 5,
    departurePoint: 'Guwahati Airport (GAU) / Railway Station',
    routeStops: ['Guwahati', 'Shillong', 'Cherrapunji (Sohra)', 'Nongriat', 'Mawlynnong', 'Dawki', 'Krang Shuri'],
    mapUrl: 'https://www.google.com/maps/dir/Guwahati/Shillong/Cherrapunji/Dawki/Guwahati',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Guwahati & Drive to Shillong',
        description: 'Meet the team at Guwahati Airport by noon. Drive through the scenic pine valleys past Umiam Lake (Barapani). Check into our bohemian stay in Shillong and visit Police Bazar.',
        meals: 'Welcome Dinner',
        stay: 'Heritage Boutique Stay in Shillong',
        highlights: ['Umiam Lake photo stop', 'Live indie music evening in Shillong']
      },
      {
        day: 2,
        title: 'Shillong to Cherrapunji (Sohra) & Waterfalls',
        description: 'Drive along the misty canyon roads of Sohra. Stand before the thunderous Nohkalikai Falls, walk through Mawsmai limestone cave, and visit Seven Sisters Falls.',
        meals: 'Breakfast & Dinner',
        stay: 'Valley Cliff Resort in Cherrapunji',
        highlights: ['Nohkalikai Falls vista', 'Mawsmai prehistoric cave exploration']
      },
      {
        day: 3,
        title: 'The Living Root Bridge & Rainbow Falls Trek',
        description: 'Descend 3,500 stone stairs into the rainforest of Tyrna. Walk across the 250-year-old Double Decker Living Root Bridge. Trek further to swim in the turquoise basin of Rainbow Falls.',
        meals: 'Breakfast & Homestay Dinner',
        stay: 'Rustic Village Homestay in Nongriat / Sohra Resort',
        highlights: ['Double Decker Bridge crossing', 'Natural spring swim at Rainbow Falls']
      },
      {
        day: 4,
        title: 'Mawlynnong & Dawki Umngot River Boating',
        description: 'Visit Mawlynnong, celebrated as Asia’s cleanest village. Head south to Dawki on the Indo-Bangladesh border. Take country wooden boats over crystal water so clear your boat appears to float on air.',
        meals: 'Breakfast & Riverside Dinner',
        stay: 'Riverside Camp at Shnongpdeng',
        highlights: ['Boating on transparent Dawki river', 'Campfire on river pebble beach', 'Indo-Bangla border viewpoint']
      },
      {
        day: 5,
        title: 'Cliff Jumping at Krang Shuri & Return to Shillong',
        description: 'Morning kayak session at Shnongpdeng. Drive to the mesmerizing turquoise cascade of Krang Shuri Falls in the Jaintia Hills for swimming and cliff jumps with life jackets. Evening back in Shillong.',
        meals: 'Breakfast & Dinner',
        stay: 'Boutique Hotel in Shillong',
        highlights: ['Swimming in Krang Shuri natural pool', 'Kayaking in Umngot river']
      },
      {
        day: 6,
        title: 'Laitlum Canyons & Departure to Guwahati',
        description: 'Early morning drive to the dramatic amphitheater of Laitlum Grand Canyons. Catch the shifting morning fog rolling over Khasi gorges. Drop off at Guwahati Airport by 4:00 PM.',
        meals: 'Breakfast',
        stay: 'Flight departure',
        highlights: ['Laitlum Grand Canyon ridge walk', 'Airport farewell']
      }
    ],
    pricePerPerson: 21500,
    packageOptions: [
      { id: 'standard', name: 'Standard Triple Sharing', price: 21500, description: 'Comfortable group sharing' },
      { id: 'twin', name: 'Twin / Couple Sharing', price: 24500, description: 'Private double room' }
    ],
    inclusions: [
      'Guwahati to Guwahati transit in private Innova / Force Cruiser',
      '5 Nights accommodation in scenic resorts, heritage stays, and riverside camps',
      'Daily breakfast and dinner',
      'Experienced Trip Captain and Khasi wilderness guides',
      'Dawki river boating and cliff jumping life jackets',
      'Entry tickets to caves, root bridge trails, and waterfalls'
    ],
    exclusions: [
      'Airfare to and from Guwahati',
      'Lunches and personal snacks',
      'Ziplining or scuba diving charges at Dawki (optional add-on)'
    ],
    accommodation: 'Boutique resort in Shillong, cliffside eco-lodge in Cherrapunji, and riverside glamping in Shnongpdeng.',
    meals: 'Wholesome North Indian, Khasi, and Continental meals included.',
    thingsToCarry: 'Quick-dry clothes, sturdy trekking shoes, water shoes/sandals, rain poncho, swimwear, bug spray, dry bag for electronics.',
    difficulty: 'Moderate',
    seatCapacity: 12,
    availableSeats: 6,
    bookingStatus: 'open',
    cancellationPolicy: 'Full refund 30+ days prior. 50% between 15-29 days. No refund within 14 days.',
    faqs: [
      {
        question: 'Can non-swimmers do water activities?',
        answer: 'Yes! Certified life jackets and river guides are mandatory for everyone. Even complete non-swimmers safely swim in Krang Shuri and Dawki.'
      },
      {
        question: 'How difficult is the Root Bridge trek?',
        answer: 'The descent is 3,500 steps and takes around 2 hours. Anyone with average fitness can complete it at an easy pace.'
      }
    ],
    isDraft: false,
    isFeatured: true,
    createdAt: '2026-01-16T00:00:00.000Z',
    updatedAt: '2026-01-16T00:00:00.000Z'
  },
  {
    id: 'trip-ladakh-odyssey',
    title: 'Ladakh High Altitude Odyssey: Leh, Nubra & Pangong',
    slug: 'ladakh-high-altitude-odyssey',
    destination: 'Ladakh',
    destinationId: 'dest-ladakh',
    category: 'Himalayan Expeditions',
    isInternational: false,
    shortDescription: 'The crown of India. Climb across Khardung La at 17,982 ft, ride Bactrian double-humped camels in Nubra, and witness the magic of Pangong Lake.',
    description: 'A meticulously curated high-altitude experience designed with proper acclimatization protocols. Discover centuries-old Tibetan monasteries, dramatic canyons of Sham Valley, the last Indian village of Turtuk, and celestial stargazing at Pangong.',
    coverImage: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80'
    ],
    startDate: '2026-11-20',
    endDate: '2026-11-26',
    departureDates: ['2026-11-20', '2026-12-04', '2026-12-18'],
    durationDays: 7,
    durationNights: 6,
    departurePoint: 'Leh Kushok Bakula Rimpochee Airport (IXL)',
    routeStops: ['Leh', 'Sham Valley', 'Khardung La', 'Nubra Valley', 'Turtuk', 'Pangong Tso', 'Chang La'],
    mapUrl: 'https://www.google.com/maps/dir/Leh/Diskit/Turtuk/Pangong+Tso/Leh',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Leh & Complete Rest for Acclimatization',
        description: 'Arrive at Leh Airport (11,500 ft). Transfer to our traditional Ladakhi hotel. Strict rest day to allow your lungs to adapt to high-altitude pressure. Gentle evening stroll around Leh Main Bazaar.',
        meals: 'Dinner',
        stay: 'Heated Hotel in Leh',
        highlights: ['Welcome Kahwa tea', 'Leh Main Bazaar sunset']
      },
      {
        day: 2,
        title: 'Sham Valley: Magnetic Hill, Sangam & Hall of Fame',
        description: 'Witness the gravity-defying illusion of Magnetic Hill, pay tribute at the Indian Army Hall of Fame, and watch the vivid meeting of Zanskar and Indus rivers at Sangam Point.',
        meals: 'Breakfast & Dinner',
        stay: 'Hotel in Leh',
        highlights: ['Sangam Confluence', 'Magnetic Hill demonstration', 'Gurudwara Pathar Sahib']
      },
      {
        day: 3,
        title: 'Leh to Nubra Valley via Khardung La (17,982 ft)',
        description: 'Ascend the legendary Khardung La pass. Descend into the high-altitude desert of Nubra. Visit the gigantic 106 ft Maitreya Buddha at Diskit Monastery and ride camels at Hunder white dunes.',
        meals: 'Breakfast & Dinner',
        stay: 'Deluxe Swiss Camp in Nubra Valley',
        highlights: ['Khardung La high-altitude pass', 'Diskit Maitreya Buddha', 'Hunder sand dunes safari']
      },
      {
        day: 4,
        title: 'Excursion to Turtuk: The Balti Border Hamlet',
        description: 'Drive along the Shyok River to Turtuk, part of Baltistan reclaimed by India in 1971. Walk through apricot orchards, meet warm Balti locals, and taste fresh buckwheat pancakes.',
        meals: 'Breakfast & Dinner',
        stay: 'Deluxe Swiss Camp in Nubra Valley',
        highlights: ['Turtuk historical palace & museum', 'Apricot orchards & organic farming']
      },
      {
        day: 5,
        title: 'Nubra to Pangong Tso via Shyok River Circuit',
        description: 'Scenic offbeat drive hugging the emerald Shyok River bed. Emerge onto the iconic shores of Pangong Tso (14,270 ft), the saltwater lake that shifts through seven shades of blue.',
        meals: 'Breakfast & Camp Dinner',
        stay: 'Lakeview Deluxe Camp in Spangmik',
        highlights: ['First glimpse of Pangong Tso', 'Sunset lake stroll', 'Milky Way photography']
      },
      {
        day: 6,
        title: 'Pangong to Leh via Chang La (17,688 ft)',
        description: 'Wake up to the golden sunrise over the Tibetan mountain ridges. Drive back to Leh crossing Chang La pass. Visit the architectural wonder of Thiksey Monastery (Mini Potala Palace).',
        meals: 'Breakfast & Farewell Dinner',
        stay: 'Hotel in Leh',
        highlights: ['Sunrise at Pangong Lake', 'Thiksey Monastery morning chanting', 'Farewell group dinner']
      },
      {
        day: 7,
        title: 'Farewell Leh & Departure',
        description: 'Early morning transfer to Leh Airport with a camera full of jaw-dropping frames and memories that stay forever in your heart.',
        meals: 'Breakfast',
        stay: 'Departure flight',
        highlights: ['Final aerial views of Himalayan snow peaks']
      }
    ],
    pricePerPerson: 28999,
    packageOptions: [
      { id: 'triple', name: 'Triple Sharing', price: 28999, description: 'Economical group sharing' },
      { id: 'double', name: 'Twin / Double Sharing', price: 32999, description: 'Private room throughout' }
    ],
    inclusions: [
      'Leh airport transfers and entire sightseeing in sanitized tempo traveler or SUV',
      '6 Nights accommodation (4 nights Leh, 2 nights luxury camps in Nubra & Pangong)',
      'Breakfast and dinner on all days',
      'Oxygen cylinder, medical kits & oximeter testing twice daily',
      'Ladakh Inner Line Permits, Wildlife fees & Red Cross environmental fund',
      'Travelist mountain leader with altitude certification'
    ],
    exclusions: [
      'Airfare to and from Leh',
      'Camel ride or ATV charges in Hunder',
      'Lunches and personal snacks'
    ],
    accommodation: 'Heated hotel in Leh with power backup, luxury dome camps with ensuite western bathrooms in Nubra and Pangong.',
    meals: 'Nutritious warm meals suited for high altitude digestion.',
    thingsToCarry: 'Windcheater jacket, thermal innerwear, fleece, woollen cap, neck gaiter, lip balm with SPF, sunglasses, moisturizing lotion.',
    difficulty: 'Moderate',
    seatCapacity: 14,
    availableSeats: 3,
    bookingStatus: 'limited',
    cancellationPolicy: '30+ days: 100% refund. 15-29 days: 50% refund. Less than 15 days: No refund.',
    faqs: [
      {
        question: 'Do I need a doctor’s checkup before coming?',
        answer: 'If you have asthma, severe hypertension, or heart conditions, please consult your physician. For healthy individuals, following our day-1 acclimatization protocol is completely sufficient.'
      }
    ],
    isDraft: false,
    isFeatured: true,
    createdAt: '2026-01-18T00:00:00.000Z',
    updatedAt: '2026-01-18T00:00:00.000Z'
  },
  {
    id: 'trip-vietnam-backpacking',
    title: 'Vietnam Backpacker Circuit: Hanoi, Halong Bay & Hoi An',
    slug: 'vietnam-backpacker-circuit',
    destination: 'Vietnam',
    destinationId: 'dest-vietnam',
    category: 'International Escapes',
    isInternational: true,
    shortDescription: 'From Hanoi’s buzzing street food lanes and train street to overnight cruise on emerald Halong Bay and lantern workshops in ancient Hoi An.',
    description: 'An unforgettable Southeast Asian cultural backpacking adventure crafted for curious young explorers. Sail past 1,600 limestone islands, row through Tam Coc caves, cycle past Hoi An rice paddies, and sip iced Vietnamese egg coffee.',
    coverImage: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1000&q=80'
    ],
    startDate: '2026-12-05',
    endDate: '2026-12-12',
    departureDates: ['2026-12-05', '2026-12-19', '2027-01-09'],
    durationDays: 8,
    durationNights: 7,
    departurePoint: 'Noi Bai International Airport (HAN), Hanoi',
    routeStops: ['Hanoi', 'Ninh Binh', 'Halong Bay', 'Da Nang', 'Hoi An'],
    mapUrl: 'https://www.google.com/maps/dir/Hanoi/Ninh+Binh/Halong+Bay/Da+Nang/Hoi+An',
    itinerary: [
      {
        day: 1,
        title: 'Xin Chao Hanoi: Old Quarter & Train Street',
        description: 'Arrive in Hanoi. Check in to our stylish boutique hotel in the heart of Old Quarter. Evening guided street food walk: taste authentic Pho, Banh Mi, and egg coffee beside Hanoi Train Street.',
        meals: 'Street Food Dinner',
        stay: 'Boutique Hotel in Hanoi Old Quarter',
        highlights: ['Hanoi Train Street spectacle', 'Guided Old Quarter foodie crawl']
      },
      {
        day: 2,
        title: 'Ninh Binh: Halong Bay on Land',
        description: 'Drive south to the dramatic karst landscapes of Ninh Binh. Climb 500 steps to Hang Mua viewpoint for panoramic limestone panoramas. Take a peaceful rowboat through Tam Coc river caves.',
        meals: 'Breakfast & Vietnamese Lunch',
        stay: 'Eco-lodge in Ninh Binh',
        highlights: ['Hang Mua Dragon Peak view', 'Sampan boat ride through caves']
      },
      {
        day: 3,
        title: 'Halong Bay Luxury Overnight Cruise',
        description: 'Board our traditional 4-star boutique cruise in Halong Bay. Sail past mythical karsts. Kayak through hidden sea grottoes, swim in emerald waters, and join sunset cooking class on the sundeck.',
        meals: 'Breakfast, Seafood Lunch & Dinner',
        stay: 'Deluxe Cabin on Halong Bay Cruise',
        highlights: ['Halong Bay limestone islands', 'Sea kayaking', 'Sunset party on top deck']
      },
      {
        day: 4,
        title: 'Sunrise Tai Chi & Flight to Da Nang / Hoi An',
        description: 'Morning Tai Chi on the sundeck as mist drifts over the karst islands. Visit Sung Sot (Surprise Cave). Disembark at noon and transfer to Hanoi airport for a short flight to Da Nang. Check into Hoi An.',
        meals: 'Breakfast & Brunch',
        stay: 'Boutique Resort in Hoi An',
        highlights: ['Sung Sot Cave stalactites', 'Arrival in Hoi An Ancient Town']
      },
      {
        day: 5,
        title: 'Hoi An: Lanterns, Coconut Basket Boats & Tailors',
        description: 'Ride spinny round bamboo basket boats through the Bay Mau coconut water forest. Afternoon walking tour of UNESCO-listed Hoi An ancient town: Japanese Covered Bridge and glowing silk lanterns along Thu Bon river.',
        meals: 'Breakfast & Local Dinner',
        stay: 'Boutique Resort in Hoi An',
        highlights: ['Coconut basket boat spinning fun', 'Releasing lanterns on Thu Bon river']
      },
      {
        day: 6,
        title: 'Ba Na Hills & Golden Hand Bridge',
        description: 'Take the world’s longest single-wire cable car to Sun World Ba Na Hills. Walk across the iconic Golden Hands Bridge suspended high above the clouds. Evening chill by An Bang beach.',
        meals: 'Breakfast',
        stay: 'Boutique Resort in Hoi An',
        highlights: ['Golden Bridge photo moments', 'An Bang Beach sunset cocktails']
      },
      {
        day: 7,
        title: 'Hoi An Countryside Cycling & Cooking Class',
        description: 'Cycle past serene water buffaloes and rice paddies to Tra Que organic herb village. Learn how to cook crispy Vietnamese pancakes (Banh Xeo) and fresh spring rolls with local chefs.',
        meals: 'Breakfast & Cooking Class Feast',
        stay: 'Boutique Resort in Hoi An',
        highlights: ['Organic farm cycling', 'Authentic cooking workshop', 'Farewell dinner']
      },
      {
        day: 8,
        title: 'Departure from Da Nang Airport',
        description: 'Enjoy a leisurely breakfast and last-minute custom souvenir shopping before our transfer to Da Nang International Airport (DAD) for return flights.',
        meals: 'Breakfast',
        stay: 'Departure flight',
        highlights: ['Farewell smiles & airport transfer']
      }
    ],
    pricePerPerson: 44999,
    packageOptions: [
      { id: 'standard', name: 'Twin / Double Sharing', price: 44999, description: 'Stay with a friend or matched roommate' },
      { id: 'solo', name: 'Solo Private Room Upgrade', price: 54999, description: 'Solo private room across all hotels & cruise' }
    ],
    inclusions: [
      '7 Nights stay (4-star hotels, luxury overnight cruise cabin, resort with pool)',
      'All internal transfers in private AC coaches',
      'Overnight cruise package in Halong Bay with kayak equipment',
      'Domestic flight ticket (Hanoi to Da Nang)',
      'Hanoi street food tour & Hoi An organic cooking class',
      'English-speaking Vietnamese guide + Travelist Trip Leader from India',
      'Entry tickets to Ba Na Hills & Golden Bridge cable car'
    ],
    exclusions: [
      'International flights (India - Hanoi / Da Nang - India)',
      'Vietnam E-Visa fee ($25 USD online)',
      'Personal shopping and alcoholic drinks'
    ],
    accommodation: '4-star boutique hotel in Hanoi, 4-star Halong Bay Cruise, and garden pool resort in Hoi An.',
    meals: 'Breakfast daily, Halong cruise meals, and specialty culinary experiences.',
    thingsToCarry: 'Passport with 6 months validity, lightweight summer clothing, light jacket for Halong evenings, comfortable walking sneakers, universal plug adapter.',
    difficulty: 'Easy',
    seatCapacity: 16,
    availableSeats: 5,
    bookingStatus: 'open',
    cancellationPolicy: 'Free cancellation up to 45 days prior. 50% between 30-44 days. Non-refundable under 30 days due to international hotel lock-ins.',
    faqs: [
      {
        question: 'How easy is the Vietnam E-Visa process?',
        answer: 'Very easy and done 100% online in 3 working days. We provide step-by-step guidance and support for obtaining the e-visa.'
      }
    ],
    isDraft: false,
    isFeatured: true,
    createdAt: '2026-01-20T00:00:00.000Z',
    updatedAt: '2026-01-20T00:00:00.000Z'
  },
  {
    id: 'trip-kerala-backwaters',
    title: 'Kerala: Tea Ridges, Spices & Private Houseboat',
    slug: 'kerala-backwaters-and-munnar',
    destination: 'Kerala',
    destinationId: 'dest-kerala',
    category: 'Coastal & Heritage',
    isInternational: false,
    shortDescription: 'Wake up to mist rolling over Munnar’s endless green tea gardens, track wildlife in Thekkady, and cruise slowly through Alleppey backwaters on a private Kettuvallam.',
    description: 'A soothing escape to God’s Own Country combining the cool crisp mountain breezes of the Western Ghats with the tranquil palm-fringed backwaters of Alleppey.',
    coverImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1000&q=80'
    ],
    startDate: '2026-11-25',
    endDate: '2026-11-29',
    departureDates: ['2026-11-25', '2026-12-10', '2026-12-24'],
    durationDays: 5,
    durationNights: 4,
    departurePoint: 'Cochin International Airport (COK) / Ernakulam Junction',
    routeStops: ['Kochi', 'Munnar', 'Thekkady', 'Alleppey', 'Kochi'],
    mapUrl: 'https://www.google.com/maps/dir/Kochi/Munnar/Thekkady/Alappuzha/Kochi',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Fort Kochi to Munnar Tea Trails',
        description: 'Meet at Kochi Airport. Drive up through Cheeyappara and Valara waterfalls into the misty hills of Munnar. Check into our hillside estate with infinity views.',
        meals: 'Dinner',
        stay: 'Tea Estate Resort in Munnar',
        highlights: ['Waterfall stops', 'Sunset over emerald tea gardens']
      },
      {
        day: 2,
        title: 'Munnar: Eravikulam National Park & Tea Museum',
        description: 'Morning hike through the sanctuary of endangered Nilgiri Tahr in Eravikulam. Visit an orthodox tea processing factory and sample fresh high-grown black teas.',
        meals: 'Breakfast & Dinner',
        stay: 'Tea Estate Resort in Munnar',
        highlights: ['Nilgiri Tahr spotting', 'Tea tasting experience']
      },
      {
        day: 3,
        title: 'Munnar to Thekkady: Spice Plantations & Kathakali',
        description: 'Drive along the cardamom hills to Periyar. Guided walking tour of organic pepper, cinnamon, and vanilla plantations. Evening live martial arts (Kalaripayattu) and Kathakali performance.',
        meals: 'Breakfast & Dinner',
        stay: 'Forest Lodge in Thekkady',
        highlights: ['Spice plantation discovery', 'Kalaripayattu martial art display']
      },
      {
        day: 4,
        title: 'Thekkady to Alleppey: Private Houseboat Experience',
        description: 'Board our traditional Kerala houseboat (Kettuvallam) at Alleppey. Cruise past water-lilies, traditional villages, and paddy fields below sea level. Freshly caught Karimeen fish cooked on board.',
        meals: 'Breakfast, Traditional Sadhya Lunch & Dinner',
        stay: 'Private Deluxe Houseboat in Alleppey',
        highlights: ['Slow cruising on backwaters', 'Candlelit dinner on water']
      },
      {
        day: 5,
        title: 'Alleppey to Fort Kochi Heritage Walk & Drop-off',
        description: 'Disembark after morning tea. Drive to Fort Kochi to see 500-year-old Chinese Fishing Nets and Jew Town cafes. Drop-off at Kochi Airport by 5:00 PM.',
        meals: 'Breakfast',
        stay: 'Return home',
        highlights: ['Chinese Fishing Nets', 'Antique shopping in Jew Town']
      }
    ],
    pricePerPerson: 18499,
    packageOptions: [
      { id: 'standard', name: 'Double / Twin Sharing', price: 18499, description: 'Standard couple or friend sharing' }
    ],
    inclusions: [
      'AC Vehicle throughout the journey from Kochi to Kochi',
      '3 Nights in luxury hillside tea resorts + 1 Night private houseboat stay',
      'All meals on the houseboat + daily breakfast and dinner at resorts',
      'Spice plantation entry and Kathakali show tickets',
      'Travelist host support'
    ],
    exclusions: [
      'Airfare to Kochi',
      'Personal shopping and ayurvedic massage treatments'
    ],
    accommodation: 'Hilltop tea plantation resorts and authentic air-conditioned deluxe houseboat.',
    meals: 'Kerala Sadhya, South Indian delicacies, and continental breakfast.',
    difficulty: 'Easy',
    seatCapacity: 12,
    availableSeats: 6,
    bookingStatus: 'open',
    cancellationPolicy: 'Full refund 30+ days. 50% between 15-29 days.',
    isDraft: false,
    isFeatured: false,
    createdAt: '2026-01-22T00:00:00.000Z',
    updatedAt: '2026-01-22T00:00:00.000Z'
  },
  {
    id: 'trip-rajasthan-royal-safari',
    title: 'Rajasthan: Golden Dunes & Royal Forts of the Thar',
    slug: 'rajasthan-royal-safari',
    destination: 'Rajasthan',
    destinationId: 'dest-rajasthan',
    category: 'Cultural & Heritage',
    isInternational: false,
    shortDescription: 'Witness golden sunsets over Jaisalmer’s Sam sand dunes, camp under desert stars with folk Kalbelia dancers, and marvel at the blue rooftops of Jodhpur.',
    description: 'Step into the land of kings, folk music, and legendary hospitality. From the towering ramparts of Mehrangarh Fort to desert dune bashing in 4x4 open jeeps.',
    coverImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1572978087968-3f5f3e9b119a?auto=format&fit=crop&w=1000&q=80'
    ],
    startDate: '2026-11-28',
    endDate: '2026-12-03',
    departureDates: ['2026-11-28', '2026-12-14', '2026-12-28'],
    durationDays: 6,
    durationNights: 5,
    departurePoint: 'Jaipur / Jodhpur Junction',
    routeStops: ['Jaipur', 'Pushkar', 'Jodhpur', 'Jaisalmer (Sam Sand Dunes)'],
    mapUrl: 'https://www.google.com/maps/dir/Jaipur/Pushkar/Jodhpur/Jaisalmer',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Jaipur & Pink City Heritage Walk',
        description: 'Assemble in Jaipur. Visit the iconic Hawa Mahal facade and explore lively Johari Bazaar. Evening group welcome at Chokhi Dhani for traditional Rajasthani Thali.',
        meals: 'Dinner',
        stay: 'Heritage Haveli in Jaipur',
        highlights: ['Hawa Mahal photoshoot', 'Traditional royal dinner']
      },
      {
        day: 2,
        title: 'Jaipur to Pushkar Sacred Lake',
        description: 'Morning visit to Amer Fort. Drive to the spiritual oasis of Pushkar. Walk along the holy Pushkar Ghats during evening Aarti and visit the rare Brahma Temple.',
        meals: 'Breakfast & Dinner',
        stay: 'Desert Resort in Pushkar',
        highlights: ['Amer Fort ramparts', 'Pushkar Lake evening aarti']
      },
      {
        day: 3,
        title: 'Pushkar to Jodhpur (The Blue City)',
        description: 'Drive west into Jodhpur. Climb the mighty Mehrangarh Fort towering 400 ft above the blue city. Walk through the blue Brahmin lanes of Navchokiya.',
        meals: 'Breakfast & Dinner',
        stay: 'Heritage Hotel in Jodhpur',
        highlights: ['Mehrangarh Fort audio tour', 'Walking through Blue City alleys']
      },
      {
        day: 4,
        title: 'Jodhpur to Jaisalmer Sam Sand Dunes',
        description: 'Traverse the Thar desert highway to the Golden City of Jaisalmer. Reach the Sam Sand Dunes. Experience thrilling 4x4 open jeep dune bashing followed by camel rides into the golden sunset.',
        meals: 'Breakfast & Royal Camp Dinner',
        stay: 'Swiss Luxury Desert Camp at Sam Dunes',
        highlights: ['Dune bashing in Thar Desert', 'Camel safari at sunset', 'Rajasthani Kalbelia folk dance & bonfire']
      },
      {
        day: 5,
        title: 'Jaisalmer Living Fort & Gadisar Lake',
        description: 'Explore Sonar Qila (Jaisalmer Fort)—one of the only living forts in the world. Admire the carved sandstone jharokhas of Patwon Ki Haveli and row a boat on Gadisar Lake.',
        meals: 'Breakfast & Dinner',
        stay: 'Boutique Golden Sandstone Haveli in Jaisalmer',
        highlights: ['Jaisalmer Fort living community', 'Patwon Ki Haveli craftsmanship']
      },
      {
        day: 6,
        title: 'Departure from Jaisalmer / Jodhpur',
        description: 'Enjoy a rich breakfast of Pyaaz Kachori and masala chai before transfer to Jaisalmer railway station or Jodhpur Airport with memories of the desert.',
        meals: 'Breakfast',
        stay: 'Departure',
        highlights: ['Farewell souvenirs and return transit']
      }
    ],
    pricePerPerson: 19999,
    packageOptions: [
      { id: 'standard', name: 'Triple Sharing', price: 19999, description: 'Budget group sharing' },
      { id: 'twin', name: 'Double Sharing', price: 22999, description: 'Private room in Havelis & Camp' }
    ],
    inclusions: [
      'AC Tempo Traveler / SUV throughout Rajasthan',
      '5 Nights accommodation in heritage havelis and Swiss desert camps',
      'Daily breakfast and dinner with desert campfire snacks',
      '4x4 Jeep dune bashing & camel sunset safari in Thar desert',
      'Folk music performance & entry ticket assistance'
    ],
    exclusions: [
      'Train or flight fare to Jaipur / from Jodhpur',
      'Monument camera fees and personal shopping'
    ],
    accommodation: 'Restored royal havelis in Jaipur and Jodhpur, and luxury Swiss tent with attached bathroom in Sam Dunes.',
    meals: 'Rich Rajasthani, North Indian, and continental breakfast spreads.',
    difficulty: 'Easy',
    seatCapacity: 14,
    availableSeats: 7,
    bookingStatus: 'open',
    cancellationPolicy: 'Full refund 30+ days prior. 50% between 15-29 days.',
    isDraft: false,
    isFeatured: false,
    createdAt: '2026-01-25T00:00:00.000Z',
    updatedAt: '2026-01-25T00:00:00.000Z'
  }
];
