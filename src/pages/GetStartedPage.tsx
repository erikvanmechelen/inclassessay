import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FriendlyTimer } from '../components/FriendlyTimer'
import { HandwritingUpload } from '../components/HandwritingUpload'
import { useSession } from '../context/SessionContext'
import { GET_STARTED_QUESTION } from '../data/catalog'
import { submitEssay } from '../lib/backend'

export function GetStartedPage() {
  const { profile, openAuth, refresh, unlocks } = useSession()
  const [typedBody, setTypedBody] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [pledge, setPledge] = useState(false)
  const [handwriting, setHandwriting] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [done, setDone] = useState(unlocks.onboardingBadge)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (unlocks.onboardingBadge) setDone(true)
  }, [unlocks.onboardingBadge])

  async function onSubmit() {
    if (!profile) {
      openAuth()
      return
    }
    setBusy(true)
    setMessage(null)
    try {
      await submitEssay({
        question: GET_STARTED_QUESTION,
        ageBand: profile.ageBand,
        typedBody,
        outline: '',
        pledgeAccepted: pledge,
        files,
      })
      await refresh()
      setDone(true)
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Could not submit the Get Started essay.')
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <main className="page">
        <section className="card">
          <div className="kicker">First Spark</div>
          <h1 className="serif" style={{ marginTop: 0 }}>
            First Flight badge earned
          </h1>
          <p>
            You finished the Get Started essay. That first comparison is now part of your essays
            completed count, and a human can read it from the Admin Review Desk.
          </p>
          <div className="pill-row">
            <Link className="btn primary" to="/map">
              Explore the World Map
            </Link>
            <Link className="btn" to="/studio/week-1">
              Try Week 1
            </Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="page">
      <section className="card">
        <div className="kicker">Get Started · about 5 minutes</div>
        <h1 className="serif" style={{ marginTop: 0 }}>
          A first essay, then a little momentum
        </h1>
        <p>{GET_STARTED_QUESTION.prompt}</p>
        <p className="muted">
          Type in the editor, or write by hand and upload a photo. The timer is a friendly guide.
        </p>
      </section>
      <FriendlyTimer />
      <section className="card">
        <div className="pill-row" style={{ justifyContent: 'space-between' }}>
          <div>
            <div className="kicker">Typing editor</div>
            <h3 className="serif" style={{ margin: 0 }}>
              Write the comparison
            </h3>
          </div>
          <button className="btn" type="button" onClick={() => setHandwriting((value) => !value)}>
            {handwriting ? 'Hide handwriting upload' : 'Upload a handwritten photo'}
          </button>
        </div>
        <textarea
          className="studio-editor"
          value={typedBody}
          onChange={(e) => setTypedBody(e.target.value)}
          placeholder="Describe the successful goal, the less successful goal, and how thought, imagination, planning, and implementation differed."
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
            Submit Get Started essay
          </button>
          {!profile && <span className="muted">Sign in to save this first essay and earn the badge.</span>}
        </div>
        {message && <p>{message}</p>}
      </section>
    </main>
  )
}
