/**
 * A simulated day at one tenant hospital, driven by a pure, deterministic reducer.
 * DEMO DATA ONLY — patients, tokens, amounts and stock levels are invented.
 * The UI recreates the live ZenoHosp apps' look; none of this is real hospital data.
 */
import { mulberry32 } from '@/components/systems/demos/rng';

export type Stage = 'waiting' | 'consult' | 'lab' | 'pharmacy' | 'billed';
export type AppId = 'hms' | 'labs' | 'pharmacy' | 'finance' | 'inventory' | 'ipd' | 'mcp';

export interface Row {
  token: number;
  pid: string;
  name: string;
  dept: string;
  stage: Stage;
}

export interface Note {
  id: number;
  app: AppId;
  title: string;
  detail: string;
  slot: number;
}

export interface SimState {
  tick: number;
  nextToken: number;
  nextPid: number;
  queue: Row[];
  stats: { patients: number; today: number; appts: number; done: number };
  week: number[];
  notes: Note[];
}

export const STAGES: readonly Stage[] = ['waiting', 'consult', 'lab', 'pharmacy', 'billed'];
export const stageLabel: Record<Stage, string> = {
  waiting: 'Waiting',
  consult: 'In consult',
  lab: 'Lab',
  pharmacy: 'Pharmacy',
  billed: 'Billed',
};
export const appLabel: Record<AppId, string> = {
  hms: 'HMS',
  labs: 'Labs',
  pharmacy: 'Pharmacy',
  finance: 'Finance',
  inventory: 'Inventory',
  ipd: 'IPD',
  mcp: 'MCP agent',
};

const NAMES = [
  'A. Kumar',
  'M. Selvi',
  'F. Rahman',
  'D. Priya',
  'R. Varma',
  'L. Nair',
  'S. Iyer',
  'K. Das',
  'N. Banu',
  'V. Raj',
  'P. Menon',
  'J. Paul',
];
const DEPTS = ['General Medicine', 'Pediatrics', 'Orthopedics', 'ENT', 'Cardiology', 'Dermatology'];
const TESTS = ['CBC', 'Lipid profile', 'HbA1c', 'Thyroid panel', 'Chest X-ray', 'LFT'];
const STOCK = ['Paracetamol 500 mg', 'Amoxicillin 250 mg', 'ORS sachets', 'Insulin glargine'];
export const TODAY_INDEX = 3; // Thu

const SLOTS = 4;

function row(token: number, pid: number, rand: () => number, stage: Stage = 'waiting'): Row {
  return {
    token,
    pid: `P-${pid}`,
    name: NAMES[Math.floor(rand() * NAMES.length)] ?? 'Patient',
    dept: DEPTS[Math.floor(rand() * DEPTS.length)] ?? 'OPD',
    stage,
  };
}

export function initialState(): SimState {
  const rand = mulberry32(2026);
  return {
    tick: 0,
    nextToken: 18,
    nextPid: 1043,
    queue: [
      row(13, 1038, rand, 'pharmacy'),
      row(14, 1039, rand, 'lab'),
      row(15, 1040, rand, 'consult'),
      row(16, 1041, rand, 'waiting'),
      row(17, 1042, rand, 'waiting'),
    ],
    stats: { patients: 1842, today: 17, appts: 46, done: 12 },
    week: [38, 44, 41, 29, 0, 0, 0],
    notes: [
      { id: -2, app: 'labs', title: 'Lab report ready', detail: 'Token 14 · CBC', slot: 2 },
      { id: -1, app: 'pharmacy', title: 'Rx dispensed', detail: 'Token 13 · 3 items', slot: 3 },
    ],
  };
}

function pushNote(s: SimState, note: Omit<Note, 'id' | 'slot'>): Note[] {
  const id = s.tick;
  return [...s.notes, { ...note, id, slot: ((id % SLOTS) + SLOTS) % SLOTS }].slice(-SLOTS);
}

