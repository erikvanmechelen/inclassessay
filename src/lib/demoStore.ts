import type {
  AgeBand,
  Essay,
  EssayFilters,
  FeedbackNote,
  MemberRole,
  NewsletterSignupInput,
  NewsletterSubscriber,
  Profile,
  SignUpInput,
  SubmitEssayInput,
} from '../types'
import { createId, nowIso } from './ids'

const USERS_KEY = 'ice.demo.users'
const SESSION_KEY = 'ice.demo.session'
const ESSAYS_KEY = 'ice.demo.essays'
const FEEDBACK_KEY = 'ice.demo.feedback'
const NEWSLETTER_KEY = 'ice.demo.newsletter'
const ADMIN_KEY = 'ice.demo.adminDesk'
const PAID_PREVIEW_KEY = 'ice.demo.paidPreview'
const DB_NAME = 'ice-demo-files'
const STORE_NAME = 'handwritten'

export interface DemoUserRecord extends Profile {
  password: string
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function putFile(path: string, file: Blob) {
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).put(file, path)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
  db.close()
}

async function getFile(path: string): Promise<Blob | null> {
  const db = await openDb()
  const blob = await new Promise<Blob | null>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')
    const request = tx.objectStore(STORE_NAME).get(path)
    request.onsuccess = () => resolve((request.result as Blob | undefined) ?? null)
    request.onerror = () => reject(request.error)
  })
  db.close()
  return blob
}

function seedIfNeeded() {
  const users = readJson<DemoUserRecord[]>(USERS_KEY, [])
  if (users.length > 0) return

  const admin: DemoUserRecord = {
    id: 'demo-admin',
    email: 'erik@demo.ice',
    password: 'review-desk',
    displayName: 'Erik',
    thinkerHandle: 'Desk Keeper',
    ageBand: '16+',
    role: 'admin',
    isPaid: true,
  }
  const sample: DemoUserRecord = {
    id: 'demo-sample-thinker',
    email: 'thinker@demo.ice',
    password: 'think-then-write',
    displayName: 'Sample Thinker',
    thinkerHandle: 'Sample Quill',
    ageBand: '11-15',
    role: 'thinker',
    isPaid: false,
  }
  writeJson(USERS_KEY, [admin, sample])

  const sampleEssay: Essay = {
    id: 'demo-sample-essay',
    userId: sample.id,
    thinkerHandle: sample.thinkerHandle,
    weekNumber: 1,
    questionId: 'week-1',
    questionText: 'Explore the health of the American election system.',
    categories: ['Civics', 'Current events'],
    ageBand: '11-15',
    typedBody:
      'This is a sample Week 1 submission stored in Demo Mode so the Admin Review Desk can be tested before a real cloud account exists. A healthy election needs honest counting, public trust, and citizens who can explain why the rules matter.',
    outline: '1. Counting 2. Trust 3. Citizen duty',
    handwritten: [],
    pledgeAccepted: true,
    status: 'new',
    isWinner: false,
    awardTitle: null,
    createdAt: nowIso(),
  }
  writeJson(ESSAYS_KEY, [sampleEssay])
  writeJson(FEEDBACK_KEY, [])
}

export function initDemoStore() {
  seedIfNeeded()
}

export function getDemoUsers(): DemoUserRecord[] {
  seedIfNeeded()
  return readJson<DemoUserRecord[]>(USERS_KEY, [])
}

function saveUsers(users: DemoUserRecord[]) {
  writeJson(USERS_KEY, users)
}

export function getDemoSessionUserId(): string | null {
  return localStorage.getItem(SESSION_KEY)
}

export function setDemoSessionUserId(id: string | null) {
  if (id) localStorage.setItem(SESSION_KEY, id)
  else localStorage.removeItem(SESSION_KEY)
}

export function getDemoAdminDesk(): boolean {
  return localStorage.getItem(ADMIN_KEY) === '1'
}

export function setDemoAdminDesk(on: boolean) {
  localStorage.setItem(ADMIN_KEY, on ? '1' : '0')
}

export function getDemoPaidPreview(): boolean {
  return localStorage.getItem(PAID_PREVIEW_KEY) === '1'
}

