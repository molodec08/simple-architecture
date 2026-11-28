import { useIsMutating, useMutation, useQueryClient } from '@tanstack/react-query'
import { sessionQuery } from './session-query'

const sessionChangeKey = ['session', 'change'] as const

export const useSessionChange = <Variables,>(
  change: (variables: Variables) => Promise<string | null>,
) => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationKey: sessionChangeKey,
    scope: { id: 'session' },
    mutationFn: change,
    onSuccess: async (email) => {
      await queryClient.cancelQueries({ queryKey: sessionQuery.queryKey })
      queryClient.setQueryData(sessionQuery.queryKey, email)
    },
  })

  return { ...mutation, isChanging: useIsMutating({ mutationKey: sessionChangeKey }) > 0 }
}
