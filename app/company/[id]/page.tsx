"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  ArrowLeft,
  TrendingUp,
  DollarSign,
  Users,
  MapPin,
  Calendar,
  ExternalLink,
  Bell,
  Share2,
  BarChart3,
  Building,
  Globe,
  Mail,
  Phone,
  Star
} from "lucide-react"

const mockCompany = {
  id: 1,
  name: "OpenAI",
  logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=200&h=200&fit=crop",
  description: "OpenAI is an AI research and deployment company. Our mission is to ensure that artificial general intelligence benefits all of humanity.",
  sector: "AI/ML",
  hq: "San Francisco, CA",
  employees: "375",
  funding: "$11.3B",
  founded: "2015",
  website: "https://openai.com",
  lastUpdate: "2 hours ago",
  newsCount: 5,
  trending: true,
  competitors: [
    { name: "Anthropic", logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=50&h=50&fit=crop" },
    { name: "Google DeepMind", logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=50&h=50&fit=crop" },
    { name: "Microsoft AI", logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=50&h=50&fit=crop" }
  ],
  fundingHistory: [
    { date: "2023", amount: "$10B", round: "Series C", investors: ["Microsoft", "Thrive Capital"] },
    { date: "2021", amount: "$1B", round: "Series B", investors: ["Microsoft", "Khosla Ventures"] },
    { date: "2019", amount: "$1B", round: "Series A", investors: ["Microsoft"] }
  ],
  recentNews: [
    {
      id: 1,
      title: "OpenAI Launches GPT-5 with Revolutionary Multimodal Capabilities",
      source: "TechCrunch",
      timestamp: "2 hours ago",
      summary: "OpenAI has unveiled GPT-5, featuring unprecedented multimodal understanding and real-time learning capabilities.",
      tags: ["AI", "GPT-5", "Multimodal"],
      engagement: 1247
    },
    {
      id: 2,
      title: "OpenAI Partners with Microsoft for Enterprise AI Solutions",
      source: "The Verge",
      timestamp: "1 day ago",
      summary: "OpenAI and Microsoft announce expanded partnership to bring AI solutions to enterprise customers.",
      tags: ["Partnership", "Microsoft", "Enterprise"],
      engagement: 892
    }
  ]
}

export default function CompanyProfile({ params }: { params: { id: string } }) {
  const [isTracking, setIsTracking] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-2 sm:p-4 md:p-8">
      <div className="w-full max-w-7xl mx-auto">
        {/* Back Button */}
        <div className="mb-4">
          <Link href="/">
            <Button variant="outline" className="rounded-xl border-2 border-black font-bold">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Feed
            </Button>
          </Link>
        </div>

        {/* Company Header */}
        <Card className="border-4 border-black rounded-xl p-6 mb-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-start gap-6">
            <Avatar className="h-24 w-24 border-4 border-black">
              <AvatarImage src={mockCompany.logo} />
              <AvatarFallback className="bg-gray-200 font-bold text-2xl">
                {mockCompany.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-3xl font-black">{mockCompany.name}</h1>
                {mockCompany.trending && (
                  <Badge className="bg-red-500 text-white border-2 border-black font-bold">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    TRENDING
                  </Badge>
                )}
              </div>
              
              <p className="text-gray-700 mb-4 leading-relaxed">{mockCompany.description}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4" />
                  <span className="font-bold">{mockCompany.sector}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span className="font-bold">{mockCompany.hq}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span className="font-bold">{mockCompany.employees} employees</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  <span className="font-bold">{mockCompany.funding} raised</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Button 
                  onClick={() => setIsTracking(!isTracking)}
                  className={`rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                    isTracking 
                      ? 'bg-black text-white' 
                      : 'bg-white hover:bg-black hover:text-white'
                  }`}
                >
                  <Bell className="h-4 w-4 mr-2" />
                  {isTracking ? 'Tracking' : 'Track Company'}
                </Button>
                <Button variant="outline" className="rounded-xl border-2 border-black font-bold">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" className="rounded-xl border-2 border-black font-bold">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Visit Website
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="news" className="w-full">
          <TabsList className="w-full bg-white/50 border-2 border-black rounded-xl p-1 mb-6">
            <TabsTrigger
              value="news"
              className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
            >
              Recent News
            </TabsTrigger>
            <TabsTrigger
              value="funding"
              className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
            >
              Funding History
            </TabsTrigger>
            <TabsTrigger
              value="competitors"
              className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
            >
              Competitors
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
            >
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="news">
            <div className="space-y-4">
              {mockCompany.recentNews.map((news) => (
                <Card key={news.id} className="border-4 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-black text-lg mb-2">{news.title}</h3>
                      <p className="text-gray-700 mb-3">{news.summary}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="font-bold">{news.source}</span>
                        <span className="text-gray-600">{news.timestamp}</span>
                        <span className="font-bold">{news.engagement} engagements</span>
                      </div>
                    </div>
                    <Button variant="outline" className="rounded-xl border-2 border-black font-bold">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {news.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="border-2 border-black font-bold text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="funding">
            <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-xl font-black mb-4">FUNDING HISTORY</h3>
              <div className="space-y-4">
                {mockCompany.fundingHistory.map((round, index) => (
                  <div key={index} className="border-2 border-black rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-black rounded-full" />
                        <h4 className="font-black">{round.round}</h4>
                        <Badge className="bg-green-500 text-white border-2 border-black font-bold">
                          {round.amount}
                        </Badge>
                      </div>
                      <span className="font-bold text-gray-600">{round.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">Investors:</span>
                      <div className="flex gap-1">
                        {round.investors.map((investor) => (
                          <Badge key={investor} variant="outline" className="border-2 border-black font-bold text-xs">
                            {investor}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="competitors">
            <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-xl font-black mb-4">COMPETITORS</h3>
              <div className="grid gap-4">
                {mockCompany.competitors.map((competitor) => (
                  <div key={competitor.name} className="border-2 border-black rounded-xl p-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12 border-2 border-black">
                        <AvatarImage src={competitor.logo} />
                        <AvatarFallback className="bg-gray-200 font-bold">
                          {competitor.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="font-black">{competitor.name}</h4>
                        <p className="text-sm text-gray-600">AI/ML Company</p>
                      </div>
                      <Button variant="outline" className="rounded-xl border-2 border-black font-bold">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-xl font-black mb-4">ANALYTICS</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border-2 border-black rounded-xl p-4 text-center">
                  <BarChart3 className="h-8 w-8 mx-auto mb-2" />
                  <h4 className="font-black text-lg">News Mentions</h4>
                  <p className="text-2xl font-black text-green-600">+23%</p>
                  <p className="text-sm text-gray-600">vs last month</p>
                </div>
                <div className="border-2 border-black rounded-xl p-4 text-center">
                  <TrendingUp className="h-8 w-8 mx-auto mb-2" />
                  <h4 className="font-black text-lg">Engagement</h4>
                  <p className="text-2xl font-black text-blue-600">+45%</p>
                  <p className="text-sm text-gray-600">vs last month</p>
                </div>
                <div className="border-2 border-black rounded-xl p-4 text-center">
                  <Star className="h-8 w-8 mx-auto mb-2" />
                  <h4 className="font-black text-lg">Sentiment</h4>
                  <p className="text-2xl font-black text-purple-600">+12%</p>
                  <p className="text-sm text-gray-600">vs last month</p>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
} 