'use client';

import { ReactElement, useCallback, useState } from 'react';
import Section from './section';

const CONTACT = {
    email: 'ismailahmad0505@gmail.com',
    github: 'https://github.com/ismail-ahmad',
    resumeHref: '#',
};

export default function Contact(): ReactElement {
    const [copied, setCopied] = useState(false);

    const copyEmail = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(CONTACT.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            /* clipboard unavailable */
        }
    }, []);

    return (
        <Section id="contact" className="contact">
            <div className="contact-grid">
                {/* LEFT: pitch + direct channels */}
                <div className="contact-left">
                    {/* Kicker */}
                    <span className="sec-kicker" style={{ ['--sec' as string]: 'var(--rose)' }}>
                        <i>04</i>{'// contact'}
                    </span>
                    <h2 className="contact-heading">
                        Let&apos;s build <span className="grad">something</span> together
                    </h2>
                    <p className="contact-lead">
                        Have a project, a role, or a problem that needs a frontend brain?
                        Send a note — I reply within a day.
                    </p>

                    <div className="email-row">
                        <svg className="ic" aria-hidden="true"><use href="#i-mail" /></svg>
                        <span className="email-addr">{CONTACT.email}</span>
                        <button
                            type="button"
                            className="icon-btn"
                            onClick={copyEmail}
                            aria-label={copied ? 'Email copied' : 'Copy email address'}
                            title="Copy email"
                        >
                            <svg className="ic ic-sm" aria-hidden="true">
                                <use href={copied ? '#i-check' : '#i-copy'} />
                            </svg>
                        </button>
                    </div>

                    <div className="contact-socials">
                        <a
                            className="icon-btn"
                            href={CONTACT.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            <svg className="ic" aria-hidden="true"><use href="#i-github" /></svg>
                        </a>
                        <a className="icon-btn" href={`mailto:${CONTACT.email}`} aria-label="Email">
                            <svg className="ic" aria-hidden="true"><use href="#i-mail" /></svg>
                        </a>
                        <a className="icon-btn" href={CONTACT.resumeHref} aria-label="Résumé">
                            <svg className="ic" aria-hidden="true"><use href="#i-download" /></svg>
                        </a>
                    </div>

                    <p className="avail-note">
                        <span className="pill-dot" aria-hidden="true" />
                        <b>available</b> · booking Q1 2027 · replies in ~24h
                    </p>
                </div>
            </div>
        </Section>
    );
}