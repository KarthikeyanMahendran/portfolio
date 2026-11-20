import type { ServiceStatus } from '@/content/types';
import styles from './StatusPill.module.css';

const defaults: Record<ServiceStatus, string> = {
  operational: 'operational',
  shipped: 'shipped',
  'in-progress': 'in progress',
};

export function StatusPill({ status, label }: { status: ServiceStatus; label?: string }) {
  return (
    <span className={styles.pill} data-status={status}>
      <span className={styles.dot} aria-hidden="true" />
      <span>
        <span className="visually-hidden">status: </span>
        {label ?? defaults[status]}
      </span>
    </span>
  );
}
