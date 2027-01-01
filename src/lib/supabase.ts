import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const LIVE_SUPABASE_URL = 'https://vmkjakhlqrmvhnuhbirv.supabase.co'

function readEnv(name: 'VITE_SUPABASE_URL' | 'VITE_SUPABASE_ANON_KEY' | 'SUPABASE_URL' | 'SUPABASE_ANON_KEY') {
  const value = import.meta.env[name]
  return typeof value === 'string' ? value.trim() : ''
}

const anonKey = readEnv('VITE_SUPABASE_ANON_KEY') || readEnv('SUPABASE_ANON_KEY')
const url = readEnv('VITE_SUPABASE_URL') || readEnv('SUPABASE_URL') || (anonKey ? LIVE_SUPABASE_URL : '')

export const isSupabaseConfigured = Boolean(url && anonKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: 'pkce',
      },
    })
  : null

export const HANDWRITTEN_BUCKET = 'handwritten-essays'