export function setDemoPaidPreview(on: boolean) {
  localStorage.setItem(PAID_PREVIEW_KEY, on ? '1' : '0')
}

export function demoProfileFromUser(user: DemoUserRecord, sessionPreview = false): Profile {
  const paidPreview = sessionPreview && getDemoPaidPreview()
  return {
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    thinkerHandle: user.thinkerHandle,
    ageBand: user.ageBand,
    role: sessionPreview && getDemoAdminDesk() ? 'admin' : user.role,
    isPaid: paidPreview || user.isPaid,
  }
}

export function demoSignUp(input: SignUpInput): Profile {
  const users = getDemoUsers()
  if (users.some((user) => user.email.toLowerCase() === input.email.toLowerCase())) {
    throw new Error('An account with that email already exists in this browser.')
  }
  const user: DemoUserRecord = {
    id: createId('demo'),
    email: input.email.trim(),
    password: input.password,
    displayName: input.displayName.trim(),
    thinkerHandle: input.thinkerHandle.trim(),
    ageBand: input.ageBand,
    role: 'thinker',
    isPaid: false,
  }
  saveUsers([...users, user])
  setDemoSessionUserId(user.id)
  return demoProfileFromUser(user, true)
}

export function demoSignIn(email: string, password: string): Profile {
  const user = getDemoUsers().find(
    (entry) => entry.email.toLowerCase() === email.trim().toLowerCase(),
  )
  if (!user || user.password !== password) {
    throw new Error('Email or password did not match a Demo Mode account.')
  }
  setDemoSessionUserId(user.id)
  return demoProfileFromUser(user, true)
}

export function demoCurrentProfile(): Profile | null {
  const id = getDemoSessionUserId()
  if (!id) return null
  const user = getDemoUsers().find((entry) => entry.id === id)
  return user ? demoProfileFromUser(user, true) : null
}

export function demoUpdateProfile(
  patch: Partial<Pick<Profile, 'displayName' | 'thinkerHandle' | 'ageBand'>>,
): Profile {
  const id = getDemoSessionUserId()
  if (!id) throw new Error('Sign in to update a profile.')
  const users = getDemoUsers()
  const next = users.map((user) => (user.id === id ? { ...user, ...patch } : user))
  saveUsers(next)
  const updated = next.find((user) => user.id === id)
  if (!updated) throw new Error('Profile not found.')
  return demoProfileFromUser(updated, true)
}

export function demoListEssays(): Essay[] {
  seedIfNeeded()
  return readJson<Essay[]>(ESSAYS_KEY, [])
}

function persistableEssay(essay: Essay): Essay {
  return {
    ...essay,
    handwritten: essay.handwritten.map(({ name, mime, path }) => ({ name, mime, path })),
  }
}

function saveEssays(essays: Essay[]) {
  writeJson(ESSAYS_KEY, essays.map(persistableEssay))
}

export async function demoAttachPreviews(essay: Essay): Promise<Essay> {
  const handwritten = await Promise.all(
    essay.handwritten.map(async (file) => {
      const blob = await getFile(file.path)
      if (!blob) return { name: file.name, mime: file.mime, path: file.path }
      return { name: file.name, mime: file.mime, path: file.path, previewUrl: URL.createObjectURL(blob) }
    }),
  )
  return { ...essay, handwritten }
}

export async function demoSubmitEssay(
  profile: Profile,
  input: SubmitEssayInput,
): Promise<Essay> {
  const essayId = createId('essay')
  const handwritten = []
  for (const file of input.files) {
    const path = `${profile.id}/${essayId}/${file.name}`
    await putFile(path, file)
    handwritten.push({
      name: file.name,
      mime: file.type || 'application/octet-stream',
      path,
      previewUrl: URL.createObjectURL(file),
    })
  }
  const essay: Essay = {
    id: essayId,
    userId: profile.id,
    thinkerHandle: profile.thinkerHandle,
    weekNumber: input.question.weekNumber,
    questionId: input.question.id,
    questionText: input.question.prompt,
    categories: input.question.categories,
    ageBand: input.ageBand,
    typedBody: input.typedBody.trim(),
    outline: input.outline.trim(),
    handwritten,
    pledgeAccepted: input.pledgeAccepted,
    status: 'new',
    isWinner: false,
    awardTitle: null,
    createdAt: nowIso(),
  }
  saveEssays([essay, ...demoListEssays()])
  return essay
}

