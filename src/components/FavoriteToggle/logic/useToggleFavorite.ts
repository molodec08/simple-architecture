import { useMutation, useQueryClient } from '@tanstack/react-query'
import { sessionKey } from '@/session'
import { isApiError } from '@/shared/api'
import { favoritesKey } from './favorites-query'
import { toggleFavorite } from './tasks/toggle-favorite'

/** Переключение избранного. После ответа сервера список избранного перезапрашивается. */
export const useToggleFavorite = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ email, showId }: { email: string; showId: number }) => toggleFavorite(email, showId),
    onSettled: (_data, error, { email }) => {
      const queryKey = isApiError(error) && error.status === 401 ? sessionKey : favoritesKey(email)
      return queryClient.invalidateQueries({ queryKey })
    },
  })
}
