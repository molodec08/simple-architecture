import { skipToken, queryOptions } from '@tanstack/react-query'
import { sessionKey } from '@/session'
import { isApiError } from '@/shared/api'
import { loadFavorites } from './tasks/load-favorites'

export const favoritesKey = (email: string | null) => ['favorites', email] as const

export const favoritesQuery = (email: string | null) =>
  queryOptions({
    queryKey: favoritesKey(email),
    queryFn: email === null ? skipToken : async ({ signal, client }) => {
      try {
        return await loadFavorites(email, signal)
      } catch (error) {
        if (isApiError(error) && error.status === 401) {
          void client.invalidateQueries({ queryKey: sessionKey })
        }
        throw error
      }
    },
    staleTime: 0,
  })
