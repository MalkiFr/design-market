import type { DesignResult } from '../../design-result'

export type WorkflowErrorKind =
  'board-load' | 'pin-load' | 'analysis' | 'no-products'

export type WorkflowState =
  | { readonly type: 'gallery' }
  | { readonly type: 'authentication-required'; readonly pinId: string }
  | {
      readonly type: 'analyzing'
      readonly pinId: string
      readonly requestId: string
    }
  | {
      readonly type: 'success'
      readonly result: DesignResult
    }
  | {
      readonly type: 'error'
      readonly kind: WorkflowErrorKind
      readonly pinId?: string
    }
