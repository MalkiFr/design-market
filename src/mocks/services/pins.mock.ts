import type { PinService } from '../../features/pins'
import { BOARD_FIXTURES } from '../fixtures/boards'
import { PIN_FIXTURES } from '../fixtures/pins'
import { abortableDelay } from './abortable-delay'
import { MockServiceError } from './mock-errors'
import type { MockServiceConfig } from './mock.config'

export class MockPinService implements PinService {
  constructor(private readonly config: MockServiceConfig = {}) {}

  async getPins(boardId: string, signal?: AbortSignal) {
    await abortableDelay(this.config.pinDelayMs ?? 150, signal)

    if (this.config.failures?.pins) {
      throw new MockServiceError('pin-load-failure')
    }

    if (!BOARD_FIXTURES.some((board) => board.id === boardId)) {
      throw new MockServiceError('invalid-board')
    }

    return PIN_FIXTURES.filter((pin) => pin.boardId === boardId)
  }
}
