'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useUi } from '@/components/providers/UiProvider';
import { CustomCursor } from './CustomCursor';
import { EventStream } from './EventStream';
import { GridBackground } from './GridBackground';
import { SmoothScroll } from './SmoothScroll';
import { Toast } from './Toast';

const CommandPalette = dynamic(() => import('./CommandPalette'), { ssr: false });
const ProjectSheet = dynamic(() => import('@/components/systems/ProjectSheet'), { ssr: false });

/** Global, client-only chrome. Heavy pieces (palette, sheet) load on first use. */
export function ClientChrome() {
  const { paletteOpen, setPaletteOpen, sheet } = useUi();
  const [paletteLoaded, setPaletteLoaded] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(!paletteOpen);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paletteOpen, setPaletteOpen]);

  useEffect(() => {
    if (paletteOpen) setPaletteLoaded(true);
  }, [paletteOpen]);

  return (
    <>
      <GridBackground />
      <SmoothScroll />
      <CustomCursor />
      <EventStream />
      <Toast />
      {paletteLoaded ? <CommandPalette /> : null}
      {sheet ? <ProjectSheet /> : null}
    </>
  );
}
