import { useId } from 'react';

interface SliderProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  hideLabel?: boolean;
}

export function Slider({ label, value, min = 0, max = 100, onChange, hideLabel = false }: SliderProps) {
  const id = useId();
  const percent = ((value - min) / (max - min)) * 100;

  const labelStyle: React.CSSProperties = hideLabel
    ? { position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', border: 0 }
    : { display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 700, marginBottom: '10px', color: 'var(--color-text)' };

  return (
    <div>
      <label htmlFor={id} style={labelStyle}>
        <span>{label}</span>
        {!hideLabel && <span style={{ color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>{value}</span>}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="folio-focusable"
        aria-valuetext={`${value}`}
        style={{
          width: '100%',
          height: '6px',
          borderRadius: 'var(--radius-pill)',
          appearance: 'none',
          background: `linear-gradient(to right, var(--color-primary) ${percent}%, var(--color-border) ${percent}%)`,
          outline: 'none',
          cursor: 'pointer',
        }}
      />
    </div>
  );
}
