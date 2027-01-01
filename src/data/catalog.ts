import type { ArchiveEntry, Question } from '../types'

export const FILTER_CATEGORIES = [
  'Current events',
  'Philosophy',
  'Psychology',
  'History',
  'Short story writing',
  'Psychic arts',
  'Manifestation',
  'Longevity and health',
  'Nutrition',
  'Defense against the dark arts',
  'Art of peace',
  'Reading and writing',
  'Oration',
  'Building, fixing, and mending',
  'Music and vibration',
  'Natural environment',
  'Illustration by hand',
  'USO/UAP/UFO and extraterrestrials',
  'Civics',
  'Finance and money',
] as const

export const GET_STARTED_PROMPT =
  'Describe a recent goal where you were successful and one where you were less than successful, and compare the preparation of thought, imagination, planning, and implementation.'

export const GET_STARTED_QUESTION: Question = {
  id: 'get-started',
  weekNumber: 0,
  prompt: GET_STARTED_PROMPT,
  categories: ['Reading and writing', 'Philosophy'],
  kind: 'onboarding',
  title: 'Get Started',
}

export const MOON_BASE_PROMPT =
  'Explore the prospect of establishing a moon base. As a wrinkle, consider two options: Option 1, there are already inhabitants of the moon. Option 2, there are not already inhabitants. Bonus: explore the same question for establishing a base on Mars. As a wrinkle, look into the future forecasting groups\' remote viewing of 3I/ATLAS, which potentially seeded Mars for space aliens.'

export const MOON_BASE_MAIN =
  'Explore the prospect of establishing a moon base. As a wrinkle, consider two options: Option 1, there are already inhabitants of the moon. Option 2, there are not already inhabitants.'

export const MOON_BASE_BONUS =
  'Bonus: explore the same question for establishing a base on Mars. As a wrinkle, look into the future forecasting groups\' remote viewing of 3I/ATLAS, which potentially seeded Mars for space aliens.'

export const WEEKLY_QUESTIONS: Question[] = [
  {
    id: 'moon-base',
    weekNumber: 1,
    prompt: MOON_BASE_PROMPT,
    bonus: MOON_BASE_BONUS,
    categories: ['USO/UAP/UFO and extraterrestrials', 'Psychic arts', 'Natural environment'],
    kind: 'weekly',
  },
  {
    id: 'week-1',
    weekNumber: 2,
    prompt: 'Explore the health of the American election system.',
    categories: ['Civics', 'Current events'],
    kind: 'weekly',
  },
  {
    id: 'week-2',
    weekNumber: 3,
    prompt: 'What presidential term is Trump currently in? 1st, 2nd, 3rd?',
    categories: ['Current events', 'Civics'],
    kind: 'weekly',
  },
  {
    id: 'week-3',
    weekNumber: 4,
    prompt: 'What is most important, spiritual, mental, or physical power.',
    categories: ['Philosophy', 'Longevity and health', 'Psychic arts'],
    kind: 'weekly',
  },
  {
    id: 'week-4',
    weekNumber: 5,
    prompt: 'Which event in American history is most underrated? (Writer to apply own criteria.)',
    categories: ['History', 'Civics'],
    kind: 'weekly',
  },
  {
    id: 'week-5',
    weekNumber: 6,
    prompt:
      "Consider the advantages and drawbacks of enforcing federal immigration law in Minnesota's sanctuary cities.",
    categories: ['Civics', 'Current events'],
    kind: 'weekly',
  },
  {
    id: 'week-6',
    weekNumber: 7,
    prompt:
      "What was Nikola Tesla's most important contribution? Can include those made during his life or those inventions and thought that have inspired people and technology since his passing.",
    categories: ['History', 'Building, fixing, and mending'],
    kind: 'weekly',
  },
  {
    id: 'week-7',
    weekNumber: 8,
    prompt:
      'Which historic or current teacher of manifestation has provided the best language to make the art and science of manifestation, using thought to create destiny, for the writer/thinker? (Options include but not limited to Neville Goddard, Charles F Haanel, Florence Scovil Shinn, Jesus Christ, clif high.)',
    categories: ['Manifestation', 'Philosophy'],
    kind: 'weekly',
  },
  {
    id: 'week-8',
    weekNumber: 9,
    prompt:
      'Describe the practical steps to regenerative farming for either a backyard low-acreage garden or a low-acreage farm or a mid-acreage farm.',
    categories: ['Natural environment', 'Nutrition'],
    kind: 'weekly',
  },
  {
    id: 'week-9',
    weekNumber: 10,
    prompt:
      'Lay out the thematic differences between treatment approaches to common forms of cancer. For example, compare the modern pharmaceutical approach with a holistic non-pharmaceutical treatment approach.',
    categories: ['Longevity and health', 'Nutrition'],
    kind: 'weekly',
  },
]

