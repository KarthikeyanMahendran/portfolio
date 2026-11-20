/**
 * DEMO DATA for the Influenzo mini-demo. Influencer handles, spots, ratings and costs are
 * invented for illustration only. City coordinates are approximate real lat/long.
 */

export interface City {
  id: string;
  name: string;
  lat: number;
  lon: number;
}

export type SpotKind = 'food' | 'tourist';

export interface Spot {
  id: string;
  name: string;
  city: string;
  kind: SpotKind;
  rating: number; // 0–5
  cost: 1 | 2 | 3; // ₹ · ₹₹ · ₹₹₹
  tags: readonly string[];
}

export interface Influencer {
  id: string;
  handle: string;
  niche: string;
  followers: string;
  interests: readonly string[];
}

export const cities: readonly City[] = [
  { id: 'del', name: 'Delhi', lat: 28.61, lon: 77.21 },
  { id: 'amr', name: 'Amritsar', lat: 31.63, lon: 74.87 },
  { id: 'rsk', name: 'Rishikesh', lat: 30.09, lon: 78.27 },
  { id: 'jai', name: 'Jaipur', lat: 26.91, lon: 75.79 },
  { id: 'udr', name: 'Udaipur', lat: 24.58, lon: 73.71 },
  { id: 'lko', name: 'Lucknow', lat: 26.85, lon: 80.95 },
  { id: 'vns', name: 'Varanasi', lat: 25.32, lon: 82.97 },
  { id: 'amd', name: 'Ahmedabad', lat: 23.02, lon: 72.57 },
  { id: 'kol', name: 'Kolkata', lat: 22.57, lon: 88.36 },
  { id: 'shl', name: 'Shillong', lat: 25.58, lon: 91.89 },
  { id: 'mum', name: 'Mumbai', lat: 19.08, lon: 72.88 },
  { id: 'hyd', name: 'Hyderabad', lat: 17.39, lon: 78.49 },
  { id: 'goa', name: 'Goa', lat: 15.3, lon: 74.12 },
  { id: 'blr', name: 'Bengaluru', lat: 12.97, lon: 77.59 },
  { id: 'mys', name: 'Mysuru', lat: 12.3, lon: 76.64 },
  { id: 'che', name: 'Chennai', lat: 13.08, lon: 80.27 },
  { id: 'pdy', name: 'Puducherry', lat: 11.94, lon: 79.81 },
  { id: 'koc', name: 'Kochi', lat: 9.93, lon: 76.27 },
];

export const influencers: readonly Influencer[] = [
  {
    id: 'streetplate',
    handle: '@streetplate',
    niche: 'street food',
    followers: '1.2M',
    interests: ['street', 'spicy', 'heritage', 'night'],
  },
  {
    id: 'trailsandchai',
    handle: '@trailsandchai',
    niche: 'hills & treks',
    followers: '640K',
    interests: ['hills', 'nature', 'tea', 'spiritual'],
  },
  {
    id: 'coastalcravings',
    handle: '@coastalcravings',
    niche: 'coastal food',
    followers: '410K',
    interests: ['seafood', 'beach', 'coast', 'cafe'],
  },
  {
    id: 'budgetbackpacker',
    handle: '@budgetbackpacker',
    niche: 'budget travel',
    followers: '890K',
    interests: ['street', 'heritage', 'nature', 'beach'],
  },
];

