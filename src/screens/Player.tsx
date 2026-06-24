import { useEffect, useState } from 'react'
import { Back, Play, Pause, SkipBack, SkipFwd, Headphones } from '../Icons'

// Plays the briefing or an article summary aloud using the browser's built-in
// speechSynthesis (a native Web API — NOT an AI service, no network call).
// If speech is unavailable, the player UI still works as a visual stand-in.
export function Player({
  title, subtitle, text, onBack,
}: { title: string; subtitle: string; text: string; onBack: () => void }) {
  const [playing, setPlaying] = useState(false)
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(() => {
    // Stop any speech when leaving the player.
    return () => { if (canSpeak) window.speechSynthesis.cancel() }
  }, [canSpeak])

  const toggle = () => {
    if (!canSpeak) { setPlaying((p) => !p); return }
    if (playing) {
      window.speechSynthesis.cancel()
      setPlaying(false)
    } else {
      const u = new SpeechSynthesisUtterance(text)
      u.rate = 0.98
      u.pitch = 1
      u.onend = () => setPlaying(false)
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(u)
      setPlaying(true)
    }
  }

  return (
    <div className="screen">
      <div className="back-head">
        <button className="icon-btn" aria-label="Back" onClick={onBack}><Back /></button>
        <span className="field-label" style={{ marginLeft: 4 }}>Now playing</span>
      </div>

      <div className="player">
        <div className="art"><Headphones size={64} /></div>
        <div className="ptitle">{title}</div>
        <div className="now">{subtitle}</div>

        <div className="progress"><div /></div>
        <div className="ptimes"><span>{playing ? 'playing…' : '0:00'}</span><span>{subtitle.match(/\d+ min/)?.[0] ?? ''}</span></div>

        <div className="pcontrols">
          <button className="skip" aria-label="Back 15s"><SkipBack size={26} /></button>
          <button className="play" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}>
            {playing ? <Pause size={28} /> : <Play size={28} />}
          </button>
          <button className="skip" aria-label="Forward 15s"><SkipFwd size={26} /></button>
        </div>

        <p className="field-sub mt-24" style={{ textAlign: 'center' }}>
          {canSpeak
            ? 'Calm AI-generated narration (read aloud by your device).'
            : 'Audio preview — narration plays on supported devices.'}
        </p>
      </div>
    </div>
  )
}
