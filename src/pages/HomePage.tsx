import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { NewsletterSignup } from '../components/NewsletterSignup'
import { PromptBlock } from '../components/PromptBlock'
import { useSession } from '../context/SessionContext'
import {
  FEATURED_QUESTION,
  FILTER_CATEGORIES,
  GET_STARTED_QUESTION,
  SAMPLE_LIBRARY,
  WEEKLY_QUESTIONS,
  matchesCategory,
} from '../data/catalog'

export function HomePage() {
  const { profile, unlocks } = useSession()
  const [category, setCategory] = useState<string | 'all'>('all')
  const intro = import.meta.env.VITE_INTRO_VIDEO_URL
  const library = useMemo(() => {
    const posted = WEEKLY_QUESTIONS.filter((question) => question.kind !== 'tbd')
    return [...posted, ...SAMPLE_LIBRARY].filter((question) => matchesCategory(question, category))
  }, [category])

  return (
    <main className="page">
      <section className="card">
        <div className="kicker">Weekly practice</div>
        <h1 className="serif" style={{ fontSize: '3rem', margin: '0.2rem 0' }}>
          In Class Essay
        </h1>
        <p className="muted">
          Age 6+ practice. Write by hand. Think to write. The craft grows by repetition: each week,
          face a new question, and make the next essay better than the last.
        </p>
      </section>

      <section className="card">
        <div className="kicker">Get Started · about 5 minutes</div>
        <h2 className="serif" style={{ marginTop: 0 }}>
          Begin with one short essay
        </h2>
        <p>{GET_STARTED_QUESTION.prompt}</p>
        <div className="pill-row">
          <Link className="btn primary" to="/get-started">
            {unlocks.onboardingBadge ? 'View your First Flight badge' : 'Start the 5-minute essay'}
          </Link>
          {!profile && <span className="muted">New thinkers can sign in and finish this first.</span>}
        </div>
      </section>

      <section className="hero-grid">
        <div className="video-slot">
          {intro ? (
            <iframe title="Intro video from Erik" src={intro} width="100%" height="220" allowFullScreen />
          ) : (
            <div>
              <div className="serif" style={{ fontSize: '1.6rem' }}>
                Intro video slot
              </div>
              <p>Placeholder — Erik’s introduction film will live here.</p>
            </div>
          )}
        </div>
        <div className="card">
          <h2 className="serif" style={{ marginTop: 0 }}>
            Welcome to the weekly desk
          </h2>
          <p>
            This studio is built for a long collaboration. Weeks 1–10 are posted as written. The rest
            of the library, archive entries, and sample feedback are labeled as samples.
          </p>
          <Link className="btn primary" to="/studio/week-1">
            Write the Week 1 essay
          </Link>
        </div>
      </section>

      <section className="card">
        <div className="kicker">Human-only covenant</div>
        <h2 className="serif">Every question, essay, and judgment stays human</h2>
        <div className="grid-3">
          <div>
            <strong>Human-written questions</strong>
            <p className="muted">All essay questions are created and written by humans.</p>
          </div>
          <div>
            <strong>Human-written essays</strong>
            <p className="muted">All essays must be handwritten or typed by a human.</p>
          </div>
          <div>
            <strong>Human reading and evaluation</strong>
            <p className="muted">Every essay is read and evaluated by humans.</p>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="kicker">Featured this week</div>
        <PromptBlock question={FEATURED_QUESTION} />
        <div className="chips">
          {FEATURED_QUESTION.categories.map((item) => (
            <span className="chip" key={item}>
              {item}
            </span>
          ))}
        </div>
        <p>
          <Link to="/studio/week-1">Open the Think-Then-Write Studio</Link>
        </p>
      </section>

      <section className="card">
        <div className="kicker">Weekly schedule</div>
        <h2 className="serif">The first ten weeks</h2>
        <div className="library-grid">
          {WEEKLY_QUESTIONS.map((question) => (
            <article className="q-card" key={question.id}>
              <div className="kicker">Week {question.weekNumber}</div>
              {question.bonus ? (
                <PromptBlock question={question} />
              ) : (
                <strong>{question.title ?? question.prompt}</strong>
              )}
              <div className="chips">
                {question.categories.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
              <Link to={`/studio/week-${question.weekNumber}`}>Practice this question</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="kicker">Prompt library</div>
        <h2 className="serif">Questions by category</h2>
        <p className="muted">
          Browse the weekly questions and additional sample prompts across current events, philosophy,
          psychology, history, short story writing, and the Pivotal Human Academy curriculum areas.
        </p>
        <div className="chips">
          <button className={`chip ${category === 'all' ? 'active' : ''}`} type="button" onClick={() => setCategory('all')}>
            All categories
          </button>
          {FILTER_CATEGORIES.map((item) => (
            <button
              key={item}
              className={`chip ${category === item ? 'active' : ''}`}
              type="button"
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="library-grid" style={{ marginTop: '1rem' }}>
          {library.map((question) => (
            <article className="q-card" key={question.id}>
              <div className="kicker">
                {question.kind === 'weekly' ? `Week ${question.weekNumber}` : 'Sample prompt'}
              </div>
              {question.bonus ? (
                <PromptBlock question={question} />
              ) : (
                <>
                  <strong>{question.title ?? question.prompt}</strong>
                  {question.title && <p className="muted">{question.prompt}</p>}
                </>
              )}
              <div className="chips">
                {question.categories.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
              <Link to={question.kind === 'weekly' ? `/studio/week-${question.weekNumber}` : `/studio/${question.id}`}>
                Practice this question
              </Link>
            </article>
          ))}
        </div>
      </section>

      <NewsletterSignup />
    </main>
  )
}
