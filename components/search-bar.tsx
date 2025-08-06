'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X, TrendingUp, Clock, Bookmark } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useArticles } from '@/hooks/use-articles'
import { supabase } from '@/lib/supabase'

interface SearchResult {
  id: string
  title: string
  summary: string
  source: string
  category: string
  type: 'article' | 'company' | 'topic'
}

export function SearchBar() {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const searchRef = useRef<HTMLDivElement>(null)

  // Fetch articles for search
  const { data: articles } = useArticles()

  // Check if Supabase is available
  const isSupabaseAvailable = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setIsOpen(false)
      return
    }

    const searchArticles = async () => {
      setLoading(true)
      try {
        if (!isSupabaseAvailable) {
          // Use local search when Supabase is not available
          const searchResults: SearchResult[] = []
          
          // Search in articles
          if (articles) {
            const articleResults = articles.filter(article => 
              article.title.toLowerCase().includes(query.toLowerCase()) ||
              article.summary.toLowerCase().includes(query.toLowerCase()) ||
              article.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
            ).slice(0, 5)

            searchResults.push(...articleResults.map(article => ({
              id: article.id,
              title: article.title,
              summary: article.summary,
              source: article.source,
              category: article.tags[0] || 'Tech',
              type: 'article' as const
            })))
          }

          // Mock company and topic results
          const mockCompanies = [
            { name: 'OpenAI', description: 'AI research company', sector: 'AI' },
            { name: 'Stripe', description: 'Payment processing', sector: 'Fintech' },
            { name: 'Microsoft', description: 'Technology company', sector: 'Tech' }
          ]

          const companyResults = mockCompanies.filter(company =>
            company.name.toLowerCase().includes(query.toLowerCase()) ||
            company.description.toLowerCase().includes(query.toLowerCase())
          ).slice(0, 3)

          searchResults.push(...companyResults.map(company => ({
            id: company.name,
            title: company.name,
            summary: company.description,
            source: company.sector,
            category: 'Company',
            type: 'company' as const
          })))

          const mockTopics = [
            { topic: 'AI Regulation', category: 'AI' },
            { topic: 'Web3 Funding', category: 'Web3' },
            { topic: 'SaaS Tools', category: 'SaaS' }
          ]

          const topicResults = mockTopics.filter(topic =>
            topic.topic.toLowerCase().includes(query.toLowerCase())
          ).slice(0, 3)

          searchResults.push(...topicResults.map(topic => ({
            id: topic.topic,
            title: topic.topic,
            summary: `Trending topic in ${topic.category}`,
            source: 'Trending',
            category: topic.category,
            type: 'topic' as const
          })))

          setResults(searchResults)
          setIsOpen(true)
          return
        }

        // Search in articles
        const { data: articleResults, error } = await supabase
          .from('articles')
          .select('id, title, summary, source, category')
          .or(`title.ilike.%${query}%,summary.ilike.%${query}%,category.ilike.%${query}%`)
          .limit(5)

        if (error) {
          console.error('Search error:', error)
          return
        }

        // Search in companies
        const { data: companyResults } = await supabase
          .from('companies')
          .select('id, name, description, sector')
          .or(`name.ilike.%${query}%,description.ilike.%${query}%,sector.ilike.%${query}%`)
          .limit(3)

        // Search in trending topics
        const { data: topicResults } = await supabase
          .from('trending_topics')
          .select('topic, category')
          .ilike('topic', `%${query}%`)
          .limit(3)

        const searchResults: SearchResult[] = [
          // Articles
          ...(articleResults?.map(article => ({
            id: article.id,
            title: article.title,
            summary: article.summary,
            source: article.source,
            category: article.category,
            type: 'article' as const
          })) || []),
          // Companies
          ...(companyResults?.map(company => ({
            id: company.id,
            title: company.name,
            summary: company.description || '',
            source: company.sector || '',
            category: 'Company',
            type: 'company' as const
          })) || []),
          // Topics
          ...(topicResults?.map(topic => ({
            id: topic.topic,
            title: topic.topic,
            summary: `Trending topic in ${topic.category}`,
            source: 'Trending',
            category: topic.category,
            type: 'topic' as const
          })) || [])
        ]

        setResults(searchResults)
        setIsOpen(true)
      } catch (error) {
        console.error('Search error:', error)
      } finally {
        setLoading(false)
      }
    }

    const debounceTimer = setTimeout(searchArticles, 300)
    return () => clearTimeout(debounceTimer)
  }, [query, articles, isSupabaseAvailable])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => Math.min(prev + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => Math.max(prev - 1, -1))
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault()
      handleResultClick(results[selectedIndex])
    } else if (e.key === 'Escape') {
      setIsOpen(false)
      setSelectedIndex(-1)
    }
  }

  const handleResultClick = (result: SearchResult) => {
    // Handle different result types
    switch (result.type) {
      case 'article':
        window.open(result.id, '_blank') // Assuming result.id is the article URL
        break
      case 'company':
        window.location.href = `/company/${result.id}`
        break
      case 'topic':
        // Navigate to topic page or filter
        window.location.href = `/?category=${encodeURIComponent(result.title)}`
        break
    }
    setIsOpen(false)
    setQuery('')
    setSelectedIndex(-1)
  }

  const getResultIcon = (type: SearchResult['type']) => {
    switch (type) {
      case 'article':
        return <Clock className="h-4 w-4 text-blue-500" />
      case 'company':
        return <Bookmark className="h-4 w-4 text-green-500" />
      case 'topic':
        return <TrendingUp className="h-4 w-4 text-orange-500" />
    }
  }

  return (
    <div className="relative w-full max-w-md" ref={searchRef}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
        <input
          type="text"
          placeholder="Search news, companies, topics..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full pl-10 pr-10 py-2 border-2 border-black rounded-xl bg-white/50 backdrop-blur-sm font-medium focus:outline-none focus:border-blue-500"
        />
        {query && (
          <button
            onClick={() => {
              setQuery('')
              setIsOpen(false)
            }}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 hover:text-gray-700"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] z-50 max-h-96 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-center text-gray-500">
              Searching...
            </div>
          ) : results.length > 0 ? (
            <div className="p-2">
              {results.map((result, index) => (
                <button
                  key={`${result.type}-${result.id}`}
                  onClick={() => handleResultClick(result)}
                  className={`w-full text-left p-3 rounded-lg hover:bg-gray-100 transition-colors ${
                    index === selectedIndex ? 'bg-gray-100' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {getResultIcon(result.type)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm truncate">{result.title}</span>
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {result.type}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-2">{result.summary}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">{result.source}</span>
                        {result.category && (
                          <span className="text-xs text-gray-500">• {result.category}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : query && !loading ? (
            <div className="p-4 text-center text-gray-500">
              No results found for "{query}"
            </div>
          ) : null}
        </div>
      )}
    </div>
  )
} 