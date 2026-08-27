import { useState, useRef, useEffect } from 'react';

interface ThemeOption {
  value: string;
  label: string;
  swatches: string[]; // 5 representative colors for this theme
}

const THEME_OPTIONS: ThemeOption[] = [
  { value: 'expressive-minimalism', label: 'Expressive Minimalism', swatches: ['#FFFFFF', '#F7F7F8', '#0F62FE', '#DA1E28', '#24A148'] },
  { value: 'swiss-industrial',      label: 'Swiss Industrial',      swatches: ['#FFFFFF', '#111111', '#E30613', '#1E7A34', '#8C8C8C'] },
  { value: 'soft-spatial',          label: 'Soft Spatial UI',       swatches: ['#EEF0F7', '#6163EC', '#F43F5E', '#10B981', '#8A8AA3'] },
  { value: 'neo-brutalism',         label: 'Neo-Brutalism',         swatches: ['#FFF200', '#DB3229', '#0000FF', '#00A651', '#0A0A0A'] },
  { value: 'editorial',             label: 'Editorial',             swatches: ['#FAF9F6', '#1A1A1A', '#B5472C', '#4A6B4D', '#979387'] },
  { value: 'glass',                 label: 'Glassmorphism',         swatches: ['#DEE3E9', '#EEF0F3', '#2B5AED', '#E5484D', '#2F9E5B'] },
  { value: 'material3-expressive',  label: 'Material 3 Expressive', swatches: ['#FFFBFE', '#F3EDF7', '#6750A4', '#006C51', '#BA1A1A'] },
  { value: 'retro-futurism',        label: 'Retro-Futurism',        swatches: ['#0A0B0D', '#FF6B1A', '#00F0FF', '#39FF88', '#FF3B5C'] },
  { value: 'warm-organic',          label: 'Warm Organic Minimalism', swatches: ['#F5F0E8', '#FFFFFF', '#687C5C', '#B4784A', '#B4432E'] },
];

interface ThemeDockProps {
  activeTheme: string;
  onSelect: (theme: string) => void;
}

export function ThemeDock({ activeTheme, onSelect }: ThemeDockProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node) && !toggleRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <div style={{ position: 'fixed', top: '50%', right: 0, transform: 'translateY(-50%)', zIndex: 200, display: 'flex', alignItems: 'center' }}>

      {/* Sliding panel */}
      <div
        ref={panelRef}
        id="theme-dock-panel"
        role="listbox"
        aria-label="Choose a design theme"
        style={{
          background: 'var(--color-surface)',
          border: `var(--border-width) solid var(--color-border)`,
          borderRight: 'none',
          borderRadius: '24px 0 0 24px',
          boxShadow: '-4px 0 24px rgba(0,0,0,0.12)',
          padding: '16px 10px 16px 16px',
          width: open ? '240px' : '0px',
          opacity: open ? 1 : 0,
          overflow: 'hidden',
          transition: 'width 280ms cubic-bezier(0.4,0,0.2,1), opacity 200ms ease',
          maxHeight: '80vh',
          overflowY: open ? 'auto' : 'hidden',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '210px' }}>
          {THEME_OPTIONS.map((t) => {
            const isActive = t.value === activeTheme;
            return (
              <button
                key={t.value}
                role="option"
                aria-selected={isActive}
                onClick={() => { onSelect(t.value); }}
                className="folio-focusable"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '8px 10px',
                  borderRadius: '14px',
                  border: 'none',
                  background: isActive ? 'var(--color-bg)' : 'transparent',
                  cursor: 'pointer',
                  textAlign: 'left',
                  outline: isActive ? `2px solid var(--color-primary)` : 'none',
                }}
              >
                <span style={{ display: 'flex' }} aria-hidden="true">
                  {t.swatches.map((c, i) => (
                    <span
                      key={i}
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        background: c,
                        border: '1px solid rgba(0,0,0,0.15)',
                        marginLeft: i === 0 ? 0 : '-6px',
                      }}
                    />
                  ))}
                </span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: isActive ? 700 : 500, color: 'var(--color-text)' }}>
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collapsed handle tab */}
      <button
        ref={toggleRef}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="theme-dock-panel"
        aria-label={open ? 'Close theme picker' : 'Open theme picker'}
        className="folio-focusable"
        style={{
          width: '22px',
          height: '64px',
          background: 'var(--color-surface)',
          border: `var(--border-width) solid var(--color-border)`,
          borderRight: 'none',
          borderRadius: '999px 0 0 999px',
          boxShadow: '-2px 0 12px rgba(0,0,0,0.1)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '3px',
        }}
      >
        <span aria-hidden="true" style={{ width: '2px', height: '20px', borderRadius: '2px', background: 'var(--color-text-muted)' }} />
        <span aria-hidden="true" style={{ width: '2px', height: '20px', borderRadius: '2px', background: 'var(--color-text-muted)' }} />
      </button>
    </div>
  );
}
