import { useEffect, useState } from 'react'
import type { Article } from './data'
import { briefingText } from './data'
import { type Profile, loadProfile, saveProfile } from './lib'
import { StatusBar, BottomNav, type Tab } from './ui'
import { Chat as ChatIcon } from './Icons'
import { Welcome } from './screens/Welcome'
import { Wizard } from './screens/Wizard'
import { Feed } from './screens/Feed'
import { ArticleDetail } from './screens/ArticleDetail'
import { FilterPanel } from './screens/FilterPanel'
import { ChatScreen } from './screens/ChatScreen'
import { Player } from './screens/Player'

type View = 'welcome' | 'setup' | 'feed' | 'article' | 'chat' | 'player' | 'recalibrate'
interface PlayerSource { title: string; subtitle: string; text: string }

export default function App() {
  const [profile, setProfileState] = useState<Profile>(() => loadProfile())
  const [view, setView] = useState<View>(() => (profile.onboarded ? 'feed' : 'welcome'))
  const [tab, setTab] = useState<Tab>('home')
  const [filterOpen, setFilterOpen] = useState(false)
  const [activeArticle, setActiveArticle] = useState<Article | null>(null)
  const [chatArticle, setChatArticle] = useState<Article | null>(null)
  const [player, setPlayer] = useState<PlayerSource | null>(null)

  // Persist the Anxiety Profile to localStorage ("stored only on your device").
  const updateProfile = (p: Profile) => { setProfileState(p); saveProfile(p) }

  // Keep the document background in sync (nice on mobile).
  useEffect(() => { document.title = 'Mindful News Navigator' }, [])

  const goFeed = () => { setView('feed'); setActiveArticle(null) }

  const playBriefing = () => {
    setPlayer({
      title: 'Your Daily Briefing',
      subtitle: `A ${profile.briefingMinutes}-min calm summary`,
      text: briefingText(),
    })
    setView('player')
  }

  const playArticle = (a: Article) => {
    setPlayer({
      title: a.headline,
      subtitle: `${a.readTime} · calm narration`,
      text: a.summaries[profile.detail].join(' ').replace(/•\s*/g, ''),
    })
    setView('player')
  }

  const openChat = (a: Article | null) => { setChatArticle(a); setView('chat') }

  const onNav = (t: Tab) => {
    setTab(t)
    if (t === 'home' || t === 'interests') goFeed()
    else if (t === 'listen') playBriefing()
    else if (t === 'chat') openChat(null)
    else if (t === 'profile') { goFeed(); setFilterOpen(true) }
  }

  const showNav = view === 'feed'

  return (
    <div className="stage">
      <div className="phone">
        <StatusBar />

        {view === 'welcome' && (
          <Welcome onStart={() => setView('setup')} onLogin={goFeed} />
        )}

        {view === 'setup' && (
          <Wizard mode="setup" profile={profile}
            onDone={(p) => { updateProfile(p); goFeed() }}
            onCancel={() => setView('welcome')} />
        )}

        {view === 'recalibrate' && (
          <Wizard mode="recalibrate" profile={profile}
            onDone={(p) => { updateProfile(p); goFeed() }}
            onCancel={goFeed} />
        )}

        {view === 'feed' && (
          <Feed
            profile={profile}
            onOpenArticle={(a) => { setActiveArticle(a); setView('article') }}
            onOpenFilter={() => setFilterOpen(true)}
            onListenBriefing={playBriefing}
            onListenArticle={playArticle}
            onChatArticle={openChat}
            onRecalibrate={() => setView('recalibrate')}
            onMenu={() => setFilterOpen(true)}
          />
        )}

        {view === 'article' && activeArticle && (
          <ArticleDetail
            article={activeArticle} profile={profile}
            onBack={goFeed}
            onListen={() => playArticle(activeArticle)}
            onChat={() => openChat(activeArticle)}
          />
        )}

        {view === 'chat' && (
          <ChatScreen article={chatArticle} onClose={goFeed} />
        )}

        {view === 'player' && player && (
          <Player title={player.title} subtitle={player.subtitle} text={player.text}
            onBack={goFeed} />
        )}

        {/* floating chat button (feed only) */}
        {showNav && (
          <button className="fab" aria-label="Open AI assistant" onClick={() => openChat(null)}>
            <ChatIcon size={24} />
          </button>
        )}

        {/* filter / anxiety-profile bottom sheet */}
        {filterOpen && (
          <FilterPanel
            profile={profile}
            onApply={(p) => { updateProfile(p); setFilterOpen(false) }}
            onClose={() => setFilterOpen(false)}
            onRecalibrate={() => { setFilterOpen(false); setView('recalibrate') }}
          />
        )}

        {showNav && <BottomNav active={tab} onSelect={onNav} />}
      </div>
    </div>
  )
}
