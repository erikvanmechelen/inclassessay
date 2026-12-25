import { Link } from 'react-router-dom'
import { useSession } from '../context/SessionContext'
import { BONUS_QUESTIONS } from '../data/catalog'

export function ObservatoryPage() {
  const { unlocks } = useSession()

  return (
    <main className="page">
      <section className="card">
        <div className="kicker">Observatory of Bonus Questions</div>
        <h1 className="serif" style={{ marginTop: 0 }}>
          Bonus questions
        </h1>
        {!unlocks.observatoryOpen ? (
          <p>Complete two essays, or win a weekly award, to open the observatory.</p>
        ) : (
          <p className="muted">These bonus prompts are labeled as samples and exist to keep the repetition going.</p>
        )}
      </section>
      {unlocks.observatoryOpen &&
        BONUS_QUESTIONS.map((question) => (
          <article className="card" key={question.id}>
            <div className="kicker">Sample bonus</div>
            <h2 className="serif">{question.title}</h2>
            <p>{question.prompt}</p>
            <Link to={`/studio/${question.id}`}>Practice this question</Link>
          </article>
        ))}
    </main>
  )
}
