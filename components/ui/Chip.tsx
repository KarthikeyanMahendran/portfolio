import type { ReactNode } from 'react';
import styles from './Chip.module.css';

export function Chip({
  children,
  tone = 'default',
}: {
  children: ReactNode;
  tone?: 'default' | 'accent';
}) {
  return (
    <span className={styles.chip} data-tone={tone}>
      {children}
    </span>
  );
}

export function ChipList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul className={styles.list} role="list" aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  );
}
