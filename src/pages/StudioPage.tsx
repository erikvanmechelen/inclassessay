import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { HandwritingUpload } from '../components/HandwritingUpload'
import { ThinkWriteTimer } from '../components/ThinkWriteTimer'
import { useSession } from '../context/SessionContext'
import { PromptBlock } from '../components/PromptBlock'
import { FEATURED_QUESTION, WEEKLY_QUESTIONS, questionForRoute } from '../data/catalog'
import { AGE_BANDS } from '../lib/ageBands'
import { submitEssay } from '../lib/backend'
import type { AgeBand } from '../types'

export function StudioPage() {
  const { questionId } = useParams()
  const { profile, openAuth, refresh } = useSession()
  const question = questionForRoute(questionId ?? '') ?? FEATURED_QUESTION
  const [ageBand, setAgeBand] = useState<AgeBand>(profile?.ageBand ?? '16+')
  const [outline, setOutline] = useState('')
  const [typedBody, setTypedBody] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [pledge, setPledge] = useState(false)
  const [handwriting, setHandwriting] = useState(ageBand === '6-10')
  const [message, setMessage] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const weeklyChoices = useMemo(() => WEEKLY_QUESTIONS, [])

  async function onSubmit() {
    if (!profile) {
      openAuth()
      return
    }
    setBusy(true)
    setMessage(null)
    try {
      await submitEssay({ question, ageBand, typedBody, outline, pledgeAccepted: pledge, files })
      await refresh()
      setMessage('Essay submitted. A human will read it. Free members may still compete for the weekly award.')
      setTypedBody('')
      setOutline('')
      setFiles([])
      setPledge(false)
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Could not submit the essay.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="page">
      <section className="card">
        <div className="kicker">Think-Then-Write Studio</div>
        <h1 className="serif" style={{ marginTop: 0 }}>
          {question.title ?? (question.weekNumber ? `Week ${question.weekNumber}` : 'Studio')}
        </h1>
        <PromptBlock question={question} />
        <div className="chips">
          {question.categories.map((item) => (
            <span className="chip" key={item}>
              {item}
            </span>
          ))}
          {question.kind === 'sample' && <span className="chip">Sample prompt</span>}
          {question.kind === 'bonus' && <span className="chip">Bonus question</span>}
        </div>
        <div className="pill-row" style={{ marginTop: '0.8rem' }}>
          {weeklyChoices.map((item) => (
            <Link key={item.id} className="chip" to={`/studio/week-${item.weekNumber}`}>
              Week {item.weekNumber}
            </Link>
          ))}
        </div>
      </section>

      <section className="card">
        <label className="field">
          Age band
          <select value={ageBand} onChange={(e) => setAgeBand(e.target.value as AgeBand)}>
            {AGE_BANDS.map((band) => (
              <option key={band.id} value={band.id}>
                {band.label}: {band.thinkLabel} → {band.writeLabel}
              </option>
            ))}
          </select>
        </label>
      </section>
      <ThinkWriteTimer ageBand={ageBand} />
      <section className="card">
        <div className="kicker">Outline pad</div>
        <textarea
          className="outline-pad"
          value={outline}
          onChange={(e) => setOutline(e.target.value)}
          placeholder="Think first. Ages 16+ use this pad during the 30-minute outline-thinking phase."
        />
      </section>
      <section className="card">
        <div className="pill-row" style={{ justifyContent: 'space-between' }}>
          <div>
            <div className="kicker">Typing editor</div>
            <h3 className="serif" style={{ margin: 0 }}>
              Write the essay
            </h3>
          </div>
          <button className="btn" type="button" onClick={() => setHandwriting((value) => !value)}>
            {handwriting ? 'Hide Handwriting Mode' : 'Handwriting Mode'}
          </button>
        </div>
        <textarea
          className="studio-editor"
          value={typedBody}
          onChange={(e) => setTypedBody(e.target.value)}
          placeholder="Type the essay here, or write by hand and upload the pages."
        />
      </section>
      {handwriting && <HandwritingUpload files={files} onChange={setFiles} />}
      <section className="card">
        <label>
          <input type="checkbox" checked={pledge} onChange={(e) => setPledge(e.target.checked)} /> I
          pledge that this essay was handwritten or typed by a human, by me.
        </label>
        <div className="pill-row" style={{ marginTop: '0.8rem' }}>
          <button className="btn primary" type="button" disabled={busy || !pledge} onClick={() => void onSubmit()}>
            Submit essay
          </button>
          {!profile && <span className="muted">Sign in to save the submission.</span>}
        </div>
        {message && <p>{message}</p>}
      </section>
    </main>
  )
}
