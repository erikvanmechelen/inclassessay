import type { AgeBand, Essay, EssayStatus, FeedbackNote, HandwrittenFile, MemberRole, Profile } from '../types'

export interface ProfileRow {
  id: string
  email: string | null
  display_name: string | null
  thinker_handle: string | null
  age_band: string | null
  role: string | null
  is_paid: boolean | null
}

export interface EssayRow {
  id: string
  user_id: string
  thinker_handle: string | null
  week_number: number | null
  question_id: string
  question_text: string
  categories: string[] | null
  age_band: string
  typed_body: string | null
  outline: string | null
  handwritten: HandwrittenFile[] | null
  pledge_accepted: boolean | null
  status: string | null
  is_winner: boolean | null
  award_title: string | null
  created_at: string
}

export interface FeedbackRow {
  id: string
  essay_id: string
  craft_notes: string | null
  reasoning_notes: string | null
  review_comment: string | null
  created_at: string
  updated_at: string
}

export interface NewsletterRow {
  id: string
  email: string
  name: string | null
  segment: string
  user_id: string | null
  created_at: string
}

function asAgeBand(value: string | null | undefined): AgeBand {
  if (value === '6-10' || value === '11-15' || value === '16+') return value
  return '16+'
}

function asRole(value: string | null | undefined): MemberRole {
  return value === 'admin' ? 'admin' : 'thinker'
}

function asStatus(value: string | null | undefined): EssayStatus {
  if (value === 'reviewed' || value === 'winner') return value
  return 'new'
}

export function mapProfile(row: ProfileRow): Profile {
  return {
    id: row.id,
    email: row.email ?? '',
    displayName: row.display_name ?? 'Thinker',
    thinkerHandle: row.thinker_handle ?? 'Thinker',
    ageBand: asAgeBand(row.age_band),
    role: asRole(row.role),
    isPaid: Boolean(row.is_paid),
  }
}

export function mapEssay(row: EssayRow): Essay {
  return {
    id: row.id,
    userId: row.user_id,
    thinkerHandle: row.thinker_handle ?? 'Thinker',
    weekNumber: row.week_number,
    questionId: row.question_id,
    questionText: row.question_text,
    categories: row.categories ?? [],
    ageBand: asAgeBand(row.age_band),
    typedBody: row.typed_body ?? '',
    outline: row.outline ?? '',
    handwritten: row.handwritten ?? [],
    pledgeAccepted: Boolean(row.pledge_accepted),
    status: asStatus(row.status),
    isWinner: Boolean(row.is_winner),
    awardTitle: row.award_title,
    createdAt: row.created_at,
  }
}

export function mapFeedback(row: FeedbackRow): FeedbackNote {
  return {
    id: row.id,
    essayId: row.essay_id,
    craftNotes: row.craft_notes ?? '',
    reasoningNotes: row.reasoning_notes ?? '',
    reviewComment: row.review_comment ?? '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export function mapNewsletter(row: NewsletterRow) {
  return {
    id: row.id,
    email: row.email,
    name: row.name ?? '',
    segment: row.segment === 'member' ? 'member' : 'non_member',
    userId: row.user_id,
    createdAt: row.created_at,
  } as const
}
