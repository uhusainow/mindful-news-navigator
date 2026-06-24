import { useState } from 'react'
import { TRIGGER_TOPICS } from '../data'
import { type Profile, type Tone, toneLabel } from '../lib'
import { StepSlider } from '../ui'
import { Close, Shield, Sparkle } from '../Icons'

const TONES: Tone[] = ['positive', 'neutral', 'serious']
const BRIEF = [5, 15, 30]

// Bottom-sheet editor for the Anxiety Profile (mirrors mockup panel 3A).
// Edits a draft and commits on "Apply"; offers the gentle wizard as an alternative.
export function FilterPanel({
  profile, onApply, onClose, onRecalibrate,
}: {
  profile: Profile
  onApply: (p: Profile) => void
  onClose: () => void
  onRecalibrate: () => void
}) {
  const [draft, setDraft] = useState<Profile>({ ...profile })
  const set = (patch: Partial<Profile>) => setDraft((d) => ({ ...d, ...patch }))
  const addTopic = (t: string) => set({ mutedTopics: [...draft.mutedTopics, t] })
  const removeTopic = (t: string) => set({ mutedTopics: draft.mutedTopics.filter((x) => x !== t) })
  const available = TRIGGER_TOPICS.filter((t) => !draft.mutedTopics.includes(t))

  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grab" />
        <div className="row" style={{ padding: '4px 18px 8px' }}>
          <h2 className="section-title">Anxiety Profile</h2>
          <button className="icon-btn" aria-label="Close" onClick={onClose}><Close /></button>
        </div>

        <div className="sheet-body stack gap-16">
          <p className="lead" style={{ marginTop: -4 }}>We’ll filter and tone down topics that may overwhelm you.</p>

          {/* muted trigger topics */}
          <div className="stack gap-8">
            <span className="field-label">Softened topics</span>
            <div className="chip-row">
              {draft.mutedTopics.length === 0 && <span className="field-sub">None yet — tap below to add.</span>}
              {draft.mutedTopics.map((t) => (
                <button key={t} className="chip selected" onClick={() => removeTopic(t)}>
                  {t} <span className="x">✕</span>
                </button>
              ))}
            </div>
            {available.length > 0 && (
              <>
                <span className="field-sub mt-8">Add a topic</span>
                <div className="chip-row">
                  {available.map((t) => (
                    <button key={t} className="chip chip-add" onClick={() => addTopic(t)}>+ {t}</button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="divider" />

          {/* tone */}
          <div className="stack gap-8">
            <div className="row">
              <span className="field-label">News tone preference</span>
              <span className="field-sub">{toneLabel[draft.tone]}</span>
            </div>
            <StepSlider ariaLabel="News tone" options={['More positive', 'Neutral', 'More serious']}
              value={TONES.indexOf(draft.tone)} onChange={(i) => set({ tone: TONES[i] })} />
          </div>

          {/* briefing length */}
          <div className="stack gap-8">
            <span className="field-label">Max daily briefing time</span>
            <StepSlider ariaLabel="Briefing length" options={['5 min', '15 min', '30 min']}
              value={BRIEF.indexOf(draft.briefingMinutes)} onChange={(i) => set({ briefingMinutes: BRIEF[i] })} />
          </div>

          {/* privacy */}
          <div className="privacy">
            <span style={{ color: 'var(--primary-dark)' }}><Shield size={20} /></span>
            <span>Your data stays private. This profile is stored only on your device.</span>
          </div>

          {/* gentle alternative */}
          <button className="btn btn-ghost btn-block" onClick={onRecalibrate}>
            <Sparkle size={18} /> Re-calibrate with help instead
          </button>

          <button className="btn btn-primary btn-block" onClick={() => onApply({ ...draft })}>Apply changes</button>
        </div>
      </div>
    </div>
  )
}
