import { authApi } from '@/shared/api'

export const loadSession = async (signal: AbortSignal) =>
  (await authApi.session(signal)).user?.email ?? null
