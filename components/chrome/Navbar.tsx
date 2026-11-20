'use client';

import { getSection, navSections } from '@/content/site';
import { profile } from '@/content/profile';
import { toggleRecruiter, toggleTheme, usePrefs } from '@/lib/prefs';
import { PaletteTrigger } from './PaletteTrigger';
import styles from './Navbar.module.css';

function SunMoon({ theme }: { theme: 'dark' | 'light' }) {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
      {theme === 'dark' ? (
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      ) : (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </>
      )}
    </svg>
  );
}

export function Navbar() {
  const { theme, recruiter } = usePrefs();

  return (
    <>
      <a className={styles.skip} href={recruiter ? '#recruiter-main' : '#main'}>
        Skip to content
      </a>
      <header className={styles.bar}>
        <nav className={styles.inner} aria-label="Primary">
          <a href="#hero" className={styles.brand} aria-label={`${profile.handle} — home`}>
            <span className={styles.brandDot} aria-hidden="true" />
            {profile.handle}
          </a>

          {!recruiter ? (
            <ul className={styles.links} role="list">
              {navSections.map((id) => (
                <li key={id}>
                  <a href={`#${id}`}>{getSection(id).label}</a>
                </li>
              ))}
            </ul>
          ) : null}

          <div className={styles.actions}>
            <span className={styles.paletteWrap}>
              <PaletteTrigger size="sm" variant="ghost" label="Search" />
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={recruiter}
              className={styles.recruiter}
              onClick={toggleRecruiter}
              aria-label="Recruiter Mode"
              title="A clean, fast, animation-free single page"
            >
              <span className={styles.track} aria-hidden="true">
                <span className={styles.thumb} />
              </span>
              <span aria-hidden="true">
                Recruiter<span className={styles.modeWord}> Mode</span>
              </span>
            </button>
            <button
              type="button"
              className={styles.iconButton}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              <SunMoon theme={theme} />
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
