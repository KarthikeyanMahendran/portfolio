import Image from 'next/image';
import { profile } from '@/content/profile';
import { getSection } from '@/content/site';
import { ButtonLink } from '@/components/ui/Button';
import { StatusPill } from '@/components/ui/StatusPill';
import { PaletteTrigger } from '@/components/chrome/PaletteTrigger';
import { HeroVisual } from './HeroVisual';
import { RoleCycler } from './RoleCycler';
import { ScrambleText } from './ScrambleText';
import { Uptime } from './Uptime';
import styles from './Hero.module.css';

export function Hero() {
  const meta = getSection('hero');
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          {profile.avatar ? (
            <Image
              src={profile.avatar}
              alt={`Portrait of ${profile.name}`}
              width={72}
              height={72}
              priority
              className={styles.avatar}
            />
          ) : null}
          <p className={styles.meta}>
            <span>{meta.service}</span>
            <StatusPill status="operational" />
            <span className={styles.version}>{meta.version}</span>
          </p>

          <h1 id="hero-title" className={styles.name}>
            <ScrambleText text={profile.firstName} className={styles.line} />
            <ScrambleText text="Mahendran" className={styles.line} delay={350} duration={1500} />
          </h1>

          <p className={styles.headline}>
            <RoleCycler roles={profile.roles} />
          </p>

          <p className={styles.summary}>
            I build multi-tenant systems, real-time platforms and AI tooling — with healthcare
            software live in <strong>3+ hospitals</strong> for <strong>5,000+ patients</strong>.
          </p>

          <div className={styles.ctas}>
            <ButtonLink href="#systems" variant="primary">
              View Systems
            </ButtonLink>
            <ButtonLink href={profile.resume.href} download={profile.resume.fileName}>
              Download Résumé
            </ButtonLink>
            <PaletteTrigger variant="ghost" label="to explore" />
          </div>

          <dl className={styles.uptime}>
            <dt>uptime · building ZenoHosp since Feb 2026</dt>
            <dd>
              <Uptime since={profile.buildingSince} />
            </dd>
          </dl>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
