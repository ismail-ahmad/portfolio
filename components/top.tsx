import { ReactElement } from "react";
import Section from "./section";

const PROFILE = {
    name: "Ismail Ahmad",
    role: "Front-End Engineer · Web & Mobile",
    description:
        "I build pixel-perfect, responsive interfaces in TypeScript — React, Next.js, React Native — accessible, performant, and built from reusable components.",
    links: {
        work: "#experience",
        github: "https://github.com/ismailahmad",
        linkedin: "https://www.linkedin.com/in/ismailahmad/",
        email: "mailto:hello@ismailahmad.dev",
    },
};

const GithubIcon = (): ReactElement => (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.35-3.88-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.66.8.55A11.53 11.53 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
);

const LinkedinIcon = (): ReactElement => (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
);

const MailIcon = (): ReactElement => (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
    </svg>
);

export default function Top(): ReactElement {
    return (
        <Section id="top" className="top hero">
            <div className="hero-inner">
                {/* Eyebrow */}
                <p className="hero-eyebrow">{PROFILE.role}</p>

                {/* Heading */}
                <h1 className="hero-heading">
                    {PROFILE.name}
                    <span className="hero-heading-sub">FRONT-END ENGINEER · WEB &amp; MOBILE</span>
                </h1>

                {/* Description */}
                <p className="hero-description">{PROFILE.description}</p>

                {/* Primary CTAs */}
                <div className="hero-cta-container">
                    <a className="cta hero-cta" href={PROFILE.links.work}>
                        See my work <span aria-hidden="true">→</span>
                    </a>
                    <a className="cta2 hero-cta2" href={PROFILE.links.email}>
                        Get in touch
                    </a>
                </div>

                {/* Social buttons */}
                <div className="hero-buttons">
                    <a className="hero-button-primary" href={PROFILE.links.work}>
                        See my work <span aria-hidden="true">→</span>
                    </a>
                    <a className="hero-button" href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
                        <GithubIcon /> GitHub
                    </a>
                    <a className="hero-button" href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
                        <LinkedinIcon /> LinkedIn
                    </a>
                    <a className="hero-button" href={PROFILE.links.email}>
                        <MailIcon /> Email
                    </a>
                </div>

                {/* Status chips */}
                <ul className="hero-chips" aria-label="Availability and location">
                    <li className="hero-chip">🟢 Open to opportunities</li>
                    <li className="hero-chip">📍 Kuala Lumpur, MY</li>
                    <li className="hero-chip">🕒 GMT+8</li>
                    <li className="hero-chip">🌐 Remote worldwide</li>
                </ul>
            </div>
        </Section>
    );
}
