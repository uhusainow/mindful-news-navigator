import { useState } from 'react'
import type { Article, DetailLevel } from '../data'
import { type Profile, toneLabel } from '../lib'
import { CategoryTag, StepSlider, InfoSheet } from '../ui'
import { Back, Headphones, Chat, Info } from '../Icons'

const LEVELS: DetailLevel[] = ['bullets', 'short', 'balanced', 'indepth']
const LEVEL_LABELS = ['Bullet points', 'Short', 'Balanced', 'In-depth']

export function ArticleDetail({
  article, profile, onBack, onListen, onChat,
}: {
  article: Article
  profile: Profile
  onBack: () => void
  onListen: () => void
  onChat: () => void
}) {
  const [level, setLevel] = useState<DetailLevel>(profile.detail)
  const [why, setWhy] = useState(false)
  const paras = article.summaries[level]

  return (
    <div className="screen">
      <div className="back-head">
        <button className="icon-btn" aria-label="Back" onClick={onBack}><Back /></button>
        <CategoryTag category={article.category} />
        <span className="read-time" style={{ marginLeft: 'auto' }}>{article.readTime} read</span>
      </div>

      <div className="screen-pad stack gap-16">
        <h1 className="h-screen" style={{ lineHeight: 1.25 }}>{article.headline}</h1>
        <div className="source-line">
          <span>{article.source}</span>
          <span className="ai-badge">AI-summarized</span>
          {article.heavy && <span className="muted">· softened for a calmer read</span>}
        </div>

        {/* detail-level control */}
        <div className="card stack gap-8">
          <div className="row">
            <span className="field-label">Detail level</span>
            <button className="link" style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }} onClick={() => setWhy(true)}>
              <Info size={15} /> Why this?
            </button>
          </div>
          <StepSlider ariaLabel="Detail level" options={LEVEL_LABELS}
            value={LEVELS.indexOf(level)} onChange={(i) => setLevel(LEVELS[i])} />
        </div>

        {/* summary body, reflecting the chosen level */}
        <div className="article-body">
          {level === 'bullets' ? (
            <ul>{paras.map((p, i) => <li key={i}>{p.replace(/^•\s*/, '')}</li>)}</ul>
          ) : (
            paras.map((p, i) => <p key={i}>{p}</p>)
          )}
        </div>

        <p className="field-sub">Tone applied: <strong>{toneLabel[profile.tone]}</strong></p>

        <div className="stack gap-8">
          <button className="btn btn-soft btn-block" onClick={onListen}><Headphones size={18} /> Listen as podcast</button>
          <button className="btn btn-ghost btn-block" onClick={onChat}><Chat size={18} /> Ask the AI about this</button>
        </div>
      </div>

      {why && (
        <InfoSheet title="Why you’re seeing this" onClose={() => setWhy(false)}>
          This story was chosen because it matches your interests and your Anxiety Profile. We strip out sensational
          wording, keep the core facts, and let you set the depth with this slider. Heavy topics are softened rather
          than hidden — and important local news is always kept.
        </InfoSheet>
      )}
    </div>
  )
}
