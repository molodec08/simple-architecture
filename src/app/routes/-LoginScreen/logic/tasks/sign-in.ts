import { authApi } from '@/shared/api'

export const signIn = async (email: string) => (await authApi.login(email)).user.email
