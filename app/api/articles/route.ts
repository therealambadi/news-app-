import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { fetchNewsArticles } from '@/lib/news-api'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const limit = parseInt(searchParams.get('limit') || '20')
    const refresh = searchParams.get('refresh') === 'true'

    if (refresh) {
      // Fetch fresh articles from external APIs
      const articles = await fetchNewsArticles(category ? `${category} tech news` : 'tech startup AI', limit)
      
      // Store in database
      if (articles.length > 0) {
        const { error } = await supabase
          .from('articles')
          .upsert(articles, { onConflict: 'id' })

        if (error) {
          console.error('Error storing articles:', error)
          return NextResponse.json({ error: 'Failed to store articles' }, { status: 500 })
        }
      }

      return NextResponse.json({ articles, count: articles.length })
    }

    // Fetch from database
    let query = supabase
      .from('articles')
      .select('*')
      .order('published_at', { ascending: false })
      .limit(limit)

    if (category) {
      query = query.eq('category', category)
    }

    const { data: articles, error } = await query

    if (error) {
      console.error('Error fetching articles:', error)
      return NextResponse.json({ error: 'Failed to fetch articles' }, { status: 500 })
    }

    return NextResponse.json({ articles: articles || [], count: articles?.length || 0 })
  } catch (error) {
    console.error('Articles API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, content, source, url, image_url, author } = body

    if (!title || !content || !source || !url) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Generate article ID from URL
    const id = Buffer.from(url).toString('base64').slice(0, 20)

    const article = {
      id,
      title,
      content,
      summary: content.slice(0, 200) + '...', // Simple summary
      source,
      url,
      image_url: image_url || '',
      published_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      engagement_score: 0,
      trending_score: 0,
      ai_score: 0,
      tags: [],
      category: 'Tech',
      author: author || 'Unknown',
      read_time: Math.ceil(content.length / 200)
    }

    const { data, error } = await supabase
      .from('articles')
      .insert(article)
      .select()
      .single()

    if (error) {
      console.error('Error creating article:', error)
      return NextResponse.json({ error: 'Failed to create article' }, { status: 500 })
    }

    return NextResponse.json({ article: data })
  } catch (error) {
    console.error('Create article API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
} 