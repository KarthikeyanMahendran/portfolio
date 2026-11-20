import { ImageResponse } from 'next/og';
import { metrics, profile } from '@/content/profile';

export const alt = `${profile.name} — Full-Stack Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/* next/og (Satori) can't read CSS variables — these mirror styles/tokens.css (dark theme). */
const t = {
  bg: '#0a0a0b',
  surface: '#111113',
  border: '#26262b',
  text: '#ededef',
  muted: '#a0a0a8',
  faint: '#8a8a93',
  accent: '#2de2c6',
  ok: '#3dd68c',
} as const;

export default function OpengraphImage() {
  const shown = metrics.filter((m) => ['hospitals', 'patients', 'modules', 'tests'].includes(m.id));
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        padding: 56,
        background: t.bg,
        backgroundImage: `radial-gradient(circle at 85% 10%, ${t.accent}22, transparent 45%)`,
        fontFamily: 'monospace',
      }}
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          border: `1px solid ${t.border}`,
          borderRadius: 24,
          background: t.surface,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '18px 24px',
            borderBottom: `1px solid ${t.border}`,
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#ff5f57' }} />
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#febc2e' }} />
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#28c840' }} />
          <div style={{ marginLeft: 16, color: t.faint, fontSize: 22 }}>~/karthikeyan.os</div>
          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: t.ok,
              fontSize: 20,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 5, background: t.ok }} />
            operational
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', padding: '40px 48px', flex: 1 }}>
          <div style={{ color: t.faint, fontSize: 24 }}>$ whoami</div>
          <div
            style={{
              color: t.text,
              fontSize: 84,
              fontWeight: 700,
              letterSpacing: -3,
              marginTop: 8,
              fontFamily: 'sans-serif',
            }}
          >
            {profile.name}
          </div>
          <div style={{ display: 'flex', color: t.accent, fontSize: 30, marginTop: 8 }}>
            {'> '}Full-Stack · Backend & Distributed Systems · AI/LLM Tooling
          </div>
          <div style={{ display: 'flex', gap: 20, marginTop: 'auto' }}>
            {shown.map((m) => (
              <div
                key={m.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '16px 22px',
                  border: `1px solid ${t.border}`,
                  borderRadius: 14,
                  flex: 1,
                }}
              >
                <div style={{ display: 'flex', color: t.text, fontSize: 44, fontWeight: 600 }}>
                  {m.value.toLocaleString('en-IN')}
                  {m.suffix}
                </div>
                <div style={{ color: t.muted, fontSize: 20 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
