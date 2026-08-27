import { useState, useId, useEffect } from 'react';
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItem {
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
}

// Tracks whether the person is currently navigating with a keyboard or a
// mouse/trackpad. Safari shows a focus ring on plain button clicks even
// though Chrome/Firefox don't — this sidesteps that inconsistency entirely
// by deciding for ourselves, instead of trusting the browser's own
// :focus-visible heuristic (which Safari implements differently).
function useIsKeyboardUser() {
  const [isKeyboard, setIsKeyboard] = useState(false);
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') setIsKeyboard(true);
    };
    const handlePointerDown = () => setIsKeyboard(false);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('touchstart', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('touchstart', handlePointerDown);
    };
  }, []);
  return isKeyboard;
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const isKeyboardUser = useIsKeyboardUser();
  const baseId = useId();

  return (
    <div style={{ border: `var(--border-width) solid var(--color-border)`, borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const showRing = isKeyboardUser && focusedIndex === i;
        const buttonId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={item.title} style={{ borderBottom: i < items.length - 1 ? `var(--border-width) solid var(--color-border)` : 'none' }}>
            <h4 style={{ margin: 0 }}>
              <button
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                onFocus={() => setFocusedIndex(i)}
                onBlur={() => setFocusedIndex(null)}
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'var(--color-surface)',
                  border: 'none',
                  outline: 'none',
                  padding: '14px 16px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--color-text)',
                  cursor: 'pointer',
                  boxShadow: showRing ? 'inset 0 0 0 3px var(--color-primary)' : 'none',
                }}
              >
                {item.title}
                <ChevronDown
                  size={16}
                  color="var(--color-text-muted)"
                  aria-hidden="true"
                  style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 200ms ease' }}
                />
              </button>
            </h4>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              style={{ padding: '0 16px 14px 16px', fontSize: '13px', color: 'var(--color-text-muted)' }}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
