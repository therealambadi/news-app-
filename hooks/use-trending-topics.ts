import { useQuery } from '@tanstack/react-query'

async function fetchTrendingTopics() {
  const res = await fetch('/api/trending-topics')
  if (!res.ok) throw new Error('Failed to fetch trending topics')
  return res.json()
}

export function useTrendingTopics() {
  return useQuery({
    queryKey: ['trending-topics'],
    queryFn: fetchTrendingTopics,
    staleTime: 2 * 60 * 1000, // 2 minutes
    refetchInterval: 5 * 60 * 1000, // 5 minutes
  })
}
