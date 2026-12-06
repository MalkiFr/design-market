export interface MockFailureConfig {
  readonly boards?: boolean
  readonly pins?: boolean
  readonly analysis?: boolean
  readonly authentication?: boolean
}

export interface MockServiceConfig {
  readonly requiresAuthentication?: boolean
  readonly boardDelayMs?: number
  readonly pinDelayMs?: number
  readonly analysisDelayMs?: number
  readonly authenticationDelayMs?: number
  readonly failures?: MockFailureConfig
}
