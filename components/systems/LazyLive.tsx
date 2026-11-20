'use client';

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import { useInView } from '@/lib/hooks';
import styles from './Systems.module.css';

const lives: Record<string, ComponentType> = {
  medcord: dynamic(() => import('./live/MedCordLive'), { ssr: false }),
  influenzo: dynamic(() => import('./live/InfluenzoLive'), { ssr: false }),
  examgenius: dynamic(() => import('./live/ExamGeniusLive'), { ssr: false }),
};

/** Mounts a product simulation only as it nears the viewport (keeps first load lean). */
export function LazyLive({ id }: { id: string }) {
  const [ref, near] = useInView<HTMLDivElement>({ rootMargin: '700px 0px' });
  const Live = lives[id];
  return (
    <div ref={ref} className={styles.live} data-project={id}>
      {near && Live ? <Live /> : null}
    </div>
  );
}
