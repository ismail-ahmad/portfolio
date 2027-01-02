'use client';

import { FormEvent, ReactElement, useCallback, useState } from 'react';
import Section from './section';

const CONTACT = {
    email: 'hello@ismailahmad.dev',
    github: 'https://github.com/ismailahmad',
    resumeHref: '#',
};

const SUBJECTS: { value: string; label: string }[] = [
    { value: 'project', label: 'New project / contract' },
    { value: 'role', label: 'Full-time role' },
    { value: 'consult', label: 'Consulting / audit' },
    { value: 'hello', label: 'Just saying hi' },
];

const MIN_MESSAGE = 20;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = 'name' | 'email' | 'subject' | 'message';
type Errors = Partial<Record<FieldName, boolean>>;

const EMPTY_ERRORS: Errors = {};

export default function Contact(): ReactElement {
    const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState<Errors>(EMPTY_ERRORS);
    const [loading, setLoading] = useState(false);
    const [shaking, setShaking] = useState(false);
    const [sent, setSent] = useState(false);
    const [copied, setCopied] = useState(false);

    const count = values.message.length;

    const handleChange = (field: FieldName, value: string) => {
        setValues((v) => ({ ...v, [field]: value }));
        setErrors((e) => (e[field] ? { ...e, [field]: false } : e));
    };

    const validate = (): Errors => ({
        name: values.name.trim().length < 2,
        email: !EMAIL_RE.test(values.email.trim()),
        subject: !values.subject,
        message: values.message.trim().length < MIN_MESSAGE,
    });

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const errs = validate();
        if (Object.values(errs).some(Boolean)) {
            setErrors(errs);
            setShaking(true);
            setTimeout(() => setShaking(false), 500);
            return;
        }
        setLoading(true);

        const subject = encodeURIComponent(`[${values.subject}] ${values.name}`);
        const body = encodeURIComponent(
            `${values.message}\n\n— ${values.name}\n${values.email}`
        );
        window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;

        setTimeout(() => {
            setSent(true);
            setLoading(false);
        }, 600);
    };

    const resetForm = () => {
        setValues({ name: '', email: '', subject: '', message: '' });
        setErrors(EMPTY_ERRORS);
        setSent(false);
    };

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
                        <i>06</i>{'// contact'}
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

                {/* RIGHT: form + success state */}
                <div className={`form-card${shaking ? ' shake' : ''}`}>
                    {sent ? (
                        <div className="form-success" aria-live="polite">
                            <svg className="succ-ring" viewBox="0 0 76 76" aria-hidden="true">
                                <circle cx="38" cy="38" r="35" />
                                <path d="M22 39l12 12 20-24" />
                            </svg>
                            <h3>Message ready</h3>
                            <p>
                                Your email client should be opening now. If not, hit the
                                button below to email me directly.
                            </p>
                            <div className="succ-actions">
                                <button type="button" className="btn btn-ghost btn-sm" onClick={resetForm}>
                                    Send another
                                </button>
                                <a className="btn btn-primary btn-sm" href={`mailto:${CONTACT.email}`}>
                                    Email directly
                                </a>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate>
                            <div className="f-row">
                                <div className="f-group">
                                    <label htmlFor="cName">Name</label>
                                    <input
                                        id="cName"
                                        className={`f-in${errors.name ? ' invalid' : ''}`}
                                        type="text"
                                        placeholder="Your name"
                                        autoComplete="name"
                                        required
                                        value={values.name}
                                        onChange={(e) => handleChange('name', e.target.value)}
                                    />
                                    <p className={`f-err${errors.name ? ' show' : ''}`}>
                                        <svg className="ic" aria-hidden="true"><use href="#i-x" /></svg>
                                        Please tell me your name.
                                    </p>
                                </div>
                                <div className="f-group">
                                    <label htmlFor="cEmail">Email</label>
                                    <input
                                        id="cEmail"
                                        className={`f-in${errors.email ? ' invalid' : ''}`}
                                        type="email"
                                        placeholder="you@company.com"
                                        autoComplete="email"
                                        required
                                        value={values.email}
                                        onChange={(e) => handleChange('email', e.target.value)}
                                    />
                                    <p className={`f-err${errors.email ? ' show' : ''}`}>
                                        <svg className="ic" aria-hidden="true"><use href="#i-x" /></svg>
                                        That email doesn&apos;t look right.
                                    </p>
                                </div>
                            </div>

                            <div className="f-group">
                                <label htmlFor="cSubject">What&apos;s this about?</label>
                                <div className="select-wrap">
                                    <select
                                        id="cSubject"
                                        className={`f-in${errors.subject ? ' invalid' : ''}`}
                                        required
                                        value={values.subject}
                                        onChange={(e) => handleChange('subject', e.target.value)}
                                    >
                                        <option value="">Choose a topic…</option>
                                        {SUBJECTS.map((s) => (
                                            <option key={s.value} value={s.value}>
                                                {s.label}
                                            </option>
                                        ))}
                                    </select>
                                    <svg className="ic" aria-hidden="true"><use href="#i-chev-d" /></svg>
                                </div>
                                <p className={`f-err${errors.subject ? ' show' : ''}`}>
                                    <svg className="ic" aria-hidden="true"><use href="#i-x" /></svg>
                                    Pick a topic so I can route it.
                                </p>
                            </div>

                            <div className="f-group">
                                <label htmlFor="cMsg">
                                    Message <small>· the more detail the better</small>
                                </label>
                                <textarea
                                    id="cMsg"
                                    className={`f-in${errors.message ? ' invalid' : ''}`}
                                    placeholder="Tell me about the project, the team, the timeline…"
                                    required
                                    value={values.message}
                                    onChange={(e) => handleChange('message', e.target.value)}
                                />
                                <div className="msg-meta">
                                    <span>min {MIN_MESSAGE} characters</span>
                                    <span className={count >= MIN_MESSAGE ? 'ok' : undefined}>{count}</span>
                                </div>
                                <p className={`f-err${errors.message ? ' show' : ''}`}>
                                    <svg className="ic" aria-hidden="true"><use href="#i-x" /></svg>
                                    Tell me a bit more (at least {MIN_MESSAGE} characters).
                                </p>
                            </div>

                            <button
                                type="submit"
                                className={`btn btn-primary submit-btn${loading ? ' loading' : ''}`}
                                disabled={loading}
                            >
                                <svg className="ic ic-sm send-ic" aria-hidden="true"><use href="#i-send" /></svg>
                                <span className="send-tx">Send message</span>
                                <span className="spin" aria-hidden="true" />
                            </button>
                            <p className="form-note">opens a mail draft to {CONTACT.email}</p>
                        </form>
                    )}
                </div>
            </div>
        </Section>
    );
}
