import { useQuery } from '@tanstack/react-query'

async function fetchTrackedCompanies(userId: string) {
  const res = await fetch(`/api/companies/tracked?userId=${encodeURIComponent(userId)}`)
  if (!res.ok) throw new Error('Failed to fetch tracked companies')
  return res.json()
}

export function useTrackedCompanies(userId: string) {
  return useQuery({
    queryKey: ['tracked-companies', userId],
    queryFn: () => fetchTrackedCompanies(userId),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: 10 * 60 * 1000, // 10 minutes
  })
}
