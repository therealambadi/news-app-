'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Bell, Menu, Search, Target, Settings, Zap, TrendingUp, Bookmark, Mail,
  Calendar, BarChart3, Filter, Clock, Users, Star
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import NewsCard from '@/components/news-card'
import TrendingTicker from '@/components/trending-ticker'
import NotificationCenter from '@/components/notification-center'
import { SearchBar } from '@/components/search-bar'
import { useArticles, useTrendingArticles, useSavedArticles } from '@/hooks/use-articles'
import { supabase } from '@/lib/supabase'

// Mock user for demo (in real app, this would come from auth)
const mockUser = {
  id: 'demo-user-123',
  email: 'demo@pulsewire.com',
  name: 'Demo User'
}

export default function HomePage() {
  const [showNotifications, setShowNotifications] = useState(false)
  const [activeTab, setActiveTab] = useState('personalized')
  const [selectedCategory, setSelectedCategory] = useState<string>()

  // Fetch real data
  const { data: articles, isLoading: articlesLoading } = useArticles(selectedCategory)
  const { data: trendingArticles, isLoading: trendingLoading } = useTrendingArticles()
  const { data: savedArticles, isLoading: savedLoading } = useSavedArticles(mockUser.id)

  // Mock trending topics data (can be replaced with real data from DB)
  const trendingTopics = [
    { topic: 'AI Regulation', count: 1247, category: 'AI' },
    { topic: 'Web3 Funding', count: 892, category: 'Web3' },
    { topic: 'SaaS Tools', count: 567, category: 'SaaS' },
    { topic: 'Remote Work', count: 445, category: 'Work' },
    { topic: 'Cybersecurity', count: 334, category: 'Security' }
  ]

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category)
    setActiveTab('personalized')
  }

  const handleRefreshArticles = async () => {
    try {
      const response = await fetch('/api/articles?refresh=true')
      if (response.ok) {
        window.location.reload() // Simple refresh for demo
      }
    } catch (error) {
      console.error('Error refreshing articles:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-2 sm:p-4 md:p-8">
      <div className="w-full max-w-7xl mx-auto backdrop-blur-xl bg-white/30 border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        {/* Header */}
        <header className="border-b-4 border-black p-4 sm:p-6 bg-white/40 backdrop-blur-md">
          <div className="flex justify-between items-center gap-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">PULSEWIRE</h1>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-4">
              <SearchBar />
            </div>

            {/* Mobile menu */}
            <div className="flex md:hidden gap-2">
              <Button variant="outline" size="icon" className="rounded-xl border-2 border-black">
                <Search className="h-5 w-5" />
              </Button>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="rounded-xl border-2 border-black">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="border-r-4 border-black p-0">
                  <div className="p-4">
                    <h2 className="text-xl font-black mb-4">PULSEWIRE</h2>
                    <nav className="space-y-2">
                      <button
                        onClick={() => { setActiveTab('personalized'); setShowNotifications(false) }}
                        className={`flex items-center gap-2 text-lg font-bold p-3 rounded-xl w-full text-left transition-colors ${
                          activeTab === 'personalized' ? 'bg-black text-white' : 'hover:bg-black/10'
                        }`}
                      >
                        Personalized Feed
                      </button>
                      <button
                        onClick={() => { setActiveTab('trending'); setShowNotifications(false) }}
                        className={`flex items-center gap-2 text-lg font-bold p-3 rounded-xl w-full text-left transition-colors ${
                          activeTab === 'trending' ? 'bg-black text-white' : 'hover:bg-black/10'
                        }`}
                      >
                        Trending
                      </button>
                      <Link href="/company-tracker" className="flex items-center gap-2 text-lg font-bold p-3 hover:bg-black/10 rounded-xl">
                        Company Tracker
                      </Link>
                      <Link href="/digest" className="flex items-center gap-2 text-lg font-bold p-3 hover:bg-black/10 rounded-xl">
                        Digest
                      </Link>
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Desktop buttons */}
            <div className="hidden sm:flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                className="rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell className="h-5 w-5" />
              </Button>
              <Link href="/company-tracker">
                <Button className="bg-black hover:bg-black/80 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <Target className="h-4 w-4 mr-2" />
                  Track Company
                </Button>
              </Link>
              <Link href="/settings">
                <Button
                  variant="outline"
                  className="rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </header>

        <div className="grid md:grid-cols-[280px_1fr] h-[calc(100vh-6rem)]">
          {/* Sidebar */}
          <div className="hidden md:block border-r-4 border-black bg-white/40 p-4">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('personalized')}
                className={`flex items-center gap-2 text-lg font-bold p-3 rounded-xl w-full text-left transition-colors ${
                  activeTab === 'personalized' ? 'bg-black text-white' : 'hover:bg-black/10'
                }`}
              >
                <Zap className="h-5 w-5" />
                Personalized
              </button>
              <button
                onClick={() => setActiveTab('trending')}
                className={`flex items-center gap-2 text-lg font-bold p-3 rounded-xl w-full text-left transition-colors ${
                  activeTab === 'trending' ? 'bg-black text-white' : 'hover:bg-black/10'
                }`}
              >
                <TrendingUp className="h-5 w-5" />
                Trending
              </button>
              <button
                onClick={() => setActiveTab('saved')}
                className={`flex items-center gap-2 text-lg font-bold p-3 rounded-xl w-full text-left transition-colors ${
                  activeTab === 'saved' ? 'bg-black text-white' : 'hover:bg-black/10'
                }`}
              >
                <Bookmark className="h-5 w-5" />
                Saved
              </button>
              <Link href="/company-tracker" className="flex items-center gap-2 text-lg font-bold p-3 hover:bg-black/10 rounded-xl">
                <Target className="h-5 w-5" />
                Company Tracker
              </Link>
              <Link href="/digest" className="flex items-center gap-2 text-lg font-bold p-3 hover:bg-black/10 rounded-xl">
                <Mail className="h-5 w-5" />
                Digest
              </Link>
            </nav>

            <div className="mt-8">
              <h2 className="text-xl font-black mb-4">TRENDING TOPICS</h2>
              <div className="space-y-2">
                {trendingTopics.map((topic) => (
                  <button
                    key={topic.topic}
                    onClick={() => handleCategoryClick(topic.category)}
                    className="flex items-center justify-between p-2 bg-white/50 rounded-xl hover:bg-white/70 transition-colors w-full text-left"
                  >
                    <span className="font-bold text-sm">{topic.topic}</span>
                    <Badge variant="secondary" className="bg-black text-white">
                      {topic.count}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-black mb-4">QUICK ACTIONS</h2>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start gap-2 rounded-xl border-2 border-black font-bold"
                  onClick={handleRefreshArticles}
                >
                  <Calendar className="h-5 w-5" />
                  Refresh News
                </Button>
                <Link href="/analytics">
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2 rounded-xl border-2 border-black font-bold"
                  >
                    <BarChart3 className="h-5 w-5" />
                    Analytics
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="w-full justify-start gap-2 rounded-xl border-2 border-black font-bold"
                >
                  <Filter className="h-5 w-5" />
                  Filter News
                </Button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="overflow-auto p-4 sm:p-6">
            {/* Trending Ticker */}
            <TrendingTicker />

            {/* Content Tabs */}
            <div className="mb-6">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="w-full bg-white/50 border-2 border-black rounded-xl p-1 mb-4">
                  <TabsTrigger value="personalized" className="font-bold">Personalized</TabsTrigger>
                  <TabsTrigger value="trending" className="font-bold">Trending</TabsTrigger>
                  <TabsTrigger value="saved" className="font-bold">Saved</TabsTrigger>
                </TabsList>

                <TabsContent value="personalized" className="mt-2">
                  <div className="space-y-4">
                    {articlesLoading ? (
                      <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto"></div>
                        <p className="mt-2 font-bold">Loading articles...</p>
                      </div>
                    ) : articles && articles.length > 0 ? (
                      articles.map((article) => (
                        <NewsCard key={article.id} article={article} userId={mockUser.id} />
                      ))
                    ) : (
                      <div className="text-center py-8">
                        <p className="font-bold text-gray-600">No articles found</p>
                        <Button
                          onClick={handleRefreshArticles}
                          className="mt-2 bg-black text-white rounded-xl border-2 border-black font-bold"
                        >
                          Refresh Articles
                        </Button>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="trending" className="mt-2">
                  <div className="space-y-4">
                    {trendingLoading ? (
                      <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto"></div>
                        <p className="mt-2 font-bold">Loading trending articles...</p>
                      </div>
                    ) : trendingArticles && trendingArticles.length > 0 ? (
                      trendingArticles.map((article) => (
                        <NewsCard key={article.id} article={article} userId={mockUser.id} />
                      ))
                    ) : (
                      <div className="text-center py-8">
                        <p className="font-bold text-gray-600">No trending articles found</p>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="saved" className="mt-2">
                  <div className="space-y-4">
                    {savedLoading ? (
                      <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto"></div>
                        <p className="mt-2 font-bold">Loading saved articles...</p>
                      </div>
                    ) : savedArticles && savedArticles.length > 0 ? (
                      savedArticles.map((article) => (
                        <NewsCard key={article.id} article={article} userId={mockUser.id} />
                      ))
                    ) : (
                      <div className="text-center py-8">
                        <p className="font-bold text-gray-600">No saved articles yet</p>
                        <p className="text-sm text-gray-500 mt-1">Save articles to see them here</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>

        {/* Notification Center */}
        {showNotifications && (
          <NotificationCenter onClose={() => setShowNotifications(false)} />
        )}
      </div>
    </div>
  )
}
