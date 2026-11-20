'use client';

import { useUi } from '@/components/providers/UiProvider';
import styles from './Toast.module.css';

export function Toast() {
  const { toast } = useUi();
  return (
    <div className={styles.region} role="status" aria-live="polite">
      {toast ? (
        <p className={styles.toast}>
          <span className={styles.ok}>[ok]</span> {toast}
        </p>
      ) : null}
    </div>
  );
}
