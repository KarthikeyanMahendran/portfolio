import styles from './NameReveal.module.css';

/**
 * "Heartbeat" name reveal. An ECG trace draws under the name; as it passes, each letter
 * beats in — hairline → extra-bold → settled weight. Pure CSS (no JS), server-rendered:
 * the real glyph is an invisible ghost holding its final width; the animated copy is a
 * ::after pseudo-element (so it never duplicates the text content), and nothing reflows.
 * Paused while the boot sequence covers the page; instant under reduced motion.
 */
export function NameReveal({ first, last, id }: { first: string; last: string; id: string }) {
  const word = (text: string, second = false) => (
    <span className={styles.word} data-second={second} aria-hidden="true">
      {[...text].map((c, i) => (
        <span key={i} className={styles.char} data-c={c}>
          {c}
        </span>
      ))}
    </span>
  );

  return (
    <h1 id={id} className={styles.name}>
      <span className="visually-hidden">
        {first} {last}
      </span>
      {word(first)}
      {word(last, true)}
      <svg
        className={styles.ecg}
        viewBox="0 0 600 48"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className={styles.trace}
          pathLength={1}
          d="M0 32 H118 c6 0 9 -7 15 -7 s9 7 15 7 H176 l6 5 l9 -29 l9 37 l6 -13 H238 c8 0 12 -9 20 -9 s12 9 20 9 H392 l5 4 l7 -18 l7 24 l5 -10 H448 c6 0 9 -6 15 -6 s9 6 15 6 H600"
        />
        <path
          className={styles.pulse}
          pathLength={1}
          d="M0 32 H118 c6 0 9 -7 15 -7 s9 7 15 7 H176 l6 5 l9 -29 l9 37 l6 -13 H238 c8 0 12 -9 20 -9 s12 9 20 9 H392 l5 4 l7 -18 l7 24 l5 -10 H448 c6 0 9 -6 15 -6 s9 6 15 6 H600"
        />
      </svg>
    </h1>
  );
}