export function demoFilterEssays(essays: Essay[], filters: EssayFilters): Essay[] {
  return essays.filter((essay) => {
    if (filters.weekNumber && filters.weekNumber !== 'all' && essay.weekNumber !== filters.weekNumber) {
      return false
    }
    if (filters.category && filters.category !== 'all' && !essay.categories.includes(filters.category)) {
      return false
    }
    if (filters.ageBand && filters.ageBand !== 'all' && essay.ageBand !== filters.ageBand) {
      return false
    }
    if (filters.status && filters.status !== 'all' && essay.status !== filters.status) {
      return false
    }
    return true
  })
}

export function demoUpdateEssay(
  essayId: string,
  patch: Partial<Pick<Essay, 'status' | 'isWinner' | 'awardTitle'>>,
): Essay {
  const essays = demoListEssays()
  const next = essays.map((essay) => {
    if (essay.id !== essayId) return essay
    const isWinner = patch.isWinner ?? essay.isWinner
    return {
      ...essay,
      ...patch,
      isWinner,
      status: isWinner ? 'winner' : (patch.status ?? essay.status),
    }
  })
  saveEssays(next)
  const updated = next.find((essay) => essay.id === essayId)
  if (!updated) throw new Error('Essay not found.')
  return updated
}

export function demoListFeedback(): FeedbackNote[] {
  return readJson<FeedbackNote[]>(FEEDBACK_KEY, []).map((note) => ({
    ...note,
    reviewComment: note.reviewComment ?? '',
  }))
}

export function demoSaveFeedback(
  essayId: string,
  craftNotes: string,
  reasoningNotes: string,
  reviewComment = '',
): FeedbackNote {
  const notes = demoListFeedback()
  const existing = notes.find((note) => note.essayId === essayId)
  const stamp = nowIso()
  const saved: FeedbackNote = existing
    ? { ...existing, craftNotes, reasoningNotes, reviewComment, updatedAt: stamp }
    : {
        id: createId('feedback'),
        essayId,
        craftNotes,
        reasoningNotes,
        reviewComment,
        createdAt: stamp,
        updatedAt: stamp,
      }
  writeJson(
    FEEDBACK_KEY,
    existing ? notes.map((note) => (note.essayId === essayId ? saved : note)) : [saved, ...notes],
  )
  const essay = demoListEssays().find((entry) => entry.id === essayId)
  if (essay && essay.status === 'new') {
    demoUpdateEssay(essayId, { status: 'reviewed' })
  }
  return saved
}

export function demoSetPaid(userId: string, isPaid: boolean): Profile {
  const users = getDemoUsers()
  const next = users.map((user) => (user.id === userId ? { ...user, isPaid } : user))
  saveUsers(next)
  const updated = next.find((user) => user.id === userId)
  if (!updated) throw new Error('Thinker not found.')
  return demoProfileFromUser(updated)
}

export function demoListProfiles(): Profile[] {
  return getDemoUsers().map((user) => demoProfileFromUser(user))
}

export async function demoFileUrl(path: string): Promise<string | null> {
  const blob = await getFile(path)
  return blob ? URL.createObjectURL(blob) : null
}

export function demoListNewsletter(): NewsletterSubscriber[] {
  return readJson<NewsletterSubscriber[]>(NEWSLETTER_KEY, [])
}

export function demoSubscribeNewsletter(
  input: NewsletterSignupInput,
  userId: string | null,
): NewsletterSubscriber {
  const email = input.email.trim().toLowerCase()
  if (!email || !email.includes('@')) throw new Error('Enter a valid email address.')
  const current = demoListNewsletter()
  const existing = current.find((entry) => entry.email === email && entry.segment === input.segment)
  if (existing) return existing
  const saved: NewsletterSubscriber = {
    id: createId('newsletter'),
    email,
    name: input.name?.trim() ?? '',
    segment: input.segment,
    userId,
    createdAt: nowIso(),
  }
  writeJson(NEWSLETTER_KEY, [saved, ...current])
  return saved
}

export type { AgeBand, MemberRole }
