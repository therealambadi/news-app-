import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { generateDigest } from '@/lib/openai'
import { sendDigestNotification } from '@/lib/notifications'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const limit = parseInt(searchParams.get('limit') || '10')

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    const { data: digests, error } = await supabase
      .from('digests')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) {
      console.error('Error fetching digests:', error)
      return NextResponse.json({ error: 'Failed to fetch digests' }, { status: 500 })
    }

    return NextResponse.json({ digests: digests || [], count: digests?.length || 0 })
  } catch (error) {
    console.error('Digest API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, frequency = 'daily', maxArticles = 7, includeTrending = true, includeSaved = false } = body

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    // Get articles based on preferences
    let articlesQuery = supabase
      .from('articles')
      .select('*')
      .order('published_at', { ascending: false })
      .limit(maxArticles)

    if (includeTrending) {
      articlesQuery = articlesQuery.gte('trending_score', 50)
    }

    if (includeSaved) {
      // Get user's saved articles
      const { data: savedArticles, error: savedError } = await supabase
        .from('saved_articles')
        .select(`
          article_id,
          articles (*)
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(maxArticles)

      if (savedError) {
        console.error('Error fetching saved articles:', savedError)
      } else {
        const savedArticleIds = savedArticles?.map(item => item.article_id) || []
        if (savedArticleIds.length > 0) {
          articlesQuery = articlesQuery.in('id', savedArticleIds)
        }
      }
    }

    const { data: articles, error: articlesError } = await articlesQuery

    if (articlesError) {
      console.error('Error fetching articles for digest:', articlesError)
      return NextResponse.json({ error: 'Failed to fetch articles' }, { status: 500 })
    }

    if (!articles || articles.length === 0) {
      return NextResponse.json({ error: 'No articles available for digest' }, { status: 404 })
    }

    // Generate digest content
    const digestContent = await generateDigest(articles)

    // Create digest record
    const { data: digest, error: digestError } = await supabase
      .from('digests')
      .insert({
        user_id: userId,
        title: `${frequency.charAt(0).toUpperCase() + frequency.slice(1)} Tech Digest - ${new Date().toLocaleDateString()}`,
        content: digestContent,
        article_ids: articles.map(a => a.id),
        sent: false
      })
      .select()
      .single()

    if (digestError) {
      console.error('Error creating digest:', digestError)
      return NextResponse.json({ error: 'Failed to create digest' }, { status: 500 })
    }

    return NextResponse.json({ 
      digest,
      articles: articles.length,
      content: digestContent
    })
  } catch (error) {
    console.error('Create digest API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { digestId, action } = body

    if (!digestId || !action) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    switch (action) {
      case 'send':
        // Get digest and user info
        const { data: digest, error: digestError } = await supabase
          .from('digests')
          .select(`
            *,
            users (email)
          `)
          .eq('id', digestId)
          .single()

        if (digestError) {
          console.error('Error fetching digest:', digestError)
          return NextResponse.json({ error: 'Failed to fetch digest' }, { status: 500 })
        }

        // Send email notification
        await sendDigestNotification(
          digest.users.email,
          digest.content,
          digest.article_ids.length
        )

        // Mark as sent
        const { error: updateError } = await supabase
          .from('digests')
          .update({
            sent: true,
            sent_at: new Date().toISOString()
          })
          .eq('id', digestId)

        if (updateError) {
          console.error('Error updating digest:', updateError)
          return NextResponse.json({ error: 'Failed to update digest' }, { status: 500 })
        }

        return NextResponse.json({ success: true, message: 'Digest sent successfully' })

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error) {
    console.error('Update digest API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
} 