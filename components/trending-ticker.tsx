'use client'

import { useEffect, useState } from 'react'
import { TrendingUp, Zap } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useTrendingTopics } from '@/hooks/use-trending-topics'

export default function TrendingTicker() {
  const [isScrolling, setIsScrolling] = useState(true)
  const { data, isLoading, error } = useTrendingTopics()

  useEffect(() => {
    const interval = setInterval(() => {
      setIsScrolling(prev => !prev)
    }, 10000) // Toggle every 10 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="mb-6 p-4 bg-gradient-to-r from-purple-100 to-blue-100 border-4 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex items-center gap-3 mb-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-red-500" />
          <h3 className="font-black text-lg">TRENDING NOW</h3>
        </div>
        <div className="flex items-center gap-1">
          <Zap className="h-4 w-4 text-yellow-500" />
          <span className="text-sm font-bold">LIVE</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4 overflow-hidden">
        <div className={`flex items-center gap-3 ${isScrolling ? 'animate-scroll' : ''}`}>
          {isLoading ? (
            <span className="text-gray-500 text-sm">Loading trending topics...</span>
          ) : error ? (
            <span className="text-red-500 text-sm">Failed to load trending topics.</span>
          ) : data && data.length > 0 ? (
            data.map((topic: any, index: number) => (
              <div
                key={topic.topic || topic.id}
                className={`flex items-center gap-2 px-3 py-2 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 ${
                  index === 0 ? 'scale-105 bg-yellow-100' : ''
                }`}
              >
                <Badge className="bg-black text-white text-xs font-bold">
                  {topic.category}
                </Badge>
                <span className="font-bold text-sm">{topic.topic}</span>
                <span className="text-xs text-gray-600 font-bold">{topic.count}</span>
              </div>
            ))
          ) : (
            <span className="text-gray-500 text-sm">No trending topics available.</span>
          )}
        </div>
      </div>
    </div>
  )
} 