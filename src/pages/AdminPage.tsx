import { useEffect, useMemo, useState } from 'react'
import { useSession } from '../context/SessionContext'
import { FILTER_CATEGORIES, WEEKLY_QUESTIONS } from '../data/catalog'
import {
  adminListEssays,
  adminListProfiles,
  adminSaveFeedback,
  adminSetPaid,
  adminUpdateEssay,
} from '../lib/backend'
import type { AgeBand, Essay, EssayStatus, Profile } from '../types'

export function AdminPage() {
  const { profile, mode, demoAdminDesk } = useSession()
  const allowed = profile?.role === 'admin' || (mode === 'demo' && demoAdminDesk)
  const [essays, setEssays] = useState<Essay[]>([])
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [week, setWeek] = useState<number | 'all'>('all')
  const [category, setCategory] = useState<string | 'all'>('all')
  const [ageBand, setAgeBand] = useState<AgeBand | 'all'>('all')
  const [status, setStatus] = useState<EssayStatus | 'all'>('all')
  const [awardTitle, setAwardTitle] = useState('Weekly Laurel')
  const [craftNotes, setCraftNotes] = useState('')
  const [reasoningNotes, setReasoningNotes] = useState('')
  const [zoom, setZoom] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  async function reload() {
    const [nextEssays, nextProfiles] = await Promise.all([
      adminListEssays({ weekNumber: week, category, ageBand, status }),
      adminListProfiles(),
    ])
    setEssays(nextEssays)
    setProfiles(nextProfiles)
    if (!selectedId && nextEssays[0]) setSelectedId(nextEssays[0].id)
  }

  useEffect(() => {
    if (allowed) void reload().catch((err: unknown) => setMessage(err instanceof Error ? err.message : 'Could not load the desk.'))
  }, [allowed, week, category, ageBand, status])

  const selected = useMemo(() => essays.find((essay) => essay.id === selectedId) ?? null, [essays, selectedId])
  const selectedProfile = profiles.find((entry) => entry.id === selected?.userId)

  if (!allowed) {
    return (
      <main className="page">
        <section className="card">
          <h1 className="serif">Admin Review Desk</h1>
          <p>This desk opens for accounts with the admin role. In Demo Mode, use the Demo Admin toggle.</p>
        </section>
      </main>
    )
  }

  return (
    <main className="page">
      <section className="card">
        <div className="kicker">Backend review</div>
        <h1 className="serif" style={{ marginTop: 0 }}>
          Admin Review Desk
        </h1>
        <div className="grid-2">
          <label className="field">
            Week
            <select value={String(week)} onChange={(e) => setWeek(e.target.value === 'all' ? 'all' : Number(e.target.value))}>
              <option value="all">All weeks</option>
              {WEEKLY_QUESTIONS.map((question) => (
                <option key={question.id} value={question.weekNumber ?? ''}>
                  Week {question.weekNumber}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            Category
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="all">All categories</option>
              {FILTER_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            Age band
            <select value={ageBand} onChange={(e) => setAgeBand(e.target.value as AgeBand | 'all')}>
              <option value="all">All ages</option>
              <option value="6-10">6–10</option>
              <option value="11-15">11–15</option>
              <option value="16+">16+</option>
            </select>
          </label>
          <label className="field">
            Status
            <select value={status} onChange={(e) => setStatus(e.target.value as EssayStatus | 'all')}>
              <option value="all">All statuses</option>
              <option value="new">New</option>
              <option value="reviewed">Reviewed</option>
              <option value="winner">Winner</option>
            </select>
          </label>
        </div>
      </section>
      <div className="admin-layout">
        <section className="card essay-list">
          {essays.map((essay) => (
            <button
              key={essay.id}
              className={`btn ${selectedId === essay.id ? 'dark' : ''}`}
              type="button"
              onClick={() => setSelectedId(essay.id)}
            >
              {essay.thinkerHandle} · Week {essay.weekNumber ?? '—'} · {essay.status}
            </button>
          ))}
        </section>
        <section className="card">
          {!selected ? (
            <p>No submissions match these filters.</p>
          ) : (
            <>
              <div className="kicker">
                {selected.thinkerHandle} · {selected.ageBand} · {selected.status}
              </div>
              <h2 className="serif">{selected.questionText}</h2>
              <p>{selected.typedBody || 'No typed transcript. Inspect the handwritten pages.'}</p>
              {selected.outline && (
                <p className="muted">
                  <strong>Outline. </strong>
                  {selected.outline}
                </p>
              )}
              <div className="grid-2">
                {selected.handwritten.map((file) => (
                  <figure key={file.path} className="q-card">
                    {file.mime.startsWith('image/') && file.previewUrl ? (
                      <img className="preview-thumb" src={file.previewUrl} alt={file.name} />
                    ) : (
                      <p>{file.name}</p>
                    )}
                    {file.previewUrl && (
                      <button className="btn" type="button" onClick={() => setZoom(file.previewUrl ?? null)}>
                        Open full size
                      </button>
                    )}
                  </figure>
                ))}
              </div>
              <label className="field">
                Award title
                <input value={awardTitle} onChange={(e) => setAwardTitle(e.target.value)} />
              </label>
              <div className="pill-row" style={{ margin: '0.8rem 0' }}>
                <button
                  className="btn primary"
                  type="button"
                  onClick={() => {
                    void adminUpdateEssay(selected.id, {
                      isWinner: !selected.isWinner,
                      awardTitle,
                      status: selected.isWinner ? 'reviewed' : 'winner',
                    }).then(() => reload())
                  }}
                >
                  {selected.isWinner ? 'Remove weekly crown' : 'Crown Weekly Winner'}
                </button>
                <button
                  className="btn"
                  type="button"
                  onClick={() => {
                    void adminUpdateEssay(selected.id, { status: 'reviewed' }).then(() => reload())
                  }}
                >
                  Mark reviewed
                </button>
              </div>
              <label className="field">
                Craft notes
                <textarea value={craftNotes} onChange={(e) => setCraftNotes(e.target.value)} />
              </label>
              <label className="field">
                Reasoning notes
                <textarea value={reasoningNotes} onChange={(e) => setReasoningNotes(e.target.value)} />
              </label>
              <button
                className="btn dark"
                type="button"
                onClick={() => {
                  void adminSaveFeedback(selected.id, craftNotes, reasoningNotes)
                    .then(() => reload())
                    .then(() => setMessage('Human feedback saved for the Tinker Repair Shop.'))
                }}
              >
                Save Tinker Repair Shop feedback
              </button>
              {selectedProfile && (
                <p>
                  Member tier:{' '}
                  <button
                    className="btn"
                    type="button"
                    onClick={() => {
                      void adminSetPaid(selectedProfile.id, !selectedProfile.isPaid).then(() => reload())
                    }}
                  >
                    {selectedProfile.isPaid ? 'Paying Member — switch to Free' : 'Free Member — switch to Paying'}
                  </button>
                </p>
              )}
              {message && <p>{message}</p>}
            </>
          )}
        </section>
      </div>
      {zoom && (
        <div className="modal-backdrop zoom-overlay" onClick={() => setZoom(null)}>
          {zoom.startsWith('blob:') || zoom.match(/\.(png|jpe?g|gif|webp)/i) || zoom.includes('image') ? (
            <img src={zoom} alt="Handwritten page full size" />
          ) : (
            <iframe title="Handwritten page" src={zoom} />
          )}
        </div>
      )}
    </main>
  )
}
