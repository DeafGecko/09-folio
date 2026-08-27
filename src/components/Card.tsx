import type { ReactNode } from 'react';
import { useState } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;
  /** Heading level for the title — match your page's real heading structure. Default h3. */
  headingLevel?: 'h2' | 'h3' | 'h4';
}

export function Card({ title, children, headingLevel = 'h3' }: CardProps) {
  const [hover, setHover] = useState(false);
  const Heading = headingLevel;

  const cardStyle: React.CSSProperties = {
    background: 'var(--color-surface)',
    border: `var(--border-width) solid var(--color-border)`,
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-card)',
    backdropFilter: 'var(--backdrop-blur)',
    WebkitBackdropFilter: 'var(--backdrop-blur)',
    padding: '20px',
    color: 'var(--color-text)',
    transform: hover ? 'translateY(-4px)' : 'translateY(0)',
    borderColor: hover ? 'var(--color-primary)' : 'var(--color-border)',
    transition: 'all 200ms ease',
  };

  const titleStyle: React.CSSProperties = {
    fontFamily: 'var(--font-display)',
    fontSize: '16px',
    fontWeight: 700,
    margin: '0 0 12px 0',
    color: 'var(--color-primary)',
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Heading style={titleStyle}>{title}</Heading>
      <div>{children}</div>
    </div>
  );
}
