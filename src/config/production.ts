// 本番環境専用設定（環境変数問題の緊急対応）
export const productionConfig = {
  // Application
  appName: 'castChat',
  appUrl: 'https://castchat.jp',
  appVersion: '1.0.0',
  
  // Supabase
  supabaseUrl: 'https://ewjfnquypoeyoicmgbnp.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV3amZucXV5cG9leW9pY21nYm5wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEzNDU1MjYsImV4cCI6MjA2NjkyMTUyNn0.546O8Q0S3kIGvLnZ_xK5MrrCFQBhcJ-jwePDaz4KK_Qo',
  
  // Square Payment
  squareApplicationId: 'sq0idp-B14qxTBImozUtJkfnpGPrA',
  squareLocationId: 'LS9BK1V1R5JZA',
  squareEnvironment: 'production' as const,
  
  // Feature flags
  enableAnalytics: true,
  enablePwa: true,
  enablePremium: true,
  debugMode: false
}