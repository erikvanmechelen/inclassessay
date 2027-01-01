import { describe, expect, it } from 'vitest'
import {
  FEATURED_QUESTION,
  GET_STARTED_PROMPT,
  MOON_BASE_PROMPT,
  WEEKLY_QUESTIONS,
  currentWeekNumber,
  questionById,
  questionForRoute,
} from '../data/catalog'
import { computeUnlocks, repetitionRhythm } from './unlocks'
import type { Essay } from '../types'

describe('weekly schedule', () => {
  it('features the moon-base prompt as Week 1 and keeps the earlier prompts verbatim', () => {
    expect(FEATURED_QUESTION.id).toBe('moon-base')
    expect(FEATURED_QUESTION.prompt).toBe(MOON_BASE_PROMPT)
    expect(FEATURED_QUESTION.categories).toEqual([
      'USO/UAP/UFO and extraterrestrials',
      'Psychic arts',
      'Natural environment',
    ])
    expect(questionById('week-1')?.prompt).toBe('Explore the health of the American election system.')
    expect(questionById('week-1')?.weekNumber).toBe(2)
    expect(questionForRoute('week-1')?.id).toBe('moon-base')
    expect(questionById('week-2')?.prompt).toBe('What presidential term is Trump currently in? 1st, 2nd, 3rd?')
    expect(questionById('week-9')?.weekNumber).toBe(10)
    expect(WEEKLY_QUESTIONS).toHaveLength(10)
  })

  it('shows an older election submission as Week 2 by prompt id', () => {
    expect(currentWeekNumber('week-1', 1)).toBe(2)
  })

  it('posts the Get Started onboarding prompt verbatim', () => {
    expect(questionById('get-started')?.prompt).toBe(GET_STARTED_PROMPT)
    expect(questionById('get-started')?.kind).toBe('onboarding')
    expect(questionById('get-started')?.weekNumber).toBe(0)
  })
})

describe('unlocks', () => {
  const essay = (week: number, winner = false): Essay => ({
    id: `e-${week}`,
    userId: 'u1',
    thinkerHandle: 'Quill',
    weekNumber: week,
    questionId: `week-${week}`,
    questionText: 'Q',
    categories: ['Civics'],
    ageBand: '16+',
    typedBody: 'Essay',
    outline: '',
    handwritten: [],
    pledgeAccepted: true,
    status: winner ? 'winner' : 'new',
    isWinner: winner,
    awardTitle: winner ? 'Laurel' : null,
    createdAt: new Date().toISOString(),
  })

  it('awards the onboarding badge after a Get Started essay', () => {
    const started = { ...essay(0), questionId: 'get-started', weekNumber: 0 }
    expect(computeUnlocks([started], false).onboardingBadge).toBe(true)
    expect(computeUnlocks([started], false).essaysCompleted).toBe(1)
    expect(computeUnlocks([started], false).rhythmWeeks).toBe(0)
  })

  it('charts the map after one essay and opens bonus questions after two', () => {
    expect(computeUnlocks([], false).mapCharted).toBe(false)
    expect(computeUnlocks([essay(1)], false).observatoryOpen).toBe(false)
    expect(computeUnlocks([essay(1), essay(2)], false).observatoryOpen).toBe(true)
    expect(computeUnlocks([essay(1)], true).tinkerOpen).toBe(true)
  })

  it('counts consecutive weekly rhythm', () => {
    expect(repetitionRhythm([essay(1), essay(2), essay(3), essay(5)])).toBe(3)
  })
})
