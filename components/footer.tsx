'use client';

import { ReactElement, useEffect, useState } from 'react';
import Logo from './logo';
import {
    GithubIconSymbol,
    MailIconSymbol,
    DownloadIconSymbol,
    ArrowUpIconSymbol,
    CopyIconSymbol,
    CheckIconSymbol,
    XIconSymbol,
    ChevronDownIconSymbol,
    SendIconSymbol,
} from './footer-icons';

const LINKS = {
    github: 'https://github.com/ismailahmad',
    email: 'mailto:hello@ismailahmad.dev',
};

const SITEMAP: { href: string; label: string }[] = [
    { href: '#about', label: 'About' },
    { href: '#stack', label: 'Stack' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Contact' },
];

export default function Footer(): ReactElement {
    const [showTop, setShowTop] = useState(false);
    const year = new Date().getFullYear();

    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 600);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <>
            {/* SVG sprite for footer icons */}
            <svg xmlns="http://www.w3.org/2000/svg" style={{ display: 'none' }} aria-hidden="true">
                <GithubIconSymbol />
                <MailIconSymbol />
                <DownloadIconSymbol />
                <ArrowUpIconSymbol />
                <CopyIconSymbol />
                <CheckIconSymbol />
                <XIconSymbol />
                <ChevronDownIconSymbol />
                <SendIconSymbol />
            </svg>

            <footer className="site-footer">
                <div className="wrap h-padding">
                    <div className="foot-grid">
                        <div className="foot-brand">
                            <Logo href="#top" />
                            <p>
                                Frontend engineer crafting fast, human interfaces. React,
                                Next.js &amp; TypeScript on the web — React Native + Expo in
                                your pocket.
                            </p>
                        </div>

                        <nav className="foot-col" aria-label="Sitemap">
                            <h4>Sitemap</h4>
                            <ul>
                                {SITEMAP.map((item) => (
                                    <li key={item.href}>
                                        <a href={item.href}>{item.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className="foot-col">
                            <h4>Elsewhere</h4>
                            <ul>
                                <li>
                                    <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                                        <svg className="ic" aria-hidden="true"><use href="#i-github" /></svg>
                                        GitHub
                                    </a>
                                </li>
                                <li>
                                    <a href={LINKS.email}>
                                        <svg className="ic" aria-hidden="true"><use href="#i-mail" /></svg>
                                        Email
                                    </a>
                                </li>
                                <li>
                                    <button type="button" onClick={scrollToTop}>
                                        <svg className="ic" aria-hidden="true"><use href="#i-download" /></svg>
                                        Résumé
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="foot-bottom">
                        <span>
                            © {year} Ismail Ahmad · built with Next.js, React
                            &amp; TypeScript
                        </span>
                        <span className="kbd-hint">
                            press <kbd>⌘</kbd>
                            <kbd>K</kbd> to jump anywhere
                        </span>
                    </div>
                </div>
            </footer>

            <button
                type="button"
                className={`to-top${showTop ? ' show' : ''}`}
                aria-label="Back to top"
                onClick={scrollToTop}
            >
                <svg className="ic" aria-hidden="true"><use href="#i-arrow-up" /></svg>
            </button>
        </>
    );
}
