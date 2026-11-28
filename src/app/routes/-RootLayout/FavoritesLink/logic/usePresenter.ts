import { useTranslation } from 'react-i18next'
import { useSession } from '@/session'
import { useFavorites } from '@/components/FavoriteToggle'

export const usePresenter = () => {
  const { t } = useTranslation()
  const { data: favorites } = useFavorites()
  const { data: email } = useSession()
  const count = favorites?.length ?? 0

  return {
    isVisible: Boolean(email),
    text: t('favorites.title'),
    countText: String(count),
    ariaLabel: t('favorites.linkLabel', { count }),
  }
}
