import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { BoardService } from '../../features/boards'
import type { Board } from '../../features/boards'
import { HomePage } from './HomePage'

const boards: readonly Board[] = [
  {
    id: 'living-room',
    name: 'סלון',
    coverImages: [
      {
        src: '/images/pins/living-rooms/living01.jpeg',
        alt: 'עיצוב סלון בהשראה',
        width: 736,
        height: 919,
      },
      {
        src: '/images/pins/living-rooms/living02.jpeg',
        alt: 'עיצוב סלון בהשראה',
        width: 736,
        height: 1349,
      },
      {
        src: '/images/pins/living-rooms/living03.jpeg',
        alt: 'עיצוב סלון בהשראה',
        width: 736,
        height: 1104,
      },
    ],
  },
]

const createService = (getBoards: BoardService['getBoards']): BoardService => ({
  getBoards,
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('HomePage', () => {
  it('renders the exact hero and board heading', async () => {
    const service = createService(async () => boards)

    render(
      <MemoryRouter>
        <HomePage boardService={service} />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'השראה. עיצוב. בקליק.',
      }),
    ).toBeInTheDocument()
    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'מה מעצבים היום?',
      }),
    ).toBeInTheDocument()
  })

  it('shows the future personal inspiration action as disabled', async () => {
    const service = createService(async () => boards)

    render(
      <MemoryRouter>
        <HomePage boardService={service} />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('button', {
        name: 'מרחב השראה מותאם אישית',
      }),
    ).toBeDisabled()
    expect(
      await screen.findByRole('link', { name: 'סלון' }),
    ).toBeInTheDocument()
  })

  it('renders boards in service order without an All board', async () => {
    const orderedBoards: readonly Board[] = [
      boards[0],
      {
        id: 'bedroom',
        name: 'חדר שינה',
        coverImages: [],
      },
    ].filter((board): board is Board => board !== undefined)
    const service = createService(async () => orderedBoards)

    render(
      <MemoryRouter>
        <HomePage boardService={service} />
      </MemoryRouter>,
    )

    const links = await screen.findAllByRole('link', {
      name: /סלון|חדר שינה/,
    })
    expect(links.map((link) => link.getAttribute('aria-label'))).toEqual([
      'סלון',
      'חדר שינה',
    ])
    expect(screen.queryByText('All')).not.toBeInTheDocument()
  })

  it('renders loading and empty states', async () => {
    const loadingService = createService(
      () =>
        new Promise<readonly Board[]>((resolve) =>
          setTimeout(() => resolve([]), 20),
        ),
    )

    render(
      <MemoryRouter>
        <HomePage boardService={loadingService} />
      </MemoryRouter>,
    )

    expect(screen.getByText('טוען את אוספי ההשראה...')).toBeInTheDocument()
    expect(
      await screen.findByText('אין כרגע לוחות השראה זמינים.'),
    ).toBeInTheDocument()
  })

  it('renders an error and retries the board service', async () => {
    const user = userEvent.setup()
    let attempt = 0
    const service = createService(async () => {
      attempt += 1
      if (attempt === 1) {
        throw new Error('Mock failure')
      }
      return boards
    })

    render(
      <MemoryRouter>
        <HomePage boardService={service} />
      </MemoryRouter>,
    )

    expect(
      await screen.findByText('לא הצלחתי לטעון את אוספי ההשראה.'),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'לנסות שוב' }))
    expect(
      await screen.findByRole('link', { name: 'סלון' }),
    ).toBeInTheDocument()
  })

  it('navigates the board card to the workspace route', async () => {
    const service = createService(async () => boards)

    render(
      <MemoryRouter initialEntries={['/']}>
        <HomePage boardService={service} />
      </MemoryRouter>,
    )

    const boardLink = await screen.findByRole('link', { name: 'סלון' })
    expect(boardLink.getAttribute('href')).toBe('/design/living-room')
  })
})
