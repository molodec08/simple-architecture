import { useTranslation } from 'react-i18next'
import { useSession, useSessionChange } from '@/session'
import { toast } from '@/shared/ui/kit/sonner'
import { signOut } from './tasks/sign-out'

export const usePresenter = () => {
  const { t } = useTranslation()
  const { data: email, isPending } = useSession()
  const { mutate, isChanging } = useSessionChange(signOut)

  return {
    email,
    isLoading: isPending,
    isChanging,
    loginLabel: t('auth.login'),
    logoutLabel: t('auth.logout'),
    onLogout: () => mutate(undefined, { onError: () => toast.error(t('auth.logoutError')) }),
  }
}
