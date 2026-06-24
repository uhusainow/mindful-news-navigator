// ============================================================
// App logic — profile persistence (localStorage), rule-based feed
// filtering, and the wizard-of-oz chat matcher. No AI, no network.
// ============================================================
import { ARTICLES, type Article, type DetailLevel } from './data'

export type Tone = 'positive' | 'neutral' | 'serious'

export interface Profile {
  mutedTopics: string[]
  tone: Tone
  briefingMinutes: number    // 5 | 15 | 30
  detail: DetailLevel
  keepImportantLocal: boolean
  onboarded: boolean
}

export const DEFAULT_PROFILE: Profile = {
  mutedTopics: [],
  tone: 'neutral',
  briefingMinutes: 15,
  detail: 'balanced',
  keepImportantLocal: true,
  onboarded: false,
}

const KEY = 'mnn.profile.v1'

export function loadProfile(): Profile {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...DEFAULT_PROFILE, ...JSON.parse(raw) }
  } catch {
    /* ignore — falls back to default; honours "stored only on your device" */
  }
  return { ...DEFAULT_PROFILE }
}

export function saveProfile(p: Profile): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(p))
  } catch {
    /* storage unavailable — prototype still works in-memory */
  }
}

export const toneLabel: Record<Tone, string> = {
  positive: 'More positive',
  neutral: 'Calm & neutral',
  serious: 'More serious',
}

// Does an article match any of the user's muted trigger topics?
function isMuted(article: Article, muted: string[]): boolean {
  return article.topics.some((t) => muted.includes(t))
}

export interface FeedResult {
  visible: Article[]
  hiddenCount: number
  keptImportant: Article[]   // heavy+important stories surfaced despite muting
  aggressive: boolean        // should we show the filtering-indicator banner?
}

// Rule-based filtering over the local pool — plain logic, no model.
export function buildFeed(profile: Profile): FeedResult {
  const muted = profile.mutedTopics
  const visible: Article[] = []
  const keptImportant: Article[] = []
  let hiddenCount = 0

  for (const a of ARTICLES) {
    const muteHit = isMuted(a, muted)
    if (!muteHit) {
      visible.push(a)
      continue
    }
    // Muted topic. Keep it only if it's important local/safety news and the
    // user opted to never miss those (the anti-over-filtering safeguard).
    if (a.important && profile.keepImportantLocal) {
      visible.push(a)
      keptImportant.push(a)
    } else {
      hiddenCount++
    }
  }

  // Banner appears when filtering is heavy: 3+ muted topics, or the feed has
  // been thinned a lot. This is the "filtering indicator" from the spec.
  const aggressive = muted.length >= 3 || hiddenCount >= 3 || visible.length <= 3

  return { visible, hiddenCount, keptImportant, aggressive }
}

// Wizard-of-oz "AI" reply: pick the best canned answer for this article by a
// simple keyword overlap with the stored questions. Falls back to a generic,
// calm reply. No model is ever called.
export function fakeAnswer(article: Article, question: string): string {
  const q = question.toLowerCase()
  let best: { score: number; a: string } | null = null

  for (const pair of article.chat) {
    const words = pair.q.toLowerCase().split(/\s+/).filter((w) => w.length > 2)
    let score = 0
    for (const w of words) if (q.includes(w)) score++
    if (!best || score > best.score) best = { score, a: pair.a }
  }

  if (best && best.score > 0) return best.a

  // Generic fallback pointing back to the calm summary.
  return `Good question. The short version: ${article.summaries.short[0]} If you’d like, open “Learn more” for a fuller, still-calm explanation.`
}

// Suggested starter questions shown under the chat input.
export function suggestedQuestions(article: Article): string[] {
  return article.chat.slice(0, 3).map((c) => capitalize(c.q) + '?')
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
