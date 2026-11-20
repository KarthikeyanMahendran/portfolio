/**
 * Influenzo "For you" feed simulation. DEMO DATA ONLY — creator handles, follower counts,
 * dishes, prices, ratings and matches are invented. Card anatomy mirrors the real
 * FeedDishCard: cuisine image + reason, name + price, place · area, verdict / collab / diet
 * chips, the creator who picked it and a taste-match ring.
 */
import { pushNote } from '@/components/showcase/useSim';
import type { FloatNote } from '@/components/showcase/useSim';

export interface Creator {
  handle: string;
  name: string;
  followers: string;
  hue: 0 | 1 | 2 | 3;
}

export interface Pick {
  id: string;
  name: string;
  place: string;
  area: string;
  kind: 'food' | 'tourist';
  price: number | null;
  cuisine: 0 | 1 | 2 | 3 | 4 | 5;
  verdict: 'Must try' | 'Worth it' | 'Hidden gem';
  collab: 'Organic' | 'Gifted' | 'Paid';
  diet?: 'Veg' | 'Non-veg';
  match: number;
  picked: string;
}

export type InfApp = 'pick' | 'match' | 'save' | 'visit' | 'twin' | 'trend';

export interface InfNote extends FloatNote {
  app: InfApp;
  title: string;
  detail: string;
}

export const creators: Creator[] = [
  { handle: '@streetplate', name: 'Street Plate', followers: '1.2M', hue: 0 },
  { handle: '@coastalcravings', name: 'Coastal Cravings', followers: '410K', hue: 3 },
  { handle: '@trailsandchai', name: 'Trails & Chai', followers: '640K', hue: 2 },
  { handle: '@budgetbackpacker', name: 'Budget Backpacker', followers: '890K', hue: 1 },
];

export const picks: Record<string, Pick[]> = {
  '@streetplate': [
    {
      id: 'a1',
      name: 'Kothu parotta',
      place: 'Night Owl Kitchen',
      area: 'Mylapore',
      kind: 'food',
      price: 140,
      cuisine: 0,
      verdict: 'Must try',
      collab: 'Organic',
      diet: 'Non-veg',
      match: 94,
      picked: '2d ago',
    },
    {
      id: 'a2',
      name: 'Kathi roll',
      place: 'Roll Row',
      area: 'Park Street',
      kind: 'food',
      price: 120,
      cuisine: 4,
      verdict: 'Worth it',
      collab: 'Gifted',
      diet: 'Non-veg',
      match: 88,
      picked: '5d ago',
    },
    {
      id: 'a3',
      name: 'Old-city food walk',
      place: 'Heritage lanes',
      area: 'Chandni Chowk',
      kind: 'tourist',
      price: null,
      cuisine: 1,
      verdict: 'Hidden gem',
      collab: 'Organic',
      match: 81,
      picked: '1w ago',
    },
  ],
  '@coastalcravings': [
    {
      id: 'b1',
      name: 'Fish curry meals',
      place: 'Toddy Shop No. 9',
      area: 'Fort Kochi',
      kind: 'food',
      price: 260,
      cuisine: 3,
      verdict: 'Must try',
      collab: 'Organic',
      diet: 'Non-veg',
      match: 91,
      picked: '1d ago',
    },
    {
      id: 'b2',
      name: 'Prawn ghee roast',
      place: 'Shack 27',
      area: 'Baga',
      kind: 'food',
      price: 420,
      cuisine: 4,
      verdict: 'Worth it',
      collab: 'Paid',
      diet: 'Non-veg',
      match: 84,
      picked: '3d ago',
    },
    {
      id: 'b3',
      name: 'Backwater sunrise',
      place: 'Houseboat jetty',
      area: 'Alleppey',
      kind: 'tourist',
      price: null,
      cuisine: 2,
      verdict: 'Hidden gem',
      collab: 'Organic',
      match: 79,
      picked: '6d ago',
    },
  ],
  '@trailsandchai': [
    {
      id: 'c1',
      name: 'Living-root bridge hike',
      place: 'Riwai trailhead',
      area: 'Meghalaya',
      kind: 'tourist',
      price: null,
      cuisine: 2,
      verdict: 'Must try',
      collab: 'Organic',
      match: 93,
      picked: '2d ago',
    },
    {
      id: 'c2',
      name: 'Masala chai flight',
      place: 'Ridge Tea Room',
      area: 'Darjeeling',
      kind: 'food',
      price: 90,
      cuisine: 1,
      verdict: 'Worth it',
      collab: 'Gifted',
      diet: 'Veg',
      match: 86,
      picked: '4d ago',
    },
    {
      id: 'c3',
      name: 'Momos by the river',
      place: 'Ganga Steps Café',
      area: 'Rishikesh',
      kind: 'food',
      price: 110,
      cuisine: 5,
      verdict: 'Hidden gem',
      collab: 'Organic',
      diet: 'Veg',
      match: 80,
      picked: '1w ago',
    },
  ],
  '@budgetbackpacker': [
    {
      id: 'd1',
      name: 'Thali under ₹150',
      place: 'Annapurna Bhojanalay',
      area: 'Udaipur',
      kind: 'food',
      price: 140,
      cuisine: 1,
      verdict: 'Must try',
      collab: 'Organic',
      diet: 'Veg',
      match: 95,
      picked: '1d ago',
    },
    {
      id: 'd2',
      name: 'Free sunset point',
      place: 'Fort ramparts',
      area: 'Jaisalmer',
      kind: 'tourist',
      price: null,
      cuisine: 0,
      verdict: 'Hidden gem',
      collab: 'Organic',
      match: 89,
      picked: '3d ago',
    },
    {
      id: 'd3',
      name: 'Vada pav crawl',
      place: 'Station lane stalls',
      area: 'Dadar',
      kind: 'food',
      price: 40,
      cuisine: 4,
      verdict: 'Worth it',
      collab: 'Organic',
      diet: 'Veg',
      match: 83,
      picked: '5d ago',
    },
  ],
};

