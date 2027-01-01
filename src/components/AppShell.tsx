import { NavLink, Outlet } from 'react-router-dom'
import { useSession } from '../context/SessionContext'
import { AuthModal } from './AuthModal'

export function AppShell() {
  const {
    profile,
    mode,
    openAuth,
    signOut,
    demoAdminDesk,
    demoPaidPreview,
    setDemoAdmin,
    setPaidPreview,
  } = useSession()

  const isAdmin = profile?.role === 'admin' || (mode === 'demo' && demoAdminDesk)

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <img className="brand-mark" src="/favicon.svg" alt="" />
          <div>
            <div className="brand-kicker">In Class Essay</div>
            <div className="brand-title">Think, then write</div>
          </div>
        </NavLink>
        <nav className="nav" aria-label="Primary">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/get-started">Get Started</NavLink>
          <NavLink to="/studio">Studio</NavLink>
          <NavLink to="/map">World Map</NavLink>
          <NavLink to="/archive">Archive</NavLink>
          <NavLink to="/membership">Membership</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          {isAdmin && <NavLink to="/admin">Admin Review</NavLink>}
        </nav>
        <div className="pill-row">
          {mode === 'demo' && (
            <>
              <button
                className={`pill ${!demoPaidPreview ? 'active' : ''}`}
                type="button"
                onClick={() => void setPaidPreview(false)}
              >
                Free Member
              </button>
              <button
                className={`pill ${demoPaidPreview ? 'active' : ''}`}
                type="button"
                onClick={() => void setPaidPreview(true)}
              >
                Paying Member
              </button>
              <button
                className={`pill ${demoAdminDesk ? 'active' : ''}`}
                type="button"
                onClick={() => void setDemoAdmin(!demoAdminDesk)}
              >
                Demo Admin
              </button>
            </>
          )}
          {profile ? (
            <>
              <span className="muted">{profile.thinkerHandle}</span>
              <button className="btn" type="button" onClick={() => void signOut()}>
                Sign out
              </button>
            </>
          ) : (
            <button className="btn dark" type="button" onClick={openAuth}>
              Sign In
            </button>
          )}
        </div>
      </header>
      {mode === 'demo' && (
        <div className="banner" role="status">
          Demo Mode (local browser storage — connect Supabase to enable cloud accounts)
        </div>
      )}
      <Outlet />
      <footer className="footer">
        Human-only practice. Weeks 1–10 use the posted weekly questions. Additional prompts and
        archive entries are labeled as samples.{' '}
        {mode === 'demo' ? 'Progress is stored in this browser.' : 'Progress is saved to your cloud account.'}
      </footer>
      <AuthModal />
    </div>
  )
}
