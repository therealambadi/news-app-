'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft, 
  TrendingUp, 
  Eye, 
  Bookmark, 
  Share2, 
  Clock,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Calendar,
  Users
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Mock analytics data
const mockAnalytics = {
  overview: {
    totalArticles: 1247,
    totalViews: 45678,
    totalSaves: 2341,
    totalShares: 892,
    avgSessionTime: '4m 32s',
    bounceRate: '23%',
    returningUsers: '67%'
  },
  topArticles: [
    {
      id: 1,
      title: "OpenAI Launches GPT-5 with Revolutionary Capabilities",
      views: 1247,
      saves: 89,
      shares: 234,
      engagement: 9.2
    },
    {
      id: 2,
      title: "Stripe Raises $6.5B at $50B Valuation",
      views: 892,
      saves: 45,
      shares: 156,
      engagement: 8.7
    },
    {
      id: 3,
      title: "Meta's New AR Glasses Could Revolutionize Remote Work",
      views: 567,
      saves: 23,
      shares: 89,
      engagement: 8.1
    }
  ],
  categories: [
    { name: 'AI', count: 456, percentage: 36.6 },
    { name: 'Funding', count: 234, percentage: 18.8 },
    { name: 'SaaS', count: 189, percentage: 15.2 },
    { name: 'Web3', count: 156, percentage: 12.5 },
    { name: 'Cybersecurity', count: 123, percentage: 9.9 },
    { name: 'Other', count: 89, percentage: 7.1 }
  ],
  timeSeries: [
    { date: 'Mon', views: 1200, saves: 45, shares: 23 },
    { date: 'Tue', views: 1400, saves: 52, shares: 28 },
    { date: 'Wed', views: 1100, saves: 38, shares: 19 },
    { date: 'Thu', views: 1600, saves: 67, shares: 34 },
    { date: 'Fri', views: 1800, saves: 78, shares: 42 },
    { date: 'Sat', views: 900, saves: 34, shares: 18 },
    { date: 'Sun', views: 800, saves: 29, shares: 15 }
  ]
}

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-2 sm:p-4 md:p-8">
      <div className="w-full max-w-7xl mx-auto backdrop-blur-xl bg-white/30 border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        
        {/* Header */}
        <header className="border-b-4 border-black p-4 sm:p-6 bg-white/40 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="icon" className="rounded-xl border-2 border-black">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">ANALYTICS</h1>
              <p className="text-sm text-gray-600">Track your news consumption and engagement</p>
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-6">
          
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Eye className="h-4 w-4 text-blue-500" />
                  Total Views
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black">{mockAnalytics.overview.totalViews.toLocaleString()}</div>
                <p className="text-xs text-gray-600 mt-1">+12% from last week</p>
              </CardContent>
            </Card>

            <Card className="border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Bookmark className="h-4 w-4 text-green-500" />
                  Total Saves
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black">{mockAnalytics.overview.totalSaves.toLocaleString()}</div>
                <p className="text-xs text-gray-600 mt-1">+8% from last week</p>
              </CardContent>
            </Card>

            <Card className="border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Share2 className="h-4 w-4 text-orange-500" />
                  Total Shares
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black">{mockAnalytics.overview.totalShares.toLocaleString()}</div>
                <p className="text-xs text-gray-600 mt-1">+15% from last week</p>
              </CardContent>
            </Card>

            <Card className="border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-purple-500" />
                  Avg Session
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black">{mockAnalytics.overview.avgSessionTime}</div>
                <p className="text-xs text-gray-600 mt-1">+2m from last week</p>
              </CardContent>
            </Card>
          </div>

          {/* Analytics Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full bg-white/50 border-2 border-black rounded-xl p-1 mb-6">
              <TabsTrigger value="overview" className="font-bold">Overview</TabsTrigger>
              <TabsTrigger value="content" className="font-bold">Content</TabsTrigger>
              <TabsTrigger value="engagement" className="font-bold">Engagement</TabsTrigger>
              <TabsTrigger value="trends" className="font-bold">Trends</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Articles */}
                <Card className="border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Top Performing Articles
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockAnalytics.topArticles.map((article, index) => (
                        <div key={article.id} className="flex items-center justify-between p-3 bg-white/50 rounded-xl">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="secondary" className="bg-black text-white text-xs">
                                #{index + 1}
                              </Badge>
                              <span className="text-sm font-bold">{article.engagement}</span>
                            </div>
                            <p className="text-sm line-clamp-2">{article.title}</p>
                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-600">
                              <span>{article.views} views</span>
                              <span>{article.saves} saves</span>
                              <span>{article.shares} shares</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Category Distribution */}
                <Card className="border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <PieChart className="h-5 w-5" />
                      Category Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockAnalytics.categories.map((category) => (
                        <div key={category.name} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: getCategoryColor(category.name) }}
                            ></div>
                            <span className="font-bold text-sm">{category.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm">{category.count}</span>
                            <span className="text-xs text-gray-600">({category.percentage}%)</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="content" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Content Performance */}
                <Card className="border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Content Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-white/50 rounded-xl">
                        <span className="font-bold">Total Articles</span>
                        <span className="text-2xl font-black">{mockAnalytics.overview.totalArticles}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/50 rounded-xl">
                        <span className="font-bold">Avg Views per Article</span>
                        <span className="text-2xl font-black">
                          {Math.round(mockAnalytics.overview.totalViews / mockAnalytics.overview.totalArticles)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/50 rounded-xl">
                        <span className="font-bold">Save Rate</span>
                        <span className="text-2xl font-black">
                          {((mockAnalytics.overview.totalSaves / mockAnalytics.overview.totalViews) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* User Behavior */}
                <Card className="border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      User Behavior
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-white/50 rounded-xl">
                        <span className="font-bold">Bounce Rate</span>
                        <span className="text-2xl font-black">{mockAnalytics.overview.bounceRate}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/50 rounded-xl">
                        <span className="font-bold">Returning Users</span>
                        <span className="text-2xl font-black">{mockAnalytics.overview.returningUsers}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/50 rounded-xl">
                        <span className="font-bold">Avg Session Time</span>
                        <span className="text-2xl font-black">{mockAnalytics.overview.avgSessionTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="engagement" className="space-y-6">
              <Card className="border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Engagement Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-white/50 rounded-xl">
                      <div className="text-3xl font-black text-blue-500">
                        {((mockAnalytics.overview.totalSaves / mockAnalytics.overview.totalViews) * 100).toFixed(1)}%
                      </div>
                      <p className="text-sm font-bold mt-1">Save Rate</p>
                    </div>
                    <div className="text-center p-4 bg-white/50 rounded-xl">
                      <div className="text-3xl font-black text-green-500">
                        {((mockAnalytics.overview.totalShares / mockAnalytics.overview.totalViews) * 100).toFixed(1)}%
                      </div>
                      <p className="text-sm font-bold mt-1">Share Rate</p>
                    </div>
                    <div className="text-center p-4 bg-white/50 rounded-xl">
                      <div className="text-3xl font-black text-orange-500">
                        {mockAnalytics.overview.avgSessionTime}
                      </div>
                      <p className="text-sm font-bold mt-1">Avg Session</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="trends" className="space-y-6">
              <Card className="border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Weekly Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockAnalytics.timeSeries.map((day, index) => (
                      <div key={day.date} className="flex items-center justify-between p-3 bg-white/50 rounded-xl">
                        <span className="font-bold">{day.date}</span>
                        <div className="flex items-center gap-4 text-sm">
                          <span>{day.views} views</span>
                          <span>{day.saves} saves</span>
                          <span>{day.shares} shares</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'AI': '#3B82F6',
    'Funding': '#10B981',
    'SaaS': '#F59E0B',
    'Web3': '#8B5CF6',
    'Cybersecurity': '#EF4444',
    'Other': '#6B7280'
  }
  return colors[category] || '#6B7280'
} 