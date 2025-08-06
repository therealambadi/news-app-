import { supabase } from './supabase'
import { fetchNewsArticles, fetchTrendingTopics } from './news-api'
import { generateDigest } from './openai'
import { sendDigestNotification } from './notifications'
import cron from 'node-cron'

// Initialize background tasks and cron jobs
export function initializeServerTasks() {
  console.log('🚀 Initializing PulseWire server tasks...')

  // News ingestion job - runs every 30 minutes
  cron.schedule('*/30 * * * *', async () => {
    console.log('📰 Running news ingestion job...')
    try {
      const articles = await fetchNewsArticles('tech startup AI', 50)
      
      if (articles.length > 0) {
        const { error } = await supabase
          .from('articles')
          .upsert(articles, { onConflict: 'id' })

        if (error) {
          console.error('Error storing articles:', error)
        } else {
          console.log(`✅ Stored ${articles.length} new articles`)
        }
      }
    } catch (error) {
      console.error('News ingestion error:', error)
    }
  })

  // Trending topics update - runs every 15 minutes
  cron.schedule('*/15 * * * *', async () => {
    console.log('📈 Updating trending topics...')
    try {
      const topics = await fetchTrendingTopics()
      
      // Update trending topics in database
      for (const topic of topics) {
        const { error } = await supabase
          .from('trending_topics')
          .upsert({
            topic,
            count: 1,
            category: 'Tech'
          }, { onConflict: 'topic' })

        if (error) {
          console.error('Error updating trending topic:', error)
        }
      }
    } catch (error) {
      console.error('Trending topics update error:', error)
    }
  })

  // Daily digest generation - runs at 9 AM daily
  cron.schedule('0 9 * * *', async () => {
    console.log('📧 Generating daily digests...')
    try {
      // Get users with daily digest enabled
      const { data: users, error: usersError } = await supabase
        .from('users')
        .select('id, email, preferences')
        .eq('preferences->digest_frequency', 'daily')

      if (usersError) {
        console.error('Error fetching users:', usersError)
        return
      }

      // Get today's top articles
      const { data: articles, error: articlesError } = await supabase
        .from('articles')
        .select('*')
        .gte('published_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
        .order('trending_score', { ascending: false })
        .limit(10)

      if (articlesError) {
        console.error('Error fetching articles:', articlesError)
        return
      }

      // Generate digest for each user
      for (const user of users || []) {
        try {
          const digestContent = await generateDigest(articles || [])
          
          // Create digest record
          const { error: digestError } = await supabase
            .from('digests')
            .insert({
              user_id: user.id,
              title: `Daily Tech Digest - ${new Date().toLocaleDateString()}`,
              content: digestContent,
              article_ids: articles?.map(a => a.id) || [],
              sent: true,
              sent_at: new Date().toISOString()
            })

          if (digestError) {
            console.error('Error creating digest:', digestError)
            continue
          }

          // Send email notification
          await sendDigestNotification(
            user.email,
            digestContent,
            articles?.length || 0
          )

          console.log(`✅ Sent digest to ${user.email}`)
        } catch (error) {
          console.error(`Error processing digest for ${user.email}:`, error)
        }
      }
    } catch (error) {
      console.error('Daily digest generation error:', error)
    }
  })

  // Weekly digest generation - runs every Sunday at 9 AM
  cron.schedule('0 9 * * 0', async () => {
    console.log('📧 Generating weekly digests...')
    try {
      // Get users with weekly digest enabled
      const { data: users, error: usersError } = await supabase
        .from('users')
        .select('id, email, preferences')
        .eq('preferences->digest_frequency', 'weekly')

      if (usersError) {
        console.error('Error fetching users:', usersError)
        return
      }

      // Get this week's top articles
      const { data: articles, error: articlesError } = await supabase
        .from('articles')
        .select('*')
        .gte('published_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString())
        .order('trending_score', { ascending: false })
        .limit(15)

      if (articlesError) {
        console.error('Error fetching articles:', articlesError)
        return
      }

      // Generate digest for each user
      for (const user of users || []) {
        try {
          const digestContent = await generateDigest(articles || [])
          
          // Create digest record
          const { error: digestError } = await supabase
            .from('digests')
            .insert({
              user_id: user.id,
              title: `Weekly Tech Digest - ${new Date().toLocaleDateString()}`,
              content: digestContent,
              article_ids: articles?.map(a => a.id) || [],
              sent: true,
              sent_at: new Date().toISOString()
            })

          if (digestError) {
            console.error('Error creating digest:', digestError)
            continue
          }

          // Send email notification
          await sendDigestNotification(
            user.email,
            digestContent,
            articles?.length || 0
          )

          console.log(`✅ Sent weekly digest to ${user.email}`)
        } catch (error) {
          console.error(`Error processing weekly digest for ${user.email}:`, error)
        }
      }
    } catch (error) {
      console.error('Weekly digest generation error:', error)
    }
  })

  // Clean up old notifications - runs daily at 2 AM
  cron.schedule('0 2 * * *', async () => {
    console.log('🧹 Cleaning up old notifications...')
    try {
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
      
      const { error } = await supabase
        .from('notifications')
        .delete()
        .lt('created_at', thirtyDaysAgo)
        .eq('read', true)

      if (error) {
        console.error('Error cleaning up notifications:', error)
      } else {
        console.log('✅ Cleaned up old notifications')
      }
    } catch (error) {
      console.error('Notification cleanup error:', error)
    }
  })

  console.log('✅ Server tasks initialized successfully')
}

// Manual trigger functions for testing
export async function triggerNewsIngestion() {
  console.log('📰 Manually triggering news ingestion...')
  try {
    const articles = await fetchNewsArticles('tech startup AI', 20)
    
    if (articles.length > 0) {
      const { error } = await supabase
        .from('articles')
        .upsert(articles, { onConflict: 'id' })

      if (error) {
        console.error('Error storing articles:', error)
        return false
      } else {
        console.log(`✅ Stored ${articles.length} articles`)
        return true
      }
    }
  } catch (error) {
    console.error('Manual news ingestion error:', error)
    return false
  }
}

export async function triggerDigestGeneration(userId: string) {
  console.log('📧 Manually triggering digest generation...')
  try {
    // Get recent articles
    const { data: articles, error: articlesError } = await supabase
      .from('articles')
      .select('*')
      .gte('published_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
      .order('trending_score', { ascending: false })
      .limit(7)

    if (articlesError) {
      console.error('Error fetching articles:', articlesError)
      return false
    }

    const digestContent = await generateDigest(articles || [])
    
    // Create digest record
    const { error: digestError } = await supabase
      .from('digests')
      .insert({
        user_id: userId,
        title: `Manual Tech Digest - ${new Date().toLocaleDateString()}`,
        content: digestContent,
        article_ids: articles?.map(a => a.id) || [],
        sent: true,
        sent_at: new Date().toISOString()
      })

    if (digestError) {
      console.error('Error creating digest:', digestError)
      return false
    }

    console.log('✅ Generated manual digest')
    return true
  } catch (error) {
    console.error('Manual digest generation error:', error)
    return false
  }
} 