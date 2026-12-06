import type { Board } from '../types/board.types'

export interface BoardService {
  getBoards(signal?: AbortSignal): Promise<readonly Board[]>
}
