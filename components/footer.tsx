'use client';

import { ReactElement, useState, useEffect } from 'react';
import Logo from './logo';


export default function Footer():ReactElement{
    return(
        <section className='footer-section v-padding'>
          <div className='wrap h-padding'>
          <div className='copyright-container'>
          <p className='copyright-text'>&copy; UMI Consultants - All rights reserved.</p>
          </div>
          </div>
        </section>
    );
}