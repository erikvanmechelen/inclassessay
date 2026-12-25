import { useEffect, useMemo, useState } from 'react'
import { planFor } from '../lib/ageBands'
import type { AgeBand } from '../types'

type Phase = 'think' | 'write'

export function ThinkWriteTimer({ ageBand }: { ageBand: AgeBand }) {
  const plan = planFor(ageBand)
  const [phase, setPhase] = useState<Phase>('think')
  const [running, setRunning] = useState(false)
  const [speed, setSpeed] = useState(1)
  const total = (phase === 'think' ? plan.thinkMinutes : plan.writeMinutes) * 60
  const [left, setLeft] = useState(total)

  useEffect(() => {
    setLeft((phase === 'think' ? plan.thinkMinutes : plan.writeMinutes) * 60)
    setRunning(false)
  }, [ageBand, phase, plan.thinkMinutes, plan.writeMinutes])

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setLeft((value) => Math.max(0, value - speed))
    }, 1000)
    return () => window.clearInterval(id)
  }, [running, speed])

  const label = useMemo(() => {
    const minutes = Math.floor(left / 60)
    const seconds = left % 60
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }, [left])

  return (
    <div className="card">
      <div className="kicker">Think-then-write timer</div>
      <h3 className="serif" style={{ marginTop: 0 }}>
        {phase === 'think' ? plan.thinkLabel : plan.writeLabel}
      </h3>
      <div className="timer-face">{label}</div>
      <p className="muted">{plan.handwritingNote}</p>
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
        <button className="btn" type="button" onClick={() => setPhase(phase === 'think' ? 'write' : 'think')}>
          Switch to {phase === 'think' ? 'writing' : 'thinking'}
        </button>
        <button className="btn ghost" type="button" onClick={() => setSpeed(speed === 1 ? 10 : 1)}>
          {speed === 1 ? 'Test speed' : 'Normal speed'}
        </button>
        <button
          className="btn ghost"
          type="button"
          onClick={() => {
            setLeft(0)
            setRunning(false)
          }}
        >
          Skip phase
        </button>
      </div>
    </div>
  )
}
