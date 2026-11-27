'use client';

import 'katex/dist/katex.min.css';
import { AnimatePresence, m } from 'framer-motion';
import {
  Database,
  FileCheck2,
  FileDown,
  FileUp,
  Lock,
  ScanText,
  ShieldCheck,
  Sigma,
  Sparkles,
  Upload,
  Wand2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect } from 'react';
import { Showcase } from '@/components/showcase/Showcase';
import { useSim } from '@/components/showcase/useSim';
import { emit } from '@/lib/events';
import { UNITS, egInitial, egStep, unitShort, unitTopic } from './examSim';
import type { EgApp, EgNote } from './examSim';
import styles from './ExamGeniusLive.module.css';

const ease = [0.16, 1, 0.3, 1] as const;

const noteIcon: Record<EgApp, LucideIcon> = {
  auth: ShieldCheck,
  upload: FileUp,
  generate: Wand2,
  ready: FileCheck2,
  ai: Sparkles,
  ocr: ScanText,
  export: FileDown,
};

const slotClass = (slot: number) => styles[`slot${slot}`];

function Note({ note }: { note: EgNote }) {
  const Icon = noteIcon[note.app];
  return (
    <div className={styles.note} data-app={note.app}>
      <span className={styles.noteIcon}>
        <Icon size={16} />
      </span>
      <span className={styles.noteBody}>
        <span className={styles.noteTitle}>{note.title}</span>
        <span className={styles.noteDetail}>{note.detail}</span>
      </span>
    </div>
  );
}

