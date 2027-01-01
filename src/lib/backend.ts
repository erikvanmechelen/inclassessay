import type {
  Essay,
  EssayFilters,
  FeedbackNote,
  NewsletterSignupInput,
  NewsletterSubscriber,
  Profile,
  SignUpInput,
  SubmitEssayInput,
} from '../types'
import {
  demoAttachPreviews,
  demoCurrentProfile,
  demoFileUrl,
  demoFilterEssays,
  demoListEssays,
  demoListFeedback,
  demoListNewsletter,
  demoListProfiles,
  demoSaveFeedback,
  demoSubscribeNewsletter,
  demoSetPaid,
  demoSignIn,
  demoSignUp,
  demoSubmitEssay,
  demoUpdateEssay,
  demoUpdateProfile,
  initDemoStore,
  setDemoSessionUserId,
} from './demoStore'
import { createId } from './ids'
import {
  mapEssay,
  mapFeedback,
  mapNewsletter,
  mapProfile,
  type EssayRow,
  type FeedbackRow,
  type NewsletterRow,
  type ProfileRow,
} from './mappers'
import { currentWeekNumber } from '../data/catalog'
import { HANDWRITTEN_BUCKET, isSupabaseConfigured, supabase } from './supabase'

export const backendMode = isSupabaseConfigured ? 'supabase' : 'demo'

function requireClient() {
  if (!supabase) throw new Error('Supabase is not configured.')
  return supabase
}

function withCurrentWeek(essay: Essay): Essay {
  return { ...essay, weekNumber: currentWeekNumber(essay.questionId, essay.weekNumber) }
}

async function withPreviews(essays: Essay[]): Promise<Essay[]> {
  const resolved = essays.map(withCurrentWeek)
  if (backendMode === 'demo') {
    return Promise.all(resolved.map((essay) => demoAttachPreviews(essay)))
  }
  const client = requireClient()
  return Promise.all(
    resolved.map(async (essay) => {
      const handwritten = await Promise.all(
        essay.handwritten.map(async (file) => {
          const { data } = await client.storage
            .from(HANDWRITTEN_BUCKET)
            .createSignedUrl(file.path, 60 * 60)
          return { ...file, previewUrl: data?.signedUrl }
        }),
      )
      return { ...essay, handwritten }
    }),
  )
}

export async function getCurrentProfile(): Promise<Profile | null> {
  if (backendMode === 'demo') {
    initDemoStore()
    return demoCurrentProfile()
  }
  const client = requireClient()
  const { data } = await client.auth.getUser()
  if (!data.user) return null
  const { data: row, error } = await client
    .from('profiles')
    .select('*')
    .eq('id', data.user.id)
    .maybeSingle()
  if (error) throw error
  if (!row) {
    return {
      id: data.user.id,
      email: data.user.email ?? '',
      displayName: (data.user.user_metadata?.display_name as string) || 'Thinker',
      thinkerHandle: (data.user.user_metadata?.thinker_handle as string) || 'Thinker',
      ageBand: '16+',
      role: 'thinker',
      isPaid: false,
    }
  }
  return mapProfile(row as ProfileRow)
}

export async function signUp(input: SignUpInput): Promise<Profile> {
  if (backendMode === 'demo') return demoSignUp(input)
  const client = requireClient()
  const { data, error } = await client.auth.signUp({
    email: input.email.trim(),
    password: input.password,
    options: {
      data: {
        display_name: input.displayName.trim(),
        thinker_handle: input.thinkerHandle.trim(),
        age_band: input.ageBand,
      },
    },
  })
  if (error) throw error
  if (!data.user) throw new Error('Sign up did not return a user.')
  if (data.session) {
    await client.from('profiles').upsert({
      id: data.user.id,
      email: input.email.trim(),
      display_name: input.displayName.trim(),
      thinker_handle: input.thinkerHandle.trim(),
      age_band: input.ageBand,
    })
  }
  const profile = await getCurrentProfile()
  if (!profile) throw new Error('Account created. Check your email if confirmation is required, then sign in.')
  return profile
}

export async function signIn(email: string, password: string): Promise<Profile> {
  if (backendMode === 'demo') return demoSignIn(email, password)
  const client = requireClient()
  const { error } = await client.auth.signInWithPassword({ email: email.trim(), password })
  if (error) throw error
  const profile = await getCurrentProfile()
  if (!profile) throw new Error('Signed in, but no profile was found.')
  return profile
}

export async function sendMagicLink(email: string): Promise<void> {
  if (backendMode === 'demo') {
    throw new Error('Magic links need a connected Supabase project. Use email and password in Demo Mode.')
  }
  const client = requireClient()
  const { error } = await client.auth.signInWithOtp({
    email: email.trim(),
    options: { emailRedirectTo: `${window.location.origin}/` },
  })
  if (error) throw error
}

