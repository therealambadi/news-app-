import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

async function fetchUserInterests(userId: string) {
  const res = await fetch(`/api/user/interests?userId=${encodeURIComponent(userId)}`)
  if (!res.ok) throw new Error('Failed to fetch interests')
  const json = await res.json()
  return json.interests
}

async function updateUserInterests(userId: string, interests: string[]) {
  const res = await fetch('/api/user/interests', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, interests })
  })
  if (!res.ok) throw new Error('Failed to update interests')
  return await res.json()
}

export function useUserInterests(userId: string) {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['user-interests', userId],
    queryFn: () => fetchUserInterests(userId),
    enabled: !!userId,
    staleTime: 2 * 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
  })

  const mutation = useMutation({
    mutationFn: (interests: string[]) => updateUserInterests(userId, interests),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-interests', userId] })
    },
  })

  return { ...query, updateInterests: mutation.mutateAsync, isUpdating: mutation.isLoading }
}
