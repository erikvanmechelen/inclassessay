import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSession } from '../context/SessionContext'
import { AGE_BANDS } from '../lib/ageBands'
import { updateProfile } from '../lib/backend'
import type { AgeBand } from '../types'

export function ProfilePage() {
  const { profile, essays, feedback, unlocks, openAuth, refresh } = useSession()
  const [displayName, setDisplayName] = useState(profile?.displayName ?? '')
  const [handle, setHandle] = useState(profile?.thinkerHandle ?? '')
  const [ageBand, setAgeBand] = useState<AgeBand>(profile?.ageBand ?? '16+')
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!profile) return
    setDisplayName(profile.displayName)
    setHandle(profile.thinkerHandle)
    setAgeBand(profile.ageBand)
  }, [profile])

  if (!profile) {
    return (
      <main className="page">
        <section className="card">
          <h1 className="serif">Thinker profile</h1>
          <p>Sign in to keep essays completed, awards won, and repetition rhythm across devices.</p>
          <button className="btn primary" type="button" onClick={openAuth}>
            Sign In
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="page">
      <section className="card">
        <div className="kicker">Thinker profile</div>
        <h1 className="serif" style={{ marginTop: 0 }}>
          {profile.displayName}
        </h1>
        <div className="grid-3">
          <div className="q-card">
            <div className="kicker">Essays completed</div>
            <strong>{unlocks.essaysCompleted}</strong>
          </div>
          <div className="q-card">
            <div className="kicker">Awards won</div>
            <strong>{unlocks.awardsWon}</strong>
          </div>
          <div className="q-card">
            <div className="kicker">Repetition rhythm</div>
            <strong>{unlocks.rhythmWeeks} week{unlocks.rhythmWeeks === 1 ? '' : 's'}</strong>
          </div>
          {unlocks.onboardingBadge && (
            <div className="q-card">
              <div className="kicker">Onboarding badge</div>
              <strong>First Flight · First Spark</strong>
            </div>
          )}
        </div>
      </section>
      <section className="card">
        <h2 className="serif" style={{ marginTop: 0 }}>
          Desk details
        </h2>
        <div className="grid-2">
          <label className="field">
            Display name
            <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
          </label>
          <label className="field">
            Thinker handle
            <input value={handle} onChange={(e) => setHandle(e.target.value)} />
          </label>
          <label className="field">
            Age band
            <select value={ageBand} onChange={(e) => setAgeBand(e.target.value as AgeBand)}>
              {AGE_BANDS.map((band) => (
                <option key={band.id} value={band.id}>
                  {band.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button
          className="btn primary"
          type="button"
          style={{ marginTop: '0.8rem' }}
          onClick={() => {
            void updateProfile({ displayName, thinkerHandle: handle, ageBand })
              .then(() => refresh())
              .then(() => setMessage('Profile saved.'))
              .catch((err: unknown) => setMessage(err instanceof Error ? err.message : 'Could not save.'))
          }}
        >
          Save profile
        </button>
        {message && <p>{message}</p>}
        <p className="muted">
          Membership: {profile.isPaid ? 'Paying Member' : 'Free Member'}. Map:{' '}
          {unlocks.mapCharted ? 'charted' : 'waiting for the first essay'}.
        </p>
      </section>
      <section className="card">
        <h2 className="serif" style={{ marginTop: 0 }}>
          Your essays
        </h2>
        {essays.length === 0 && <p className="muted">No essays submitted yet.</p>}
        {essays.map((essay) => {
          const note = feedback.find((item) => item.essayId === essay.id)
          return (
            <article key={essay.id} className="q-card" style={{ marginBottom: '0.6rem' }}>
              <div className="kicker">
                {essay.questionId === 'get-started' || essay.weekNumber === 0
                  ? 'Get Started'
                  : essay.weekNumber
                    ? `Week ${essay.weekNumber}`
                    : 'Library'}{' '}
                · {essay.status}
                {essay.isWinner ? ' · Winner' : ''}
              </div>
              <strong>{essay.questionText}</strong>
              <p>{essay.typedBody || 'Handwritten submission'}</p>
              {essay.handwritten.length > 0 && (
                <p className="muted">{essay.handwritten.length} handwritten page(s) attached.</p>
              )}
              {note ? (
                <div>
                  {note.reviewComment && (
                    <p>
                      <strong>Review comment. </strong>
                      {note.reviewComment}
                    </p>
                  )}
                  {note.craftNotes && (
                    <p>
                      <strong>Craft notes. </strong>
                      {note.craftNotes}
                    </p>
                  )}
                  {note.reasoningNotes && (
                    <p>
                      <strong>Reasoning notes. </strong>
                      {note.reasoningNotes}
                    </p>
                  )}
                </div>
              ) : (
                <p className="muted">No human comments yet.</p>
              )}
            </article>
          )
        })}
        <Link to="/get-started">Get Started essay</Link>
        {' · '}
        <Link to="/studio/week-1">Write another essay</Link>
      </section>
    </main>
  )
}
