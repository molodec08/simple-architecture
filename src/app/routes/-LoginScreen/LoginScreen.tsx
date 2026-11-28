import { Link } from '@tanstack/react-router'
import { Button } from '@/shared/ui/kit/button'
import { Input } from '@/shared/ui/kit/input'
import { usePresenter } from './logic/usePresenter'

export const LoginScreen = () => {
  const { title, emailLabel, buttonLabel, backLabel, error, isSignedIn, isDisabled, onSubmit } = usePresenter()

  return (
    <section className="mx-auto max-w-sm rounded-xl border bg-card p-6 shadow-sm">
      <h1 className="mb-5 text-2xl font-extrabold">{title}</h1>
      {isSignedIn ? (
        <Button asChild><Link to="/">{backLabel}</Link></Button>
      ) : (
        <form className="grid gap-4" onSubmit={onSubmit}>
          <label className="grid gap-2 text-sm font-medium">
            {emailLabel}
            <Input name="email" type="email" autoComplete="email" required maxLength={254} disabled={isDisabled} />
          </label>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button type="submit" disabled={isDisabled}>{buttonLabel}</Button>
        </form>
      )}
    </section>
  )
}
