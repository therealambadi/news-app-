import { useQuery } from '@tanstack/react-query'

async function fetchNotifications(userId: string, limit = 20) {
  const res = await fetch(`/api/notifications?userId=${encodeURIComponent(userId)}&limit=${limit}`)
  if (!res.ok) throw new Error('Failed to fetch notifications')
  const json = await res.json()
  return json.notifications
}

export function useNotifications(userId: string, limit = 20) {
  return useQuery({
    queryKey: ['notifications', userId, limit],
    queryFn: () => fetchNotifications(userId, limit),
    enabled: !!userId,
    staleTime: 2 * 60 * 1000, // 2 minutes
    refetchInterval: 5 * 60 * 1000, // 5 minutes
  })
}
