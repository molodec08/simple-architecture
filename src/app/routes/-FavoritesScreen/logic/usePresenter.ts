import { useTranslation } from 'react-i18next'
import { useSession } from '@/session'
import { useFavorites } from '@/components/FavoriteToggle'

export const usePresenter = () => {
  const { t } = useTranslation()
  const session = useSession()
  const { data, isPending, isError, refetch } = useFavorites()
  const shows = data ?? []

  return {
    title: t('favorites.title'),
    countText: t('favorites.count', { count: shows.length }),
    emptyText: t('favorites.empty'),
    shows,
    loginLabel: t('auth.login'),
    loginRequired: t('auth.favoritesRequired'),
    needsLogin: session.data === null,
    isLoading: session.isPending || (Boolean(session.data) && isPending),
    isError: session.isError || isError,
    isEmpty: data?.length === 0,
    hasShows: shows.length > 0,
    onRetry: () => void (session.isError ? session.refetch() : refetch()),
  }
}