export async function signOut(): Promise<void> {
  if (backendMode === 'demo') {
    setDemoSessionUserId(null)
    return
  }
  const client = requireClient()
  const { error } = await client.auth.signOut()
  if (error) throw error
}

export async function updateProfile(
  patch: Partial<Pick<Profile, 'displayName' | 'thinkerHandle' | 'ageBand'>>,
): Promise<Profile> {
  if (backendMode === 'demo') return demoUpdateProfile(patch)
  const client = requireClient()
  const profile = await getCurrentProfile()
  if (!profile) throw new Error('Sign in to update a profile.')
  const { error } = await client
    .from('profiles')
    .update({
      display_name: patch.displayName ?? profile.displayName,
      thinker_handle: patch.thinkerHandle ?? profile.thinkerHandle,
      age_band: patch.ageBand ?? profile.ageBand,
    })
    .eq('id', profile.id)
  if (error) throw error
  const next = await getCurrentProfile()
  if (!next) throw new Error('Profile could not be reloaded.')
  return next
}

export async function listMyEssays(): Promise<Essay[]> {
  const profile = await getCurrentProfile()
  if (!profile) return []
  if (backendMode === 'demo') {
    return withPreviews(demoListEssays().filter((essay) => essay.userId === profile.id))
  }
  const client = requireClient()
  const { data, error } = await client
    .from('essays')
    .select('*')
    .eq('user_id', profile.id)
    .order('created_at', { ascending: false })
  if (error) throw error
  return withPreviews((data as EssayRow[]).map(mapEssay))
}

export async function listWinningEssays(): Promise<Essay[]> {
  if (backendMode === 'demo') {
    return withPreviews(demoListEssays().filter((essay) => essay.isWinner))
  }
  const client = requireClient()
  const { data, error } = await client
    .from('essays')
    .select('*')
    .eq('is_winner', true)
    .order('created_at', { ascending: false })
  if (error) throw error
  return withPreviews((data as EssayRow[]).map(mapEssay))
}

export async function submitEssay(input: SubmitEssayInput): Promise<Essay> {
  const profile = await getCurrentProfile()
  if (!profile) throw new Error('Sign in to submit an essay.')
  if (!input.pledgeAccepted) throw new Error('The human-authorship pledge is required.')
  if (!input.typedBody.trim() && input.files.length === 0) {
    throw new Error('Type the essay or upload handwritten pages before submitting.')
  }
  if (input.question.kind === 'tbd') {
    throw new Error('This week is still a TBD slot. Choose a posted question.')
  }
  if (backendMode === 'demo') return demoSubmitEssay(profile, input)

  const client = requireClient()
  const essayId = createId('essay')
  const handwritten = []
  for (const file of input.files) {
    const path = `${profile.id}/${essayId}/${file.name}`
    const { error: uploadError } = await client.storage
      .from(HANDWRITTEN_BUCKET)
      .upload(path, file, { upsert: false, contentType: file.type })
    if (uploadError) throw uploadError
    handwritten.push({
      name: file.name,
      mime: file.type || 'application/octet-stream',
      path,
    })
  }

  const { data, error } = await client
    .from('essays')
    .insert({
      id: essayId,
      user_id: profile.id,
      thinker_handle: profile.thinkerHandle,
      week_number: input.question.weekNumber,
      question_id: input.question.id,
      question_text: input.question.prompt,
      categories: input.question.categories,
      age_band: input.ageBand,
      typed_body: input.typedBody.trim(),
      outline: input.outline.trim(),
      handwritten,
      pledge_accepted: true,
      status: 'new',
      is_winner: false,
    })
    .select('*')
    .single()
  if (error) throw error
  const [essay] = await withPreviews([mapEssay(data as EssayRow)])
  return essay
}

export async function listMyFeedback(): Promise<FeedbackNote[]> {
  const essays = await listMyEssays()
  const ids = essays.map((essay) => essay.id)
  if (ids.length === 0) return []
  if (backendMode === 'demo') {
    return demoListFeedback().filter((note) => ids.includes(note.essayId))
  }
  const client = requireClient()
  const { data, error } = await client.from('feedback_notes').select('*').in('essay_id', ids)
  if (error) throw error
  return (data as FeedbackRow[]).map(mapFeedback)
}