export interface InfState {
  tick: number;
  creatorIdx: number;
  saved: string[];
  notes: InfNote[];
}

export function infInitial(): InfState {
  return {
    tick: 0,
    creatorIdx: 0,
    saved: [],
    notes: [
      {
        id: -2,
        slot: 2,
        app: 'twin',
        title: 'Taste twin found',
        detail: 'You and @streetplate agree 9/10 times',
      },
      {
        id: -1,
        slot: 3,
        app: 'match',
        title: '94% taste match',
        detail: 'Kothu parotta · Night Owl Kitchen',
      },
    ],
  };
}

export function infStep(prev: InfState): InfState {
  const tick = prev.tick + 1;
  const creator = creators[prev.creatorIdx];
  const list = creator ? (picks[creator.handle] ?? []) : [];
  const phase = tick % 4;

  // Every 4th beat the feed switches to the next creator and re-ranks
  if (phase === 0) {
    const creatorIdx = (prev.creatorIdx + 1) % creators.length;
    const next = creators[creatorIdx];
    const top = next ? picks[next.handle]?.[0] : undefined;
    return {
      ...prev,
      tick,
      creatorIdx,
      notes: pushNote<InfNote>(prev.notes, {
        id: tick,
        app: 'pick',
        title: `New pick from ${next?.handle ?? ''}`,
        detail: top ? `${top.name} · ${top.area}` : '',
      }),
    };
  }

  const pick = list[phase - 1] ?? list[0];
  if (!pick) return { ...prev, tick };

  if (phase === 1) {
    return {
      ...prev,
      tick,
      notes: pushNote<InfNote>(prev.notes, {
        id: tick,
        app: 'match',
        title: `${pick.match}% taste match`,
        detail: `${pick.name} · ${pick.place}`,
      }),
    };
  }
  if (phase === 2) {
    return {
      ...prev,
      tick,
      saved: [...prev.saved, pick.id].slice(-6),
      notes: pushNote<InfNote>(prev.notes, {
        id: tick,
        app: 'save',
        title: 'Saved to your library',
        detail: pick.name,
      }),
    };
  }
  const visit = tick % 8 === 3;
  return {
    ...prev,
    tick,
    notes: pushNote<InfNote>(
      prev.notes,
      visit
        ? {
            id: tick,
            app: 'visit',
            title: 'Visit verified',
            detail: `Bill uploaded · ${pick.place}`,
          }
        : {
            id: tick,
            app: 'trend',
            title: 'Trending near you',
            detail: `${pick.area} · picked by ${creator?.handle ?? ''}`,
          },
    ),
  };
}
