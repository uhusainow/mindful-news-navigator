import { useState, useRef, useEffect } from 'react'
import type { Article } from '../data'
import { fakeAnswer, suggestedQuestions } from '../lib'
import { Bot, Close, Send } from '../Icons'

interface Msg { from: 'user' | 'ai'; text: string; ts: string }

function now(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

// AI chat assistant — replies come from canned data via keyword match (lib.fakeAnswer).
// No model is called. `article` is the story this chat is about (optional context).
export function ChatScreen({ article, onClose }: { article: Article | null; onClose: () => void }) {
  const seed: Msg[] = article
    ? [{ from: 'ai', text: `Ask me anything about “${article.headline}”. I’ll keep it calm and clear.`, ts: now() }]
    : [{ from: 'ai', text: 'Hi! Ask me anything about today’s news and I’ll explain it calmly.', ts: now() }]

  const [msgs, setMsgs] = useState<Msg[]>(seed)
  const [text, setText] = useState('')
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs])

  const ask = (q: string) => {
    const question = q.trim()
    if (!question) return
    const reply = article
      ? fakeAnswer(article, question)
      : 'For a specific answer, open a story and tap “Ask the AI about this” — I’ll explain that piece calmly.'
    setMsgs((m) => [
      ...m,
      { from: 'user', text: question, ts: now() },
      { from: 'ai', text: reply, ts: now() },
    ])
    setText('')
  }

  const suggestions = article ? suggestedQuestions(article) : []

  return (
    <div className="chat-screen">
      <div className="chat-head">
        <span className="bot"><Bot size={20} /></span>
        <div className="stack" style={{ flex: 1 }}>
          <span className="field-label">AI Assistant</span>
          <span className="field-sub">Ask anything about the news</span>
        </div>
        <button className="icon-btn" aria-label="Close" onClick={onClose}><Close /></button>
      </div>

      {article && <div className="chat-context">About: {article.headline}</div>}

      <div className="chat-body" ref={bodyRef}>
        {msgs.map((m, i) => (
          <div key={i} className={'bubble ' + m.from}>
            {m.text}
            <span className="ts">{m.ts}</span>
          </div>
        ))}
      </div>

      {suggestions.length > 0 && msgs.length <= 1 && (
        <div className="suggest">
          {suggestions.map((s) => <button key={s} onClick={() => ask(s)}>{s}</button>)}
        </div>
      )}

      <div className="chat-input">
        <input
          value={text} placeholder="Ask a follow-up…"
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') ask(text) }}
        />
        <button className="send" aria-label="Send" onClick={() => ask(text)}><Send size={18} /></button>
      </div>
    </div>
  )
}
