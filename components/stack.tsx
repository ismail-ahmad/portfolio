import { ReactElement } from 'react';
import Section from './section';
import styles from './stack.module.css';

const GROUPS: { label: string; color: string; items: string[] }[] = [
  {
    label: 'Languages',
    color: 'var(--blue)',
    items: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    label: 'Web',
    color: 'var(--cyan)',
    items: ['React', 'Next.js', 'WordPress', 'Chrome Extensions'],
  },
  {
    label: 'Mobile',
    color: 'var(--emerald)',
    items: ['React Native', 'Expo / EAS', 'JWT Auth', 'Secure Storage'],
  },
  {
    label: 'Backend & Data',
    color: 'var(--magenta)',
    items: ['Node.js', 'PostgreSQL', 'REST APIs', 'JWT / Sessions'],
  },
  {
    label: 'Tooling & Other',
    color: 'var(--amber)',
    items: ['Git / GitHub', 'GTM / Conversion Tracking', 'Technical SEO', 'Pardot'],
  },
  {
    label: 'Platforms & DevOps',
    color: 'var(--indigo)',
    items: ['Railway', 'Vercel', 'Netlify', 'Expo EAS', 'Google Cloud'],
  },
  {
    label: 'Currently Exploring',
    color: 'var(--teal)',
    items: ['React Native New Arch', 'View Transitions API', 'WebGPU', 'Bun'],
  },
];

export default function Stack(): ReactElement {
  return (
    <Section id="stack" className={styles.stack}>
      <span className={styles.kicker} style={{ ['--sec' as string]: 'var(--emerald)' }}>
        <i>02</i>// stack
      </span>

      <h2 className={styles.heading}>
        Tech I <span className="grad">ship with</span>
      </h2>

      <p className={styles.lede}>
        The tools I reach for daily to build and debug production features —
        not just recommend.
      </p>

      <div className={styles.groups}>
        {GROUPS.map((group) => (
          <div
            className={styles.group}
            key={group.label}
            style={{ ['--gc' as string]: group.color }}
          >
            <h3 className={styles.groupLabel}>
              <i aria-hidden="true" />
              {group.label}
            </h3>
            <ul className={styles.pills}>
              {group.items.map((item) => (
                <li className={styles.pill} key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}