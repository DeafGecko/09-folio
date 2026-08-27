import { useState } from 'react';
import { Heart, ArrowRight, Palette } from 'lucide-react';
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
import './themes/expressive-minimalism.css';
import './themes/swiss-industrial.css';
import './themes/soft-spatial.css';
import './themes/neo-brutalism.css';
import './themes/editorial.css';
import './themes/glass.css';
import './themes/material3-expressive.css';
import './themes/retro-futurism.css';
import './themes/warm-organic.css';

const THEMES = [
  { value: 'expressive-minimalism', label: 'Expressive Minimalism' },
  { value: 'swiss-industrial', label: 'Swiss Industrial' },
  { value: 'soft-spatial', label: 'Soft Spatial UI' },
  { value: 'neo-brutalism', label: 'Neo-Brutalism' },
  { value: 'editorial', label: 'Editorial' },
  { value: 'glass', label: 'Glassmorphism' },
  { value: 'material3-expressive', label: 'Material 3 Expressive' },
  { value: 'retro-futurism', label: 'Retro-Futurism' },
  { value: 'warm-organic', label: 'Warm Organic Minimalism' },
] as const;

type Theme = (typeof THEMES)[number]['value'];

function SectionLabel({ children }: { children: string }) {
  return (
    <div
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: '13px',
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--color-primary)',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      {children}
      <span style={{ flex: 1, height: '1px', background: 'var(--color-border)' }} />
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState<Theme>('expressive-minimalism');
  const [modalOpen, setModalOpen] = useState(false);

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
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '48px 24px 100px' }}>

        {/* Nav */}
        <nav
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '20px',
            borderBottom: `var(--border-width) solid var(--color-border)`,
            marginBottom: '56px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '20px' }}>
            09 Folio
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Palette size={16} color="var(--color-text-muted)" />
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as Theme)}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                padding: '8px 12px',
                borderRadius: 'var(--radius-sm)',
                border: `var(--border-width) solid var(--color-border)`,
                background: 'var(--color-surface)',
                color: 'var(--color-text)',
              }}
            >
              {THEMES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
        </nav>

        {/* Hero */}
        <header style={{ marginBottom: '72px' }}>
          <Badge>Component library</Badge>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '48px',
              fontWeight: 800,
              lineHeight: 1.1,
              margin: '20px 0 16px 0',
            }}
          >
            A design system,
            <br />
            built to be reused.
          </h1>
          <p
            style={{
              fontSize: '16px',
              color: 'var(--color-text-muted)',
              maxWidth: '54ch',
              lineHeight: 1.6,
              marginBottom: '28px',
            }}
          >
            Ten core components, one token system, three swappable themes.
            Built by Dwight Rogers to prove the bridge between design and engineering.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Button variant="primary" icon={<ArrowRight size={18} />}>Get started</Button>
            <Button variant="secondary" icon={<Heart size={18} />}>Star on GitHub</Button>
          </div>
        </header>

        {/* Tokens */}
        <section style={{ marginBottom: '72px' }}>
          <SectionLabel>Tokens</SectionLabel>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            {[
              { name: 'primary', var: '--color-primary' },
              { name: 'accent', var: '--color-accent' },
              { name: 'success', var: '--color-success' },
              { name: 'danger', var: '--color-danger' },
              { name: 'surface', var: '--color-surface' },
            ].map((t) => (
              <div key={t.name} style={{ width: '96px' }}>
                <div
                  style={{
                    height: '64px',
                    borderRadius: 'var(--radius-sm)',
                    border: `var(--border-width) solid var(--color-border)`,
                    background: `var(${t.var})`,
                    marginBottom: '8px',
                  }}
                />
                <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', textAlign: 'center' }}>
                  {t.name}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Components */}
        <section style={{ marginBottom: '72px' }}>
          <SectionLabel>Components (10 / 10)</SectionLabel>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '20px',
            }}
          >
            <Card title="Button">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginBottom: '14px' }}>
                <div>
                  <Button variant="primary">Normal</Button>
                  <div style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: '4px' }}>Normal</div>
                </div>
                <div>
                  <Button variant="secondary">Secondary</Button>
                  <div style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: '4px' }}>Secondary</div>
                </div>
                <div>
                  <Button variant="text">Text</Button>
                  <div style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: '4px' }}>Text-only</div>
                </div>
                <div>
                  <Button variant="primary" loading>Loading</Button>
                  <div style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: '4px' }}>Loading</div>
                </div>
                <div>
                  <Button variant="primary" disabled>Disabled</Button>
                  <div style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: '4px' }}>Disabled</div>
                </div>
                <div>
                  <Button variant="primary" size="sm">Small</Button>
                  <div style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: '4px' }}>Size: sm</div>
                </div>
              </div>
              <code style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {'<Button variant="primary" size="md" loading disabled>'}
              </code>
            </Card>

            <Card title="Badge">
              <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
                <Badge>Default</Badge>
                <Badge variant="success">Active</Badge>
                <Badge variant="danger">Error</Badge>
              </div>
              <code style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {'<Badge variant="success">'}
              </code>
            </Card>

            <Card title="Input">
              <div style={{ marginBottom: '14px' }}>
                <Input label="Email address" placeholder="you@example.com" />
              </div>
              <code style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {'<Input placeholder="..." />'}
              </code>
            </Card>

            <Card title="Card">
              <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '14px' }}>
                You're looking at one right now.
              </p>
              <code style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {'<Card title="...">'}
              </code>
            </Card>

            <Card title="Modal">
              <div style={{ marginBottom: '14px' }}>
                <Button variant="secondary" onClick={() => setModalOpen(true)}>
                  Open modal
                </Button>
              </div>
              <code style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {'<Modal open={open} onClose={...}>'}
              </code>
            </Card>

            <Card title="Tabs">
              <div style={{ marginBottom: '14px' }}>
                <Tabs
                  items={[
                    { label: 'One', content: 'First tab content.' },
                    { label: 'Two', content: 'Second tab content.' },
                  ]}
                />
              </div>
              <code style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {'<Tabs items={[...]} />'}
              </code>
            </Card>

            <Card title="Accordion">
              <div style={{ marginBottom: '14px' }}>
                <Accordion
                  items={[
                    { title: 'What is this?', content: 'A token-driven component library.' },
                    { title: 'How many themes?', content: 'Three, swappable via dropdown.' },
                  ]}
                />
              </div>
              <code style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {'<Accordion items={[...]} />'}
              </code>
            </Card>

            <Card title="Checkbox">
              <div style={{ marginBottom: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <Checkbox label="Subscribe to updates" />
                <Checkbox label="Enable dark mode" defaultChecked />
              </div>
              <code style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {'<Checkbox label="..." />'}
              </code>
            </Card>

            <Card title="Select">
              <div style={{ marginBottom: '14px' }}>
                <Select label="Theme" hideLabel options={['Playful', 'Sci-Fi', 'Glass']} />
              </div>
              <code style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {'<Select options={[...]} />'}
              </code>
            </Card>

            <Card title="Alert">
              <div style={{ marginBottom: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Alert variant="success">Saved successfully.</Alert>
                <Alert variant="warning">Check your input.</Alert>
              </div>
              <code style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {'<Alert variant="success">'}
              </code>
            </Card>
          </div>
        </section>

        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Example Modal">
          <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
            This is a real, working modal component — click outside or the X to close it.
          </p>
        </Modal>

        {/* Footer */}
        <footer
          style={{
            paddingTop: '24px',
            borderTop: `var(--border-width) solid var(--color-border)`,
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '13px',
            color: 'var(--color-text-muted)',
          }}
        >
          <span>09 Folio — Dwight Rogers / 09 Labs</span>
          <span>folio.09labs.dev</span>
        </footer>

      </div>
    </div>
  );
}

export default App;
