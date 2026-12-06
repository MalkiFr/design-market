import type { AuthenticationPolicy } from '../types/auth.types'

export interface AuthService {
  getPolicy(): AuthenticationPolicy
  isAuthenticated(): boolean
  authenticateDemo(signal?: AbortSignal): Promise<void>
  signOut(signal?: AbortSignal): Promise<void>
}
