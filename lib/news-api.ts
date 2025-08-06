import axios from 'axios'
import { Article } from './supabase'
import { generateSummary } from './openai'

// News API configuration
const NEWS_API_KEY = process.env.NEWS_API_KEY || process.env.NEXT_PUBLIC_NEWS_API_KEY
const GNEWS_API_KEY = process.env.GNEWS_API_KEY || process.env.NEXT_PUBLIC_GNEWS_API_KEY

// Check if API keys are available
if (!NEWS_API_KEY && !GNEWS_API_KEY) {
  console.warn('No news API keys found. Using mock data.')
}

export interface NewsSource {
  name: string
  url: string
  apiKey?: string
}

export interface RawArticle {
  title: string
  description: string
  url: string
  urlToImage?: string
  publishedAt: string
  source: {
    name: string
  }
  content?: string
}

// Mock articles for when APIs are not available
const mockArticles: Article[] = [
  {
    id: 'mock-1',
    title: 'OpenAI Announces GPT-5 Development',
    summary: 'OpenAI has officially announced the development of GPT-5, their next-generation AI model that promises unprecedented capabilities in natural language processing and reasoning.',
    content: 'OpenAI has officially announced the development of GPT-5, their next-generation AI model that promises unprecedented capabilities in natural language processing and reasoning. The new model is expected to significantly outperform GPT-4 in various benchmarks and real-world applications.',
    url: 'https://example.com/openai-gpt5',
    image_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop',
    source: 'TechCrunch',
    published_at: new Date().toISOString(),
    ai_score: 95,
    trending_score: 892,
    engagement_score: 3456,
    tags: ['AI', 'OpenAI', 'GPT-5', 'Machine Learning'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'mock-2',
    title: 'Stripe Raises $6.5B in Latest Funding Round',
    summary: 'Payment processing giant Stripe has secured $6.5 billion in funding, valuing the company at $50 billion in a challenging market environment.',
    content: 'Payment processing giant Stripe has secured $6.5 billion in funding, valuing the company at $50 billion in a challenging market environment. The funding round was led by existing investors and will be used to expand the company\'s global operations.',
    url: 'https://example.com/stripe-funding',
    image_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
    source: 'Reuters',
    published_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    ai_score: 88,
    trending_score: 756,
    engagement_score: 2891,
    tags: ['Fintech', 'Stripe', 'Funding', 'Payments'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'mock-3',
    title: 'Microsoft Acquires AI Startup for $500M',
    summary: 'Microsoft has acquired a promising AI startup for $500 million to bolster its artificial intelligence capabilities and compete more effectively in the AI race.',
    content: 'Microsoft has acquired a promising AI startup for $500 million to bolster its artificial intelligence capabilities and compete more effectively in the AI race. The acquisition will enhance Microsoft\'s AI portfolio and accelerate development of new AI-powered products.',
    url: 'https://example.com/microsoft-ai-acquisition',
    image_url: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop',
    source: 'Bloomberg',
    published_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    ai_score: 92,
    trending_score: 634,
    engagement_score: 2156,
    tags: ['Microsoft', 'AI', 'Acquisition', 'Startup'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'mock-4',
    title: 'Web3 Startup Secures $50M in Series A Funding',
    summary: 'A promising Web3 startup focused on decentralized finance has secured $50 million in Series A funding from top-tier venture capital firms.',
    content: 'A promising Web3 startup focused on decentralized finance has secured $50 million in Series A funding from top-tier venture capital firms. The funding will be used to expand the platform\'s capabilities and reach more users in the DeFi ecosystem.',
    url: 'https://example.com/web3-funding',
    image_url: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop',
    source: 'CoinDesk',
    published_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    ai_score: 85,
    trending_score: 445,
    engagement_score: 1789,
    tags: ['Web3', 'DeFi', 'Funding', 'Blockchain'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'mock-5',
    title: 'SaaS Company Reaches 1M Users Milestone',
    summary: 'A rapidly growing SaaS company has reached the 1 million users milestone, demonstrating strong product-market fit and sustainable growth.',
    content: 'A rapidly growing SaaS company has reached the 1 million users milestone, demonstrating strong product-market fit and sustainable growth. The company has seen consistent month-over-month growth and plans to expand into new markets.',
    url: 'https://example.com/saas-milestone',
    image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    source: 'TechCrunch',
    published_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    ai_score: 78,
    trending_score: 334,
    engagement_score: 1456,
    tags: ['SaaS', 'Startup', 'Growth', 'Milestone'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

export async function fetchNewsArticles(query: string = 'tech startup AI', limit: number = 20): Promise<Article[]> {
  // If no API keys are available, return mock data
  if (!NEWS_API_KEY && !GNEWS_API_KEY) {
    console.log('Using mock articles due to missing API keys')
    return mockArticles
  }

  try {
    let articles: RawArticle[] = []

    // Try NewsAPI first
    if (NEWS_API_KEY) {
      try {
        const newsApiResponse = await axios.get(`https://newsapi.org/v2/everything`, {
          params: {
            q: query,
            apiKey: NEWS_API_KEY,
            pageSize: limit,
            language: 'en',
            sortBy: 'publishedAt'
          }
        })
        articles = newsApiResponse.data.articles || []
      } catch (error) {
        console.error('NewsAPI error:', error)
      }
    }

    // Fallback to GNews if NewsAPI fails or no key
    if (articles.length === 0 && GNEWS_API_KEY) {
      try {
        const gnewsResponse = await axios.get(`https://gnews.io/api/v4/search`, {
          params: {
            q: query,
            token: GNEWS_API_KEY,
            max: limit,
            lang: 'en',
            sortby: 'publishedAt'
          }
        })
        articles = gnewsResponse.data.articles || []
      } catch (error) {
        console.error('GNews API error:', error)
      }
    }

    // If all APIs fail, return mock data
    if (articles.length === 0) {
      console.log('All APIs failed, using mock articles')
      return mockArticles
    }

    return await processArticles(articles, 'NewsAPI')
  } catch (error) {
    console.error('Error fetching news articles:', error)
    return mockArticles
  }
}

async function processArticles(rawArticles: RawArticle[], sourceName: string): Promise<Article[]> {
  const processedArticles: Article[] = []

  for (const rawArticle of rawArticles) {
    try {
      // Generate AI summary and analysis
      const aiAnalysis = await generateSummary({
        title: rawArticle.title,
        content: rawArticle.description || rawArticle.content || '',
        maxLength: 200
      })

      const article: Article = {
        id: generateArticleId(rawArticle.url),
        title: rawArticle.title,
        summary: aiAnalysis.summary,
        content: rawArticle.content || rawArticle.description,
        url: rawArticle.url,
        image_url: rawArticle.urlToImage || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
        source: rawArticle.source.name,
        published_at: rawArticle.publishedAt,
        ai_score: aiAnalysis.ai_score,
        trending_score: aiAnalysis.trending_score,
        engagement_score: aiAnalysis.engagement_score,
        tags: aiAnalysis.tags,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }

      processedArticles.push(article)
    } catch (error) {
      console.error('Error processing article:', error)
    }
  }

  return processedArticles
}

function generateArticleId(url: string): string {
  // Create a simple hash from the URL
  let hash = 0
  for (let i = 0; i < url.length; i++) {
    const char = url.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32-bit integer
  }
  return `article-${Math.abs(hash)}`
}

export async function fetchTrendingTopics(): Promise<string[]> {
  // Mock trending topics
  return [
    'AI Regulation',
    'Web3 Funding',
    'SaaS Tools',
    'Remote Work',
    'Cybersecurity',
    'OpenAI GPT-5',
    'Stripe Funding',
    'Meta AR Glasses',
    'Startup Layoffs',
    'Product Hunt'
  ]
}

export async function fetchCompanyNews(companyName: string): Promise<Article[]> {
  return await fetchNewsArticles(`${companyName} company news`, 10)
}

export async function fetchCategoryNews(category: string): Promise<Article[]> {
  return await fetchNewsArticles(`${category} technology news`, 10)
} 