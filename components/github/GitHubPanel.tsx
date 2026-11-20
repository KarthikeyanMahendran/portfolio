import { profile } from '@/content/profile';
import { Section } from '@/components/ui/Section';
import type { GitHubData } from '@/lib/github';
import styles from './GitHubPanel.module.css';

const CELL = 11;
const GAP = 3;
const dateFmt = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function level(count: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  const r = count / Math.max(1, max);
  if (r > 0.75) return 4;
  if (r > 0.5) return 3;
  if (r > 0.25) return 2;
  return 1;
}

function Heatmap({ data }: { data: GitHubData }) {
  const days = data.calendar;
  const max = Math.max(...days.map((d) => d.count), 1);
  const total = days.reduce((a, d) => a + d.count, 0);
  const weeks = Math.ceil(days.length / 7);
  const w = weeks * (CELL + GAP);
  const h = 7 * (CELL + GAP);
  const first = days[0]?.date;
  const last = days[days.length - 1]?.date;
  const label =
    data.calendarSource === 'contributions'
      ? `${total} contributions in the last year`
      : `${total} public events in the last ${weeks} weeks`;

  return (
    <figure className={styles.heat}>
      <div className={styles.heatScroll}>
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className={styles.heatSvg}
          role="img"
          aria-label={`Activity heatmap across both GitHub accounts: ${label}${
            first && last
              ? `, ${dateFmt.format(new Date(first))} to ${dateFmt.format(new Date(last))}`
              : ''
          }.`}
          data-weeks={weeks}
        >
          {days.map((d, i) => {
            const week = Math.floor(i / 7);
            const dow = i % 7;
            return (
              <rect
                key={d.date}
                x={week * (CELL + GAP)}
                y={dow * (CELL + GAP)}
                width={CELL}
                height={CELL}
                rx={2}
                className={styles.cell}
                data-level={level(d.count, max)}
              >
                <title>{`${d.count} on ${dateFmt.format(new Date(d.date))}`}</title>
              </rect>
            );
          })}
        </svg>
      </div>
      <figcaption className={styles.heatCaption}>
        <span>{label}</span>
        <span className={styles.scale} aria-hidden="true">
          less
          {[0, 1, 2, 3, 4].map((l) => (
            <svg key={l} viewBox="0 0 10 10" className={styles.swatch}>
              <rect width="10" height="10" rx="2" className={styles.cell} data-level={l} />
            </svg>
          ))}
          more
        </span>
      </figcaption>
    </figure>
  );
}

function Languages({ data }: { data: GitHubData }) {
  if (!data.languages.length) return null;
  let x = 0;
  return (
    <div className={styles.langs}>
      <h3 className={styles.h3}>Top languages</h3>
      <svg
        viewBox="0 0 100 4"
        preserveAspectRatio="none"
        className={styles.langBar}
        aria-hidden="true"
      >
        {data.languages.map((l, i) => {
          const rect = (
            <rect
              key={l.name}
              x={x}
              y={0}
              width={l.share * 100}
              height={4}
              data-i={i}
              className={styles.langSeg}
            />
          );
          x += l.share * 100;
          return rect;
        })}
      </svg>
      <ul className={styles.langList} role="list">
        {data.languages.map((l, i) => (
          <li key={l.name}>
            <span className={styles.langDot} data-i={i} aria-hidden="true" />
            {l.name}
            <span className={styles.langPct}>{Math.round(l.share * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GitHubPanel({ data }: { data: GitHubData | null }) {
  return (
    <Section
      id="github"
      title="GitHub sync"
      lede="Live from the GitHub API — rebuilt every six hours."
    >
      {!data ? (
        <div className={styles.fallback}>
          <p>
            <span className={styles.warn}>[degraded]</span> GitHub API unavailable right now. The
            code still lives here:
          </p>
          <ul role="list">
            {profile.links.github.map((g) => (
              <li key={g.href}>
                <a href={g.href} target="_blank" rel="noreferrer">
                  github.com/{g.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className={styles.grid}>
          <div className={styles.panel}>
            <div className={styles.accounts}>
              {data.users.map((u) => (
                <a
                  key={u.login}
                  href={u.url}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.account}
                >
                  @{u.login}
                  <span>{u.publicRepos} repos</span>
                </a>
              ))}
            </div>
            {data.calendar.length ? <Heatmap data={data} /> : null}
            <Languages data={data} />
          </div>

          <div className={styles.panel}>
            <h3 className={styles.h3}>{data.pinned ? 'Pinned repositories' : 'Recently pushed'}</h3>
            {data.repos.length ? (
              <ul className={styles.repos} role="list">
                {data.repos.map((r) => (
                  <li key={`${r.owner}/${r.name}`}>
                    <a href={r.url} target="_blank" rel="noreferrer" className={styles.repo}>
                      <span className={styles.repoName}>
                        <span className={styles.owner}>{r.owner}/</span>
                        {r.name}
                      </span>
                      {r.description ? (
                        <span className={styles.repoDesc}>{r.description}</span>
                      ) : null}
                      <span className={styles.repoMeta}>
                        {r.language ? <span>{r.language}</span> : null}
                        {r.stars > 0 ? <span>★ {r.stars}</span> : null}
                        <span>pushed {dateFmt.format(new Date(r.pushedAt))}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.muted}>No public repositories yet.</p>
            )}
            <p className={styles.synced}>
              synced{' '}
              <time dateTime={data.fetchedAt}>{dateFmt.format(new Date(data.fetchedAt))}</time>
            </p>
          </div>
        </div>
      )}
    </Section>
  );
}
