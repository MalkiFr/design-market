import { createContext } from 'react'

export interface AnalysisAuthAccess {
  readonly requiresAuthentication: boolean
  readonly authenticated: boolean
  readonly requestAuthentication: (onCancel: () => void) => () => void
}

export const AnalysisAuthContext = createContext<AnalysisAuthAccess | null>(
  null,
)
