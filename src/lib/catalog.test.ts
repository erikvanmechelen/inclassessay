import { describe, expect, it } from 'vitest'
import { FEATURED_QUESTION, GET_STARTED_PROMPT, WEEKLY_QUESTIONS, questionById } from '../data/catalog'
import { computeUnlocks, repetitionRhythm } from './unlocks'
import type { Essay } from '../types'

describe('weekly schedule', () => {
  it('posts the first three questions verbatim and keeps Week 1 featured', () => {
    expect(FEATURED_QUESTION.prompt).toBe('Explore the health of the American election system.')
    expect(questionById('week-2')?.prompt).toBe('What presidential term is Trump currently in? 1st, 2nd, 3rd?')
    expect(questionById('week-3')?.prompt).toBe(
      'What is most important, spiritual, mental, or physical power.',
    )
  })

  it('posts Weeks 4 through 9 verbatim', () => {
    expect(questionById('week-4')?.prompt).toBe(
      'Which event in American history is most underrated? (Writer to apply own criteria.)',
    )
    expect(questionById('week-4')?.categories).toEqual(['History', 'Civics'])
    expect(questionById('week-5')?.prompt).toBe(
      "Consider the advantages and drawbacks of enforcing federal immigration law in Minnesota's sanctuary cities.",
    )
    expect(questionById('week-6')?.prompt).toBe(
      "What was Nikola Tesla's most important contribution? Can include those made during his life or those inventions and thought that have inspired people and technology since his passing.",
    )
    expect(questionById('week-7')?.prompt).toBe(
      'Which historic or current teacher of manifestation has provided the best language to make the art and science of manifestation, using thought to create destiny, for the writer/thinker? (Options include but not limited to Neville Goddard, Charles F Haanel, Florence Scovil Shinn, Jesus Christ, clif high.)',
    )
    expect(questionById('week-7')?.categories).toEqual(['Manifestation', 'Philosophy'])
    expect(questionById('week-8')?.prompt).toBe(
      'Describe the practical steps to regenerative farming for either a backyard low-acreage garden or a low-acreage farm or a mid-acreage farm.',
    )
    expect(questionById('week-8')?.categories).toEqual(['Natural environment', 'Nutrition'])
    expect(questionById('week-9')?.prompt).toBe(
      'Lay out the thematic differences between treatment approaches to common forms of cancer. For example, compare the modern pharmaceutical approach with a holistic non-pharmaceutical treatment approach.',
    )
    expect(questionById('week-9')?.categories).toEqual(['Longevity and health', 'Nutrition'])
    expect(WEEKLY_QUESTIONS.every((question) => question.kind === 'weekly')).toBe(true)
    expect(WEEKLY_QUESTIONS).toHaveLength(9)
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
