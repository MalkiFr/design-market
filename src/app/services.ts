import type { AuthService } from '../features/auth'
import type { BoardService } from '../features/boards'
import type { DesignAnalysisService } from '../features/design-analysis'
import type { PinService } from '../features/pins'
import { MockAuthService } from '../mocks/services/auth.mock'
import { MockBoardService } from '../mocks/services/boards.mock'
import { MockDesignAnalysisService } from '../mocks/services/design-analysis.mock'
import { MockPinService } from '../mocks/services/pins.mock'
import type { MockServiceConfig } from '../mocks/services/mock.config'

export interface MockApplicationServices {
  readonly boards: BoardService
  readonly pins: PinService
  readonly analysis: DesignAnalysisService
  readonly auth: AuthService
}

export const createMockApplicationServices = (
  config: MockServiceConfig = {},
): MockApplicationServices => ({
  boards: new MockBoardService(config),
  pins: new MockPinService(config),
  analysis: new MockDesignAnalysisService(config),
  auth: new MockAuthService(config),
})
