import Image from 'next/image';
import { profile } from '@/content/profile';
import { ButtonLink } from '@/components/ui/Button';
import { PaletteTrigger } from '@/components/chrome/PaletteTrigger';
import { HeroVisual } from './HeroVisual';
import { RoleCycler } from './RoleCycler';
import { ScrambleText } from './ScrambleText';
import styles from './Hero.module.css';

export function Hero() {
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
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