export default function ExamGeniusLive() {
  const sim = useSim(egInitial, egStep, 1500);
  const s = sim.state;
  const unit = UNITS[s.unitIdx] ?? 'u1';
  const visible = s.paper.slice(0, s.shown);
  const partA = visible.filter((q) => q.part === 'A');
  const partB = visible.filter((q) => q.part === 'B');
  const marks = visible.reduce((n, q) => n + q.marks, 0);
  const total = s.paper.reduce((n, q) => n + q.marks, 0) || 30;
  const latest = s.notes[s.notes.length - 1];

  useEffect(() => {
    if (latest && sim.running) emit(`examgenius.${latest.app}`, unit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [latest?.id]);

  const win = (
    <div className={styles.app}>
      <div className={styles.chrome}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.url}>
          <Lock size={11} /> examgenius · illustrative
        </span>
        <span className={styles.synced}>
          <Database size={11} /> Firebase · synced
        </span>
      </div>

      <div className={styles.shell}>
        <aside className={styles.side}>
          <div className={styles.brand}>
            <span className={styles.brandIcon}>
              <Sigma size={15} />
            </span>
            ExamGenius
          </div>

          <p className={styles.sideLabel}>Question bank</p>
          <ul className={styles.units}>
            {UNITS.map((u, i) => (
              <li key={u} data-active={i === s.unitIdx}>
                <span>
                  <strong>{unitShort(u)}</strong>
                  <small>{unitTopic(u)}</small>
                </span>
                <m.span
                  key={s.counts[u]}
                  className={styles.count}
                  initial={sim.still ? false : { scale: 1.4 }}
                  animate={{ scale: 1 }}
                >
                  {s.counts[u] ?? 0}
                </m.span>
              </li>
            ))}
          </ul>

          <div className={styles.upload} data-phase={s.phase}>
            <span className={styles.uploadHead}>
              <Upload size={13} />
              {s.phase === 'upload' ? 'Uploading…' : 'Upload bank'}
            </span>
            <span className={styles.file}>{unit.replace('u', 'unit-')}-bank.docx</span>
            <span className={styles.bar}>
              <m.span
                className={styles.fill}
                animate={{ width: `${s.phase === 'upload' ? s.uploadPct : 100}%` }}
                transition={{ duration: sim.still ? 0 : 0.8, ease }}
              />
            </span>
          </div>
        </aside>

        <main className={styles.main}>
          <div className={styles.toolbar}>
            <span className={styles.unitChip}>
              {unitShort(unit)} · {unitTopic(unit)}
            </span>
            <span className={styles.actions}>
              <span
                className={styles.btn}
                data-variant="primary"
                data-busy={s.phase === 'generate'}
              >
                <Wand2 size={13} /> {s.phase === 'generate' ? 'Generating…' : 'Generate'}
              </span>
              <span className={styles.btn} data-ready={s.phase === 'ready'}>
                <FileDown size={13} /> Export PDF
              </span>
            </span>
          </div>

          <div className={styles.desk}>
            <article className={styles.paper}>
              <header className={styles.paperHead}>
                <p className={styles.inst}>Department of Mathematics · Internal Assessment</p>
                <p className={styles.paperTitle}>{unitTopic(unit)}</p>
                <p className={styles.paperMeta}>
                  <span>Time: 1 h 30 min</span>
                  <span>Max. marks: {total}</span>
                </p>
              </header>
              {s.phase === 'upload' ? (
                <p className={styles.empty}>Waiting for the question bank…</p>
              ) : (
                <>
                  <p className={styles.part}>Part A — answer all (3 × 2 = 6)</p>
                  <ol className={styles.qs}>
                    <AnimatePresence initial={false}>
                      {partA.map((q) => (
                        <m.li
                          key={q.html}
                          initial={sim.still ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.45, ease }}
                        >
                          <span className={styles.q} dangerouslySetInnerHTML={{ __html: q.html }} />
                          <span className={styles.marks}>[2]</span>
                        </m.li>
                      ))}
                    </AnimatePresence>
                  </ol>
                  {partB.length ? (
                    <>
                      <p className={styles.part}>Part B — answer all (2 × 12 = 24)</p>
                      <ol className={styles.qs} start={4}>
                        <AnimatePresence initial={false}>
                          {partB.map((q) => (
                            <m.li
                              key={q.html}
                              initial={sim.still ? false : { opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.45, ease }}
                            >
                              <span
                                className={styles.q}
                                dangerouslySetInnerHTML={{ __html: q.html }}
                              />
                              <span className={styles.marks}>[12]</span>
                            </m.li>
                          ))}
                        </AnimatePresence>
                      </ol>
                    </>
                  ) : null}
                </>
              )}
            </article>

            <aside className={styles.blueprint}>
              <p className={styles.bpTitle}>Blueprint</p>
              <p className={styles.bpMarks}>
                <strong>{marks}</strong> / {total} marks
              </p>
              <div className={styles.bpRow}>
                <span>Part A</span>
                <span className={styles.bpBar}>
                  <m.span
                    className={styles.bpFill}
                    animate={{ width: `${(partA.length / 3) * 100}%` }}
                    transition={{ duration: sim.still ? 0 : 0.6, ease }}
                  />
                </span>
                <span>{partA.length}/3</span>
              </div>
              <div className={styles.bpRow}>
                <span>Part B</span>
                <span className={styles.bpBar}>
                  <m.span
                    className={styles.bpFill}
                    data-part="b"
                    animate={{ width: `${(partB.length / 2) * 100}%` }}
                    transition={{ duration: sim.still ? 0 : 0.6, ease }}
                  />
                </span>
                <span>{partB.length}/2</span>
              </div>
              <p className={styles.bpNote}>Unit-wise · Vertex AI-enhanced</p>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );

  return (
    <Showcase
      product="examgenius"
      stageRef={sim.ref}
      still={sim.still}
      running={sim.running}
      playing={sim.playing}
      onTogglePlaying={sim.togglePlaying}
      window={win}
      notes={s.notes}
      renderNote={(n) => <Note note={n} />}
      slotClassName={slotClass}
      pins={
        <span className={styles.pin}>
          <Sigma size={13} /> 15 departments · 10,000+ students
        </span>
      }
      caption="An illustrative recreation of ExamGenius: question banks in, OCR and Vertex AI clean them up, unit-wise papers out — cutting paper processing from a week to under an hour."
    />
  );
}
