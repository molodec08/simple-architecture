import { useQuery } from '@tanstack/react-query'
import { sessionQuery } from './session-query'

export const useSession = () => useQuery(sessionQuery)
