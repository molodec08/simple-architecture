import { useQuery } from '@tanstack/react-query'
import { useSession } from '@/session'
import { favoritesQuery } from './favorites-query'

export const useFavorites = () => {
  const session = useSession()
  return useQuery(favoritesQuery(session.data ?? null))
}
