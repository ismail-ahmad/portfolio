'use client';
import { ReactElement } from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';


export default function Menu({menuOpen, closeMenuAction}: {menuOpen:boolean; closeMenuAction: () => void;}):ReactElement{
    const pathname = usePathname();
    const isactive = (href: string) => {
        const match = href === '/' ? pathname === '/' : pathname.startsWith(href);
        return match ? 'active-menu-link' : '';
    }
    return(
        <div className={`menu ${menuOpen ? 'menu-open' : ''}`}>
            <ul className='menu-list'>
                <li className='menu-link'><Link href='#about' onClick={closeMenuAction} className={isactive('/about')}>About</Link></li>
                <li className='menu-link'><Link href='#stack' onClick={closeMenuAction} className={isactive('/stack')}>Tech Stack</Link></li>
                <li className='menu-link'><Link href='#experience' onClick={closeMenuAction} className={isactive('/experience')}>Experience</Link></li>
                <li className='menu-link'><Link href='#contact' onClick={closeMenuAction} className={isactive('/contact')}>Contact</Link></li>
            </ul>
        </div>
    );
}