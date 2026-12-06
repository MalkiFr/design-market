export type MockErrorKind =
  | 'invalid-board'
  | 'invalid-pin'
  | 'board-load-failure'
  | 'pin-load-failure'
  | 'analysis-failure'
  | 'authentication-failure'

export class MockServiceError extends Error {
  readonly kind: MockErrorKind

  constructor(kind: MockErrorKind) {
    super(kind)
    this.name = 'MockServiceError'
    this.kind = kind
  }
}