export const spots: readonly Spot[] = [
  {
    id: 's1',
    name: 'Old-city chaat lane',
    city: 'del',
    kind: 'food',
    rating: 4.6,
    cost: 1,
    tags: ['street', 'spicy', 'night'],
  },
  {
    id: 's2',
    name: 'Golden-hour temple walk',
    city: 'amr',
    kind: 'tourist',
    rating: 4.9,
    cost: 1,
    tags: ['heritage', 'spiritual'],
  },
  {
    id: 's3',
    name: 'Kulcha corner',
    city: 'amr',
    kind: 'food',
    rating: 4.5,
    cost: 1,
    tags: ['street', 'heritage'],
  },
  {
    id: 's4',
    name: 'Riverside café trail',
    city: 'rsk',
    kind: 'food',
    rating: 4.3,
    cost: 2,
    tags: ['cafe', 'nature', 'tea'],
  },
  {
    id: 's5',
    name: 'Forest waterfall trek',
    city: 'rsk',
    kind: 'tourist',
    rating: 4.7,
    cost: 1,
    tags: ['hills', 'nature', 'spiritual'],
  },
  {
    id: 's6',
    name: 'Fort sunset point',
    city: 'jai',
    kind: 'tourist',
    rating: 4.6,
    cost: 2,
    tags: ['heritage', 'hills'],
  },
  {
    id: 's7',
    name: 'Lake palace view',
    city: 'udr',
    kind: 'tourist',
    rating: 4.8,
    cost: 3,
    tags: ['heritage'],
  },
  {
    id: 's8',
    name: 'Kebab night market',
    city: 'lko',
    kind: 'food',
    rating: 4.7,
    cost: 2,
    tags: ['street', 'night', 'spicy', 'heritage'],
  },
  {
    id: 's9',
    name: 'Ghats at dawn',
    city: 'vns',
    kind: 'tourist',
    rating: 4.8,
    cost: 1,
    tags: ['spiritual', 'heritage'],
  },
  {
    id: 's10',
    name: 'Pol-house food walk',
    city: 'amd',
    kind: 'food',
    rating: 4.2,
    cost: 1,
    tags: ['street', 'heritage', 'night'],
  },
  {
    id: 's11',
    name: 'Kathi-roll row',
    city: 'kol',
    kind: 'food',
    rating: 4.5,
    cost: 1,
    tags: ['street', 'spicy'],
  },
  {
    id: 's12',
    name: 'Living-root bridge hike',
    city: 'shl',
    kind: 'tourist',
    rating: 4.9,
    cost: 2,
    tags: ['hills', 'nature'],
  },
  {
    id: 's13',
    name: 'Seaside vada-pav stop',
    city: 'mum',
    kind: 'food',
    rating: 4.4,
    cost: 1,
    tags: ['street', 'coast', 'spicy'],
  },
  {
    id: 's14',
    name: 'Biryani house',
    city: 'hyd',
    kind: 'food',
    rating: 4.7,
    cost: 2,
    tags: ['spicy', 'heritage'],
  },
  {
    id: 's15',
    name: 'Beach-shack seafood',
    city: 'goa',
    kind: 'food',
    rating: 4.5,
    cost: 2,
    tags: ['seafood', 'beach', 'coast', 'night'],
  },
  {
    id: 's16',
    name: 'Quiet cove beach',
    city: 'goa',
    kind: 'tourist',
    rating: 4.6,
    cost: 1,
    tags: ['beach', 'nature', 'coast'],
  },
  {
    id: 's17',
    name: 'Filter-coffee café',
    city: 'blr',
    kind: 'food',
    rating: 4.4,
    cost: 1,
    tags: ['cafe', 'heritage'],
  },
  {
    id: 's18',
    name: 'Palace light-up evening',
    city: 'mys',
    kind: 'tourist',
    rating: 4.7,
    cost: 1,
    tags: ['heritage', 'night'],
  },
  {
    id: 's19',
    name: 'Marina-side sundal carts',
    city: 'che',
    kind: 'food',
    rating: 4.3,
    cost: 1,
    tags: ['street', 'beach', 'coast'],
  },
  {
    id: 's20',
    name: 'French-quarter café',
    city: 'pdy',
    kind: 'food',
    rating: 4.4,
    cost: 2,
    tags: ['cafe', 'coast', 'heritage'],
  },
  {
    id: 's21',
    name: 'Backwater houseboat',
    city: 'koc',
    kind: 'tourist',
    rating: 4.8,
    cost: 3,
    tags: ['nature', 'coast'],
  },
  {
    id: 's22',
    name: 'Toddy-shop fish curry',
    city: 'koc',
    kind: 'food',
    rating: 4.6,
    cost: 2,
    tags: ['seafood', 'spicy', 'coast'],
  },
  {
    id: 's23',
    name: 'Tea-garden walk',
    city: 'shl',
    kind: 'tourist',
    rating: 4.4,
    cost: 1,
    tags: ['tea', 'hills', 'nature'],
  },
];

export type Mode = 'balanced' | 'budget' | 'top-rated';

export const weights: Record<Mode, { rating: number; relevance: number; cost: number }> = {
  balanced: { rating: 0.35, relevance: 0.45, cost: 0.2 },
  budget: { rating: 0.2, relevance: 0.35, cost: 0.45 },
  'top-rated': { rating: 0.6, relevance: 0.3, cost: 0.1 },
};

export interface Ranked {
  spot: Spot;
  score: number;
  parts: { rating: number; relevance: number; cost: number };
}

export function rank(influencer: Influencer, mode: Mode, limit = 5): Ranked[] {
  const w = weights[mode];
  return spots
    .map((spot) => {
      const overlap = spot.tags.filter((t) => influencer.interests.includes(t)).length;
      const parts = {
        rating: spot.rating / 5,
        relevance: Math.min(1, overlap / 2),
        cost: (3 - spot.cost) / 2,
      };
      const score = parts.rating * w.rating + parts.relevance * w.relevance + parts.cost * w.cost;
      return { spot, score, parts };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
