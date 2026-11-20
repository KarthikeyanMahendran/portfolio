'use client';

import { useEffect, useState } from 'react';

function format(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d}d ${pad(h)}h ${pad(m)}m ${pad(sec)}s`;
}

/** Live uptime since ZenoHosp work began. Renders days only on the server. */
export function Uptime({ since, className }: { since: string; className?: string }) {
  const start = new Date(since).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <time className={className} dateTime={since} suppressHydrationWarning>
      {now === null ? '—d —h —m —s' : format(now - start)}
    </time>
  );
}
