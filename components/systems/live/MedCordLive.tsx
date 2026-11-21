'use client';

import { AnimatePresence, m } from 'framer-motion';
import {
  BarChart3,
  BookOpenCheck,
  CheckCheck,
  ChevronLeft,
  Clock,
  Compass,
  HeartHandshake,
  Lock,
  MapPin,
  MessageSquare,
  Phone,
  Radar,
  SendHorizontal,
  ShieldCheck,
  Stethoscope,
  WifiOff,
  Wifi,
  FilePlus2,
  BadgeCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Image from 'next/image';
import { asset } from '@/lib/asset';
import { useEffect } from 'react';
import { Showcase } from '@/components/showcase/Showcase';
import { useSim } from '@/components/showcase/useSim';
import { emit } from '@/lib/events';
import { mcInitial, mcStep, scripts, statusLabel, urgencyLabel } from './medcordSim';
import type { McApp, McNote } from './medcordSim';
import styles from './MedCordLive.module.css';

const ease = [0.16, 1, 0.3, 1] as const;

const noteIcon: Record<McApp, LucideIcon> = {
  cases: FilePlus2,
  verified: BadgeCheck,
  offline: WifiOff,
  sync: Wifi,
  call: Phone,
  library: BookOpenCheck,
  radar: Radar,
  fund: HeartHandshake,
};

const RAIL: { icon: LucideIcon; app?: McApp; active?: boolean }[] = [
  { icon: Stethoscope, app: 'cases', active: true },
  { icon: MessageSquare, app: 'call' },
  { icon: Compass },
  { icon: HeartHandshake, app: 'fund' },
  { icon: Radar, app: 'radar' },
  { icon: MapPin },
  { icon: BarChart3 },
  { icon: BookOpenCheck, app: 'library' },
];

const OTHER_CASES = [
  { title: 'Cough for 2 weeks · adult, 40', urgency: 'GREEN', status: 'Answered' },
  { title: 'Swelling in feet · 28 wks pregnant', urgency: 'AMBER', status: 'Doctor reviewing' },
] as const;

const slotClass = (slot: number) => styles[`slot${slot}`];

function Note({ note }: { note: McNote }) {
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

export default function MedCordLive() {
  const sim = useSim(mcInitial, mcStep, 1600);
  const s = sim.state;
  const script = scripts[s.scriptIdx] ?? scripts[0];
  const latest = s.notes[s.notes.length - 1];
  const flash = latest?.app;

  useEffect(() => {
    if (latest && sim.running)
      emit(`medcord.${latest.app}`, latest.title.toLowerCase().replace(/[^a-z0-9]+/g, '_'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [latest?.id]);

  if (!script) return null;

  const win = (
    <div className={styles.app}>
      <div className={styles.chrome}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.url}>
          <Lock size={11} /> medcord · case room
        </span>
        <span className={styles.net} data-online={!s.msgs.some((m) => m.queued)}>
          {s.msgs.some((m) => m.queued) ? <WifiOff size={12} /> : <Wifi size={12} />}
          {s.msgs.some((m) => m.queued) ? 'offline' : 'online'}
        </span>
      </div>

      <div className={styles.shell}>
        <nav className={styles.rail}>
          <span className={styles.logo}>
            <Image src={asset('/brands/medcord.png')} alt="" width={30} height={30} />
          </span>
          <span className={styles.railSep} />
          {RAIL.map((r, i) => (
            <span
              key={i}
              className={styles.railBtn}
              data-active={r.active ?? false}
              data-flash={Boolean(r.app && r.app === flash)}
            >
              <r.icon size={17} />
            </span>
          ))}
        </nav>

        <aside className={styles.side}>
          <p className={styles.sideTitle}>Case rooms</p>
          <div className={styles.caseItem} data-current="true">
            <span className={styles.uDot} data-u={script.urgency} />
            <span className={styles.caseText}>
              <span className={styles.caseName}>{script.title}</span>
              <span className={styles.caseMeta}>{statusLabel[s.status]}</span>
            </span>
          </div>
          {OTHER_CASES.map((c) => (
            <div key={c.title} className={styles.caseItem}>
              <span className={styles.uDot} data-u={c.urgency} />
              <span className={styles.caseText}>
                <span className={styles.caseName}>{c.title}</span>
                <span className={styles.caseMeta}>{c.status}</span>
              </span>
            </div>
          ))}
        </aside>

        <main className={styles.main}>
          <header className={styles.head}>
            <span className={styles.back}>
              <ChevronLeft size={14} /> Case rooms
            </span>
            <div className={styles.titleRow}>
              <h4 className={styles.title}>{script.title}</h4>
              <span className={styles.badges}>
                <span className={styles.badge} data-tone={script.urgency}>
                  {urgencyLabel[script.urgency]}
                </span>
                <m.span
                  key={s.status}
                  className={styles.badge}
                  data-tone={s.status}
                  initial={sim.still ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease }}
                >
                  {statusLabel[s.status]}
                </m.span>
              </span>
            </div>
          </header>

          <div className={styles.grid}>
            <section className={styles.card}>
              <p className={styles.cardTitle}>SBAR summary</p>
              <dl className={styles.sbar}>
                <dt>Situation</dt>
                <dd>{script.sbar.s}</dd>
                <dt>Background</dt>
                <dd>{script.sbar.b}</dd>
                <dt>Assessment</dt>
                <dd>{script.sbar.a}</dd>
                <dt>Recommendation</dt>
                <dd>{script.sbar.r}</dd>
                <dt>Reported by</dt>
                <dd>
                  {script.worker} · {script.place}
                </dd>
                <dt>Doctor</dt>
                <dd className={styles.doc}>
                  {s.status === 'OPEN' ? (
                    <span className={styles.muted}>Not yet assigned</span>
                  ) : (
                    <>
                      {script.doctor} <ShieldCheck size={13} className={styles.verified} />
                    </>
                  )}
                </dd>
              </dl>
            </section>

            <section className={`${styles.card} ${styles.chat}`}>
              <p className={styles.cardTitle}>
                Case chat
                {s.status === 'IN_CONSULT' ? (
                  <span className={styles.onCall}>
                    <Phone size={11} /> on call
                  </span>
                ) : null}
              </p>
              <div className={styles.msgs}>
                <AnimatePresence initial={false} mode="popLayout">
                  {s.msgs.map((msg) => (
                    <m.div
                      key={msg.id}
                      layout={!sim.still}
                      className={styles.bubble}
                      data-who={msg.who}
                      initial={sim.still ? false : { opacity: 0, y: 14, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease }}
                    >
                      {msg.who === 'system' ? (
                        <span className={styles.system}>{msg.text}</span>
                      ) : (
                        <>
                          <span className={styles.meta}>
                            <strong>
                              {msg.who === 'doctor' ? script.doctor : script.worker.split(' · ')[0]}
                            </strong>
                            {msg.who === 'doctor' ? (
                              <ShieldCheck size={12} className={styles.verified} />
                            ) : null}
                            <span className={styles.tick} data-queued={msg.queued ?? false}>
                              {msg.queued ? (
                                <>
                                  <Clock size={11} /> queued
                                </>
                              ) : (
                                <CheckCheck size={12} />
                              )}
                            </span>
                          </span>
                          <p>{msg.text}</p>
                        </>
                      )}
                    </m.div>
                  ))}
                </AnimatePresence>
              </div>
              <div className={styles.composer}>
                <span className={styles.input}>Write a message…</span>
                <span className={styles.send}>
                  <SendHorizontal size={14} />
                </span>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );

  return (
    <Showcase
      product="medcord"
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
        <>
          <span className={styles.pin} data-pos="a">
            <ShieldCheck size={13} /> verified doctors only
          </span>
          <span className={styles.pin} data-pos="b">
            143 endpoints · 218 tests · CI on every push
          </span>
        </>
      }
      caption="A rural case room in MedCord’s own UI: a health worker sends an SBAR case, a verified doctor responds live, messages survive a dropped signal, and the platform reacts."
    />
  );
}
