import { Link } from '@tanstack/react-router'
import { Button } from '@/shared/ui/kit/button'
import { usePresenter } from './logic/usePresenter'

export const AccountControls = () => {
  const { email, isLoading, isChanging, loginLabel, logoutLabel, onLogout } = usePresenter()

  if (isLoading) return null

  return email ? (
    <div className="flex min-w-0 items-center gap-2">
      <span className="min-w-0 truncate text-sm" title={email}>{email}</span>
      <Button variant="outline" size="sm" disabled={isChanging} onClick={onLogout}>
        {logoutLabel}
      </Button>
    </div>
  ) : (
    <Button variant="outline" size="sm" asChild>
      <Link to="/login">{loginLabel}</Link>
    </Button>
  )
}
