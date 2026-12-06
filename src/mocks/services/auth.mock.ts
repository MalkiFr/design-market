import type { AuthenticationPolicy, AuthService } from '../../features/auth'
import { abortableDelay } from './abortable-delay'
import { MockServiceError } from './mock-errors'
import type { MockServiceConfig } from './mock.config'

export class MockAuthService implements AuthService {
  private authenticated = false

  constructor(private readonly config: MockServiceConfig = {}) {}

  getPolicy(): AuthenticationPolicy {
    return {
      requiresAuthentication: this.config.requiresAuthentication ?? false,
    }
  }

  isAuthenticated(): boolean {
    return this.authenticated
  }

  async authenticateDemo(signal?: AbortSignal): Promise<void> {
    await abortableDelay(this.config.authenticationDelayMs ?? 200, signal)

    if (this.config.failures?.authentication) {
      throw new MockServiceError('authentication-failure')
    }

    this.authenticated = true
  }

  async signOut(signal?: AbortSignal): Promise<void> {
    await abortableDelay(0, signal)
    this.authenticated = false
  }
}
