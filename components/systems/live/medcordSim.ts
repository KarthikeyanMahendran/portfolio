/**
 * MedCord case-room simulation. DEMO DATA ONLY — patients, places, people and amounts are
 * invented; clinical text is illustrative, not medical advice. Flow mirrors the real app:
 * OPEN → ASSIGNED → IN_CONSULT → RESOLVED, offline-safe messaging, Radar, Care Fund, Library.
 */
import { pushNote } from '@/components/showcase/useSim';
import type { FloatNote } from '@/components/showcase/useSim';

export type Urgency = 'RED' | 'AMBER' | 'GREEN';
export type CaseStatus = 'OPEN' | 'ASSIGNED' | 'IN_CONSULT' | 'RESOLVED';
export type McApp =
  'cases' | 'verified' | 'offline' | 'sync' | 'call' | 'library' | 'radar' | 'fund';

export const urgencyLabel: Record<Urgency, string> = {
  RED: 'Urgent',
  AMBER: 'Soon',
  GREEN: 'Routine',
};
export const statusLabel: Record<CaseStatus, string> = {
  OPEN: 'Waiting for doctor',
  ASSIGNED: 'Doctor reviewing',
  IN_CONSULT: 'In consult',
  RESOLVED: 'Answered',
};

export interface Msg {
  id: number;
  who: 'worker' | 'doctor' | 'system';
  text: string;
  queued?: boolean;
}

export interface McNote extends FloatNote {
  app: McApp;
  title: string;
  detail: string;
}

interface Step {
  status?: CaseStatus;
  msg?: Omit<Msg, 'id'>;
  syncQueued?: boolean;
  note?: Omit<McNote, 'id' | 'slot'>;
}

export interface CaseScript {
  title: string;
  place: string;
  urgency: Urgency;
  worker: string;
  doctor: string;
  sbar: { s: string; b: string; a: string; r: string };
  steps: Step[];
}

