import { createFileRoute } from '@tanstack/react-router'
import { LoginScreen } from './-LoginScreen'

export const Route = createFileRoute('/login')({
  component: LoginScreen,
})
