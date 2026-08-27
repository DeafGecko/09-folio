import { useState, useId } from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps {
  label: string;
  defaultChecked?: boolean;
}

export function Checkbox({ label, defaultChecked = false }: CheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);
  const id = useId();

  return (
    <label htmlFor={id} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--color-text)' }}>
      <span style={{ position: 'relative', width: '18px', height: '18px', display: 'inline-flex' }}>
        {/* Real, keyboard-operable checkbox input — visually hidden but functional and screen-reader accessible */}
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
          className="folio-focusable"
          style={{
            position: 'absolute',
            inset: 0,
            width: '18px',
            height: '18px',
            margin: 0,
            opacity: 0.001, // kept in accessibility tree and focusable, but visually replaced below
            cursor: 'pointer',
          }}
        />
        <span
          aria-hidden="true"
          style={{
            width: '18px',
            height: '18px',
            borderRadius: 'var(--radius-sm)',
            border: `var(--border-width) solid ${checked ? 'var(--color-primary)' : 'var(--color-border)'}`,
            background: checked ? 'var(--color-primary)' : 'var(--color-surface)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 150ms ease',
            pointerEvents: 'none',
          }}
        >
          {checked && <Check size={12} color="var(--color-on-primary)" strokeWidth={3} />}
        </span>
      </span>
      {label}
    </label>
  );
}
