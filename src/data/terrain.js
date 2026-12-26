// Ridgeline silhouettes for the three places in PlacesStrip, hand-drawn at
// one shared vertical scale (viewBox 0 0 220 90, baseline y=90) so the real
// contrast in elevation reads honestly: Nepal towers, Kyushu is modest,
// Minnesota is close to flat. Proportions follow SRTM elevation samples
// along one west–east line per place (~147km window), exaggerated ×8
// vertically like the rest of the drawing — real peak heights are higher
// than these silhouettes suggest; see the caption for the real figures.
export const TERRAIN = {
  nepal: {
    path: 'M0,90 C15,85 25,55 40,45 C50,38 55,20 68,15 C75,12 82,18 90,28 C98,36 100,50 112,42 C122,36 128,18 140,14 C148,11 155,20 162,32 C170,44 178,55 190,62 C200,68 210,78 220,90 Z',
    elevation: '~6,470 m',
  },
  kyushu: {
    path: 'M0,90 C30,85 50,78 70,74 C85,71 95,60 108,58 C118,56 128,62 138,68 C150,75 165,80 185,83 C200,85 210,88 220,90 Z',
    elevation: '~1,455 m',
  },
  minnesota: {
    path: 'M0,90 C40,89 70,87 95,86 C110,85.5 120,87 135,87.5 C150,88 170,89 220,90 Z',
    elevation: '591 m',
  },
}

// Shared place order and narrative labels — one source of truth for
// anything that groups content by place (the Ledger's chapter headers).
export const PLACE_ORDER = ['nepal', 'kyushu', 'minnesota']

export const PLACE_INFO = {
  nepal: { name: 'Nepal', line: 'Where I grew up' },
  kyushu: { name: 'Kyushu, Japan', line: 'Where I studied' },
  minnesota: { name: 'Minnesota', line: 'Where I am now' },
}
