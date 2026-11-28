import { useSyncExternalStore } from 'react'
import { getTheme, subscribeTheme } from '../theme'

export const useTheme = () => useSyncExternalStore(subscribeTheme, getTheme)
