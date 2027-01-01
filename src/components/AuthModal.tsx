import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { sendMagicLink, signIn, signUp } from '../lib/backend'
import { AGE_BANDS } from '../lib/ageBands'
import { useSession } from '../context/SessionContext'
import type { AgeBand } from '../types'

export function AuthModal() {
  const { authOpen, closeAuth, refresh, mode } = useSession()
  const navigate = useNavigate()
  const [tab, setTab] = useState<'in' | 'up'>('in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [thinkerHandle, setThinkerHandle] = useState('')
  const [ageBand, setAgeBand] = useState<AgeBand>('16+')
  const [message, setMessage] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  if (!authOpen) return null

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setMessage(null)
    try {
      if (tab === 'in') await signIn(email, password)
      else await signUp({ email, password, displayName, thinkerHandle, ageBand })
      await refresh()
      closeAuth()
      if (tab === 'up') navigate('/get-started')
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Could not sign in.')
    } finally {
      setBusy(false)
    }
  }

  async function onMagic() {
    setBusy(true)
    setMessage(null)
    try {
      await sendMagicLink(email)
      setMessage('Check your email for the magic link.')
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Could not send a magic link.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <div className="card modal">
        <div className="pill-row" style={{ justifyContent: 'space-between' }}>
          <h2 id="auth-title" className="serif" style={{ margin: 0 }}>
            {tab === 'in' ? 'Sign in' : 'Create a thinker account'}
          </h2>
          <button className="btn ghost" type="button" onClick={closeAuth}>
            Close
          </button>
        </div>
        <p className="muted">
          {mode === 'demo'
            ? 'Demo Mode stores this account in the browser. Connect Supabase for cloud login across devices.'
            : 'Use email and password, or request a magic link.'}
        </p>
        <div className="pill-row">
          <button className={`pill ${tab === 'in' ? 'active' : ''}`} type="button" onClick={() => setTab('in')}>
            Sign In
          </button>
          <button className={`pill ${tab === 'up' ? 'active' : ''}`} type="button" onClick={() => setTab('up')}>
            Sign Up
          </button>
        </div>
        <form onSubmit={onSubmit} className="grid-2" style={{ marginTop: '0.8rem' }}>
          {tab === 'up' && (
            <>
              <label className="field">
                Display name
                <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} required />
              </label>
              <label className="field">
                Thinker handle
                <input value={thinkerHandle} onChange={(e) => setThinkerHandle(e.target.value)} required />
              </label>
              <label className="field" style={{ gridColumn: '1 / -1' }}>
                Age band
                <select value={ageBand} onChange={(e) => setAgeBand(e.target.value as AgeBand)}>
                  {AGE_BANDS.map((band) => (
                    <option key={band.id} value={band.id}>
                      {band.label}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}
          <label className="field" style={{ gridColumn: '1 / -1' }}>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label className="field" style={{ gridColumn: '1 / -1' }}>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </label>
          <button className="btn primary" type="submit" disabled={busy}>
            {tab === 'in' ? 'Sign In' : 'Sign Up'}
          </button>
          <button className="btn" type="button" onClick={() => void onMagic()} disabled={busy || !email}>
            Send magic link
          </button>
        </form>
        {mode === 'demo' && (
          <p className="muted" style={{ marginTop: '0.8rem' }}>
            Create an account to save essays in this browser. Use the Demo Admin switch to open the review desk.
          </p>
        )}
        {message && <p>{message}</p>}
      </div>
    </div>
  )
}
