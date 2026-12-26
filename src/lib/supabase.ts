import { createClient } from '@supabase/supabase-js'

// The publishable key is public by design. Row Level Security on the Supabase
// project limits anonymous visitors to reading portfolio content and inserting
// contact messages only.
const url = import.meta.env.VITE_SUPABASE_URL ?? 'https://jrrmviplymoamxylllgh.supabase.co'
const publishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? 'sb_publishable_rvMp_GX9kQt_UU8pkiW5rg_T8NKh7ZR'

export const supabase = createClient(url, publishableKey, {
  auth: { persistSession: false },
})

export const isSupabaseConfigured =
  Boolean(import.meta.env.VITE_SUPABASE_URL) || url.startsWith('https://')
