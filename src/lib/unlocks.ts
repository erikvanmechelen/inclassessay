import type { Essay, Unlocks } from '../types'

export function uniqueWeeks(essays: Essay[]): number[] {
  const weeks = new Set<number>()
  for (const essay of essays) {
    if (essay.weekNumber != null && essay.weekNumber > 0) weeks.add(essay.weekNumber)
  }
  return [...weeks].sort((a, b) => a - b)
}

export function repetitionRhythm(essays: Essay[]): number {
  const weeks = uniqueWeeks(essays)
  if (weeks.length === 0) return 0
  let best = 1
  let run = 1
  for (let i = 1; i < weeks.length; i += 1) {
    if (weeks[i] === weeks[i - 1] + 1) {
      run += 1
      best = Math.max(best, run)
    } else {
      run = 1
    }
  }
  return best
}

export function computeUnlocks(essays: Essay[], isPaid: boolean): Unlocks {
  const essaysCompleted = essays.length
  const awardsWon = essays.filter((essay) => essay.isWinner).length
  const mapCharted = essaysCompleted >= 1
  return {
    essaysCompleted,
    awardsWon,
    mapCharted,
    forumOpen: true,
    laureatesOpen: true,
    observatoryOpen: essaysCompleted >= 2 || awardsWon >= 1,
    tinkerOpen: isPaid,
    rhythmWeeks: repetitionRhythm(essays),
    onboardingBadge: essays.some((essay) => essay.questionId === 'get-started'),
  }
}
