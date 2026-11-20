'use client';

import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion';
import {
  Activity,
  BarChart2,
  BedDouble,
  Bell,
  Bot,
  Boxes,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  FlaskConical,
  Home,
  IndianRupee,
  LayoutGrid,
  Lock,
  Pill,
  ReceiptText,
  Search,
  Stethoscope,
  TriangleAlert,
  UserPlus,
  UserSquare2,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { emit } from '@/lib/events';
import { useInView, usePrefersReducedMotion } from '@/lib/hooks';
import { usePrefs } from '@/lib/prefs';
import { TODAY_INDEX, appLabel, initialState, stageLabel, step } from './sim';
import type { AppId, Note } from './sim';
import styles from './ZenoHospLive.module.css';

const TICK_MS = 1700;
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const ease = [0.16, 1, 0.3, 1] as const;

const noteIcon: Record<AppId, LucideIcon> = {
  hms: UserPlus,
  labs: FlaskConical,
  pharmacy: Pill,
  finance: IndianRupee,
  inventory: TriangleAlert,
  ipd: BedDouble,
  mcp: Bot,
};

/** Sidebar of the live HMS app (labels mirror the real navigation). */
const NAV: { label: string; icon: LucideIcon; app?: AppId }[] = [
  { label: 'Dashboard', icon: Home },
  { label: 'Patients', icon: Users, app: 'hms' },
  { label: 'Appointments', icon: Calendar },
  { label: 'IPD Admission', icon: BedDouble, app: 'ipd' },
  { label: 'OPD Billing', icon: ReceiptText },
];
const SUITE: { label: string; icon: LucideIcon; app?: AppId }[] = [
  { label: 'OT Room', icon: Stethoscope },
  { label: 'Lab', icon: FlaskConical, app: 'labs' },
  { label: 'Pharmacy', icon: Pill, app: 'pharmacy' },
  { label: 'Finance', icon: BarChart2, app: 'finance' },
  { label: 'Inventory', icon: Boxes, app: 'inventory' },
  { label: 'Assets', icon: LayoutGrid },
  { label: 'People', icon: UserSquare2 },
];

function Wordmark() {
  return (
    <span className={styles.wordmark}>
      <span className={styles.zeno}>zeno</span>
      <span className={styles.hosp}>HOSP</span>
    </span>
  );
}

function FloatNote({ note }: { note: Note }) {
  const Icon = noteIcon[note.app];
  return (
    <div className={styles.note} data-app={note.app}>
      <span className={styles.noteIcon}>
        <Icon size={16} strokeWidth={2} />
      </span>
      <span className={styles.noteBody}>
        <span className={styles.noteHead}>
          <span className={styles.noteTitle}>{note.title}</span>
          <span className={styles.noteApp}>{appLabel[note.app]}</span>
        </span>
        <span className={styles.noteDetail}>{note.detail}</span>
      </span>
    </div>
  );
}

export function ZenoHospLive() {
  const [sim, setSim] = useState(initialState);
  const [playing, setPlaying] = useState(true);
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, threshold: 0.2 });
  const reduced = usePrefersReducedMotion();
  const { recruiter } = usePrefs();
  const still = reduced || recruiter;
  const running = playing && inView && !still;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSim(step), TICK_MS);
    return () => clearInterval(id);
  }, [running]);

  const latest = sim.notes[sim.notes.length - 1];
  useEffect(() => {
    if (latest && latest.id > 0)
      emit(`zenohosp.${latest.app}`, latest.title.toLowerCase().replace(/\s+/g, '_'));
  }, [latest]);

  const flashing = latest && latest.id > 0 ? latest.app : null;
  const week = sim.week.map((v, i) => (i === TODAY_INDEX ? sim.stats.appts : v));
  const max = Math.max(...week, 1);
  const inFlight = sim.queue.filter((r) => r.stage !== 'billed').length;

  const stats = [
    {
      label: 'Total Patients',
      value: sim.stats.patients.toLocaleString('en-IN'),
      icon: Users,
      tone: 'info',
    },
    { label: 'New Today', value: String(sim.stats.today), icon: UserPlus, tone: 'success' },
    { label: 'Appointments', value: String(sim.stats.appts), icon: CalendarCheck, tone: 'ink' },
    { label: 'Completed', value: String(sim.stats.done), icon: CheckCircle2, tone: 'warning' },
  ] as const;

  return (
    <LazyMotion features={domAnimation} strict>
      <figure className={styles.stage} ref={ref} data-still={still}>
        <div className={styles.glow} aria-hidden="true" />

        <div className={styles.frame}>
          {/* ── App window ─────────────────────────────── */}
          <div className={styles.window} aria-hidden="true">
            <div className={styles.chrome}>
              <span className={styles.dots}>
                <i />
                <i />
                <i />
              </span>
              <span className={styles.url}>
                <Lock size={11} /> zenohosp.com · tenant-a · demo
              </span>
              <span className={styles.live}>
                <span className={styles.liveDot} data-running={running} />{' '}
                {running ? 'live' : 'paused'}
              </span>
            </div>

            <div className={styles.app}>
              <aside className={styles.sidebar}>
                <div className={styles.brand}>
                  <span className={styles.brandIcon}>
                    <Activity size={14} />
                  </span>
                  <span>
                    <Wordmark />
                    <span className={styles.brandSub}>Tenant A Hospital</span>
                  </span>
                </div>
                <ul className={styles.nav}>
                  {NAV.map((n) => (
                    <li
                      key={n.label}
                      data-active={n.label === 'Dashboard'}
                      data-flash={n.app === flashing}
                    >
                      <n.icon size={14} />
                      {n.label}
                    </li>
                  ))}
                </ul>
                <p className={styles.navHead}>Suite</p>
                <ul className={styles.nav}>
                  {SUITE.map((n) => (
                    <li key={n.label} data-flash={n.app === flashing}>
                      <n.icon size={14} />
                      {n.label}
                      {n.app === flashing ? <span className={styles.ping} /> : null}
                    </li>
                  ))}
                </ul>
              </aside>

              <div className={styles.main}>
                <header className={styles.topbar}>
                  <div>
                    <p className={styles.greeting}>Good morning, Front Desk</p>
                    <p className={styles.date}>Thursday · OPD running</p>
                  </div>
                  <div className={styles.topActions}>
                    <span className={styles.search}>
                      <Search size={12} /> Search patients…
                    </span>
                    <span className={styles.bell}>
                      <Bell size={14} />
                      <AnimatePresence>
                        {latest && latest.id > 0 ? (
                          <m.span
                            key={latest.id}
                            className={styles.bellDot}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                          />
                        ) : null}
                      </AnimatePresence>
                    </span>
                  </div>
                </header>

                <div className={styles.stats}>
                  {stats.map((st) => (
                    <div key={st.label} className={styles.statCard}>
                      <span className={styles.statIcon} data-tone={st.tone}>
                        <st.icon size={16} />
                      </span>
                      <span>
                        <span className={styles.statLabel}>{st.label}</span>
                        <m.span
                          key={st.value}
                          className={styles.statValue}
                          initial={still ? false : { opacity: 0.3, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, ease }}
                        >
                          {st.value}
                        </m.span>
                      </span>
                    </div>
                  ))}
                </div>

                <div className={styles.panels}>
                  <section className={styles.card}>
                    <header className={styles.cardHead}>
                      <p className={styles.cardTitle}>Today’s OPD queue</p>
                      <p className={styles.cardSub}>{inFlight} in flow</p>
                    </header>
                    <div className={styles.table}>
                      <div className={styles.thead}>
                        <span>Token</span>
                        <span>Patient</span>
                        <span className={styles.colDept}>Department</span>
                        <span>Status</span>
                      </div>
                      <AnimatePresence initial={false}>
                        {sim.queue.map((r) => (
                          <m.div
                            key={r.token}
                            layout={!still}
                            className={styles.tr}
                            initial={still ? false : { opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.5, ease }}
                          >
                            <span className={styles.token}>#{r.token}</span>
                            <span className={styles.patient}>
                              {r.name}
                              <small>{r.pid}</small>
                            </span>
                            <span className={styles.colDept}>{r.dept}</span>
                            <span className={styles.badge} data-stage={r.stage}>
                              {stageLabel[r.stage]}
                            </span>
                          </m.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </section>

                  <section className={`${styles.card} ${styles.chartCard}`}>
                    <header className={styles.cardHead}>
                      <p className={styles.cardTitle}>Appointments this week</p>
                      <p className={styles.cardSub}>Daily count</p>
                    </header>
                    <div className={styles.chartBox}>
                      <svg
                        className={styles.chart}
                        viewBox="0 0 210 210"
                        preserveAspectRatio="xMidYMax meet"
                      >
                        {week.map((v, i) => {
                          const h = (v / max) * 170;
                          return (
                            <g key={DAYS[i]}>
                              <rect
                                className={styles.bar}
                                data-today={i === TODAY_INDEX}
                                data-empty={v === 0}
                                x={i * 30 + 6}
                                y={186 - Math.max(h, 2)}
                                width={18}
                                height={Math.max(h, 2)}
                                rx={4}
                              />
                              <text
                                x={i * 30 + 15}
                                y={204}
                                textAnchor="middle"
                                className={styles.day}
                              >
                                {DAYS[i]}
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>

          {/* ── Floatables: live notifications from across the suite ── */}
          <div className={styles.floats} aria-hidden="true">
            <div className={styles.pin} data-pos="tenant">
              <Lock size={13} /> Tenant A · data isolated
            </div>
            <div className={styles.pin} data-pos="facts">
              <span className={styles.pinDot} /> live in 3+ hospitals · 5,000+ patients
            </div>
            <AnimatePresence>
              {sim.notes.map((n) => (
                <m.div
                  key={n.id}
                  className={styles.slot}
                  data-slot={n.slot}
                  initial={still ? false : { opacity: 0, scale: 0.85, y: 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{
                    opacity: 0,
                    scale: 0.92,
                    filter: 'blur(4px)',
                    transition: { duration: 0.3 },
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <div className={styles.drift}>
                    <FloatNote note={n} />
                  </div>
                </m.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <figcaption className={styles.caption}>
          <span className={styles.simBadge}>simulation · demo data</span>
          <span>
            A day at one tenant hospital, recreated in ZenoHosp’s own UI: patients flow through HMS
            → Labs → Pharmacy → Finance while the other modules react.
          </span>
          {!still ? (
            <button
              type="button"
              className={styles.control}
              onClick={() => setPlaying((p) => !p)}
              aria-pressed={!playing}
            >
              {playing ? 'Pause simulation' : 'Resume simulation'}
            </button>
          ) : null}
        </figcaption>
      </figure>
    </LazyMotion>
  );
}
