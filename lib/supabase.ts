import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key'

// Check if Supabase is properly configured
if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  console.warn('Supabase environment variables not found. Using mock data.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Article {
  id: string
  title: string
  content: string
  summary: string
  source: string
  url: string
  image_url: string
  published_at: string
  created_at: string
  updated_at: string
  engagement_score: number
  trending_score: number
  ai_score: number
  tags: string[]
  category?: string
  author?: string
  read_time?: number
}

export interface User {
  id: string
  email: string
  name: string
  avatar_url?: string
  preferences: {
    interests: string[]
    digest_frequency: 'daily' | 'weekly' | 'custom'
    digest_time: string
    notifications_enabled: boolean
    notification_types: string[]
  }
  created_at: string
  updated_at: string
}

export interface Company {
  id: string
  name: string
  description: string
  logo_url: string
  website: string
  sector: string
  hq_location: string
  employees: number
  funding_total: number
  founded_year: number
  created_at: string
  updated_at: string
}

export interface UserCompany {
  id: string
  user_id: string
  company_id: string
  created_at: string
}

export interface SavedArticle {
  id: string
  user_id: string
  article_id: string
  created_at: string
}

export interface Notification {
  id: string
  user_id: string
  title: string
  message: string
  type: 'funding' | 'acquisition' | 'layoff' | 'trending' | 'product'
  priority: 'high' | 'medium' | 'low'
  read: boolean
  created_at: string
}

export interface Digest {
  id: string
  user_id: string
  title: string
  content: string
  article_ids: string[]
  sent: boolean
  sent_at?: string
  created_at: string
} 