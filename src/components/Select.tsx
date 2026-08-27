import { useId } from 'react';

interface SelectProps {
  label: string;
  options: string[];
  value?: string;
  onChange?: (value: string) => void;
  hideLabel?: boolean;
}

export function Select({ label, options, value, onChange, hideLabel = false }: SelectProps) {
  const id = useId();

  const labelStyle: React.CSSProperties = hideLabel
    ? { position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', border: 0 }
    : { display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: 'var(--color-text)' };

  const selectStyle: React.CSSProperties = {
    width: '100%',
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    padding: '12px 16px',
    borderRadius: 'var(--radius-sm)',
    border: `var(--border-width) solid var(--color-border)`,
    background: 'var(--color-surface)',
    color: 'var(--color-text)',
  };

  return (
    <div>
      <label htmlFor={id} style={labelStyle}>{label}</label>
      <select id={id} className="folio-focusable" style={selectStyle} value={value} onChange={(e) => onChange?.(e.target.value)}>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
