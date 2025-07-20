import { createClient } from '@supabase/supabase-js'

// 本番環境用直接設定（環境変数問題の完全回避）
const PRODUCTION_SUPABASE_URL = 'https://ewjfnquypoeyoicmgbnp.supabase.co'
const PRODUCTION_SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV3amZucXV5cG9leW9pY21nYm5wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEzNDU1MjYsImV4cCI6MjA2NjkyMTUyNn0.546O8Q0S3kIGvLnZ_xK5MrrCFQBhcJ-jwePDaz4KK_Qo'

// Safe Supabase client creation
function createSupabaseClient() {
  try {
    console.log('Creating Supabase client with production settings')
    
    return createClient(PRODUCTION_SUPABASE_URL, PRODUCTION_SUPABASE_ANON_KEY, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        flowType: 'pkce',
        debug: false,
      },
    })
  } catch (error) {
    console.error('Failed to create Supabase client:', error)
    throw error
  }
}

export const supabase = createSupabaseClient()