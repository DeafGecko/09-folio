import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'danger';
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const colorMap = {
    default: 'var(--color-primary)',
    success: 'var(--color-success)',
    danger: 'var(--color-danger)',
  };

  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontFamily: 'var(--font-body)',
    fontWeight: 700,
    fontSize: '12px',
    padding: '5px 12px',
    borderRadius: 'var(--radius-pill)',
    border: `var(--border-width) solid ${colorMap[variant]}`,
    color: colorMap[variant],
    background: 'transparent',
  };

  return <span style={style}>{children}</span>;
}
