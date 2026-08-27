import { useState, useId } from 'react';

interface InputProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  hideLabel?: boolean;
  errorMessage?: string;
}

export function Input({ label, placeholder, value, onChange, hideLabel = false, errorMessage }: InputProps) {
  const [focused, setFocused] = useState(false);
  const id = useId();
  const errorId = `${id}-error`;

  const labelStyle: React.CSSProperties = hideLabel
    ? { position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', border: 0 }
    : { display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: 'var(--color-text)' };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    padding: '12px 16px',
    borderRadius: 'var(--radius-sm)',
    border: `var(--border-width) solid ${errorMessage ? 'var(--color-danger)' : focused ? 'var(--color-primary)' : 'var(--color-border)'}`,
    background: 'var(--color-surface)',
    color: 'var(--color-text)',
    outline: 'none',
    boxShadow: focused ? '0 0 0 3px var(--color-border)' : 'none',
    transition: 'all 150ms ease',
  };

  return (
    <div>
      <label htmlFor={id} style={labelStyle}>{label}</label>
      <input
        id={id}
        className="folio-focusable"
        style={inputStyle}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-invalid={!!errorMessage}
        aria-describedby={errorMessage ? errorId : undefined}
      />
      {errorMessage && (
        <p id={errorId} role="alert" style={{ fontSize: '12px', color: 'var(--color-danger)', marginTop: '4px' }}>
          {errorMessage}
        </p>
      )}
    </div>
  );
}
