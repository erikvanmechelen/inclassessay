import { useState } from 'react'
import { Link } from 'react-router-dom'
import { WorldMapChart } from '../components/WorldMapChart'
import { useSession } from '../context/SessionContext'
import type { MapStopId } from '../types'

const STOPS: { id: MapStopId; title: string; blurb: string; href: string; cta: string }[] = [
  {
    id: 'forum',
    title: 'Weekly Forum',
    blurb: 'The current weekly contest prompt, ready for a Think-Then-Write session.',
    href: '/studio/week-1',
    cta: 'Open forum',
  },
  {
    id: 'laureates',
    title: 'Hall of Laureates',
    blurb: 'Winning essays, filterable by category. Sample archive entries are labeled as samples.',
    href: '/archive',
    cta: 'Enter the hall',
  },
  {
    id: 'observatory',
    title: 'Observatory of Bonus Questions',
    blurb: 'Bonus questions open after two essays, or after a weekly award.',
    href: '/observatory',
    cta: 'Visit observatory',
  },
  {
    id: 'tinker',
    title: 'Tinker Repair Shop',
    blurb: 'Human feedback for paying members. Free members may still submit essays to win every weekly contest.',
    href: '/tinker',
    cta: 'Enter the shop',
  },
]

export function WorldMapPage() {
  const { unlocks } = useSession()
  const [active, setActive] = useState<MapStopId>('forum')

  return (
    <main className="page">
      <section className="card">
        <div className="kicker">Airship navigation</div>
        <h1 className="serif" style={{ marginTop: 0 }}>
          The World Map
        </h1>
        <p className="muted">
          Completing essays charts the map and unlocks bonus questions. Choose a stop and the airship
          will travel there.
        </p>
      </section>
      <WorldMapChart active={active} onSelect={setActive} />
      <div className="pill-row">
        {STOPS.map((stop) => (
          <button key={stop.id} className="pill" type="button" onClick={() => setActive(stop.id)}>
            Sail to {stop.title.replace('Observatory of Bonus Questions', 'Observatory')}
          </button>
        ))}
      </div>
      <section className="card">
        <h2 className="serif" style={{ marginTop: 0 }}>
          Stops on the chart
        </h2>
        <div className="grid-3">
          {STOPS.slice(0, 3).map((stop) => (
            <article className="stop-card" key={stop.id}>
              <strong>{stop.title}</strong>
              <p className="muted">{stop.blurb}</p>
              <Link className="btn" to={stop.href}>
                {stop.cta}
              </Link>
            </article>
          ))}
        </div>
        <article className="stop-card" style={{ marginTop: '0.85rem', maxWidth: 360 }}>
          <strong>Tinker Repair Shop</strong>
          <p className="muted">{STOPS[3].blurb}</p>
          <Link className="btn" to="/tinker">
            Enter the shop
          </Link>
        </article>
        <p className="muted">
          {unlocks.mapCharted
            ? 'The map is charted.'
            : 'Submit an essay to chart the map.'}{' '}
          {unlocks.observatoryOpen ? 'Bonus questions are open.' : 'Bonus questions open after two completed essays.'}
        </p>
      </section>
    </main>
  )
}
