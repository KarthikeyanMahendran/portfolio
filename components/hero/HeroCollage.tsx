'use client';

import {
  Activity,
  BadgeCheck,
  CheckCheck,
  FlaskConical,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import Image from 'next/image';
import { asset } from '@/lib/asset';
import { useEffect, useRef } from 'react';

import styles from './HeroCollage.module.css';

/**
 * A layered "product collage" — slices of ZenoHosp, MedCord and Influenzo in their own UI,
 * stacked in 3D. Layers drift at different depths with the pointer (desktop), rise in on
 * load, and sit still under reduced motion. Decorative: the projects section has the details.
 */
export function HeroCollage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    let raf = 0;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      el.style.setProperty('--px', cur.x.toFixed(3));
      el.style.setProperty('--py', cur.y.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={styles.collage}
      role="img"
      aria-label="Previews of products I've built: the ZenoHosp hospital dashboard, a MedCord case room chat and an Influenzo recommendation card."
    >
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.scene} aria-hidden="true">
        {/* Back: ZenoHosp dashboard */}
        <div className={`${styles.layer} ${styles.zh}`} data-depth="1">
          <div className={styles.zhBar}>
            <span className={styles.zhIcon}>
              <Activity size={11} />
            </span>
            <span className={styles.zhWord}>
              zeno<b>HOSP</b>
            </span>
            <span className={styles.zhTenant}>Tenant A Hospital</span>
          </div>
          <div className={styles.zhStats}>
            {[
              ['Total Patients', '1,843'],
              ['New Today', '18'],
              ['Completed', '13'],
            ].map(([k, v]) => (
              <span key={k} className={styles.zhStat}>
                <small>{k}</small>
                <strong>{v}</strong>
              </span>
            ))}
          </div>
          <div className={styles.zhQueue}>
            <p>Today’s OPD queue</p>
            {[
              ['#16', 'N. Banu', 'Cardiology', 'consult', 'In consult'],
              ['#17', 'D. Priya', 'General Medicine', 'lab', 'Lab'],
              ['#18', 'S. Iyer', 'ENT', 'billed', 'Billed'],
            ].map(([t, n, d, k, l]) => (
              <span key={t} className={styles.zhRow}>
                <span>{t}</span>
                <span>{n}</span>
                <span>{d}</span>
                <em data-k={k}>{l}</em>
              </span>
            ))}
          </div>
        </div>

        {/* Middle: MedCord case chat */}
        <div className={`${styles.layer} ${styles.mc}`} data-depth="2">
          <div className={styles.mcHead}>
            <Image src={asset('/brands/medcord.png')} alt="" width={20} height={20} />
            <span>Case chat</span>
            <em>Urgent</em>
          </div>
          <div className={styles.mcBubble} data-who="doctor">
            <span>
              Dr. A. Rao <ShieldCheck size={11} />
            </span>
            Does the rash fade when pressed?
          </div>
          <div className={styles.mcBubble}>
            <span>
              Lakshmi <CheckCheck size={11} />
            </span>
            Yes, it fades. No neck stiffness.
          </div>
        </div>

        {/* Front: Influenzo pick */}
        <div className={`${styles.layer} ${styles.inf}`} data-depth="3">
          <span className={styles.infMedia}>
            <span>
              <Sparkles size={9} /> Picked by @streetplate
            </span>
          </span>
          <span className={styles.infBody}>
            <span className={styles.infTitle}>
              Kothu parotta <b>₹140</b>
            </span>
            <span className={styles.infPlace}>Night Owl Kitchen · Mylapore</span>
            <span className={styles.infFoot}>
              <span className={styles.infChip}>Must try</span>
              <span className={styles.infRing}>94</span>
            </span>
          </span>
        </div>

        {/* Chips */}
        <div className={`${styles.layer} ${styles.chip} ${styles.chipA}`} data-depth="4">
          <span className={styles.chipIcon} data-k="lab">
            <FlaskConical size={13} />
          </span>
          Lab report ready
        </div>
        <div className={`${styles.layer} ${styles.chip} ${styles.chipB}`} data-depth="4">
          <span className={styles.chipIcon} data-k="mc">
            <BadgeCheck size={13} />
          </span>
          Verified doctor joined
        </div>
        <div className={`${styles.layer} ${styles.chip} ${styles.chipC}`} data-depth="3">
          <span className={styles.chipIcon} data-k="inf">
            <Users size={13} />
          </span>
          Taste twin found
        </div>
      </div>
    </div>
  );
}
