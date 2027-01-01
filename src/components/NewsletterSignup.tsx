import { useState, type FormEvent } from 'react'
import { useSession } from '../context/SessionContext'
import { subscribeNewsletter } from '../lib/backend'

export function NewsletterSignup() {
  const { profile } = useSession()
  const [memberEmail, setMemberEmail] = useState(profile?.email ?? '')
  const [guestEmail, setGuestEmail] = useState('')
  const [guestName, setGuestName] = useState('')
  const [memberMessage, setMemberMessage] = useState<string | null>(null)
  const [guestMessage, setGuestMessage] = useState<string | null>(null)

  async function onMember(event: FormEvent) {
    event.preventDefault()
    try {
      await subscribeNewsletter({
        email: memberEmail || profile?.email || '',
        name: profile?.displayName,
        segment: 'member',
      })
      setMemberMessage('You are on the member list for weekly winners and upcoming prompts.')
    } catch (err) {
      setMemberMessage(err instanceof Error ? err.message : 'Could not save the member signup.')
    }
  }

  async function onGuest(event: FormEvent) {
    event.preventDefault()
    try {
      await subscribeNewsletter({
        email: guestEmail,
        name: guestName,
        segment: 'non_member',
      })
      setGuestMessage('Thank you. We will send award winners and upcoming essay prompts.')
      setGuestEmail('')
      setGuestName('')
    } catch (err) {
      setGuestMessage(err instanceof Error ? err.message : 'Could not save the visitor signup.')
    }
  }

  return (
    <section className="card">
      <div className="kicker">Newsletter</div>
      <h2 className="serif" style={{ marginTop: 0 }}>
        Award winners and upcoming prompts
      </h2>
      <div className="grid-2">
        <form className="q-card" onSubmit={(event) => void onMember(event)}>
          <strong>Members</strong>
          <p className="muted">
            Logged-in thinkers can opt in to weekly award winner announcements and upcoming essay
            prompts.
          </p>
          <label className="field">
            Email
            <input
              type="email"
              value={memberEmail || profile?.email || ''}
              onChange={(e) => setMemberEmail(e.target.value)}
              required
              disabled={!profile}
            />
          </label>
          <button className="btn primary" type="submit" disabled={!profile} style={{ marginTop: '0.7rem' }}>
            {profile ? 'Join the member list' : 'Sign in to opt in'}
          </button>
          {memberMessage && <p>{memberMessage}</p>}
        </form>
        <form className="q-card" onSubmit={(event) => void onGuest(event)}>
          <strong>Non-Members</strong>
          <p className="muted">
            Visitors who are not members yet can still receive newsletter updates on award winners
            and upcoming essay prompts.
          </p>
          <label className="field">
            Email
            <input type="email" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} required />
          </label>
          <label className="field">
            Name (optional)
            <input value={guestName} onChange={(e) => setGuestName(e.target.value)} />
          </label>
          <button className="btn" type="submit" style={{ marginTop: '0.7rem' }}>
            Sign up for updates
          </button>
          {guestMessage && <p>{guestMessage}</p>}
        </form>
      </div>
    </section>
  )
}
