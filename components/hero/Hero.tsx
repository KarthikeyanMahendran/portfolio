import Image from 'next/image';
import { asset } from '@/lib/asset';
import { profile } from '@/content/profile';
import { ButtonLink } from '@/components/ui/Button';
import { PaletteTrigger } from '@/components/chrome/PaletteTrigger';
import { HeroCollage } from './HeroCollage';
import { NameReveal } from './NameReveal';
import { RoleCycler } from './RoleCycler';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          {profile.avatar ? (
            <Image
              src={asset(profile.avatar)}
              alt={`Portrait of ${profile.name}`}
              width={72}
              height={72}
              priority
              className={styles.avatar}
            />
          ) : null}

          <NameReveal id="hero-title" first={profile.firstName} last="Mahendran" />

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

        <HeroCollage />
      </div>
    </section>
  );
}