export const FEATURED_QUESTION = WEEKLY_QUESTIONS[0]

export const SAMPLE_LIBRARY: Question[] = [
  {
    id: 'sample-duty-of-awareness',
    weekNumber: null,
    title: 'The Duty of Awareness',
    prompt:
      'Attention is often treated as a private habit. Write about whether a person owes careful attention to the people, work, and questions that ask for their attention, and how that duty might change when distraction is easy.',
    categories: ['Psychology', 'Philosophy'],
    kind: 'sample',
  },
  {
    id: 'sample-town-ignore',
    weekNumber: null,
    title: 'A Walk the Town Could Not Ignore',
    prompt:
      'Choose a current event from the past year. Explain what happened, who was affected, and why a thoughtful citizen should not merely watch it unfold, and what would a careful citizen still need to know before taking a side?',
    categories: ['Current events', 'Civics'],
    kind: 'sample',
  },
  {
    id: 'sample-promise-binding',
    weekNumber: null,
    title: 'What Makes a Promise Binding',
    prompt:
      'If no one else remembers a promise, is it still binding? Write about whether a promise between two people, or one where keeping it would be harder than breaking it.',
    categories: ['Philosophy', 'Psychology'],
    kind: 'sample',
  },
  {
    id: 'sample-story-after-mistake',
    weekNumber: null,
    title: 'The Story We Tell After a Mistake',
    prompt:
      'Recall a time you, or someone you know, made a mistake. Write about whether the story we tell ourselves afterward can help us learn, or whether it can hide the lesson. What should a person do with a mistake after the feeling has passed?',
    categories: ['Psychology', 'Reading and writing'],
    kind: 'sample',
  },
  {
    id: 'sample-decision-small',
    weekNumber: null,
    title: 'A Decision That Looked Small',
    prompt:
      'A small decision can change a later, larger one. Write about a choice that seemed ordinary at the time and later proved consequential. What did the people involved know, what could they not yet know, and how should a person judge such a decision?',
    categories: ['History', 'Psychology'],
    kind: 'sample',
  },
  {
    id: 'sample-unopened-letter',
    weekNumber: null,
    title: 'The Unopened Letter',
    prompt:
      'Write a short story that begins with a letter no one in the house is willing to open. The story should show, through action and speech rather than lecture, why the letter matters and to whom it is addressed.',
    categories: ['Short story writing'],
    kind: 'sample',
  },
  {
    id: 'sample-honoring-naming',
    weekNumber: null,
    title: 'Honoring Before Naming',
    prompt:
      'Some traditions train a person to notice a meal, a face, or a silence before explaining it. What can careful noticing teach that a quick explanation cannot, and when is naming still required for justice?',
    categories: ['Psychic arts', 'Philosophy'],
    kind: 'sample',
  },
  {
    id: 'sample-work-play',
    weekNumber: null,
    title: 'Work, Play, and Repeated Tools',
    prompt:
      'A craft becomes real only when it is practiced again and again. Choose one skill you can admire. What part is a tool, what part is play, and why does repeating the work in a craft or a lesson become more than a mood?',
    categories: ['Building, fixing, and mending', 'Reading and writing'],
    kind: 'sample',
  },
  {
    id: 'sample-city-tomorrow',
    weekNumber: null,
    title: 'A City That Protects Tomorrow',
    prompt:
      'Longevity is built from ordinary days. Describe one daily habit that protects health over years, one habit that quietly spends it, and how a city or school could make the better habit easier for a working person or a child.',
    categories: ['Longevity and health', 'Civics'],
    kind: 'sample',
  },
  {
    id: 'sample-meal-decision',
    weekNumber: null,
    title: 'The Meal as a Decision',
    prompt:
      'A meal is never only food. Choose a meal you know well and explain the decisions behind it: land, labor, taste, money, and care. What does that meal reveal about a household, and how should a thinker judge a meal?',
    categories: ['Nutrition', 'Natural environment'],
    kind: 'sample',
  },
  {
    id: 'sample-chosen-weakens',
    weekNumber: null,
    title: 'Recognizing a Chosen That Weakens Judgment',
    prompt:
      'Some influences work like a charm: they flatter, hurry, or isolate a person, and they give up judgment. Describe one such influence in modern life. How can a student recognize it, and what practice restores independent judgment?',
    categories: ['Defense against the dark arts', 'Psychology'],
    kind: 'sample',
  },
  {
    id: 'sample-strength-scene',
    weekNumber: null,
    title: 'Strength That Does Not Need a Scene',
    prompt:
      'Peace is sometimes mistaken for softness. Write about a form of strength that does not need a scene, a threat, or a crowd. What did restraint require, and when should restraint have been the wrong choice?',
    categories: ['Art of peace', 'Philosophy'],
    kind: 'sample',
  },
  {
    id: 'sample-sentence-copy',
    weekNumber: null,
    title: 'A Sentence Worth Copying',
    prompt:
      'Choose a sentence from a book you respect. Copy it by hand, then explain what the sentence does: how it moves, what it leaves unsaid, and why a writer might want to imitate it before trying to write a sentence of their own.',
    categories: ['Reading and writing', 'Illustration by hand'],
    kind: 'sample',
  },
  {
    id: 'sample-speaking-room',
    weekNumber: null,
    title: 'Speaking to a Room Can Soften',
    prompt:
      'A good speaker does not merely fill time. Choose an idea you could explain aloud to two listeners. How would you change your pace, examples, and pauses so that both listeners could follow without being asked to perform?',
    categories: ['Oration', 'Reading and writing'],
    kind: 'sample',
  },
  {
    id: 'sample-repair-applause',
    weekNumber: null,
    title: 'The Repair That Needs No Applause',
    prompt:
      'To mend a torn coat, a loose hinge, or a broken tool is to enter a conversation with the object. Describe a repair you have made or watched closely. What knowledge did the repair require, and why is that mending worth doing well?',
    categories: ['Building, fixing, and mending'],
    kind: 'sample',
  },
  {
    id: 'sample-rhythm-room',
    weekNumber: null,
    title: 'When Rhythm Holds a Room Together',
    prompt:
      'Music can gather people who do not share a language. Explain how rhythm, silence, and repeated phrases can change the feeling of a room, and how song, chant, or plain text know well.',
    categories: ['Music and vibration', 'Oration'],
    kind: 'sample',
  },
  {
    id: 'sample-stewardship',
    weekNumber: null,
    title: 'Stewardship Begins Nearby',
    prompt:
      'Care for the natural world often begins with a place a person can walk to. Describe a nearby landscape, water, or creature that deserves attention. What threatens it, and what exchange of care would count as stewardship rather than decoration?',
    categories: ['Natural environment', 'Civics'],
    kind: 'sample',
  },
  {
    id: 'sample-drawing-eye',
    weekNumber: null,
    title: 'Drawing What the Eye Usually Skips',
    prompt:
      'Illustration by hand asks the eye to stay with a thing longer than habit prefers. Draw, or describe in careful words, an ordinary object as if you would have to make another, and how might that looking change the way you later think in writing?',
    categories: ['Illustration by hand', 'Reading and writing'],
    kind: 'sample',
  },
  {
    id: 'sample-wonder-judgment',
    weekNumber: null,
    title: 'Wonder Without Surrendering Judgment',
    prompt:
      'Reports of unusual things in the sky invite both wonder and haste. How should a careful thinker treat a claim that is strange, incomplete, and widely argued? What kinds of evidence would be needed, and how can wonder and uncertainty remain honest uncertainty?',
    categories: ['USO/UAP/UFO and extraterrestrials', 'Philosophy'],
    kind: 'sample',
  },
  {
    id: 'sample-fair-watch',
    weekNumber: null,
    title: 'A Fair Watch Keeping in Public',
    prompt:
      'A community depends on rules that people keep even when no one is watching. Choose one civic habit — voting, serving on a jury, speaking at a meeting, or paying a fair share — and explain why that habit happens when it is treated as a private custom, not a public trust.',
    categories: ['Civics', 'History'],
    kind: 'sample',
  },
  {
    id: 'sample-money-mood',
    weekNumber: null,
    title: 'Money as a Tool, Not a Mood',
    prompt:
      'Money can serve a household or ruin it. Explain the difference between spending that answers a real need and spending that answers a passing feeling. How should a young person learn to tell those two uses apart before payday arrives?',
    categories: ['Finance and money', 'Psychology'],
    kind: 'sample',
  },
  {
    id: 'sample-manifest-practice',
    weekNumber: null,
    title: 'Intention After the First Draft',
    prompt:
      'A wish is not yet a plan. Write about a goal you care about. What daily practice would make that intention visible in your work, and how would you know the difference between hoping and actually building?',
    categories: ['Manifestation', 'Psychology'],
    kind: 'sample',
  },
]

