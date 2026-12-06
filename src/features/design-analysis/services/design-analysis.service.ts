import type { DesignResult } from '../../design-result'

export interface DesignAnalysisService {
  analyzePin(pinId: string, signal?: AbortSignal): Promise<DesignResult>
}
