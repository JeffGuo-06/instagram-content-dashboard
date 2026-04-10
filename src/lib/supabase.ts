import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { Database } from '@/types/database'

let supabaseInstance: SupabaseClient<Database> | null = null

function getSupabaseUrl(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_URL || ''
}

function getSupabaseAnonKey(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
}

// Lazy initialization to avoid build-time errors
export function getSupabase(): SupabaseClient<Database> {
  const url = getSupabaseUrl()
  const key = getSupabaseAnonKey()

  if (!url || !key) {
    throw new Error('Supabase URL and anon key are required')
  }

  if (!supabaseInstance) {
    supabaseInstance = createClient<Database>(url, key)
  }
  return supabaseInstance
}

// For backwards compatibility
export const supabase = {
  get client() {
    return getSupabase()
  }
}

// Server-side client with service role (for API routes)
export function createServerClient(): SupabaseClient<Database> {
  const url = getSupabaseUrl()
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const anonKey = getSupabaseAnonKey()

  if (!url) {
    throw new Error('Supabase URL is required')
  }

  const key = serviceRoleKey || anonKey
  if (!key) {
    throw new Error('Supabase key is required')
  }

  return createClient<Database>(url, key)
}
