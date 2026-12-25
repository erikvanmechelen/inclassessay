import { useEffect, useMemo, useState } from 'react'
import { FILTER_CATEGORIES, SAMPLE_ARCHIVE } from '../data/catalog'
import { listWinningEssays } from '../lib/backend'
import type { Essay } from '../types'

export function ArchivePage() {
  const [category, setCategory] = useState<string | 'all'>('all')
  const [winners, setWinners] = useState<Essay[]>([])

  useEffect(() => {
    void listWinningEssays().then(setWinners).catch(() => setWinners([]))
  }, [])

  const samples = useMemo(
    () => SAMPLE_ARCHIVE.filter((entry) => category === 'all' || entry.categories.includes(category)),
    [category],
  )
  const live = winners.filter((essay) => category === 'all' || essay.categories.includes(category))

  return (
    <main className="page">
      <section className="card">
        <div className="kicker">Hall of Laureates</div>
        <h1 className="serif" style={{ marginTop: 0 }}>
          Winner archive
        </h1>
        <p className="muted">Winning essays chosen by Erik. Sample entries stay labeled as samples.</p>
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
      </section>
      {live.map((essay) => (
        <article className="card" key={essay.id}>
          <div className="kicker">Week {essay.weekNumber} · {essay.awardTitle ?? 'Weekly award'}</div>
          <h2 className="serif">{essay.questionText}</h2>
          <p className="muted">{essay.thinkerHandle}</p>
          <p>{essay.typedBody}</p>
        </article>
      ))}
      {samples.map((entry) => (
        <article className="card" key={entry.id}>
          <div className="kicker">Sample · Week {entry.weekNumber} · {entry.awardTitle}</div>
          <h2 className="serif">{entry.prompt}</h2>
          <p className="muted">{entry.thinkerHandle}</p>
          <p>{entry.excerpt}</p>
        </article>
      ))}
    </main>
  )
}
