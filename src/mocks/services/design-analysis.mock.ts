import type { DesignAnalysisService } from '../../features/design-analysis'
import { PIN_FIXTURES } from '../fixtures/pins'
import { RESULT_FIXTURES } from '../fixtures/results'
import { abortableDelay } from './abortable-delay'
import { MockServiceError } from './mock-errors'
import type { MockServiceConfig } from './mock.config'

export class MockDesignAnalysisService implements DesignAnalysisService {
  constructor(private readonly config: MockServiceConfig = {}) {}

  async analyzePin(pinId: string, signal?: AbortSignal) {
    await abortableDelay(this.config.analysisDelayMs ?? 1200, signal)

    if (this.config.failures?.analysis) {
      throw new MockServiceError('analysis-failure')
    }

    if (!PIN_FIXTURES.some((pin) => pin.id === pinId)) {
      throw new MockServiceError('invalid-pin')
    }

    const result = RESULT_FIXTURES.find(
      (candidate) => candidate.pinId === pinId,
    )

    if (!result) {
      throw new MockServiceError('invalid-pin')
    }

    return result
  }
}
