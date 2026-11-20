import dynamic from 'next/dynamic';
import { zenohosp } from '@/content/zenohosp';
import { ChipList } from '@/components/ui/Chip';
import { Section } from '@/components/ui/Section';
import styles from './ZenoHosp.module.css';

const ArchitectureExplorer = dynamic(() =>
  import('./ArchitectureExplorer').then((m) => m.ArchitectureExplorer),
);
const ZenoHospLive = dynamic(() => import('./live/ZenoHospLive').then((m) => m.ZenoHospLive));

export function ZenoHosp() {
  return (
    <Section
      id="zenohosp"
      title={
        <>
          ZenoHosp <span className={styles.dim}>— {zenohosp.tagline.toLowerCase()}</span>
        </>
      }
      lede="Healthcare software live in 3+ hospitals. Watch a simulated day run through the suite, then trace a request through the multi-tenant architecture."
    >
      <ZenoHospLive />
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
      <h3 className={styles.subhead}>Under the hood: trace a request, switch tenants</h3>
      <ArchitectureExplorer />
    </Section>
  );
}