/** Advance the simulated hospital by one event. */
export function step(prev: SimState): SimState {
  const s: SimState = { ...prev, tick: prev.tick + 1 };
  const t = s.tick;
  const rand = mulberry32(t * 7919 + 13);

  // Occasional cross-module events
  if (t % 9 === 0) {
    const item = STOCK[Math.floor(rand() * STOCK.length)] ?? 'Item';
    return {
      ...s,
      notes: pushNote(s, {
        app: 'inventory',
        title: 'Low stock alert',
        detail: `${item} · reorder raised`,
      }),
    };
  }
  if (t % 13 === 0) {
    return {
      ...s,
      notes: pushNote(s, {
        app: 'mcp',
        title: 'Regression suite passed',
        detail: 'AI-generated test cases · OPD flow',
      }),
    };
  }
  if (t % 11 === 0) {
    const bed = 200 + Math.floor(rand() * 40);
    return {
      ...s,
      notes: pushNote(s, { app: 'ipd', title: 'Bed allocated', detail: `Ward B · Bed ${bed}` }),
    };
  }

  const active = s.queue.filter((r) => r.stage !== 'billed');

  // Register a new patient
  if (active.length < 4 || t % 4 === 1) {
    const r = row(s.nextToken, s.nextPid, rand);
    let queue = [...s.queue, r];
    if (queue.length > 6) {
      const firstBilled = queue.findIndex((q) => q.stage === 'billed');
      queue = queue.filter((_, i) => i !== (firstBilled === -1 ? 0 : firstBilled));
    }
    return {
      ...s,
      queue,
      nextToken: s.nextToken + 1,
      nextPid: s.nextPid + 1,
      stats: {
        ...s.stats,
        patients: s.stats.patients + 1,
        today: s.stats.today + 1,
        appts: s.stats.appts + 1,
      },
      notes: pushNote(s, {
        app: 'hms',
        title: 'Patient registered',
        detail: `${r.pid} · Token ${r.token} · ${r.dept}`,
      }),
    };
  }

  // Move the most advanced in-flight patient one stage forward
  const target = [...active].sort((a, b) => STAGES.indexOf(b.stage) - STAGES.indexOf(a.stage))[0];
  if (!target) return s;
  const next = STAGES[STAGES.indexOf(target.stage) + 1] ?? 'billed';
  const queue = s.queue.map((r) => (r.token === target.token ? { ...r, stage: next } : r));

  switch (next) {
    case 'consult':
      return {
        ...s,
        queue,
        notes: pushNote(s, {
          app: 'hms',
          title: 'Consultation started',
          detail: `Token ${target.token} · ${target.dept}`,
        }),
      };
    case 'lab': {
      const test = TESTS[Math.floor(rand() * TESTS.length)] ?? 'CBC';
      return {
        ...s,
        queue,
        notes: pushNote(s, {
          app: 'labs',
          title: 'Lab report ready',
          detail: `Token ${target.token} · ${test}`,
        }),
      };
    }
    case 'pharmacy': {
      const items = 1 + Math.floor(rand() * 4);
      return {
        ...s,
        queue,
        notes: pushNote(s, {
          app: 'pharmacy',
          title: 'Rx dispensed',
          detail: `Token ${target.token} · ${items} item${items > 1 ? 's' : ''}`,
        }),
      };
    }
    case 'billed': {
      const amount = Math.round((350 + rand() * 1800) / 10) * 10;
      const week = s.week.map((v, i) => (i === TODAY_INDEX ? v + 1 : v));
      return {
        ...s,
        queue,
        week,
        stats: { ...s.stats, done: s.stats.done + 1 },
        notes: pushNote(s, {
          app: 'finance',
          title: 'Invoice paid',
          detail: `Token ${target.token} · ₹${amount.toLocaleString('en-IN')}`,
        }),
      };
    }
    default:
      return { ...s, queue };
  }
}
