'use client';

import { useUi } from '@/components/providers/UiProvider';
import { Button, ButtonLink } from '@/components/ui/Button';
import type { Link } from '@/content/types';

export function ShowcaseActions({
  id,
  name,
  live,
  repo,
}: {
  id: string;
  name: string;
  live: Link | null;
  repo: Link | null;
}) {
  const { openProject } = useUi();
  return (
    <>
      <Button variant="primary" size="sm" onClick={() => openProject(id)} aria-haspopup="dialog">
        Inspect <span className="visually-hidden">{name}</span> ↗
      </Button>
      {live ? (
        <ButtonLink size="sm" href={live.href} target="_blank" rel="noreferrer">
          Visit live <span className="visually-hidden">{name}</span> ↗
        </ButtonLink>
      ) : null}
      {repo ? (
        <ButtonLink size="sm" variant="ghost" href={repo.href} target="_blank" rel="noreferrer">
          GitHub <span className="visually-hidden">repository for {name}</span> ↗
        </ButtonLink>
      ) : null}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => openProject(id, 'demo')}
        aria-haspopup="dialog"
      >
        {id === 'medcord' ? 'Try Outbreak Radar' : 'Try it'}
      </Button>
    </>
  );
}
