import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase, Article } from '@/lib/supabase'
import { fetchNewsArticles, fetchCompanyNews, fetchCategoryNews } from '@/lib/news-api'

// Check if Supabase is available
const isSupabaseAvailable = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Fetch articles from database
async function fetchArticlesFromDB(category?: string, limit: number = 20): Promise<Article[]> {
  if (!isSupabaseAvailable) {
    // Return mock data when Supabase is not available
    return fetchNewsArticles(category ? `${category} tech news` : 'tech startup AI', limit)
  }

  let query = supabase
    .from('articles')
    .select('*')
    .order('published_at', { ascending: false })
    .limit(limit)

  if (category) {
    query = query.eq('category', category)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching articles:', error)
    // Fallback to external API
    return fetchNewsArticles(category ? `${category} tech news` : 'tech startup AI', limit)
  }

  return data || []
}

// Fetch trending articles
async function fetchTrendingArticles(): Promise<Article[]> {
  if (!isSupabaseAvailable) {
    // Return mock trending articles
    const articles = await fetchNewsArticles('trending tech news', 10)
    return articles.filter(article => article.trending_score > 50)
  }

  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .gte('trending_score', 50)
    .order('trending_score', { ascending: false })
    .limit(10)

  if (error) {
    console.error('Error fetching trending articles:', error)
    // Fallback to external API
    const articles = await fetchNewsArticles('trending tech news', 10)
    return articles.filter(article => article.trending_score > 50)
  }

  return data || []
}

// Fetch saved articles for a user
async function fetchSavedArticles(userId: string): Promise<Article[]> {
  if (!isSupabaseAvailable) {
    // Return empty array when Supabase is not available
    return []
  }

  const { data, error } = await supabase
    .from('saved_articles')
    .select(`
      article_id,
      articles (*)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching saved articles:', error)
    return []
  }

  return data?.map(item => item.articles).filter(Boolean) || []
}

// Save article
async function saveArticle(userId: string, articleId: string): Promise<void> {
  if (!isSupabaseAvailable) {
    console.warn('Supabase not available, cannot save article')
    return
  }

  const { error } = await supabase
    .from('saved_articles')
    .insert({
      user_id: userId,
      article_id: articleId
    })

  if (error) {
    console.error('Error saving article:', error)
    throw error
  }
}

// Unsave article
async function unsaveArticle(userId: string, articleId: string): Promise<void> {
  if (!isSupabaseAvailable) {
    console.warn('Supabase not available, cannot unsave article')
    return
  }

  const { error } = await supabase
    .from('saved_articles')
    .delete()
    .eq('user_id', userId)
    .eq('article_id', articleId)

  if (error) {
    console.error('Error unsaving article:', error)
    throw error
  }
}

// Check if article is saved
async function checkIfSaved(userId: string, articleId: string): Promise<boolean> {
  if (!isSupabaseAvailable) {
    return false
  }

  const { data, error } = await supabase
    .from('saved_articles')
    .select('id')
    .eq('user_id', userId)
    .eq('article_id', articleId)
    .single()

  if (error && error.code !== 'PGRST116') {
    console.error('Error checking saved status:', error)
    return false
  }

  return !!data
}

// Hooks
export function useArticles(category?: string, limit: number = 20) {
  return useQuery({
    queryKey: ['articles', category, limit],
    queryFn: () => fetchArticlesFromDB(category, limit),
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: 10 * 60 * 1000, // 10 minutes
  })
}

export function useTrendingArticles() {
  return useQuery({
    queryKey: ['trending-articles'],
    queryFn: fetchTrendingArticles,
    staleTime: 2 * 60 * 1000, // 2 minutes
    refetchInterval: 5 * 60 * 1000, // 5 minutes
  })
}

export function useSavedArticles(userId: string) {
  return useQuery({
    queryKey: ['saved-articles', userId],
    queryFn: () => fetchSavedArticles(userId),
    enabled: !!userId,
    staleTime: 1 * 60 * 1000, // 1 minute
  })
}

export function useCompanyArticles(companyName: string) {
  return useQuery({
    queryKey: ['company-articles', companyName],
    queryFn: () => fetchCompanyNews(companyName),
    enabled: !!companyName,
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export function useCategoryArticles(category: string) {
  return useQuery({
    queryKey: ['category-articles', category],
    queryFn: () => fetchCategoryNews(category),
    enabled: !!category,
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export function useSaveArticle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ userId, articleId }: { userId: string; articleId: string }) =>
      saveArticle(userId, articleId),
    onSuccess: (_, { userId }) => {
      // Invalidate saved articles query
      queryClient.invalidateQueries({ queryKey: ['saved-articles', userId] })
    },
  })
}

export function useUnsaveArticle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ userId, articleId }: { userId: string; articleId: string }) =>
      unsaveArticle(userId, articleId),
    onSuccess: (_, { userId }) => {
      // Invalidate saved articles query
      queryClient.invalidateQueries({ queryKey: ['saved-articles', userId] })
    },
  })
}

export function useCheckSaved(userId: string, articleId: string) {
  return useQuery({
    queryKey: ['saved-status', userId, articleId],
    queryFn: () => checkIfSaved(userId, articleId),
    enabled: !!userId && !!articleId,
    staleTime: 30 * 1000, // 30 seconds
  })
}

// Refresh articles from external APIs
export function useRefreshArticles() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (category?: string) => {
      const articles = await fetchNewsArticles(category ? `${category} tech news` : 'tech startup AI', 20)
      
      if (isSupabaseAvailable) {
        // Store articles in database
        const { error } = await supabase
          .from('articles')
          .upsert(articles, { onConflict: 'id' })

        if (error) {
          console.error('Error storing articles:', error)
          throw error
        }
      }

      return articles
    },
    onSuccess: (_, category) => {
      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ['articles', category] })
      queryClient.invalidateQueries({ queryKey: ['trending-articles'] })
    },
  })
} 