export const scripts: CaseScript[] = [
  {
    title: 'Fever 3 days, new rash · child, 6',
    place: 'Kallur sub-centre',
    urgency: 'RED',
    worker: 'Lakshmi · health worker',
    doctor: 'Dr. A. Rao',
    sbar: {
      s: '6-year-old, fever for 3 days, new rash on both arms.',
      b: 'No known allergies. Vaccinations up to date.',
      a: 'Temp 102°F, alert, drinking fluids.',
      r: 'Treat here or refer?',
    },
    steps: [
      {
        status: 'OPEN',
        msg: { who: 'system', text: 'Case sent · waiting for a verified doctor' },
        note: {
          app: 'cases',
          title: 'New case · Urgent',
          detail: 'Kallur sub-centre · fever with rash',
        },
      },
      {
        status: 'ASSIGNED',
        msg: { who: 'system', text: 'Dr. A. Rao accepted the case' },
        note: {
          app: 'verified',
          title: 'Verified doctor joined',
          detail: 'Dr. A. Rao · Pediatrics',
        },
      },
      {
        msg: {
          who: 'doctor',
          text: 'Does the rash fade when you press a glass on it? Any neck stiffness?',
        },
      },
      {
        msg: { who: 'worker', text: 'Rash fades on pressing. No neck stiffness.', queued: true },
        note: {
          app: 'offline',
          title: 'Offline · message queued',
          detail: 'Saved locally, sends when signal returns',
        },
      },
      {
        syncQueued: true,
        note: {
          app: 'sync',
          title: 'Back online · 1 synced',
          detail: 'PostgreSQL stays the source of truth',
        },
      },
      {
        status: 'IN_CONSULT',
        note: { app: 'call', title: 'Call connected', detail: 'Nexconn voice · case room' },
      },
      {
        msg: {
          who: 'doctor',
          text: 'Likely viral. Fluids, fever care by weight, review in 24 h. Refer if the rash stops fading.',
        },
      },
      {
        status: 'RESOLVED',
        note: {
          app: 'library',
          title: 'Added to Verified Answers',
          detail: 'Anonymised for the answer library',
        },
      },
      {
        note: {
          app: 'radar',
          title: 'Outbreak Radar · cluster',
          detail: 'Kallur · 4 fever cases in 72 h',
        },
      },
      {
        note: {
          app: 'fund',
          title: 'Care Fund approved',
          detail: '₹2,000 · doctor sign-off · row-locked',
        },
      },
    ],
  },
  {
    title: 'Fall injury, swollen wrist · adult, 54',
    place: 'Hosur health post',
    urgency: 'AMBER',
    worker: 'Ravi · health worker',
    doctor: 'Dr. S. Iyer',
    sbar: {
      s: '54-year-old fell from a ladder, swollen right wrist.',
      b: 'Diabetic, on regular medication.',
      a: 'Pain 7/10, fingers warm and moving.',
      r: 'Advice on splinting and referral.',
    },
    steps: [
      {
        status: 'OPEN',
        msg: { who: 'system', text: 'Case sent · waiting for a verified doctor' },
        note: {
          app: 'cases',
          title: 'New case · Soon',
          detail: 'Hosur health post · wrist injury',
        },
      },
      {
        status: 'ASSIGNED',
        msg: { who: 'system', text: 'Dr. S. Iyer accepted the case' },
        note: {
          app: 'verified',
          title: 'Verified doctor joined',
          detail: 'Dr. S. Iyer · Orthopaedics',
        },
      },
      { msg: { who: 'doctor', text: 'Any visible bend or numbness in the fingers?' } },
      {
        msg: { who: 'worker', text: 'Slight bend at the wrist. No numbness.', queued: true },
        note: {
          app: 'offline',
          title: 'Offline · message queued',
          detail: 'Saved locally, sends when signal returns',
        },
      },
      {
        syncQueued: true,
        note: {
          app: 'sync',
          title: 'Back online · 1 synced',
          detail: 'Nothing lost while offline',
        },
      },
      {
        status: 'IN_CONSULT',
        note: {
          app: 'call',
          title: 'Video call connected',
          detail: 'Nexconn · doctor sees the wrist',
        },
      },
      {
        msg: {
          who: 'doctor',
          text: 'Splint it as found, ice and elevate. Refer for an X-ray today.',
        },
      },
      {
        status: 'RESOLVED',
        note: {
          app: 'library',
          title: 'Added to Verified Answers',
          detail: 'Anonymised for the answer library',
        },
      },
    ],
  },
];

export interface McState {
  tick: number;
  scriptIdx: number;
  stepIdx: number;
  status: CaseStatus;
  msgs: Msg[];
  notes: McNote[];
}

export function mcInitial(): McState {
  // Start mid-story so the first frame already looks alive.
  let s: McState = { tick: 0, scriptIdx: 0, stepIdx: 0, status: 'OPEN', msgs: [], notes: [] };
  for (let i = 0; i < 3; i++) s = mcStep(s);
  return s;
}

export function mcStep(prev: McState): McState {
  const tick = prev.tick + 1;
  const script = scripts[prev.scriptIdx];
  if (!script) return prev;

  // Script finished → pause one beat, then start the next case
  if (prev.stepIdx >= script.steps.length) {
    const scriptIdx = (prev.scriptIdx + 1) % scripts.length;
    return { tick, scriptIdx, stepIdx: 0, status: 'OPEN', msgs: [], notes: prev.notes };
  }

  const step = script.steps[prev.stepIdx];
  if (!step) return prev;
  let msgs = prev.msgs;
  if (step.syncQueued) msgs = msgs.map((m) => (m.queued ? { ...m, queued: false } : m));
  if (step.msg) msgs = [...msgs, { ...step.msg, id: tick }].slice(-5);

  return {
    tick,
    scriptIdx: prev.scriptIdx,
    stepIdx: prev.stepIdx + 1,
    status: step.status ?? prev.status,
    msgs,
    notes: step.note ? pushNote<McNote>(prev.notes, { ...step.note, id: tick }) : prev.notes,
  };
}
