import { queryOptions } from '@tanstack/react-query'
import { loadSession } from './tasks/load-session'

export const sessionKey = ['session'] as const

export const sessionQuery = queryOptions({
  queryKey: sessionKey,
  queryFn: ({ signal }) => loadSession(signal),
  refetchOnWindowFocus: 'always',
})
