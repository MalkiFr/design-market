import type { WorkflowState } from '../types/workflow.types'

export const getWorkflowPinId = (state: WorkflowState): string | undefined => {
  if (state.type === 'gallery') {
    return undefined
  }

  if (state.type === 'error') {
    return state.pinId
  }

  if (state.type === 'success') {
    return state.result.pinId
  }

  return state.pinId
}

export const isActiveAnalysisRequest = (
  state: WorkflowState,
  requestId: string,
): boolean => state.type === 'analyzing' && state.requestId === requestId
