import type { ReactNode } from 'react';
import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { playClickSound } from '../utils/playClickSound';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'text';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  /** Required if children is not readable text (e.g. icon-only buttons) */
  ariaLabel?: string;
}

// Tracks keyboard vs. mouse/touch interaction so the focus ring only shows
// for real keyboard navigation, never a plain click — see Accordion.tsx for
// the fuller explanation of why this needs to be done in JS.
function useIsKeyboardUser() {
  const [isKeyboard, setIsKeyboard] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Tab') setIsKeyboard(true); };
    const onPointer = () => setIsKeyboard(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onPointer);
    window.addEventListener('touchstart', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onPointer);
      window.removeEventListener('touchstart', onPointer);
    };
  }, []);
  return isKeyboard;
}

const SIZE_STYLES = {
  sm: { padding: '8px 16px', fontSize: '12px' },
  md: { padding: '12px 24px', fontSize: '14px' },
  lg: { padding: '15px 30px', fontSize: '16px' },
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  onClick,
  disabled = false,
  loading = false,
  ariaLabel,
}: ButtonProps) {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [focused, setFocused] = useState(false);
  const isKeyboardUser = useIsKeyboardUser();
  const showRing = isKeyboardUser && focused;
  const isDisabled = disabled || loading;

  const variantStyles = {
    primary: {
      background: 'var(--color-primary)',
      color: 'var(--color-on-primary)',
      border: `var(--border-width) solid var(--color-primary)`,
    },
    secondary: {
      background: 'transparent',
      color: 'var(--color-primary)',
      border: `var(--border-width) solid var(--color-primary)`,
    },
    text: {
      background: 'transparent',
      color: 'var(--color-primary)',
      border: '1px solid transparent',
    },
  };

  const styles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontFamily: 'var(--font-body)',
    fontWeight: 700,
    borderRadius: 'var(--radius-pill)',
    outline: 'none',
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    ...SIZE_STYLES[size],
    ...variantStyles[variant],
    opacity: disabled ? 0.45 : 1,
    filter: !isDisabled && hover ? 'brightness(0.92)' : 'none',
    transform: pressed && !isDisabled ? 'scale(0.96)' : hover && !isDisabled ? 'scale(1.02)' : 'scale(1)',
    boxShadow: showRing ? '0 0 0 3px var(--color-border), 0 0 0 5px var(--color-primary)' : 'none',
    transition: 'all 150ms ease',
  };

  return (
    <button
      style={styles}
      onClick={
        isDisabled
          ? undefined
          : () => {
              playClickSound();
              onClick?.();
            }
      }
      disabled={isDisabled}
      aria-label={ariaLabel}
      aria-disabled={isDisabled}
      aria-busy={loading}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {loading ? (
        <Loader2 size={16} aria-hidden="true" style={{ animation: 'folio-spin 0.8s linear infinite' }} />
      ) : (
        icon && <span aria-hidden="true">{icon}</span>
      )}
      {loading ? 'Loading…' : children}
    </button>
  );
}
