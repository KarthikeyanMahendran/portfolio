'use client';

import { Command } from 'cmdk';
import { useUi } from '@/components/providers/UiProvider';
import { hireMailto, profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { sections } from '@/content/site';
import { emit } from '@/lib/events';
import { setRecruiter, toggleRecruiter, toggleTheme, usePrefs } from '@/lib/prefs';
import styles from './CommandPalette.module.css';

function jumpTo(id: string) {
  const recruiterTarget = document.getElementById(`r-${id}`);
  const inRecruiter = document.documentElement.dataset.recruiter === 'true';
  const el = inRecruiter && recruiterTarget ? recruiterTarget : document.getElementById(id);
  if (!el) {
    // Section only exists in the full experience — leave Recruiter Mode first.
    setRecruiter(false);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  emit('palette.jump', id);
}

export default function CommandPalette() {
  const { paletteOpen, setPaletteOpen, openProject, notify } = useUi();
  const { theme, recruiter } = usePrefs();

  const run = (fn: () => void) => () => {
    setPaletteOpen(false);
    fn();
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      notify(`copied ${profile.email}`);
    } catch {
      notify(profile.email);
    }
    emit('contact.copied', 'email');
  };

  const openLink = (href: string, label: string) => {
    window.open(href, '_blank', 'noopener,noreferrer');
    emit('link.opened', label);
  };

  return (
    <Command.Dialog
      open={paletteOpen}
      onOpenChange={setPaletteOpen}
      label="Command palette"
      overlayClassName={styles.overlay}
      contentClassName={styles.content}
      className={styles.root}
      loop
    >
      <div className={styles.inputRow}>
        <span className={styles.promptGlyph} aria-hidden="true">
          &gt;
        </span>
        <Command.Input className={styles.input} placeholder="Type a command or search…" />
        <kbd className={styles.esc}>esc</kbd>
      </div>
      <Command.List className={styles.list}>
        <Command.Empty className={styles.empty}>No matching command.</Command.Empty>

        <Command.Group heading="Navigate" className={styles.group}>
          {sections.map((s) => (
            <Command.Item
              key={s.id}
              value={`go to ${s.label}`}
              keywords={[s.service, 'jump', 'section']}
              onSelect={run(() => jumpTo(s.id))}
              className={styles.item}
            >
              <span>Go to {s.label}</span>
              <span className={styles.hint}>~/{s.service}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Projects" className={styles.group}>
          {projects.map((p) => (
            <Command.Item
              key={p.id}
              value={`inspect ${p.name}`}
              keywords={['project', 'open']}
              onSelect={run(() => {
                if (recruiter) setRecruiter(false);
                openProject(p.id);
              })}
              className={styles.item}
            >
              <span>Inspect {p.name}</span>
              <span className={styles.hint}>{p.tagline}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Actions" className={styles.group}>
          <Command.Item value="copy email" onSelect={run(copyEmail)} className={styles.item}>
            <span>Copy email</span>
            <span className={styles.hint}>{profile.email}</span>
          </Command.Item>
          <Command.Item
            value="download résumé"
            keywords={['resume', 'cv', 'pdf']}
            onSelect={run(() => {
              const a = document.createElement('a');
              a.href = profile.resume.href;
              a.download = profile.resume.fileName;
              a.click();
              emit('resume.downloaded', 'pdf');
            })}
            className={styles.item}
          >
            <span>Download résumé</span>
            <span className={styles.hint}>PDF</span>
          </Command.Item>
          <Command.Item
            value="toggle theme"
            keywords={['dark', 'light']}
            onSelect={run(toggleTheme)}
            className={styles.item}
          >
            <span>Toggle theme</span>
            <span className={styles.hint}>now {theme}</span>
          </Command.Item>
          <Command.Item
            value="toggle recruiter mode"
            onSelect={run(toggleRecruiter)}
            className={styles.item}
          >
            <span>Toggle Recruiter Mode</span>
            <span className={styles.hint}>{recruiter ? 'on' : 'off'}</span>
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Links" className={styles.group}>
          {profile.links.github.map((g) => (
            <Command.Item
              key={g.href}
              value={`github ${g.label}`}
              onSelect={run(() => openLink(g.href, `github/${g.label}`))}
              className={styles.item}
            >
              <span>Open GitHub</span>
              <span className={styles.hint}>@{g.label}</span>
            </Command.Item>
          ))}
          <Command.Item
            value="linkedin"
            onSelect={run(() => openLink(profile.links.linkedin.href, 'linkedin'))}
            className={styles.item}
          >
            <span>Open LinkedIn</span>
            <span className={styles.hint}>/in/karthikeyan-mahendran</span>
          </Command.Item>
        </Command.Group>

        <Command.Group heading="System" className={styles.group}>
          <Command.Item
            value="sudo hire karthikeyan"
            keywords={['hire', 'email', 'contact']}
            onSelect={run(() => {
              emit('sudo', 'hire karthikeyan');
              window.location.href = hireMailto;
            })}
            className={styles.item}
          >
            <span className={styles.sudo}>sudo hire karthikeyan</span>
            <span className={styles.hint}>[sudo] password not required</span>
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
