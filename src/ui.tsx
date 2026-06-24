// Shared presentational components (shell + small widgets).
import type { ReactNode } from 'react'
import type { Category } from './data'
import { Home, Heart, Headphones, Chat, User, Close } from './Icons'

/* ---------- category colours ---------- */
const CATEGORY_VARS: Record<Category, { bg: string; fg: string }> = {
  Environment: { bg: 'var(--accent-green-bg)', fg: 'var(--accent-green-fg)' },
  Local: { bg: 'var(--accent-green-bg)', fg: 'var(--accent-green-fg)' },
  Technology: { bg: 'var(--accent-blue-bg)', fg: 'var(--accent-blue-fg)' },
  World: { bg: 'var(--accent-blue-bg)', fg: 'var(--accent-blue-fg)' },
  Science: { bg: 'var(--accent-lav-bg)', fg: 'var(--accent-lav-fg)' },
  Economy: { bg: 'var(--accent-lav-bg)', fg: 'var(--accent-lav-fg)' },
  Health: { bg: 'var(--accent-peach-bg)', fg: 'var(--accent-peach-fg)' },
  Culture: { bg: 'var(--accent-peach-bg)', fg: 'var(--accent-peach-fg)' },
}

export function CategoryTag({ category }: { category: Category }) {
  const c = CATEGORY_VARS[category]
  return <span className="tag" style={{ background: c.bg, color: c.fg }}>{category}</span>
}

/* ---------- status bar (desktop frame only; hidden on phones) ---------- */
export function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <span className="glyphs" aria-hidden>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="4" y="5" width="3" height="7" rx="1"/><rect x="8" y="3" width="3" height="9" rx="1"/><rect x="12" y="0" width="3" height="12" rx="1"/></svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 2.5C10.4 2.5 12.6 3.4 14.2 5l1.3-1.4C13.5 1.6 10.9.5 8 .5S2.5 1.6.5 3.6L1.8 5C3.4 3.4 5.6 2.5 8 2.5z" opacity=".9"/><path d="M8 6c1.3 0 2.5.5 3.4 1.4l1.3-1.4C11.4 4.7 9.8 4 8 4s-3.4.7-4.7 2l1.3 1.4C5.5 6.5 6.7 6 8 6z"/><circle cx="8" cy="10" r="1.6"/></svg>
        <svg width="26" height="12" viewBox="0 0 26 12" fill="none" stroke="currentColor"><rect x="1" y="1.5" width="20" height="9" rx="2.5"/><rect x="3" y="3.5" width="15" height="5" rx="1" fill="currentColor" stroke="none"/><rect x="23" y="4" width="2" height="4" rx="1" fill="currentColor" stroke="none"/></svg>
      </span>
    </div>
  )
}

/* ---------- bottom navigation ---------- */
export type Tab = 'home' | 'interests' | 'listen' | 'chat' | 'profile'
const TABS: { id: Tab; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'interests', label: 'Interests', Icon: Heart },
  { id: 'listen', label: 'Listen', Icon: Headphones },
  { id: 'chat', label: 'Chat', Icon: Chat },
  { id: 'profile', label: 'Profile', Icon: User },
]
export function BottomNav({ active, onSelect }: { active: Tab; onSelect: (t: Tab) => void }) {
  return (
    <nav className="bottom-nav">
      {TABS.map(({ id, label, Icon }) => (
        <button key={id} className={'nav-item' + (active === id ? ' active' : '')} onClick={() => onSelect(id)}>
          <Icon size={22} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}

/* ---------- labelled step slider (detail / tone / briefing length) ---------- */
export function StepSlider({
  options, value, onChange, ariaLabel,
}: { options: string[]; value: number; onChange: (i: number) => void; ariaLabel: string }) {
  return (
    <div className="slider-wrap">
      <input
        className="slider" type="range" min={0} max={options.length - 1} step={1}
        value={value} aria-label={ariaLabel}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="slider-labels">
        {options.map((o, i) => (
          <span key={o} className={i === value ? 'on' : ''}>{o}</span>
        ))}
      </div>
    </div>
  )
}

/* ---------- toggle ---------- */
export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button className={'toggle' + (on ? ' on' : '')} role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}>
      <i />
    </button>
  )
}

/* ---------- info popover ("Why this?") ---------- */
export function InfoSheet({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  return (
    <div className="overlay" style={{ justifyContent: 'center' }} onClick={onClose}>
      <div className="info-card" onClick={(e) => e.stopPropagation()}>
        <div className="row">
          <h3 className="section-title">{title}</h3>
          <button className="icon-btn" aria-label="Close" onClick={onClose}><Close /></button>
        </div>
        <div className="lead mt-8">{children}</div>
        <button className="btn btn-soft btn-block mt-16" onClick={onClose}>Got it</button>
      </div>
    </div>
  )
}
