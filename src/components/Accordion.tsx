import { useState, useId } from 'react';
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItem {
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div style={{ border: `var(--border-width) solid var(--color-border)`, borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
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
                // Uses :focus-visible + inset box-shadow (see a11y.css) instead of
                // the standard outline — an outline would get clipped by this
                // container's overflow:hidden. :focus-visible only fires for
                // keyboard navigation, never a plain mouse click.
                className="folio-focusable-inset"
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'var(--color-surface)',
                  border: 'none',
                  padding: '14px 16px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--color-text)',
                  cursor: 'pointer',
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
