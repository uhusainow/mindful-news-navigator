import type { Article } from '../data'
import { type Profile, buildFeed } from '../lib'
import { CategoryTag } from '../ui'
import { Menu, Filter, Headphones, Bookmark, Chat, Play, Info } from '../Icons'

export function Feed({
  profile, onOpenArticle, onOpenFilter, onListenBriefing, onListenArticle, onChatArticle, onRecalibrate, onMenu,
}: {
  profile: Profile
  onOpenArticle: (a: Article) => void
  onOpenFilter: () => void
  onListenBriefing: () => void
  onListenArticle: (a: Article) => void
  onChatArticle: (a: Article) => void
  onRecalibrate: () => void
  onMenu: () => void
}) {
  const feed = buildFeed(profile)

  return (
    <div className="screen">
      {/* top bar */}
      <div className="topbar">
        <button className="icon-btn" aria-label="Menu" onClick={onMenu}><Menu /></button>
        <span className="title">Today ▾</span>
        <button className="avatar" aria-label="Profile" onClick={onOpenFilter}>O</button>
      </div>

      <div className="screen-pad stack gap-16">
        {/* filtering indicator banner */}
        {feed.aggressive && (
          <div className="banner">
            <span style={{ marginTop: 1 }}><Info size={18} /></span>
            <span>Your filters are set high — you may be missing some important news.</span>
            <button onClick={onRecalibrate}>Re-calibrate</button>
          </div>
        )}

        {/* daily briefing */}
        <div className="briefing">
          <span className="hp"><Headphones size={30} /></span>
          <div className="stack gap-6" style={{ flex: 1 }}>
            <span className="field-label">Daily Briefing</span>
            <span className="field-sub">Your {profile.briefingMinutes}-min summary is ready — read or listen.</span>
            <button className="btn btn-primary mt-8" style={{ alignSelf: 'flex-start', padding: '10px 16px' }} onClick={onListenBriefing}>
              <Play size={16} /> Play briefing
            </button>
          </div>
        </div>

        {/* section header */}
        <div className="row">
          <h2 className="section-title">Top stories for you</h2>
          <button className="chip" onClick={onOpenFilter}><Filter size={16} /> Filter</button>
        </div>

        {/* kept-important note */}
        {feed.keptImportant.length > 0 && (
          <p className="field-sub" style={{ marginTop: -6 }}>
            ✓ Kept {feed.keptImportant.length} important local update{feed.keptImportant.length > 1 ? 's' : ''} you asked not to miss.
          </p>
        )}

        {/* cards */}
        {feed.visible.length === 0 ? (
          <div className="empty">Your feed is empty right now because most topics are muted.<br />Try re-calibrating to bring back a calm balance.</div>
        ) : (
          feed.visible.map((a) => (
            <NewsCard key={a.id} article={a}
              onOpen={() => onOpenArticle(a)} onListen={() => onListenArticle(a)} onChat={() => onChatArticle(a)} />
          ))
        )}
      </div>
    </div>
  )
}

function NewsCard({
  article, onOpen, onListen, onChat,
}: {
  article: Article
  onOpen: () => void
  onListen: () => void
  onChat: () => void
}) {
  // Card shows the "short" blurb regardless of detail level (detail is applied on the article page).
  const blurb = article.summaries.short[0]
  return (
    <div className="card news-card">
      <div className="row">
        <CategoryTag category={article.category} />
        <span className="read-time">{article.readTime} read</span>
      </div>
      <button className="headline" style={{ background: 'none', border: 'none', textAlign: 'left', padding: 0, color: 'inherit' }} onClick={onOpen}>
        {article.headline}
      </button>
      <p className="summary">{blurb}</p>
      <div className="actions">
        <button className="icon-btn" aria-label="Save"><Bookmark size={20} /></button>
        <button className="icon-btn" aria-label="Listen" onClick={onListen}><Headphones size={20} /></button>
        <button className="icon-btn" aria-label="Ask the AI" onClick={onChat}><Chat size={20} /></button>
        <span className="spacer" />
        <button className="link" style={{ textDecoration: 'none' }} onClick={onOpen}>Learn more →</button>
      </div>
    </div>
  )
}
