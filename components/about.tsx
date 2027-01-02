import { ReactElement } from 'react';
import Section from './section';
import styles from './about.module.css';

const CHIPS = [
  { icon: '⚡', text: '4+ years shipping' },
  { icon: '🧩', text: 'Web + Mobile' },
  { icon: '📍', text: 'Kuala Lumpur · Remote' },
  { icon: '🟢', text: 'Open to opportunities' },
];

export default function About(): ReactElement {
  return (
    <Section id="about" className={styles.about}>
      <span className={styles.kicker} style={{ ['--sec' as string]: 'var(--blue)' }}>
        <i>01</i>// about
      </span>

      <h2 className={styles.heading}>
        The engineer behind <span className="grad">the code</span>
      </h2>

      <p className={styles.lead}>
        I&apos;m <strong>Ismail</strong> — a JavaScript/TypeScript developer building
        production web and mobile apps. React, Next.js, React Native, and the
        backend glue that makes them work: JWT auth, databases, APIs.
      </p>

      <p className={styles.lead}>
        For 4+ years I&apos;ve shipped real features — login flows, Chrome
        extensions, WordPress/Next.js sites, and conversion tracking across ~100
        ad accounts. Long-term client work through 2025; strong remote
        collaboration.
      </p>

      <p className={`${styles.lead} ${styles.differentiator}`}>
        Unusual for a frontend engineer: I also do technical SEO{' '}
        <strong>in code</strong> — recovering 1.3M+ indexed pages at scale, fixing
        Core Web Vitals, and debugging conversion tracking when the tools alone
        won&apos;t cut it.
      </p>

      <ul className={styles.chips}>
        {CHIPS.map((c) => (
          <li key={c.text} className={styles.chip}>
            <span aria-hidden="true">{c.icon}</span>
            {c.text}
          </li>
        ))}
      </ul>
    </Section>
  );
}