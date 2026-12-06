import { describe, expect, it } from 'vitest'
import type { DesignResult } from '../../design-result'
import type { WorkflowState } from '../types/workflow.types'
import { getWorkflowPinId, isActiveAnalysisRequest } from './workflow'

const result: DesignResult = {
  id: 'result-1',
  pinId: 'pin-1',
  inspirationImage: {
    src: '/images/placeholders/pin.png',
    alt: 'Inspiration',
    width: 800,
    height: 1000,
  },
  products: [],
  palette: [],
  collageItems: [],
  templateId: 'living-room-1',
}

describe('getWorkflowPinId', () => {
  it('does not expose a pin while in gallery state', () => {
    expect(getWorkflowPinId({ type: 'gallery' })).toBeUndefined()
  })

  it('returns the selected pin from active workflow states', () => {
    const analyzing: WorkflowState = {
      type: 'analyzing',
      pinId: 'pin-1',
      requestId: 'request-1',
    }

    expect(getWorkflowPinId(analyzing)).toBe('pin-1')
  })

  it('returns the successful result pin', () => {
    const success: WorkflowState = {
      type: 'success',
      result,
    }

    expect(getWorkflowPinId(success)).toBe('pin-1')
  })

  it('returns the pin from an associated error when available', () => {
    const error: WorkflowState = {
      type: 'error',
      kind: 'analysis',
      pinId: 'pin-1',
    }

    expect(getWorkflowPinId(error)).toBe('pin-1')
  })
})

describe('isActiveAnalysisRequest', () => {
  it('accepts only the matching active request', () => {
    const analyzing: WorkflowState = {
      type: 'analyzing',
      pinId: 'pin-1',
      requestId: 'request-1',
    }

    expect(isActiveAnalysisRequest(analyzing, 'request-1')).toBe(true)
    expect(isActiveAnalysisRequest(analyzing, 'request-2')).toBe(false)
  })
})
