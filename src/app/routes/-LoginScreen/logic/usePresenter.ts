import { useNavigate } from '@tanstack/react-router'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useSession, useSessionChange } from '@/session'
import { isApiError } from '@/shared/api'
import { signIn } from './tasks/sign-in'

export const usePresenter = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const session = useSession()
  const { mutate, error, isChanging } = useSessionChange(signIn)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isChanging) return
    const email = new FormData(event.currentTarget).get('email')
    if (typeof email === 'string') {
      mutate(email, { onSuccess: () => void navigate({ to: '/' }) })
    }
  }

  return {
    title: t('auth.login'),
    emailLabel: t('auth.email'),
    buttonLabel: t('auth.login'),
    backLabel: t('common.backToList'),
    error: error ? t(isApiError(error) && error.status === 400 ? 'auth.invalidEmail' : 'auth.loginError') : null,
    isSignedIn: Boolean(session.data),
    isDisabled: session.isPending || isChanging,
    onSubmit,
  }
}
