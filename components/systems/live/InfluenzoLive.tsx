'use client';

import { AnimatePresence, m } from 'framer-motion';
import {
  BadgeCheck,
  Bookmark,
  Compass,
  Flame,
  Home,
  MapPin,
  ReceiptText,
  Search,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect } from 'react';
import { Showcase } from '@/components/showcase/Showcase';
import { useSim } from '@/components/showcase/useSim';
import { emit } from '@/lib/events';
import { creators, infInitial, infStep, picks } from './influenzoSim';
import type { InfApp, InfNote, Pick } from './influenzoSim';
import styles from './InfluenzoLive.module.css';

const ease = [0.16, 1, 0.3, 1] as const;
const R = 16;
const C = 2 * Math.PI * R;

const noteIcon: Record<Exclude<InfApp, 'match'>, LucideIcon> = {
  pick: Sparkles,
  save: Bookmark,
  visit: ReceiptText,
  twin: Users,
  trend: Flame,
};

const slotClass = (slot: number) => styles[`slot${slot}`];

/** Influenzo's BrandMark (same glyph as the app's favicon). */
function BrandMark() {
  return (
    <svg viewBox="0 0 32 32" className={styles.mark} aria-hidden="true">
      <rect className={styles.markTile} width="32" height="32" rx="9" />
      <path className={styles.markGlyph} d="M12 8h8v3h-2.5v10H20v3h-8v-3h2.5V11H12z" />
    </svg>
  );
}

function MatchRing({ value, still }: { value: number; still: boolean }) {
  return (
    <span className={styles.ring}>
      <svg viewBox="0 0 40 40">
        <circle className={styles.ringTrack} cx="20" cy="20" r={R} />
        <m.circle
          className={styles.ringArc}
          cx="20"
          cy="20"
          r={R}
          strokeDasharray={C}
          initial={still ? false : { strokeDashoffset: C }}
          animate={{ strokeDashoffset: C * (1 - value / 100) }}
          transition={{ duration: 0.9, ease }}
          transform="rotate(-90 20 20)"
        />
      </svg>
      <span className={styles.ringValue}>{value}</span>
    </span>
  );
}

function Initials({ name, hue }: { name: string; hue: number }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);
  return (
    <span className={styles.avatar} data-hue={hue}>
      {initials}
    </span>
  );
}

function Card({
  pick,
  creator,
  saved,
  still,
}: {
  pick: Pick;
  creator: (typeof creators)[number];
  saved: boolean;
  still: boolean;
}) {
  return (
    <article className={styles.card}>
      <span className={styles.media} data-cuisine={pick.cuisine}>
        <span className={styles.reason}>
          {pick.kind === 'tourist' ? <Compass size={10} /> : <Sparkles size={10} />} Picked by{' '}
          {creator.handle}
        </span>
        <span className={styles.save} data-saved={saved}>
          <Bookmark size={12} />
        </span>
      </span>
      <span className={styles.body}>
        <span className={styles.titleRow}>
          <span className={styles.name}>{pick.name}</span>
          <span className={styles.price}>{pick.price === null ? 'Free' : `₹${pick.price}`}</span>
        </span>
        <span className={styles.place}>
          {pick.place} · {pick.area}
        </span>
        <span className={styles.chips}>
          <span className={styles.chip} data-tone="verdict">
            {pick.verdict}
          </span>
          <span className={styles.chip} data-tone={pick.collab.toLowerCase()}>
            {pick.collab}
          </span>
          {pick.diet ? (
            <span className={styles.chip} data-tone={pick.diet === 'Veg' ? 'veg' : 'nonveg'}>
              {pick.diet}
            </span>
          ) : (
            <span className={styles.chip} data-tone="tourist">
              Tourist spot
            </span>
          )}
        </span>
        <span className={styles.creator}>
          <Initials name={creator.name} hue={creator.hue} />
          <span className={styles.who}>
            <span className={styles.creatorName}>
              {creator.name} <BadgeCheck size={11} className={styles.verified} />
            </span>
            <span className={styles.when}>picked {pick.picked}</span>
          </span>
          <MatchRing value={pick.match} still={still} />
        </span>
      </span>
    </article>
  );
}

