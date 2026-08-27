import { useState, useEffect } from 'react';
import { Sun, Moon, TrendingUp, TrendingDown } from 'lucide-react';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { Input } from './components/Input';
import { Badge } from './components/Badge';
import { Modal } from './components/Modal';
import { Tabs } from './components/Tabs';
import { Accordion } from './components/Accordion';
import { Checkbox } from './components/Checkbox';
import { Select } from './components/Select';
import { Alert } from './components/Alert';
import { Slider } from './components/Slider';

const THEMES = [
  { value: 'expressive-minimalism', label: 'Expressive Minimalism' },
  { value: 'swiss-industrial', label: 'Swiss Industrial' },
  { value: 'soft-spatial', label: 'Soft Spatial UI' },
  { value: 'neo-brutalism', label: 'Neo-Brutalism' },
  { value: 'editorial', label: 'Editorial' },
  { value: 'glass', label: 'Glassmorphism' },
  { value: 'material3-expressive', label: 'Material 3 Expressive' },
  { value: 'retro-futurism', label: 'Retro-Futurism' },
  { value: 'blueprint', label: 'Blueprint' },
] as const;

import './themes/expressive-minimalism-light.css';
import './themes/expressive-minimalism-dark.css';
import './themes/swiss-industrial-light.css';
import './themes/swiss-industrial-dark.css';
import './themes/soft-spatial-light.css';
import './themes/soft-spatial-dark.css';
import './themes/neo-brutalism-light.css';
import './themes/neo-brutalism-dark.css';
import './themes/editorial-light.css';
import './themes/editorial-dark.css';
import './themes/glass-light.css';
import './themes/glass-dark.css';
import './themes/material3-expressive-light.css';
import './themes/material3-expressive-dark.css';
import './themes/retro-futurism-light.css';
import './themes/retro-futurism-dark.css';
import './themes/blueprint-light.css';
import './themes/blueprint-dark.css';

type BaseTheme = (typeof THEMES)[number]['value'];
type Mode = 'light' | 'dark';

// ---------- Plain section — a header and a thin rule, no card, no border box ----------
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ padding: '48px 0', borderBottom: `var(--border-width) solid var(--color-border)` }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '13px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '24px' }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

// A single labeled example row — label on the left, live example on the right.
// This is the repeating pattern for every component below, matching a plain
// documentation layout instead of individual boxed cards.
function Row({ label, children, code }: { label: string; children: React.ReactNode; code?: string }) {
  return (
    <div style={{ padding: '20px 0', borderTop: `var(--border-width) solid var(--color-border)`, display: 'grid', gridTemplateColumns: '140px 1fr', gap: '24px', alignItems: 'start' }}>
      <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text)', paddingTop: '6px' }}>{label}</div>
      <div>
        <div style={{ marginBottom: code ? '10px' : 0 }}>{children}</div>
        {code && <code style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>{code}</code>}
      </div>
    </div>
  );
}

function useLiveColor(varName: string, theme: string): string {
  const [value, setValue] = useState('');
  useEffect(() => {
    const el = document.querySelector(`[data-theme="${theme}"]`);
    if (!el) return;
    setValue(getComputedStyle(el).getPropertyValue(varName).trim());
  }, [varName, theme]);
  return value;
}

function ColorSwatch({ name, varName, theme }: { name: string; varName: string; theme: string }) {
  const hex = useLiveColor(varName, theme);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: `var(${varName})`, border: `var(--border-width) solid var(--color-border)`, flexShrink: 0 }} />
      <div style={{ fontSize: '13px', color: 'var(--color-text)' }}>{name}</div>
      <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>{hex || '…'} · var({varName})</div>
    </div>
  );
}

function TypeLine({ label, size, weight, tag: Tag = 'div' }: { label: string; size: string; weight: number; tag?: any }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '20px', flexWrap: 'wrap', padding: '12px 0', borderTop: `var(--border-width) solid var(--color-border)` }}>
      <Tag style={{ fontFamily: 'var(--font-display)', fontSize: size, fontWeight: weight, color: 'var(--color-text)', margin: 0 }}>{label}</Tag>
      <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontFamily: 'monospace', whiteSpace: 'nowrap' }}>{size} / {weight}</span>
    </div>
  );
}

function StatLine({ label, value, delta, up }: { label: string; value: string; delta: string; up: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: `var(--border-width) solid var(--color-border)` }}>
      <span style={{ fontSize: '13px', color: 'var(--color-text)' }}>{label}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontSize: '14px', fontFamily: 'monospace', color: 'var(--color-text)' }}>{value}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: up ? 'var(--color-success)' : 'var(--color-danger)', fontSize: '13px', fontWeight: 700 }}>
          {up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}{delta}
        </span>
      </div>
    </div>
  );
}

