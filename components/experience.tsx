import { ReactElement } from 'react';
import Section from './section';
import styles from './experience.module.css';

interface Project {
  company: string;
  meta: string;
  title: string;
  description: string;
  outcomes?: string[];
  clients?: string[];
  tech: string[];
  color: string;
  accent2: string;
}

const PROJECTS: Project[] = [
  {
    company: 'Gladiknow',
    meta: 'Performance Engineering · 2021 – 2025',
    title: 'Recovered 1.3M+ indexed pages at scale',
    description:
      'Diagnosed a database-driven indexing collapse in the codebase and rebuilt sitemap generation for millions of URLs.',
    outcomes: [
      '1.3M+ pages recovered after a 3-week indexing drop',
      'Core Web Vitals fixed — minified JS/CSS, CLS, modern images',
      'Dynamic XML sitemaps + crawl budget tuning',
    ],
    tech: ['JavaScript', 'Core Web Vitals', 'XML'],
    color: 'var(--amber)',
    accent2: 'var(--rose)',
  },
  {
    company: 'Zyrous',
    meta: 'Technical SEO Engineer · May 2023 – Present',
    title: 'Enterprise brands, code-level SEO',
    description:
      'Leading technical SEO tied to software development — working directly with the agency\u2019s dev team.',
    clients: ['Informa', 'Black Hat MEA', 'Cityscape Global', 'Jam Nation', 'Leap'],
    tech: ['Technical SEO', 'Rendering & Indexing'],
    color: 'var(--blue)',
    accent2: 'var(--cyan)',
  },
  {
    company: 'GuaranteedPPC',
    meta: 'Conversion Tracking · Ongoing',
    title: 'Tracking pipelines across ~100 ad accounts',
    description:
      'Architecting JS data layers and GTM setups for a PPC agency\u2019s Google & Meta Ads client base.',
    outcomes: [
      '~100 accounts under active management',
      'Custom data layers, pixel debugging & QA',
    ],
    tech: ['JavaScript', 'GTM', 'Google Ads', 'Meta Ads'],
    color: 'var(--emerald)',
    accent2: 'var(--teal)',
  },
  {
    company: 'UMI Consultants',
    meta: 'Design & Build · umiconsultants.com',
    title: 'Consultancy site, built from scratch',
    description:
      'My freelance practice\u2019s home — designed, built, and deployed end-to-end.',
    outcomes: [
      'Custom Next.js + TypeScript build',
      'DNS, email routing & contact pipeline',
    ],
    tech: ['Next.js', 'TypeScript', 'Nodemailer'],
    color: 'var(--indigo)',
    accent2: 'var(--blue)',
  },
  {
    company: 'Manhattan Beach Law',
    meta: 'Client Build · manhattanbeach.law',
    title: 'Fast, accessible law firm site',
    description:
      'A fully custom, mobile-first site for a Manhattan Beach law firm — no templates.',
    outcomes: [
      'Mobile-first, accessible layout',
      'Performance-optimized from day one',
    ],
    tech: ['Next.js', 'TypeScript', 'Accessibility'],
    color: 'var(--magenta)',
    accent2: 'var(--rose)',
  },
  {
    company: 'Mobile Auth Flow',
    meta: 'React Native · Client App',
    title: 'JWT auth with DB-backed sessions',
    description:
      'Login/logout and authorization flow with token rotation and secure on-device storage.',
    outcomes: [
      'JWT + refresh tokens via Expo SecureStore',
      'PostgreSQL session persistence',
    ],
    tech: ['React Native', 'Expo', 'JWT', 'PostgreSQL'],
    color: 'var(--teal)',
    accent2: 'var(--emerald)',
  },
];

export default function Experience(): ReactElement {
  return (
    <Section id="experience" className={styles.experience}>
      <span className={styles.kicker}>
        <i>03</i>// experience
      </span>

      <h2 className={styles.heading}>
        Where I&apos;ve <span className="grad">shipped code</span>
      </h2>

      <p className={styles.lede}>
        4+ years of production work. The highlights.
      </p>

      {/* ── Featured projects ─────────────────────────────── */}
      <div className={styles.featured}>
        {PROJECTS.map((p) => (
          <article
            key={p.company}
            className={styles.projectCard}
            style={{
              ['--pc' as string]: p.color,
              ['--pc2' as string]: p.accent2,
            }}
          >
            <header className={styles.projectHead}>
              <span className={styles.projectCompany}>{p.company}</span>
              <span className={styles.projectMeta}>{p.meta}</span>
            </header>

            <h3 className={styles.projectTitle}>{p.title}</h3>
            <p className={styles.projectDesc}>{p.description}</p>

            {p.clients && (
              <div className={styles.clients}>
                <span className={styles.clientsLabel}>Clients</span>
                <ul className={styles.clientPills}>
                  {p.clients.map((c) => (
                    <li key={c} className={styles.clientPill}>{c}</li>
                  ))}
                </ul>
              </div>
            )}

            {p.outcomes && (
              <ul className={styles.outcomes}>
                {p.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            )}

            <div className={styles.tags}>
              {p.tech.map((t) => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* ── Other experience (compact) ────────────────────── */}
      <div className={styles.historyWrap}>
        <h3 className={styles.historyTitle}>Other experience</h3>
        <article
          className={styles.card}
          style={{ ['--jc' as string]: 'var(--indigo)' }}
        >
          <div className={styles.cardHead}>
            <div className={styles.meta}>
              <span className={styles.dot} aria-hidden="true" />
              <time className={styles.period}>2021 – Present</time>
            </div>
            <h4 className={styles.company}>Freelance</h4>
            <p className={styles.role}>JavaScript Developer & Debugger</p>
          </div>

          <ul className={styles.bullets}>
            <li>Built a Chrome extension using DOM APIs for element inspection.</li>
            <li>Fixed Pardot form validation in JS where AI tools failed.</li>
            <li>WordPress → Next.js migrations: 301 maps, DNS, SSR review.</li>
            <li>Docusaurus SEO/architecture audit for some.engineering.</li>
          </ul>

          <div className={styles.tags}>
            {['Chrome Extensions', 'WordPress', 'Next.js', 'Docusaurus'].map((t) => (
              <span key={t} className={styles.tag}>{t}</span>
            ))}
          </div>
        </article>
      </div>
    </Section>
  );
}