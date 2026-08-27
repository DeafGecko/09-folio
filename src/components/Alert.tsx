import type { ReactNode } from 'react';
import { CheckCircle, AlertTriangle, Info } from 'lucide-react';

interface AlertProps {
  children: ReactNode;
  variant?: 'info' | 'success' | 'warning';
}

export function Alert({ children, variant = 'info' }: AlertProps) {
  const config = {
    info: { color: 'var(--color-primary)', Icon: Info, role: 'status' as const },
    success: { color: 'var(--color-success)', Icon: CheckCircle, role: 'status' as const },
    warning: { color: 'var(--color-danger)', Icon: AlertTriangle, role: 'alert' as const },
  };
  const { color, Icon, role } = config[variant];

  return (
    <div
      role={role}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '12px 16px',
        borderRadius: 'var(--radius-sm)',
        border: `var(--border-width) solid ${color}`,
        background: 'var(--color-surface)',
        color: 'var(--color-text)',
        fontSize: '13px',
      }}
    >
      <Icon size={18} color={color} aria-hidden="true" />
      {children}
    </div>
  );
}
