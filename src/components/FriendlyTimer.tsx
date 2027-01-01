import { useEffect, useState } from 'react'

export function FriendlyTimer({ minutes = 5 }: { minutes?: number }) {
  const total = minutes * 60
  const [left, setLeft] = useState(total)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setLeft((value) => Math.max(0, value - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [running])

  const label = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`
  const encouragement =
    left === 0
      ? 'The five minutes are a guide, not a gate. Finish the thought in your own time.'
      : running
        ? 'Stay with the comparison. A clear sentence is enough.'
        : 'About five minutes. Start when you are ready, pause whenever you need.'

  return (
    <div className="card">
      <div className="kicker">Friendly 5-minute timer</div>
      <div className="timer-face">{label}</div>
      <p className="muted">{encouragement}</p>
      <div className="pill-row">
        <button className="btn primary" type="button" onClick={() => setRunning(true)}>
          Start
        </button>
        <button className="btn" type="button" onClick={() => setRunning(false)}>
          Pause
        </button>
        <button
          className="btn"
          type="button"
          onClick={() => {
            setRunning(false)
            setLeft(total)
          }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}
