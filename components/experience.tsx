import { ReactElement } from 'react';
import Section from './section';
import styles from './experience.module.css';

interface Project {
  company: string;
  initials: string;
  role: string;
  title: string;
  description: string;
  outcomes: string[];
  tech: string[];
  color: string;
  accent2: string;
}

const PROJECTS: Project[] = [
  {
    company: 'Gladiknow',
    initials: 'G',
    role: 'Performance Engineer · 2021–2025',
    title: 'Recovering 1.3M+ indexed pages at enterprise scale',
    description:
      'A sudden database-driven indexing failure wiped 1.3 million pages from Google in 3 weeks. I diagnosed the root cause in the codebase, rebuilt dynamic XML sitemap generation for millions of URLs, and shipped Core Web Vitals fixes that restored organic traffic growth.',
    outcomes: [
      '1.3M+ pages recovered from indexing drop',
      'CLS eliminated, PageSpeed scores in the green',
      'JS/CSS minification + modern image formats at scale',
      'Crawl budget optimized for multi-million page site',
    ],
    tech: ['JavaScript', 'Node.js', 'XML', 'Core Web Vitals', 'Google Search Console'],
    color: 'var(--amber)',
    accent2: 'var(--rose)',
  },
  {
    company: 'GuaranteedPPC',
    initials: 'GP',
    role: 'Conversion Tracking Manager · Ongoing',
    title: 'JS data layers & GTM pipelines across ~100 ad accounts',
    description:
      'Architect and maintain the conversion tracking infrastructure for a PPC agency managing Google Ads and Meta Ads campaigns at scale. I work as the third member of a dedicated tracking team, debugging broken pixels, building custom data layers, and ensuring attribution accuracy.',
    outcomes: [
      '~100 client accounts under active management',
      'Google Ads + Meta Ads tracking at scale',
      'Custom GTM data layers built from scratch',
      'Ongoing debugging & pixel QA',
    ],
    tech: ['JavaScript', 'GTM', 'Data Layers', 'Google Ads', 'Meta Ads'],
    color: 'var(--emerald)',
    accent2: 'var(--teal)',
  },
  {
    company: 'UMI Consultants',
    initials: 'UMI',
    role: 'Founder & Lead Developer',
    title: 'Full-stack consultancy site, built from scratch',
    description:
      'Designed, developed, and deployed umiconsultants.com end-to-end — a modern Next.js + TypeScript marketing site with email routing, DNS configuration, and a custom contact form. Used as the public face of my freelance practice.',
    outcomes: [
      '100% custom Next.js + TypeScript build',
      'Squarespace-managed DNS with email routing',
      'Core Web Vitals optimized from day one',
      'Serves as primary portfolio & lead-gen site',
    ],
    tech: ['Next.js', 'TypeScript', 'Squarespace DNS', 'Nodemailer'],
    color: 'var(--blue)',
    accent2: 'var(--cyan)',
  },
  {
    company: 'Manhattan Beach Law',
    initials: 'MB',
    role: 'Solo Frontend Developer',
    title: 'Responsive, accessible law firm website',
    description:
      'Built manhattanbeach.law as a fully custom Next.js site — pixel-perfect, mobile-first, and accessible. The firm needed a trustworthy digital presence that loaded fast and worked flawlessly across every device.',
    outcomes: [
      'WCAG AA accessibility as the floor',
      'Mobile-first responsive layout',
      'Sub-second LCP on real devices',
      'Custom design system, no templates',
    ],
    tech: ['Next.js', 'TypeScript', 'Accessibility', 'Responsive'],
    color: 'var(--magenta)',
    accent2: 'var(--rose)',
  },
  {
    company: 'some.engineering',
    initials: 'se',
    role: 'Technical SEO Consultant',
    title: 'SEO audit for an open-source infrastructure startup',
    description:
      'Audited the Docusaurus-based docs and marketing sites for Resoto — an open-source cloud inventory tool. Delivered a written best-practices guide and actionable checklists the engineering team could implement without SEO expertise.',
    outcomes: [
      'Full audit of some.engineering + resoto.com/docs',
      'Written best-practices guide delivered',
      'Actionable checklists for non-SEO engineers',
      'Keyword + architecture recommendations',
    ],
    tech: ['Docusaurus', 'Technical SEO', 'Documentation'],
    color: 'var(--indigo)',
    accent2: 'var(--blue)',
  },
  {
    company: 'Mobile Auth Flow',
    initials: '🔐',
    role: 'Personal Project · React Native',
    title: 'JWT + refresh tokens + DB-backed auth for mobile',
    description:
      'Built a production-grade authentication flow for a React Native app using Expo Secure Storage, JWT access/refresh tokens, and PostgreSQL persistence. Handles login, logout, token rotation, and session continuity across role changes.',
    outcomes: [
      'JWT + refresh token rotation',
      'Secure storage via Expo SecureStore',
      'Database-backed session persistence',
      'Role-change handling without breaking sessions',
    ],
    tech: ['React Native', 'Expo', 'JWT', 'PostgreSQL', 'Railway'],
    color: 'var(--teal)',
    accent2: 'var(--emerald)',
  },
];

