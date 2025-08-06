'use client'

import { useState } from 'react'
import { 
  Bookmark, 
  Share2, 
  ExternalLink, 
  Eye, 
  MessageSquare, 
  Star,
  TrendingUp,
  Clock
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Article } from '@/lib/supabase'
import { useSaveArticle, useUnsaveArticle, useCheckSaved } from '@/hooks/use-articles'

interface NewsCardProps {
  article: Article
  userId: string
}

export default function NewsCard({ article, userId }: NewsCardProps) {
  const [showFullSummary, setShowFullSummary] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  
  const saveArticle = useSaveArticle()
  const unsaveArticle = useUnsaveArticle()
  const { data: savedStatus } = useCheckSaved(userId, article.id)

  const handleSaveToggle = async () => {
    try {
      if (savedStatus) {
        await unsaveArticle.mutateAsync({ userId, articleId: article.id })
        setIsSaved(false)
      } else {
        await saveArticle.mutateAsync({ userId, articleId: article.id })
        setIsSaved(true)
      }
    } catch (error) {
      console.error('Error toggling save:', error)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.summary,
          url: article.url
        })
      } catch (error) {
        console.error('Error sharing:', error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(article.url)
    }
  }

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours} hours ago`
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays} days ago`
  }

  const getSourceInitial = (source: string) => {
    return source.charAt(0).toUpperCase()
  }

  return (
    <div className="bg-card text-card-foreground border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-200">
      <div className="grid md:grid-cols-[200px_1fr]">
        <div className="relative h-48 md:h-full">
          <img 
            src={article.image_url || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop'} 
            alt={article.title}
            className="w-full h-full object-cover"
          />
          {article.trending_score > 50 && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-red-500 text-white border-2 border-black font-bold">
                <TrendingUp className="h-3 w-3 mr-1" />
                TRENDING
              </Badge>
            </div>
          )}
        </div>
        
        <div className="p-4 md:p-6 bg-white">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8 border-2 border-black">
                <AvatarFallback className="font-bold text-xs">
                  {getSourceInitial(article.source)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-bold text-sm">{article.source}</p>
                <div className="flex items-center gap-1 text-xs text-gray-600">
                  <Clock className="h-3 w-3" />
                  {formatTimeAgo(article.published_at)}
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10 rounded-xl border-2 border-black hover:bg-black hover:text-white"
              onClick={handleSaveToggle}
            >
              <Bookmark className="h-4 w-4" />
            </Button>
          </div>
          
          <h3 className="text-lg font-black mb-3 leading-tight">{article.title}</h3>
          
          <div className="mb-3">
            <p className="text-sm text-gray-700 leading-relaxed">
              {showFullSummary ? article.summary : article.summary.slice(0, 150)}
              {article.summary.length > 150 && (
                <button
                  onClick={() => setShowFullSummary(!showFullSummary)}
                  className="text-blue-600 font-bold ml-1"
                >
                  {showFullSummary ? '...less' : '...more'}
                </button>
              )}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {article.tags.slice(0, 4).map((tag, index) => (
              <Badge key={index} variant="outline" className="border-2 border-black font-bold text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span className="font-bold">{article.engagement_score.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageSquare className="h-4 w-4" />
                <span className="font-bold">{Math.floor(article.engagement_score * 0.1)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Share2 className="h-4 w-4" />
                <span className="font-bold">{Math.floor(article.engagement_score * 0.2)}</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-500" />
              <span className="font-bold text-sm">AI Score: {article.ai_score}</span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button 
              className="flex-1 bg-black hover:bg-black/80 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              onClick={() => window.open(article.url, '_blank')}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Read Full
            </Button>
            <Button 
              variant="outline"
              className="rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              onClick={handleShare}
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
} 