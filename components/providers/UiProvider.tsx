'use client';

import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { emit } from '@/lib/events';

export type SheetTab = 'overview' | 'demo' | 'architecture' | 'metrics' | 'code';

interface UiState {
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  sheet: { projectId: string; tab: SheetTab } | null;
  openProject: (projectId: string, tab?: SheetTab) => void;
  closeProject: () => void;
  toast: string | null;
  notify: (message: string) => void;
}

const UiContext = createContext<UiState | null>(null);

export function UiProvider({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpenState] = useState(false);
  const [sheet, setSheet] = useState<UiState['sheet']>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setPaletteOpen = useCallback((open: boolean) => {
    setPaletteOpenState(open);
    if (open) emit('palette.opened', 'cmdk');
  }, []);

  const openProject = useCallback((projectId: string, tab: SheetTab = 'overview') => {
    setSheet({ projectId, tab });
    emit('visitor.opened', `project=${projectId}`);
  }, []);

  const closeProject = useCallback(() => setSheet(null), []);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const value = useMemo(
    () => ({ paletteOpen, setPaletteOpen, sheet, openProject, closeProject, toast, notify }),
    [paletteOpen, setPaletteOpen, sheet, openProject, closeProject, toast, notify],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi(): UiState {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error('useUi must be used inside <UiProvider>');
  return ctx;
}