function App() {
  const [baseTheme, setBaseTheme] = useState<BaseTheme>('expressive-minimalism');
  const [mode, setMode] = useState<Mode>('dark');
  const theme = `${baseTheme}-${mode}`;
  const [modalOpen, setModalOpen] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <div
      data-theme={theme}
      style={{
        background: 'var(--color-bg)',
        minHeight: '100vh',
        fontFamily: 'var(--font-body)',
        color: 'var(--color-text)',
        transition: 'background 300ms ease, color 300ms ease',
      }}
    >
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '48px 24px 100px' }}>

        {/* Top row — logo + controls, plain, no box */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '18px' }}>09 Folio</div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <select
              value={baseTheme}
              onChange={(e) => setBaseTheme(e.target.value as BaseTheme)}
              style={{ fontFamily: 'var(--font-body)', fontSize: '12px', padding: '5px 8px', borderRadius: 'var(--radius-sm)', border: `var(--border-width) solid var(--color-border)`, background: 'transparent', color: 'var(--color-text)' }}
            >
              {THEMES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
            <button
              onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}
              aria-label={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              style={{ display: 'flex', alignItems: 'center', padding: '5px', borderRadius: 'var(--radius-pill)', border: `var(--border-width) solid var(--color-border)`, background: 'transparent', color: 'var(--color-text)', cursor: 'pointer' }}
            >
              {mode === 'light' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>

        {/* Hero — plain text, no box */}
        <div style={{ padding: '32px 0 0' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 800, lineHeight: 1.1, margin: '0 0 12px 0' }}>
            A design system, built to be reused.
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--color-text-muted)', lineHeight: 1.6, maxWidth: '52ch' }}>
            11 components, 9 themes, light and dark for each — all sharing one token system underneath. Everything below is real and live.
          </p>
        </div>

        {/* Live example — plain content proving the tokens hold real data, not just UI */}
        <Section title="Live Example">
          <StatLine label="Component Adoption" value="94.2%" delta="+2.4%" up />
          <StatLine label="Bugs Filed" value="3" delta="-40%" up />
          <StatLine label="Bundle Size" value="18.6kb" delta="+1.1%" up={false} />
        </Section>

        {/* Typography */}
        <Section title="Typography">
          <TypeLine label="Heading" size="32px" weight={800} tag="h2" />
          <TypeLine label="Subheading" size="20px" weight={700} tag="h3" />
          <TypeLine label="Body" size="16px" weight={400} tag="p" />
          <TypeLine label="Small" size="13px" weight={400} tag="p" />
        </Section>

        {/* Colors */}
        <Section title="Colors">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <ColorSwatch name="Primary" varName="--color-primary" theme={theme} />
            <ColorSwatch name="Success" varName="--color-success" theme={theme} />
            <ColorSwatch name="Danger" varName="--color-danger" theme={theme} />
            <ColorSwatch name="Surface" varName="--color-surface" theme={theme} />
          </div>
        </Section>

        {/* Components — flat rows, no cards, no bento */}
        <Section title="Components">
          <Row label="Button" code='<Button variant="primary">'>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Button variant="primary" size="sm">Primary</Button>
              <Button variant="secondary" size="sm">Secondary</Button>
              <Button variant="primary" size="sm" loading>Loading</Button>
            </div>
          </Row>

          <Row label="Badge" code='<Badge variant="success">'>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Badge>Default</Badge>
              <Badge variant="success">Active</Badge>
              <Badge variant="danger">Error</Badge>
            </div>
          </Row>

          <Row label="Input" code='<Input label="Email" />'>
            <div style={{ maxWidth: '280px' }}>
              <Input label="Email" hideLabel placeholder="you@example.com" />
            </div>
          </Row>

          <Row label="Slider" code='<Slider value={value} onChange={...} />'>
            <div style={{ maxWidth: '280px' }}>
              <Slider label="Opacity" value={sliderValue} onChange={setSliderValue} />
            </div>
          </Row>

          <Row label="Checkbox" code='<Checkbox label="..." />'>
            <div style={{ display: 'flex', gap: '20px' }}>
              <Checkbox label="Updates" />
              <Checkbox label="Dark mode" defaultChecked />
            </div>
          </Row>

          <Row label="Select" code='<Select options={[...]} />'>
            <div style={{ maxWidth: '200px' }}>
              <Select label="Theme" hideLabel options={['One', 'Two', 'Three']} />
            </div>
          </Row>

          <Row label="Alert" code='<Alert variant="success">'>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '320px' }}>
              <Alert variant="success">Saved successfully.</Alert>
              <Alert variant="warning">Check your input.</Alert>
            </div>
          </Row>

          <Row label="Modal" code='<Modal open={open} onClose={...}>'>
            <Button variant="secondary" size="sm" onClick={() => setModalOpen(true)}>Open modal</Button>
          </Row>

          <Row label="Tabs" code='<Tabs items={[...]} />'>
            <Tabs items={[
              { label: 'One', content: 'First tab content.' },
              { label: 'Two', content: 'Second tab content.' },
            ]} />
          </Row>

          <Row label="Accordion" code='<Accordion items={[...]} />'>
            <Accordion items={[
              { title: 'What is this?', content: 'A token-driven component library.' },
              { title: 'How many themes?', content: '9 themes, light + dark each.' },
            ]} />
          </Row>

          <Row label="Card" code='<Card title="...">'>
            <div style={{ maxWidth: '320px', width: 'fit-content' }}>
              <Card title="Nested example">This card is itself a component.</Card>
            </div>
          </Row>
        </Section>

        {/* Spacing */}
        <Section title="Spacing Scale">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { label: 'xs', v: 'var(--space-1)' },
              { label: 'sm', v: 'var(--space-2)' },
              { label: 'md', v: 'var(--space-3)' },
              { label: 'lg', v: 'var(--space-4)' },
              { label: 'xl', v: 'var(--space-5)' },
            ].map((s) => (
              <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '30px', fontSize: '12px', color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>{s.label}</div>
                <div style={{ height: '10px', width: s.v, background: 'var(--color-primary)', borderRadius: '2px' }} />
              </div>
            ))}
          </div>
        </Section>

        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Example Modal">
          <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
            A real, working modal — click outside or the X to close it.
          </p>
        </Modal>

        <footer style={{ paddingTop: '32px', display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--color-text-muted)' }}>
          <span>09 Folio — Dwight Rogers / 09 Labs</span>
          <span>folio.09labs.dev</span>
        </footer>

      </div>
    </div>
  );
}

export default App;
