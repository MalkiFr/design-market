import type { Pin } from '../types/pin.types'

export interface PinService {
  getPins(boardId: string, signal?: AbortSignal): Promise<readonly Pin[]>
}
