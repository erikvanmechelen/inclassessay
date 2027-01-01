import { useMemo, useState } from 'react'
import type { NewsletterSubscriber } from '../types'

function toCsv(rows: NewsletterSubscriber[]): string {
  const header = 'email,name,segment,created_at'
  const lines = rows.map((row) =>
    [row.email, row.name, row.segment, row.createdAt]
      .map((value) => `"${String(value).replaceAll('"', '""')}"`)
      .join(','),
  )
  return [header, ...lines].join('\n')
}

export function AdminNewsletter({ subscribers }: { subscribers: NewsletterSubscriber[] }) {
  const [message, setMessage] = useState<string | null>(null)
  const members = useMemo(() => subscribers.filter((row) => row.segment === 'member'), [subscribers])
  const guests = useMemo(() => subscribers.filter((row) => row.segment === 'non_member'), [subscribers])

  function downloadCsv() {
    const blob = new Blob([toCsv(subscribers)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'ice-newsletter-subscribers.csv'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('CSV downloaded.')
  }

  async function copyEmails() {
    const emails = subscribers.map((row) => row.email).join(', ')
    await navigator.clipboard.writeText(emails)
    setMessage('Emails copied.')
  }

  return (
    <section className="card">
      <div className="kicker">Newsletter</div>
      <h2 className="serif" style={{ marginTop: 0 }}>
        Subscribers
      </h2>
      <p className="muted">
        Members: {members.length}. Non-members: {guests.length}. Export or copy emails for Buttondown,
        Kit, or another sender.
      </p>
      <div className="pill-row">
        <button className="btn primary" type="button" onClick={downloadCsv}>
          Export CSV
        </button>
        <button className="btn" type="button" onClick={() => void copyEmails()}>
          Copy emails
        </button>
      </div>
      {message && <p>{message}</p>}
      <div className="grid-2" style={{ marginTop: '1rem' }}>
        <div>
          <h3 className="serif">Members ({members.length})</h3>
          {members.map((row) => (
            <p key={row.id}>
              {row.email}
              {row.name ? ` · ${row.name}` : ''}
            </p>
          ))}
        </div>
        <div>
          <h3 className="serif">Non-Members ({guests.length})</h3>
          {guests.map((row) => (
            <p key={row.id}>
              {row.email}
              {row.name ? ` · ${row.name}` : ''}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
