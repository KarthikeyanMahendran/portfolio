import { profile } from '@/content/profile';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        <span className={styles.ok}>●</span> all systems operational · © {new Date().getFullYear()}{' '}
        {profile.name}
      </p>
      <p className={styles.dim}>Next.js · hand-written CSS · deployed on Vercel</p>
    </footer>
  );
}
