// A small, real sample of NepalBuddy's own live "how long do you have?"
// filter — not invented data. Pulled directly from nepalbuddy.com by
// checking each length bucket (Dec 25, 2026; the 10+ bucket needed the
// month set to March to show results, since the real filter is seasonal).
// This mirrors the live site's own three buckets and journey names; it
// does not reproduce its full list or its map.
export const JOURNEY_BUCKETS = [
  {
    key: 'short',
    label: '1–4 days',
    journeys: [
      { name: 'Janakpur & Mithila art', days: '2 days' },
      { name: 'Nuwakot fort overnight', days: '2 days' },
      { name: 'Ghalegaun & Bhujung homestay trek', days: '3 days' },
    ],
  },
  {
    key: 'medium',
    label: '5–9 days',
    journeys: [
      { name: 'Bardiya wildlife escape', days: '5 days' },
      { name: 'Lumbini & Tansen', days: '5 days' },
      { name: 'First trip: Kathmandu, Pokhara and Chitwan', days: '8 days · up to 1,600 m' },
    ],
  },
  {
    key: 'long',
    label: '10+ days',
    journeys: [
      { name: 'Tsum Valley trek', days: '10 days · up to 3,700 m' },
      { name: 'Gokyo Lakes trek', days: '11 days · up to 5,357 m' },
      { name: 'Everest Base Camp trek', days: '12 days · up to 5,364 m' },
    ],
  },
]
