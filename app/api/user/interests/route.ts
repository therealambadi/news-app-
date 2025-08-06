import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseAnonKey)

// GET: Fetch user interests from preferences JSONB
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get('userId')
  if (!userId) {
    return NextResponse.json({ error: 'Missing userId' }, { status: 400 })
  }

  const { data, error } = await supabase
    .from('users')
    .select('preferences')
    .eq('id', userId)
    .single()

  if (error || !data) {
    return NextResponse.json({ error: error?.message || 'User not found' }, { status: 500 })
  }

  const interests = data.preferences?.interests || []
  return NextResponse.json({ interests })
}

// PATCH: Update user interests in preferences JSONB
export async function PATCH(request: NextRequest) {
  const body = await request.json()
  const { userId, interests } = body
  if (!userId || !Array.isArray(interests)) {
    return NextResponse.json({ error: 'Missing userId or interests' }, { status: 400 })
  }

  // Fetch current preferences
  const { data, error: fetchError } = await supabase
    .from('users')
    .select('preferences')
    .eq('id', userId)
    .single()

  if (fetchError || !data) {
    return NextResponse.json({ error: fetchError?.message || 'User not found' }, { status: 500 })
  }

  const updatedPreferences = { ...data.preferences, interests }

  const { error: updateError } = await supabase
    .from('users')
    .update({ preferences: updatedPreferences })
    .eq('id', userId)

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
