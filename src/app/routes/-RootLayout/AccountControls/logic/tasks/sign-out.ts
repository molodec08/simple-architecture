import { authApi } from '@/shared/api'

export const signOut = async () => (await authApi.logout()).user
