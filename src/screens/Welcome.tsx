import { Leaf, Shield, Sliders, Headphones } from '../Icons'

export function Welcome({ onStart, onLogin }: { onStart: () => void; onLogin: () => void }) {
  return (
    <div className="screen">
      <div className="welcome">
        <div className="brand">
          <span style={{ color: 'var(--primary)' }}><Leaf size={34} /></span>
          <span className="name">Mindful News<br />Navigator</span>
          <span className="tagline">Stay informed. Protect your peace.</span>
        </div>

        {/* calm hero illustration */}
        <svg className="hero" viewBox="0 0 200 200" fill="none" aria-hidden>
          <circle cx="100" cy="100" r="92" fill="var(--surface-tint)" />
          <path d="M60 150c0-22 18-40 40-40s40 18 40 40" fill="var(--primary-soft)" />
          <circle cx="100" cy="78" r="22" fill="var(--primary-soft)" />
          <circle cx="100" cy="78" r="14" fill="#fff" />
          <path d="M48 150c4-26 8-40 14-52M152 150c-4-26-8-40-14-52" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" />
          <g stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round">
            <path d="M150 60c8-4 16-2 20 4-7 3-15 2-20-4z" fill="var(--primary-soft)" />
            <path d="M50 60c-8-4-16-2-20 4 7 3 15 2 20-4z" fill="var(--primary-soft)" />
            <path d="M100 34c5-7 13-9 20-6-4 7-12 10-20 6z" fill="var(--primary-soft)" />
          </g>
        </svg>

        <div className="stack" style={{ textAlign: 'left' }}>
          <Value Icon={Shield} bg="var(--accent-green-bg)" fg="var(--accent-green-fg)"
            title="AI filters what overwhelms" desc="We quietly remove the noise and potential triggers." />
          <Value Icon={Sliders} bg="var(--accent-blue-bg)" fg="var(--accent-blue-fg)"
            title="Adjust to your need" desc="Choose how much detail you want — anytime." />
          <Value Icon={Headphones} bg="var(--accent-lav-bg)" fg="var(--accent-lav-fg)"
            title="Listen anywhere" desc="Turn the news into calm audio for the go." />
        </div>

        <button className="btn btn-primary btn-block mt-24" onClick={onStart}>Get started</button>
        <button className="link mt-12" onClick={onLogin}>Already have an account? Log in</button>
      </div>
    </div>
  )
}

function Value({
  Icon, bg, fg, title, desc,
}: { Icon: typeof Shield; bg: string; fg: string; title: string; desc: string }) {
  return (
    <div className="value">
      <span className="ico" style={{ background: bg, color: fg }}><Icon size={22} /></span>
      <span className="stack gap-6">
        <span className="v-title">{title}</span>
        <span className="v-desc">{desc}</span>
      </span>
    </div>
  )
}
