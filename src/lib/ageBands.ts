import type { AgeBand } from '../types'

export interface AgeBandPlan {
  id: AgeBand
  label: string
  thinkMinutes: number
  writeMinutes: number
  thinkLabel: string
  writeLabel: string
  handwritingNote: string
}

export const AGE_BANDS: AgeBandPlan[] = [
  {
    id: '6-10',
    label: 'Ages 6–10',
    thinkMinutes: 5,
    writeMinutes: 5,
    thinkLabel: '5 minutes thinking',
    writeLabel: 'At least 5 minutes writing',
    handwritingNote: 'Handwriting is strongly encouraged for ages 6–10.',
  },
  {
    id: '11-15',
    label: 'Ages 11–15',
    thinkMinutes: 15,
    writeMinutes: 15,
    thinkLabel: '15 minutes thinking',
    writeLabel: '15 minutes writing',
    handwritingNote: 'You may type, or write by hand and upload the pages.',
  },
  {
    id: '16+',
    label: 'Ages 16+',
    thinkMinutes: 30,
    writeMinutes: 30,
    thinkLabel: '30 minutes outline-thinking',
    writeLabel: '30 minutes writing',
    handwritingNote: 'Use the outline pad during the thinking phase, then write.',
  },
]

export function planFor(ageBand: AgeBand): AgeBandPlan {
  return AGE_BANDS.find((band) => band.id === ageBand) ?? AGE_BANDS[2]
}
