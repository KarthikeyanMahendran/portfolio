/**
 * ExamGenius simulation — an ILLUSTRATIVE UI. DEMO DATA: questions come from the demo bank.
 * Flow mirrors the résumé: question banks in, Tesseract OCR for timetables, Vertex AI for
 * question enhancement and formatting, papers out; auth, database and hosting on Firebase.
 */
import { pushNote } from '@/components/showcase/useSim';
import type { FloatNote } from '@/components/showcase/useSim';
import { mulberry32 } from '@/components/systems/demos/rng';
import { bank, pick, renderMath } from '@/components/systems/demos/examBank';

export type EgApp = 'auth' | 'upload' | 'ocr' | 'generate' | 'ready' | 'ai' | 'export';
export type Phase = 'upload' | 'generate' | 'ready';

export interface EgNote extends FloatNote {
  app: EgApp;
  title: string;
  detail: string;
}

export interface PaperQ {
  html: string;
  marks: number;
  part: 'A' | 'B';
}

export const UNITS = Object.keys(bank);
export const unitShort = (u: string) => bank[u]?.title.split(' · ')[0] ?? u;
export const unitTopic = (u: string) => bank[u]?.title.split(' · ')[1] ?? '';

export interface EgState {
  tick: number;
  cycle: number;
  unitIdx: number;
  phase: Phase;
  uploadPct: number;
  counts: Record<string, number>;
  paper: PaperQ[];
  shown: number;
  readyBeats: number;
  notes: EgNote[];
}

function buildPaper(unit: string, seed: number): PaperQ[] {
  const qs = bank[unit]?.questions ?? [];
  const rand = mulberry32(seed * 131 + unit.length);
  return [
    ...pick(
      qs.filter((q) => q.marks === 2),
      3,
      rand,
    ).map((q) => ({ html: renderMath(q.text), marks: q.marks, part: 'A' as const })),
    ...pick(
      qs.filter((q) => q.marks === 12),
      2,
      rand,
    ).map((q) => ({ html: renderMath(q.text), marks: q.marks, part: 'B' as const })),
  ];
}

const equationCount = (paper: PaperQ[]) =>
  paper.reduce((n, q) => n + (q.html.match(/class="katex"/g)?.length ?? 0), 0);

export function egInitial(): EgState {
  const unit = UNITS[0] ?? 'u1';
  const paper = buildPaper(unit, 0);
  return {
    tick: 0,
    cycle: 0,
    unitIdx: 0,
    phase: 'generate',
    uploadPct: 100,
    counts: Object.fromEntries(
      UNITS.map((u, i) => [u, i === 0 ? (bank[u]?.questions.length ?? 0) : 0]),
    ),
    paper,
    shown: 2,
    readyBeats: 0,
    notes: [
      { id: -2, slot: 2, app: 'auth', title: 'Signed in', detail: 'Firebase Auth' },
      {
        id: -1,
        slot: 3,
        app: 'upload',
        title: 'Question bank uploaded',
        detail: `${unitShort(unit)} · ${bank[unit]?.questions.length ?? 0} questions`,
      },
    ],
  };
}

export function egStep(prev: EgState): EgState {
  const tick = prev.tick + 1;
  const unit = UNITS[prev.unitIdx] ?? 'u1';

  if (prev.phase === 'upload') {
    const uploadPct = Math.min(100, prev.uploadPct + 34);
    if (uploadPct < 100) {
      // Midway through the upload, OCR pulls the exam timetable
      return prev.uploadPct === 34
        ? {
            ...prev,
            tick,
            uploadPct,
            notes: pushNote<EgNote>(prev.notes, {
              id: tick,
              app: 'ocr',
              title: 'Timetable extracted',
              detail: 'Tesseract OCR · scanned schedule',
            }),
          }
        : { ...prev, tick, uploadPct };
    }
    const n = bank[unit]?.questions.length ?? 0;
    return {
      ...prev,
      tick,
      uploadPct,
      phase: 'generate',
      counts: { ...prev.counts, [unit]: (prev.counts[unit] ?? 0) + n },
      paper: buildPaper(unit, prev.cycle),
      shown: 0,
      notes: pushNote<EgNote>(prev.notes, {
        id: tick,
        app: 'upload',
        title: 'Question bank uploaded',
        detail: `${unitShort(unit)} · ${n} questions · .docx`,
      }),
    };
  }

  if (prev.phase === 'generate') {
    if (prev.shown === 0) {
      return {
        ...prev,
        tick,
        shown: 1,
        notes: pushNote<EgNote>(prev.notes, {
          id: tick,
          app: 'generate',
          title: 'Generating paper',
          detail: `${unitShort(unit)} · 3 × 2 + 2 × 12 blueprint`,
        }),
      };
    }
    if (prev.shown < prev.paper.length) return { ...prev, tick, shown: prev.shown + 1 };
    const total = prev.paper.reduce((n, q) => n + q.marks, 0);
    return {
      ...prev,
      tick,
      phase: 'ready',
      readyBeats: 0,
      notes: pushNote<EgNote>(prev.notes, {
        id: tick,
        app: 'ready',
        title: `Paper ready · ${total} marks`,
        detail: `${unitShort(unit)} · ${unitTopic(unit)}`,
      }),
    };
  }

  // ready: AI enhancement note → export note → next unit
  if (prev.readyBeats === 0) {
    return {
      ...prev,
      tick,
      readyBeats: 1,
      notes: pushNote<EgNote>(prev.notes, {
        id: tick,
        app: 'ai',
        title: 'Questions enhanced',
        detail: `Vertex AI · wording and formatting, ${equationCount(prev.paper)} equations`,
      }),
    };
  }
  if (prev.readyBeats === 1) {
    return {
      ...prev,
      tick,
      readyBeats: 2,
      notes: pushNote<EgNote>(prev.notes, {
        id: tick,
        app: 'export',
        title: 'Exported as PDF',
        detail: 'Print-ready · hosted on Firebase',
      }),
    };
  }
  const unitIdx = (prev.unitIdx + 1) % UNITS.length;
  return {
    ...prev,
    tick,
    cycle: prev.cycle + 1,
    unitIdx,
    phase: 'upload',
    uploadPct: 0,
    paper: [],
    shown: 0,
    readyBeats: 0,
  };
}
