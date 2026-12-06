import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createMockApplicationServices } from '../../app/services'
import { MockServiceError } from './mock-errors'

describe('mock application services', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('retrieves four boards deterministically', async () => {
    const services = createMockApplicationServices({ boardDelayMs: 10 })
    const pending = services.boards.getBoards()

    await vi.advanceTimersByTimeAsync(10)

    expect((await pending).map(({ id }) => id)).toEqual([
      'living-room',
      'bedroom',
      'kids-room',
      'teen-room',
    ])
  })

  it('retrieves eight pins for a valid board', async () => {
    const services = createMockApplicationServices({ pinDelayMs: 10 })
    const pending = services.pins.getPins('living-room')

    await vi.advanceTimersByTimeAsync(10)

    expect(await pending).toHaveLength(8)
  })

  it('returns controlled errors for invalid identifiers', async () => {
    const services = createMockApplicationServices({
      pinDelayMs: 10,
      analysisDelayMs: 10,
    })
    const invalidPins = services.pins.getPins('missing-board')
    const invalidResult = services.analysis.analyzePin('missing-pin')
    const invalidPinsRejection = expect(invalidPins).rejects.toMatchObject({
      kind: 'invalid-board',
    })
    const invalidResultRejection = expect(invalidResult).rejects.toMatchObject({
      kind: 'invalid-pin',
    })

    await vi.advanceTimersByTimeAsync(10)

    await invalidPinsRejection
    await invalidResultRejection
  })

  it('returns a deterministic pin-specific result', async () => {
    const services = createMockApplicationServices({
      analysisDelayMs: 1200,
    })
    const pending = services.analysis.analyzePin('bedroom-pin-3')

    await vi.advanceTimersByTimeAsync(1200)

    const result = await pending
    expect(result.pinId).toBe('bedroom-pin-3')
    expect(result.products).toHaveLength(5)
  })

  it('supports configurable mock failures', async () => {
    const services = createMockApplicationServices({
      boardDelayMs: 10,
      pinDelayMs: 10,
      analysisDelayMs: 10,
      failures: {
        boards: true,
        pins: true,
        analysis: true,
      },
    })
    const boardPending = services.boards.getBoards()
    const pinPending = services.pins.getPins('living-room')
    const analysisPending = services.analysis.analyzePin('living-room-pin-1')
    const boardRejection =
      expect(boardPending).rejects.toBeInstanceOf(MockServiceError)
    const pinRejection = expect(pinPending).rejects.toMatchObject({
      kind: 'pin-load-failure',
    })
    const analysisRejection = expect(analysisPending).rejects.toMatchObject({
      kind: 'analysis-failure',
    })

    await vi.advanceTimersByTimeAsync(10)

    await boardRejection
    await pinRejection
    await analysisRejection
  })

  it('cancels operations before and during an asynchronous delay', async () => {
    const beforeController = new AbortController()
    const duringController = new AbortController()
    const services = createMockApplicationServices({
      boardDelayMs: 100,
      analysisDelayMs: 100,
    })

    beforeController.abort()
    await expect(
      services.boards.getBoards(beforeController.signal),
    ).rejects.toMatchObject({ name: 'AbortError' })

    const duringPending = services.analysis.analyzePin(
      'living-room-pin-1',
      duringController.signal,
    )
    const duringRejection = expect(duringPending).rejects.toMatchObject({
      name: 'AbortError',
    })
    duringController.abort()

    await duringRejection
  })

  it('defaults to anonymous access and exposes a configuration switch', () => {
    const anonymous = createMockApplicationServices()
    const gated = createMockApplicationServices({
      requiresAuthentication: true,
    })

    expect(anonymous.auth.getPolicy().requiresAuthentication).toBe(false)
    expect(gated.auth.getPolicy().requiresAuthentication).toBe(true)
  })

  it('simulates authentication and sign-out separately', async () => {
    const services = createMockApplicationServices({
      authenticationDelayMs: 10,
    })

    expect(services.auth.isAuthenticated()).toBe(false)
    const pending = services.auth.authenticateDemo()
    await vi.advanceTimersByTimeAsync(10)
    await pending
    expect(services.auth.isAuthenticated()).toBe(true)

    const signOut = services.auth.signOut()
    await vi.advanceTimersByTimeAsync(0)
    await signOut
    expect(services.auth.isAuthenticated()).toBe(false)
  })

  it('supports a configured demo authentication failure', async () => {
    const services = createMockApplicationServices({
      authenticationDelayMs: 10,
      failures: { authentication: true },
    })
    const pending = services.auth.authenticateDemo()
    const authRejection = expect(pending).rejects.toMatchObject({
      kind: 'authentication-failure',
    })

    await vi.advanceTimersByTimeAsync(10)

    await authRejection
    expect(services.auth.isAuthenticated()).toBe(false)
  })
})
