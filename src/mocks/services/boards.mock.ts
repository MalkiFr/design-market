import type { BoardService } from '../../features/boards'
import { BOARD_FIXTURES } from '../fixtures/boards'
import { abortableDelay } from './abortable-delay'
import { MockServiceError } from './mock-errors'
import type { MockServiceConfig } from './mock.config'

export class MockBoardService implements BoardService {
  constructor(private readonly config: MockServiceConfig = {}) {}

  async getBoards(signal?: AbortSignal) {
    await abortableDelay(this.config.boardDelayMs ?? 150, signal)

    if (this.config.failures?.boards) {
      throw new MockServiceError('board-load-failure')
    }

    return BOARD_FIXTURES
  }
}
