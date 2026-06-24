import { useState } from 'react'
import { TRIGGER_TOPICS } from '../data'
import { type Profile, type Tone, toneLabel } from '../lib'
import { StepSlider, Toggle } from '../ui'
import { Shield } from '../Icons'

const TONES: Tone[] = ['positive', 'neutral', 'serious']
const BRIEF = [5, 15, 30]

// A calm, one-question-at-a-time flow. Used for first-run onboarding
// ("setup") and for the gentle "re-calibration wizard" (from the spec).
export function Wizard({
  mode, profile, onDone, onCancel,
}: {
  mode: 'setup' | 'recalibrate'
  profile: Profile
  onDone: (p: Profile) => void
  onCancel: () => void
}) {
  const [draft, setDraft] = useState<Profile>({ ...profile })
  const [step, setStep] = useState(0)
  const [feeling, setFeeling] = useState<string | null>(null)
  const STEPS = 6

  const set = (patch: Partial<Profile>) => setDraft((d) => ({ ...d, ...patch }))
  const toggleTopic = (t: string) =>
    set({ mutedTopics: draft.mutedTopics.includes(t)
      ? draft.mutedTopics.filter((x) => x !== t)
      : [...draft.mutedTopics, t] })

  const next = () => (step < STEPS - 1 ? setStep(step + 1) : onDone({ ...draft, onboarded: true }))
  const back = () => (step > 0 ? setStep(step - 1) : onCancel())

  return (
    <div className="wizard">
      <div className="wizard-top">
        <div className="row">
          <button className="link" onClick={onCancel} style={{ textDecoration: 'none' }}>Cancel</button>
          <div className="dots">
            {Array.from({ length: STEPS }).map((_, i) => <i key={i} className={i <= step ? 'on' : ''} />)}
          </div>
        </div>
      </div>

      <div className="wizard-body">
        {step === 0 && (
          mode === 'setup' ? (
            <>
              <div className="wizard-q">Let’s set up your calm feed.</div>
              <p className="lead">A few quick questions help us filter out what overwhelms you. You can change all of
                this anytime — nothing here is permanent.</p>
            </>
          ) : (
            <>
              <div className="wizard-q">How are you feeling about the news today?</div>
              <p className="lead">There’s no wrong answer — it just helps us tune things gently.</p>
              <div className="stack gap-8 mt-16">
                {['Calmer than usual', 'About the same', 'A bit more anxious'].map((f) => (
                  <button key={f} className={'opt' + (feeling === f ? ' selected' : '')} onClick={() => setFeeling(f)}>
                    {f}
                  </button>
                ))}
              </div>
            </>
          )
        )}

        {step === 1 && (
          <>
            <div className="wizard-q">Which topics tend to overwhelm you?</div>
            <p className="lead">We’ll soften or set these aside. Tap any that feel heavy right now.</p>
            <div className="chip-row mt-16">
              {TRIGGER_TOPICS.map((t) => (
                <button key={t} className={'chip' + (draft.mutedTopics.includes(t) ? ' selected' : '')} onClick={() => toggleTopic(t)}>
                  {t}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="wizard-q">How would you like the news to feel?</div>
            <p className="lead">This sets the overall tone of your summaries.</p>
            <div className="mt-24">
              <StepSlider ariaLabel="News tone" options={['Positive', 'Neutral', 'Serious']}
                value={TONES.indexOf(draft.tone)} onChange={(i) => set({ tone: TONES[i] })} />
              <p className="field-sub mt-16">Currently: <strong>{toneLabel[draft.tone]}</strong></p>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="wizard-q">How long should your daily briefing be?</div>
            <p className="lead">A short, calm catch-up — as long or brief as you like.</p>
            <div className="mt-24">
              <StepSlider ariaLabel="Briefing length" options={['5 min', '15 min', '30 min']}
                value={BRIEF.indexOf(draft.briefingMinutes)} onChange={(i) => set({ briefingMinutes: BRIEF[i] })} />
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <div className="wizard-q">One important thing.</div>
            <p className="lead">Even when a topic feels heavy, some local & safety news really matters — like a
              transit strike in Vienna. Want us to always keep those, so you’re never caught out?</p>
            <div className="card mt-16 row">
              <span className="stack gap-6">
                <span className="field-label">Always keep important local & safety news</span>
                <span className="field-sub">Recommended — prevents an empty, disconnected feed.</span>
              </span>
              <Toggle on={draft.keepImportantLocal} onChange={(v) => set({ keepImportantLocal: v })}
                label="Keep important local news" />
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <div className="wizard-q">You’re all set.</div>
            <p className="lead">Here’s your calm feed setup:</p>
            <div className="card mt-16 stack gap-12">
              <Review label="Softened topics" value={draft.mutedTopics.length ? draft.mutedTopics.join(', ') : 'None yet'} />
              <Review label="Tone" value={toneLabel[draft.tone]} />
              <Review label="Daily briefing" value={`${draft.briefingMinutes} min`} />
              <Review label="Keep important local news" value={draft.keepImportantLocal ? 'Yes' : 'No'} />
            </div>
            <div className="privacy mt-16">
              <span style={{ color: 'var(--primary-dark)' }}><Shield size={20} /></span>
              <span>Your Anxiety Profile is stored only on your device — never on a server.</span>
            </div>
          </>
        )}
      </div>

      <div className="wizard-foot">
        <button className="btn btn-soft" onClick={back} style={{ flex: '0 0 auto' }}>
          {step === 0 ? 'Cancel' : 'Back'}
        </button>
        <button className="btn btn-primary" onClick={next} style={{ flex: 1 }}>
          {step < STEPS - 1 ? 'Continue' : mode === 'setup' ? 'Create my feed' : 'Update my feed'}
        </button>
      </div>
    </div>
  )
}

function Review({ label, value }: { label: string; value: string }) {
  return (
    <div className="row" style={{ alignItems: 'flex-start' }}>
      <span className="field-sub">{label}</span>
      <span className="field-label" style={{ textAlign: 'right', maxWidth: '60%' }}>{value}</span>
    </div>
  )
}