export async function adminListEssays(filters: EssayFilters): Promise<Essay[]> {
  if (backendMode === 'demo') {
    return withPreviews(demoFilterEssays(demoListEssays(), filters))
  }
  const client = requireClient()
  let query = client.from('essays').select('*').order('created_at', { ascending: false })
  if (filters.ageBand && filters.ageBand !== 'all') query = query.eq('age_band', filters.ageBand)
  if (filters.status && filters.status !== 'all') query = query.eq('status', filters.status)
  const { data, error } = await query
  if (error) throw error
  let essays = (data as EssayRow[]).map(mapEssay).map(withCurrentWeek)
  if (filters.weekNumber && filters.weekNumber !== 'all') {
    essays = essays.filter((essay) => essay.weekNumber === filters.weekNumber)
  }
  if (filters.category && filters.category !== 'all') {
    essays = essays.filter((essay) => essay.categories.includes(filters.category as string))
  }
  return withPreviews(essays)
}

export async function adminListProfiles(): Promise<Profile[]> {
  if (backendMode === 'demo') return demoListProfiles()
  const client = requireClient()
  const { data, error } = await client.from('profiles').select('*').order('created_at', { ascending: false })
  if (error) throw error
  return (data as ProfileRow[]).map(mapProfile)
}

export async function adminUpdateEssay(
  essayId: string,
  patch: Partial<Pick<Essay, 'status' | 'isWinner' | 'awardTitle'>>,
): Promise<void> {
  if (backendMode === 'demo') {
    demoUpdateEssay(essayId, patch)
    return
  }
  const client = requireClient()
  const { error } = await client
    .from('essays')
    .update({
      status: patch.isWinner ? 'winner' : patch.status,
      is_winner: patch.isWinner,
      award_title: patch.awardTitle,
    })
    .eq('id', essayId)
  if (error) throw error
}

export async function adminSaveFeedback(
  essayId: string,
  craftNotes: string,
  reasoningNotes: string,
  reviewComment = '',
): Promise<void> {
  if (backendMode === 'demo') {
    demoSaveFeedback(essayId, craftNotes, reasoningNotes, reviewComment)
    return
  }
  const client = requireClient()
  const profile = await getCurrentProfile()
  const { error } = await client.from('feedback_notes').upsert(
    {
      essay_id: essayId,
      admin_id: profile?.id,
      craft_notes: craftNotes,
      reasoning_notes: reasoningNotes,
      review_comment: reviewComment,
    },
    { onConflict: 'essay_id' },
  )
  if (error) throw error
  await adminUpdateEssay(essayId, { status: 'reviewed' })
}

export async function adminListFeedback(): Promise<FeedbackNote[]> {
  if (backendMode === 'demo') return demoListFeedback()
  const client = requireClient()
  const { data, error } = await client.from('feedback_notes').select('*')
  if (error) throw error
  return (data as FeedbackRow[]).map(mapFeedback)
}

export async function subscribeNewsletter(input: NewsletterSignupInput): Promise<NewsletterSubscriber> {
  const profile = await getCurrentProfile()
  if (backendMode === 'demo') {
    return demoSubscribeNewsletter(input, input.segment === 'member' ? profile?.id ?? null : null)
  }
  const client = requireClient()
  const { data, error } = await client
    .from('newsletter_subscribers')
    .upsert(
      {
        email: input.email.trim().toLowerCase(),
        name: input.name?.trim() ?? '',
        segment: input.segment,
        user_id: input.segment === 'member' ? profile?.id ?? null : null,
      },
      { onConflict: 'email,segment' },
    )
    .select('*')
    .single()
  if (error) throw error
  return mapNewsletter(data as NewsletterRow)
}

export async function adminListNewsletter(): Promise<NewsletterSubscriber[]> {
  if (backendMode === 'demo') return demoListNewsletter()
  const client = requireClient()
  const { data, error } = await client
    .from('newsletter_subscribers')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data as NewsletterRow[]).map(mapNewsletter)
}

export async function adminSetPaid(userId: string, isPaid: boolean): Promise<void> {
  if (backendMode === 'demo') {
    demoSetPaid(userId, isPaid)
    return
  }
  const client = requireClient()
  const { error } = await client.from('profiles').update({ is_paid: isPaid }).eq('id', userId)
  if (error) throw error
}

export async function filePreviewUrl(path: string): Promise<string | null> {
  if (backendMode === 'demo') return demoFileUrl(path)
  const client = requireClient()
  const { data } = await client.storage.from(HANDWRITTEN_BUCKET).createSignedUrl(path, 60 * 60)
  return data?.signedUrl ?? null
}

export function onAuthChange(callback: () => void): () => void {
  if (backendMode === 'demo' || !supabase) return () => undefined
  const { data } = supabase.auth.onAuthStateChange(() => callback())
  return () => data.subscription.unsubscribe()
}
