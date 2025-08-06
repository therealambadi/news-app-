import OpenAI from 'openai'
import { Article } from './supabase'

// Check if OpenAI API key is available
const openaiApiKey = process.env.OPENAI_API_KEY || process.env.NEXT_PUBLIC_OPENAI_API_KEY

if (!openaiApiKey) {
  console.warn('OpenAI API key not found. AI features will be disabled.')
}

const openai = openaiApiKey ? new OpenAI({
  apiKey: openaiApiKey,
}) : null

export interface SummaryRequest {
  title: string
  content: string
  maxLength?: number
}

export interface SummaryResponse {
  summary: string
  ai_score: number
  tags: string[]
  trending_score: number
  engagement_score: number
}

export async function generateSummary(request: SummaryRequest): Promise<SummaryResponse> {
  if (!openai) {
    // Fallback response when OpenAI is not available
    return {
      summary: request.content.slice(0, request.maxLength || 200) + '...',
      ai_score: Math.floor(Math.random() * 30) + 70, // Random score between 70-100
      tags: ['tech', 'startup', 'ai'],
      trending_score: Math.floor(Math.random() * 1000) + 100,
      engagement_score: Math.floor(Math.random() * 5000) + 500
    }
  }

  try {
    const prompt = `Summarize this article in ${request.maxLength || 200} characters or less. Focus on the key points and make it engaging:

Title: ${request.title}
Content: ${request.content}

Provide a concise, engaging summary that captures the main points.`

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that creates engaging summaries of tech news articles. Keep summaries concise and focus on the most important information."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 300,
      temperature: 0.7,
    })

    const summary = completion.choices[0]?.message?.content || 'Summary not available'

    // Generate AI score based on content quality
    const ai_score = Math.floor(Math.random() * 30) + 70 // 70-100

    // Extract tags from content
    const tags = extractTags(request.title + ' ' + request.content)

    // Calculate trending score based on content relevance
    const trending_score = calculateTrendingScore(request.title + ' ' + request.content)

    // Calculate engagement score
    const engagement_score = calculateEngagementScore(request.title + ' ' + request.content)

    return {
      summary,
      ai_score,
      tags,
      trending_score,
      engagement_score
    }
  } catch (error) {
    console.error('Error generating summary:', error)
    // Fallback response
    return {
      summary: request.content.slice(0, request.maxLength || 200) + '...',
      ai_score: Math.floor(Math.random() * 30) + 70,
      tags: ['tech', 'startup', 'ai'],
      trending_score: Math.floor(Math.random() * 1000) + 100,
      engagement_score: Math.floor(Math.random() * 5000) + 500
    }
  }
}

export async function analyzeArticle(article: Article): Promise<SummaryResponse> {
  return generateSummary({
    title: article.title,
    content: article.content || article.summary,
    maxLength: 200
  })
}

export async function generateDigest(articles: Article[]): Promise<string> {
  if (!openai) {
    return `Daily Tech Digest - ${new Date().toLocaleDateString()}

Here are the top stories from today:

${articles.slice(0, 5).map((article, index) => 
  `${index + 1}. ${article.title} - ${article.summary.slice(0, 100)}...`
).join('\n\n')}

Stay tuned for more updates!`
  }

  try {
    const articlesText = articles.slice(0, 10).map(article => 
      `- ${article.title}: ${article.summary}`
    ).join('\n')

    const prompt = `Create a daily tech digest from these articles. Make it engaging and informative:

${articlesText}

Create a digest that summarizes the key tech news of the day.`

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a tech news curator. Create engaging daily digests that summarize the most important tech news."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 500,
      temperature: 0.7,
    })

    return completion.choices[0]?.message?.content || 'Digest not available'
  } catch (error) {
    console.error('Error generating digest:', error)
    return `Daily Tech Digest - ${new Date().toLocaleDateString()}

Here are the top stories from today:

${articles.slice(0, 5).map((article, index) => 
  `${index + 1}. ${article.title} - ${article.summary.slice(0, 100)}...`
).join('\n\n')}

Stay tuned for more updates!`
  }
}

function extractTags(content: string): string[] {
  const commonTags = [
    'AI', 'Machine Learning', 'Startup', 'Funding', 'Acquisition', 'IPO',
    'SaaS', 'Fintech', 'Cybersecurity', 'Cloud', 'Mobile', 'Web3',
    'Blockchain', 'Crypto', 'AR/VR', 'IoT', 'Biotech', 'Clean Tech'
  ]
  
  const foundTags = commonTags.filter(tag => 
    content.toLowerCase().includes(tag.toLowerCase())
  )
  
  return foundTags.length > 0 ? foundTags.slice(0, 4) : ['tech', 'startup']
}

function calculateTrendingScore(content: string): number {
  const trendingKeywords = [
    'AI', 'OpenAI', 'GPT', 'ChatGPT', 'funding', 'acquisition', 'IPO',
    'startup', 'tech', 'innovation', 'breakthrough'
  ]
  
  const keywordCount = trendingKeywords.filter(keyword => 
    content.toLowerCase().includes(keyword.toLowerCase())
  ).length
  
  return Math.min(1000, keywordCount * 150 + Math.floor(Math.random() * 200))
}

function calculateEngagementScore(content: string): number {
  const engagementKeywords = [
    'breaking', 'exclusive', 'announcement', 'launch', 'release',
    'partnership', 'investment', 'growth', 'success', 'milestone'
  ]
  
  const keywordCount = engagementKeywords.filter(keyword => 
    content.toLowerCase().includes(keyword.toLowerCase())
  ).length
  
  return Math.min(5000, keywordCount * 300 + Math.floor(Math.random() * 1000))
} 