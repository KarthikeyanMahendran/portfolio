'use client';

import { useSyncExternalStore } from 'react';
import { Button, Kbd } from '@/components/ui/Button';
import { useUi } from '@/components/providers/UiProvider';

const subscribeNoop = () => () => {};
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

export function PaletteTrigger({
  label = 'Search',
  variant = 'secondary',
  size = 'md',
}: {
  label?: string;
  variant?: 'secondary' | 'ghost';
  size?: 'md' | 'sm';
}) {
  const { setPaletteOpen } = useUi();
  const mac = useSyncExternalStore(subscribeNoop, isMac, () => true);
  return (
    <Button
      variant={variant}
      size={size}
      onClick={() => setPaletteOpen(true)}
      aria-haspopup="dialog"
      aria-keyshortcuts={mac ? 'Meta+K' : 'Control+K'}
    >
      <Kbd>{mac ? '⌘' : 'Ctrl'} K</Kbd>
      <span>{label}</span>
    </Button>
  );
}
