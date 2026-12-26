// A real slice of Bhawana's (the Kanoya location) own lunch-set menu,
// pulled from namastekalika.com/kanoya/menu/ (Dec 25, 2026) -- not
// invented. The numbered curry choices and prices are exactly as
// published; English names are a direct translation of the Japanese
// menu except "Sag Chicken" and "Butter Chicken", which are the site's
// own English names. Curry 1 (today's special) genuinely changes day
// to day on the real site, so it is shown as varying, not a fixed dish.
export const LUNCH_SETS = {
  a: {
    label: 'A Set',
    price: 750,
    curryRange: [1, 4],
  },
  b: {
    label: 'B Set',
    price: 850,
    curryRange: [5, 9],
  },
}

export const CURRY_CHOICES = [
  { n: 1, name: "Today's special curry", note: 'changes daily' },
  { n: 2, name: 'Dal (bean) curry' },
  { n: 3, name: 'Vegetable curry' },
  { n: 4, name: 'Chicken curry' },
  { n: 5, name: 'Mutton curry' },
  { n: 6, name: 'Sag chicken' },
  { n: 7, name: 'Seafood curry' },
  { n: 8, name: 'Shrimp curry' },
  { n: 9, name: 'Butter chicken' },
]

export const MODIFIERS = [
  { key: 'cheeseNaan', label: 'Cheese naan instead of plain', price: 300 },
  { key: 'largeCurry', label: 'Large curry portion', price: 250 },
]
