export type AgeBand = '6-10' | '11-15' | '16+'
export type EssayStatus = 'new' | 'reviewed' | 'winner'
export type MemberRole = 'thinker' | 'admin'
export type QuestionKind = 'weekly' | 'sample' | 'tbd' | 'bonus' | 'onboarding'
export type NewsletterSegment = 'member' | 'non_member'
export type BackendMode = 'demo' | 'supabase'
export type MapStopId = 'forum' | 'laureates' | 'observatory' | 'tinker'

export interface Profile {
  id: string
  email: string
  displayName: string
  thinkerHandle: string
  ageBand: AgeBand
  role: MemberRole
  isPaid: boolean
}

export interface HandwrittenFile {
  name: string
  mime: string
  path: string
  previewUrl?: string
}

export interface Essay {
  id: string
  userId: string
  thinkerHandle: string
  weekNumber: number | null
  questionId: string
  questionText: string
  categories: string[]
  ageBand: AgeBand
  typedBody: string
  outline: string
  handwritten: HandwrittenFile[]
  pledgeAccepted: boolean
  status: EssayStatus
  isWinner: boolean
  awardTitle: string | null
  createdAt: string
}

export interface FeedbackNote {
  id: string
  essayId: string
  craftNotes: string
  reasoningNotes: string
  reviewComment: string
  createdAt: string
  updatedAt: string
}

export interface NewsletterSubscriber {
  id: string
  email: string
  name: string
  segment: NewsletterSegment
  userId: string | null
  createdAt: string
}

export interface NewsletterSignupInput {
  email: string
  name?: string
  segment: NewsletterSegment
}

export interface Question {
  id: string
  weekNumber: number | null
  prompt: string
  categories: string[]
  kind: QuestionKind
  title?: string
  bonus?: string
}

export interface ArchiveEntry {
  id: string
  weekNumber: number
  prompt: string
  categories: string[]
  thinkerHandle: string
  awardTitle: string
  excerpt: string
  sample: boolean
}

export interface SignUpInput {
  email: string
  password: string
  displayName: string
  thinkerHandle: string
  ageBand: AgeBand
}

export interface SubmitEssayInput {
  question: Question
  ageBand: AgeBand
  typedBody: string
  outline: string
  pledgeAccepted: boolean
  files: File[]
}

export interface EssayFilters {
  weekNumber?: number | 'all'
  category?: string | 'all'
  ageBand?: AgeBand | 'all'
  status?: EssayStatus | 'all'
}

export interface Unlocks {
  essaysCompleted: number
  awardsWon: number
  mapCharted: boolean
  forumOpen: boolean
  laureatesOpen: boolean
  observatoryOpen: boolean
  tinkerOpen: boolean
  rhythmWeeks: number
  onboardingBadge: boolean
}
