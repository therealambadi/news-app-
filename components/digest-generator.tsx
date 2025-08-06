"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Mail, 
  Clock, 
  Calendar,
  Zap,
  Star,
  TrendingUp,
  Bookmark,
  Share2,
  Download,
  Send
} from "lucide-react"

const mockDigestContent = [
  {
    id: 1,
    title: "OpenAI Launches GPT-5",
    summary: "Revolutionary multimodal capabilities that could reshape AI development",
    category: "AI",
    importance: "High",
    trending: true
  },
  {
    id: 2,
    title: "Stripe Raises $6.5B",
    summary: "Payment giant secures massive funding round at $50B valuation",
    category: "Funding",
    importance: "High",
    trending: true
  },
  {
    id: 3,
    title: "Meta's New AR Glasses",
    summary: "Promising applications for remote collaboration and virtual workspaces",
    category: "AR/VR",
    importance: "Medium",
    trending: false
  },
  {
    id: 4,
    title: "Startup Raises $10M",
    summary: "AI-powered customer support platform backed by Y Combinator",
    category: "Startup",
    importance: "Medium",
    trending: false
  },
  {
    id: 5,
    title: "Tech Layoffs Continue",
    summary: "Major companies announce workforce reductions amid economic uncertainty",
    category: "Business",
    importance: "Medium",
    trending: true
  }
]

export default function DigestGenerator() {
  const [frequency, setFrequency] = useState("daily")
  const [includeTrending, setIncludeTrending] = useState(true)
  const [includeSaved, setIncludeSaved] = useState(false)
  const [maxArticles, setMaxArticles] = useState("5")
  const [showPreview, setShowPreview] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-black mb-2">DIGEST GENERATOR</h2>
          <p className="text-gray-600">AI-curated daily and weekly digests delivered to your inbox</p>
        </div>
        <Button 
          onClick={() => setShowPreview(true)}
          className="bg-black hover:bg-black/80 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <Mail className="h-4 w-4 mr-2" />
          Preview Digest
        </Button>
      </div>

      <div className="grid lg:grid-cols-[1fr_300px] gap-6">
        {/* Main Content */}
        <div className="space-y-6">
          {/* Digest Settings */}
          <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-lg font-black mb-4">DIGEST SETTINGS</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="font-bold mb-2 block">Frequency</Label>
                <Select value={frequency} onValueChange={setFrequency}>
                  <SelectTrigger className="border-2 border-black rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="font-bold mb-2 block">Max Articles</Label>
                <Select value={maxArticles} onValueChange={setMaxArticles}>
                  <SelectTrigger className="border-2 border-black rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 articles</SelectItem>
                    <SelectItem value="5">5 articles</SelectItem>
                    <SelectItem value="7">7 articles</SelectItem>
                    <SelectItem value="10">10 articles</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Content Options */}
          <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-lg font-black mb-4">CONTENT OPTIONS</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-red-500" />
                  <Label className="font-bold">Include trending topics</Label>
                </div>
                <Switch checked={includeTrending} onCheckedChange={setIncludeTrending} />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bookmark className="h-5 w-5 text-blue-500" />
                  <Label className="font-bold">Include saved articles</Label>
                </div>
                <Switch checked={includeSaved} onCheckedChange={setIncludeSaved} />
              </div>
            </div>
          </Card>

          {/* AI Summary */}
          <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-5 w-5 text-yellow-500" />
              <h3 className="text-lg font-black">AI SUMMARY</h3>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-black rounded-xl p-4">
              <p className="text-sm leading-relaxed">
                <strong>Today's Tech Landscape:</strong> AI continues to dominate headlines with OpenAI's GPT-5 launch 
                and significant funding rounds in fintech. AR/VR sees renewed interest from Meta, while startups 
                continue to secure funding despite economic headwinds. The tech sector shows resilience with 
                strategic investments in emerging technologies.
              </p>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-lg font-black mb-4">QUICK ACTIONS</h3>
            <div className="space-y-3">
              <Button className="w-full bg-black hover:bg-black/80 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <Send className="h-4 w-4 mr-2" />
                Send Now
              </Button>
              <Button variant="outline" className="w-full rounded-xl border-2 border-black font-bold">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <Button variant="outline" className="w-full rounded-xl border-2 border-black font-bold">
                <Share2 className="h-4 w-4 mr-2" />
                Share Digest
              </Button>
            </div>
          </Card>

          {/* Stats */}
          <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-lg font-black mb-4">DIGEST STATS</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="font-bold">Total Articles</span>
                <span className="font-bold">5</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">AI Score</span>
                <span className="font-bold text-green-600">9.2/10</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Categories</span>
                <span className="font-bold">4</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Trending Topics</span>
                <span className="font-bold">3</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black">DAILY DIGEST PREVIEW</h3>
              <Button 
                variant="outline"
                onClick={() => setShowPreview(false)}
                className="rounded-xl border-2 border-black font-bold"
              >
                Close
              </Button>
            </div>
            
            <div className="space-y-4">
              {mockDigestContent.map((item) => (
                <div key={item.id} className="border-2 border-black rounded-xl p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-black text-lg">{item.title}</h4>
                    <div className="flex items-center gap-2">
                      {item.trending && (
                        <Badge className="bg-red-500 text-white border-2 border-black font-bold">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          TRENDING
                        </Badge>
                      )}
                      <Badge variant="outline" className="border-2 border-black font-bold">
                        {item.category}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-2">{item.summary}</p>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm font-bold">Importance: {item.importance}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
} 