export const BONUS_QUESTIONS: Question[] = [
  {
    id: 'bonus-repeat-week',
    weekNumber: null,
    title: 'Return to a Question You Already Wrote',
    prompt:
      'Choose a weekly question you have already answered. Write again, without looking at the first essay. What changed in your thinking, and what still needs a clearer reason?',
    categories: ['Reading and writing', 'Philosophy'],
    kind: 'bonus',
  },
  {
    id: 'bonus-two-truths',
    weekNumber: null,
    title: 'Hold Two Truths at Once',
    prompt:
      'Name a public question on which thoughtful people disagree. State the strongest case on each side, then write which claim you find more persuasive and why the other side still deserves a fair hearing.',
    categories: ['Civics', 'Oration'],
    kind: 'bonus',
  },
]

export const SAMPLE_ARCHIVE: ArchiveEntry[] = [
  {
    id: 'archive-sample-1',
    weekNumber: 2,
    prompt: 'Explore the health of the American election system.',
    categories: ['Civics', 'Current events'],
    thinkerHandle: 'Sample — North Desk',
    awardTitle: 'Sample Laurel — Clear Seeing',
    excerpt:
      'A healthy election is not only a count of votes. It is a public habit of telling the truth about how votes are kept, challenged, and trusted. This sample essay is labeled as a sample and is not a real winning submission.',
    sample: true,
  },
  {
    id: 'archive-sample-2',
    weekNumber: 3,
    prompt: 'What presidential term is Trump currently in? 1st, 2nd, 3rd?',
    categories: ['Current events', 'Civics'],
    thinkerHandle: 'Sample — River Quill',
    awardTitle: 'Sample Laurel — Steady Facts',
    excerpt:
      'Before arguing about a presidency, a thinker has to get the calendar right. This sample archive entry shows how a winning essay might open. It is labeled as a sample.',
    sample: true,
  },
  {
    id: 'archive-sample-3',
    weekNumber: 4,
    prompt: 'What is most important, spiritual, mental, or physical power.',
    categories: ['Philosophy', 'Longevity and health', 'Psychic arts'],
    thinkerHandle: 'Sample — Lamp House',
    awardTitle: 'Sample Laurel — Balanced Strength',
    excerpt:
      'Power that lives in only one room of a person will eventually lean. This sample winning essay is included so newcomers can see the archive layout. It is not a real contest result.',
    sample: true,
  },
]

export const ALL_QUESTIONS: Question[] = [
  GET_STARTED_QUESTION,
  ...WEEKLY_QUESTIONS,
  ...SAMPLE_LIBRARY,
  ...BONUS_QUESTIONS,
]

export function questionById(id: string): Question | undefined {
  return ALL_QUESTIONS.find((question) => question.id === id)
}

export function questionForRoute(id: string): Question | undefined {
  const weekMatch = /^week-(\d+)$/.exec(id)
  if (weekMatch) {
    const weekNumber = Number(weekMatch[1])
    return WEEKLY_QUESTIONS.find((question) => question.weekNumber === weekNumber) ?? questionById(id)
  }
  return questionById(id)
}

export function currentWeekNumber(questionId: string, storedWeek: number | null): number | null {
  return questionById(questionId)?.weekNumber ?? storedWeek
}

export function promptMain(question: Question): string {
  if (!question.bonus) return question.prompt
  return question.prompt.endsWith(` ${question.bonus}`)
    ? question.prompt.slice(0, -question.bonus.length).trim()
    : question.prompt
}

export function matchesCategory(question: Question, category: string | 'all'): boolean {
  if (category === 'all') return true
  return question.categories.includes(category)
}
