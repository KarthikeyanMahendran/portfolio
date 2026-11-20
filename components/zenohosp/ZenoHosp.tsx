import dynamic from 'next/dynamic';
import { zenohosp } from '@/content/zenohosp';
import { ChipList } from '@/components/ui/Chip';
import { Section } from '@/components/ui/Section';
import styles from './ZenoHosp.module.css';

const ArchitectureExplorer = dynamic(() =>
  import('./ArchitectureExplorer').then((m) => m.ArchitectureExplorer),
);

export function ZenoHosp() {
  return (
    <Section
      id="zenohosp"
      title={
        <>
          ZenoHosp <span className={styles.dim}>— {zenohosp.tagline.toLowerCase()}</span>
        </>
      }
      lede="Pick a module to trace a request through the platform, then switch tenants to see that each hospital’s data stays isolated."
    >
      <div className={styles.top}>
        <dl className={styles.stats}>
          {zenohosp.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <ChipList items={zenohosp.stack} label="ZenoHosp stack" />
      </div>
      <ArchitectureExplorer />
    </Section>
  );
}
