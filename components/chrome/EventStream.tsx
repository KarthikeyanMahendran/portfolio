'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { storageKeys } from '@/content/site';
import { emit, getServerSnapshot, getSnapshot, subscribe } from '@/lib/events';
import styles from './EventStream.module.css';

const VISIBLE = 4;

/** Kafka-style consumer view of what the visitor does. Desktop only (hidden by CSS on small screens). */
export function EventStream() {
  const events = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(storageKeys.eventbar) === 'collapsed');
    } catch {
      /* ignore */
    }
    emit('visitor.connected', `ua=${navigator.language}`);
  }, []);

  const toggle = () => {
    setCollapsed((c) => {
      const next = !c;
      try {
        localStorage.setItem(storageKeys.eventbar, next ? 'collapsed' : 'open');
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const recent = events.slice(-VISIBLE).reverse();

  return (
    <aside className={styles.bar} data-collapsed={collapsed} aria-label="Visitor event stream">
      <button
        type="button"
        className={styles.toggle}
        onClick={toggle}
        aria-expanded={!collapsed}
        aria-controls="event-stream-log"
      >
        <span className={styles.liveDot} aria-hidden="true" />
        <span>topic: visitor-events</span>
        <span className={styles.chevron} aria-hidden="true">
          {collapsed ? '▴' : '▾'}
        </span>
      </button>
      <div
        id="event-stream-log"
        role="log"
        aria-live="off"
        hidden={collapsed}
        className={styles.logWrap}
      >
        <ol className={styles.log} role="list">
          {recent.length === 0 ? (
            <li className={styles.event}>waiting for events…</li>
          ) : (
            recent.map((e, i) => (
              <li key={e.id} className={styles.event} data-fresh={i === 0}>
                <span className={styles.meta}>
                  partition-{e.partition} · offset {e.offset}
                </span>{' '}
                · <span className={styles.key}>{e.key}</span>=
                <span className={styles.value}>{e.value}</span>
              </li>
            ))
          )}
        </ol>
      </div>
    </aside>
  );
}
