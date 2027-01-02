import { ReactElement } from 'react';
import Hero from '@/components/top';
import About from '@/components/about';
import Stack from '@/components/stack';
import Experience from '@/components/experience';
import Contact from '@/components/contact';

export default function Home():ReactElement{
  return(
    <>
      <Hero />
      <About />
      <Stack />
      <Experience />
      <Contact />
    </>
  );
}