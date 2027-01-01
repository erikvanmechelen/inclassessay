import { Link } from 'react-router-dom'
import { useSession } from '../context/SessionContext'

export function TinkerPage() {
  const { profile, essays, feedback, unlocks, openAuth } = useSession()

  if (!profile) {
    return (
      <main className="page">
        <section className="card">
          <h1 className="serif">Tinker Repair Shop</h1>
          <p>Sign in to see whether human feedback is open for your desk.</p>
          <button className="btn primary" type="button" onClick={openAuth}>
            Sign In
          </button>
        </section>
      </main>
    )
  }

  if (!unlocks.tinkerOpen) {
    return (
      <main className="page">
        <section className="card">
          <div className="kicker">Paying members</div>
          <h1 className="serif" style={{ marginTop: 0 }}>
            Tinker Repair Shop
          </h1>
          <p>
            Human feedback is reserved for paying members, schools, and homeschools. Free members may
            still submit essays to win every weekly contest.
          </p>
          <Link to="/membership">See $99 / year and $299 lifetime</Link>
        </section>
      </main>
    )
  }

  return (
    <main className="page">
      <section className="card">
        <div className="kicker">Feedback Area</div>
        <h1 className="serif" style={{ marginTop: 0 }}>
          Tinker Repair Shop
        </h1>
        <p className="muted">Human craft and reasoning notes appear here after an essay is reviewed.</p>
      </section>
      {essays.map((essay) => {
        const note = feedback.find((item) => item.essayId === essay.id)
        return (
          <article className="card" key={essay.id}>
            <div className="kicker">
              {essay.questionId === 'get-started' || essay.weekNumber === 0
                ? 'Get Started'
                : essay.weekNumber
                  ? `Week ${essay.weekNumber}`
                  : 'Library'}
            </div>
            <h2 className="serif">{essay.questionText}</h2>
            {note ? (
              <>
                {note.reviewComment && (
                  <p>
                    <strong>Review comment. </strong>
                    {note.reviewComment}
                  </p>
                )}
                <p>
                  <strong>Craft notes. </strong>
                  {note.craftNotes}
                </p>
                <p>
                  <strong>Reasoning notes. </strong>
                  {note.reasoningNotes}
                </p>
              </>
            ) : (
              <p className="muted">
                Sample feedback placeholder: no human notes have been written for this essay yet.
              </p>
            )}
          </article>
        )
      })}
    </main>
  )
}