interface Job {
  company: string;
  role: string;
  period: string;
  badge?: string;
  color: string;
  bullets: string[];
  tags: string[];
}

const JOBS: Job[] = [
  {
    company: 'Zyrous',
    role: 'Technical SEO Engineer',
    period: '2023',
    color: 'var(--blue)',
    bullets: [
      'Led code-level performance audits alongside dev teams for enterprise clients.',
      'Clients: Informa, Black Hat MEA, Cityscape Global, Jam Nation.',
    ],
    tags: ['Next.js', 'Technical Audits', 'Cross-team'],
  },
  {
    company: 'Freelance',
    role: 'Frontend Developer & Debugger',
    period: '2021 – Present',
    color: 'var(--magenta)',
    bullets: [
      'Built a Chrome Extension using DOM APIs for element inspection.',
      'Reverse-engineered Pardot form validation in JS where AI tools failed.',
      'Led WordPress → Next.js migrations with 301 maps, DNS, and SSR.',
    ],
    tags: ['Chrome Extensions', 'React', 'Next.js', 'WordPress'],
  },
];

function Monogram({ initials, color, accent2 }: { initials: string; color: string; accent2: string }) {
  return (
    <div className={styles.monogram} aria-hidden="true">
      <svg viewBox="0 0 72 72" width="72" height="72">
        <defs>
          <linearGradient id={`mg-${initials}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="currentColor" style={{ color }} />
            <stop offset="1" stopColor="currentColor" style={{ color: accent2 }} />
          </linearGradient>
        </defs>
        <rect
          x="4"
          y="4"
          width="64"
          height="64"
          rx="16"
          fill="none"
          stroke={`url(#mg-${initials})`}
          strokeWidth="2"
        />
        <text
          x="36"
          y="44"
          textAnchor="middle"
          fontFamily="Space Grotesk, sans-serif"
          fontWeight="700"
          fontSize={initials.length > 2 ? '18' : '26'}
          fill={`url(#mg-${initials})`}
        >
          {initials}
        </text>
      </svg>
    </div>
  );
}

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
        Featured projects and the production problems I solved.
      </p>

      {/* ── Featured Projects (dominant) ─────────────────────── */}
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
            <div className={styles.projectHead}>
              <Monogram initials={p.initials} color={p.color} accent2={p.accent2} />
              <div className={styles.projectMeta}>
                <span className={styles.projectCompany}>{p.company}</span>
                <span className={styles.projectRole}>{p.role}</span>
              </div>
            </div>

            <h3 className={styles.projectTitle}>{p.title}</h3>
            <p className={styles.projectDesc}>{p.description}</p>

            <ul className={styles.outcomes}>
              {p.outcomes.map((o, i) => (
                <li key={i}>{o}</li>
              ))}
            </ul>

            <div className={styles.tags}>
              {p.tech.map((t) => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* ── Work History (compact) ──────────────────────────── */}
      <div className={styles.historyWrap}>
        <h3 className={styles.historyTitle}>Other experience</h3>
        <div className={styles.timeline}>
          {JOBS.map((job) => (
            <article
              key={job.company + job.period}
              className={styles.card}
              style={{ ['--jc' as string]: job.color }}
            >
              <div className={styles.cardHead}>
                <div className={styles.meta}>
                  <span className={styles.dot} aria-hidden="true" />
                  <time className={styles.period}>{job.period}</time>
                  {job.badge && <span className={styles.badge}>{job.badge}</span>}
                </div>
                <h3 className={styles.company}>{job.company}</h3>
                <p className={styles.role}>{job.role}</p>
              </div>

              <ul className={styles.bullets}>
                {job.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className={styles.tags}>
                {job.tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}