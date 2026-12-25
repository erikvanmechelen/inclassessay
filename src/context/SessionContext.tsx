import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  backendMode,
  getCurrentProfile,
  listMyEssays,
  listMyFeedback,
  onAuthChange,
  signOut as backendSignOut,
} from '../lib/backend'
import {
  getDemoAdminDesk,
  getDemoPaidPreview,
  setDemoAdminDesk,
  setDemoPaidPreview,
} from '../lib/demoStore'
import { computeUnlocks } from '../lib/unlocks'
import type { Essay, FeedbackNote, Profile, Unlocks } from '../types'

interface SessionValue {
  ready: boolean
  mode: 'demo' | 'supabase'
  profile: Profile | null
  essays: Essay[]
  feedback: FeedbackNote[]
  unlocks: Unlocks
  demoAdminDesk: boolean
  demoPaidPreview: boolean
  authOpen: boolean
  error: string | null
  openAuth: () => void
  closeAuth: () => void
  refresh: () => Promise<void>
  signOut: () => Promise<void>
  setDemoAdmin: (on: boolean) => Promise<void>
  setPaidPreview: (on: boolean) => Promise<void>
}

const SessionContext = createContext<SessionValue | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [essays, setEssays] = useState<Essay[]>([])
  const [feedback, setFeedback] = useState<FeedbackNote[]>([])
  const [demoAdminDesk, setDemoAdminDeskState] = useState(false)
  const [demoPaidPreview, setDemoPaidPreviewState] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    try {
      setError(null)
      const nextProfile = await getCurrentProfile()
      setProfile(nextProfile)
      if (backendMode === 'demo') {
        setDemoAdminDeskState(getDemoAdminDesk())
        setDemoPaidPreviewState(getDemoPaidPreview())
      }
      if (nextProfile) {
        const [nextEssays, nextFeedback] = await Promise.all([listMyEssays(), listMyFeedback()])
        setEssays(nextEssays)
        setFeedback(nextFeedback)
      } else {
        setEssays([])
        setFeedback([])
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load the thinker desk.')
    } finally {
      setReady(true)
    }
  }, [])

  useEffect(() => {
    void refresh()
    return onAuthChange(() => {
      void refresh()
    })
  }, [refresh])

  const unlocks = useMemo(
    () => computeUnlocks(essays, Boolean(profile?.isPaid)),
    [essays, profile?.isPaid],
  )

  const value: SessionValue = {
    ready,
    mode: backendMode,
    profile,
    essays,
    feedback,
    unlocks,
    demoAdminDesk,
    demoPaidPreview,
    authOpen,
    error,
    openAuth: () => setAuthOpen(true),
    closeAuth: () => setAuthOpen(false),
    refresh,
    signOut: async () => {
      await backendSignOut()
      await refresh()
    },
    setDemoAdmin: async (on) => {
      setDemoAdminDesk(on)
      await refresh()
    },
    setPaidPreview: async (on) => {
      setDemoPaidPreview(on)
      await refresh()
    },
  }

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  const value = useContext(SessionContext)
  if (!value) throw new Error('useSession must be used within SessionProvider')
  return value
}
