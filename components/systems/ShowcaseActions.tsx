'use client';

import { useUi } from '@/components/providers/UiProvider';
import { Button } from '@/components/ui/Button';

export function ShowcaseActions({ id, name }: { id: string; name: string }) {
  const { openProject } = useUi();
  return (
    <>
      <Button variant="primary" size="sm" onClick={() => openProject(id)} aria-haspopup="dialog">
        Inspect <span className="visually-hidden">{name}</span> ↗
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => openProject(id, 'demo')}
        aria-haspopup="dialog"
      >
        {id === 'medcord' ? 'Outbreak Radar demo' : 'Interactive demo'}
      </Button>
    </>
  );
}
