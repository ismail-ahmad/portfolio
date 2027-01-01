'use client';

import {ReactElement} from 'react';
import Logo from '@/components/logo';
import Menu from '@/components/menu';
import { useState, useEffect } from 'react';

export default function Header():ReactElement{

    //menu toggle for mobile devices
    const [toggle, useToggle] = useState(false);
    useEffect(() => {
        if (!toggle) return;

        const body = document.body;
        const html = document.documentElement;
        const scrollY = window.scrollY;
        body.style.setProperty('--scroll-lock-y', `${scrollY}px`);
        body.classList.add('no-scroll');
        html.classList.add('no-scroll');

        return(() => {
            body.classList.remove('no-scroll');
            html.classList.remove('no-scroll');
            body.style.removeProperty('--scroll-lock-y');
            window.scrollTo({ top: scrollY, behavior: 'instant' });
        });
    }, [toggle]);

    //header background: transparent at top, glass after 10px scroll
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return(
        <section className={`header-section ${scrolled || toggle ? 'scrolled' : ''}`}>
            <div className=' header wrap h-padding'>
                <Logo href="#top" />
                <Menu menuOpen={toggle} closeMenuAction={() => {useToggle(false)}} />
                <div onClick={()=> {useToggle(false)}} className={`menu-close-button ${toggle ? 'menu-close-button-visible' : ''}`}>X</div>
                <div className='cta-menu-open-button-container'>
                <svg onClick={() => {useToggle(true)}} className="menu-open-button" xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="white"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/></svg>
                </div>
            </div>
        </section>
    );
}