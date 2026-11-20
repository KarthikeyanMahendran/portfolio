'use client';

import { useSyncExternalStore } from 'react';
import { storageKeys } from '@/content/site';
import { emit } from './events';

/**
 * Theme + Recruiter Mode live on <html data-theme / data-recruiter>, written by the
 * pre-paint script in layout.tsx so there is no flash. This store mirrors them.
 */

export type Theme = 'dark' | 'light';
export interface Prefs {
  theme: Theme;
  recruiter: boolean;
}

const SERVER: Prefs = { theme: 'dark', recruiter: false };
let current: Prefs | null = null;
const listeners = new Set<() => void>();

function readDom(): Prefs {
  const d = document.documentElement.dataset;
  return { theme: d.theme === 'light' ? 'light' : 'dark', recruiter: d.recruiter === 'true' };
}

export function getPrefs(): Prefs {
  if (typeof document === 'undefined') return SERVER;
  current ??= readDom();
  return current;
}

function write(next: Prefs) {
  current = next;
  const root = document.documentElement;
  root.dataset.theme = next.theme;
  root.dataset.recruiter = String(next.recruiter);
  try {
    localStorage.setItem(storageKeys.theme, next.theme);
    localStorage.setItem(storageKeys.recruiter, next.recruiter ? '1' : '0');
  } catch {
    /* storage unavailable — preference lasts for this page view */
  }
  listeners.forEach((l) => l());
}

export function setTheme(theme: Theme) {
  const apply = () => write({ ...getPrefs(), theme });
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (doc.startViewTransition && !reduce) doc.startViewTransition(apply);
  else apply();
  emit('theme.changed', theme);
}

export function toggleTheme() {
  setTheme(getPrefs().theme === 'dark' ? 'light' : 'dark');
}

export function setRecruiter(on: boolean) {
  write({ ...getPrefs(), recruiter: on });
  emit('recruiter.mode', on ? 'on' : 'off');
  window.scrollTo({ top: 0 });
}

export function toggleRecruiter() {
  setRecruiter(!getPrefs().recruiter);
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function usePrefs(): Prefs {
  return useSyncExternalStore(subscribe, getPrefs, () => SERVER);
}
