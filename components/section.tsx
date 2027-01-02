// components/section.tsx
import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export default function Section({ children, id, className }: SectionProps) {
  return (
    <section id={id} className={`wrap h-padding ${className ?? ''}`}>
      <div className="v-padding main">
        {children}
      </div>
    </section>
  );
}