function Note({ note }: { note: InfNote }) {
  if (note.app === 'match') {
    const value = Number.parseInt(note.title, 10) || 0;
    return (
      <div className={styles.note} data-app="match">
        <MatchRing value={value} still />
        <span className={styles.noteBody}>
          <span className={styles.noteTitle}>{note.title}</span>
          <span className={styles.noteDetail}>{note.detail}</span>
        </span>
      </div>
    );
  }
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

export default function InfluenzoLive() {
  const sim = useSim(infInitial, infStep, 1800);
  const s = sim.state;
  const creator = creators[s.creatorIdx] ?? creators[0];
  const feed = creator ? (picks[creator.handle] ?? []) : [];
  const latest = s.notes[s.notes.length - 1];

  useEffect(() => {
    if (latest && sim.running)
      emit(
        `influenzo.${latest.app}`,
        latest.detail
          .split(' · ')[0]
          ?.toLowerCase()
          .replace(/[^a-z0-9]+/g, '_') ?? '',
      );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [latest?.id]);

  if (!creator) return null;

  const phone = (
    <div className={styles.phone}>
      <div className={styles.screen}>
        <div className={styles.status}>
          <span>9:41</span>
          <span className={styles.island} />
          <span className={styles.statusRight}>5G ▮▮▮</span>
        </div>

        <header className={styles.header}>
          <span className={styles.brand}>
            <BrandMark />
            Influenzo
          </span>
          <span className={styles.loc}>
            <MapPin size={11} /> Chennai
          </span>
        </header>

        <div className={styles.segment}>
          <span data-active="true">For you</span>
          <span>Following</span>
          <span>Nearby</span>
        </div>

        <div className={styles.twins}>
          <span className={styles.twinsLabel}>Taste twins</span>
          <div className={styles.twinsRow}>
            {creators.map((c, i) => (
              <span key={c.handle} className={styles.twin} data-active={i === s.creatorIdx}>
                <Initials name={c.name} hue={c.hue} />
                <span className={styles.twinHandle}>{c.handle.slice(1, 9)}</span>
              </span>
            ))}
          </div>
        </div>

        <div className={styles.feed}>
          <AnimatePresence mode="popLayout" initial={false}>
            {feed.map((p, i) => (
              <m.div
                key={p.id}
                layout={!sim.still}
                initial={sim.still ? false : { opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.96 }}
                transition={{ duration: 0.55, delay: sim.still ? 0 : i * 0.07, ease }}
              >
                <Card pick={p} creator={creator} saved={s.saved.includes(p.id)} still={sim.still} />
              </m.div>
            ))}
          </AnimatePresence>
        </div>

        <nav className={styles.tabbar}>
          <span data-active="true">
            <Home size={16} />
            Home
          </span>
          <span>
            <Search size={16} />
            Search
          </span>
          <span>
            <Bookmark size={16} />
            Library
          </span>
          <span>
            <User size={16} />
            Profile
          </span>
        </nav>
      </div>
    </div>
  );

  return (
    <Showcase
      product="influenzo"
      stageRef={sim.ref}
      still={sim.still}
      running={sim.running}
      playing={sim.playing}
      onTogglePlaying={sim.togglePlaying}
      window={phone}
      notes={s.notes}
      renderNote={(n) => <Note note={n} />}
      slotClassName={slotClass}
      pins={
        <span className={styles.pin}>
          <Initials name={creator.name} hue={creator.hue} />
          <span>
            <strong>{creator.handle}</strong>
            <small>{creator.followers} followers</small>
          </span>
        </span>
      }
      badge="simulation · demo data"
      caption="Influenzo’s own UI: the ‘For you’ feed re-ranks as creators post picks — scored by following, rating, relevance and cost."
    />
  );
}
