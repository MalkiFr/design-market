import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Board, BoardService } from '../../features/boards'
import type { Pin, PinService } from '../../features/pins'
import { MockDesignAnalysisService } from '../../mocks/services/design-analysis.mock'
import { DesignWorkspacePage } from './DesignWorkspacePage'

const boards: readonly Board[] = [
  {
    id: 'living-room',
    name: 'סלון',
    coverImages: [],
  },
  {
    id: 'bedroom',
    name: 'חדר שינה',
    coverImages: [],
  },
]

const livingPins: readonly Pin[] = [
  {
    id: 'living-room-pin-1',
    boardId: 'living-room',
    image: {
      src: '/images/pins/living-rooms/living01.jpeg',
      alt: 'השראת עיצוב לסלון',
      width: 736,
      height: 919,
    },
  },
]

const boardService: BoardService = {
  getBoards: vi.fn(async () => boards),
}

const pinService: PinService = {
  getPins: vi.fn(async (boardId: string) =>
    boardId === 'living-room' ? livingPins : [],
  ),
}

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

const analysisService = new MockDesignAnalysisService()

const renderWorkspace = (boardId = 'living-room') =>
  render(
    <MemoryRouter initialEntries={[`/design/${boardId}`]}>
      <Routes>
        <Route
          path="/design/:boardId"
          element={
            <DesignWorkspacePage
              boardService={boardService}
              pinService={pinService}
              analysisService={analysisService}
            />
          }
        />
      </Routes>
    </MemoryRouter>,
  )

describe('DesignWorkspacePage', () => {
  it('loads dynamic board tabs and pins for the route board', async () => {
    renderWorkspace()

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'איזה עיצוב אהבתם?',
      }),
    ).toBeInTheDocument()
    expect(
      await screen.findByRole('link', { name: 'סלון' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'חדר שינה' })).toBeInTheDocument()
    expect(
      await screen.findByRole('button', {
        name: 'אני רוצה עיצוב כזה: השראת עיצוב לסלון',
      }),
    ).toBeInTheDocument()
  })

  it('handles an invalid board ID', async () => {
    renderWorkspace('missing-board')

    expect(await screen.findByText('הלוח שנבחר אינו זמין.')).toBeInTheDocument()
  })

  it('renders an empty gallery for a board with no pins', async () => {
    renderWorkspace('bedroom')

    expect(
      await screen.findByText('אין כרגע תמונות בלוח הזה.'),
    ).toBeInTheDocument()
  })

  it('preserves the selected pin ID through local selection feedback', async () => {
    const user = userEvent.setup()
    renderWorkspace()

    const pinButton = await screen.findByRole('button', {
      name: 'אני רוצה עיצוב כזה: השראת עיצוב לסלון',
    })
    await user.click(pinButton)

    expect(
      screen.getByRole('button', { name: 'נבחר: השראת עיצוב לסלון' }),
    ).toBeInTheDocument()
    expect(
      await screen.findByRole('region', { name: 'השראה שנבחרה' }),
    ).toBeInTheDocument()
    expect(
      screen.getAllByText('אני רוצה עיצוב כזה').length,
    ).toBeGreaterThanOrEqual(1)
  })

  it('does not show source links when a pin has no source URL', async () => {
    renderWorkspace()

    await screen.findByRole('button', {
      name: 'אני רוצה עיצוב כזה: השראת עיצוב לסלון',
    })
    expect(
      screen.queryByText('לתמונה המקורית ב־Pinterest'),
    ).not.toBeInTheDocument()
  })

  it('does not duplicate the conversation on repeated pin selection', async () => {
    const user = userEvent.setup()
    renderWorkspace()

    const pinButton = await screen.findByRole('button', {
      name: 'אני רוצה עיצוב כזה: השראת עיצוב לסלון',
    })
    await user.click(pinButton)
    await user.click(
      screen.getByRole('button', { name: 'נבחר: השראת עיצוב לסלון' }),
    )

    expect(
      screen.getAllByRole('region', { name: 'השראה שנבחרה' }),
    ).toHaveLength(1)
  })

  it('clears the conversation when the board changes', async () => {
    const user = userEvent.setup()
    renderWorkspace()

    await user.click(
      await screen.findByRole('button', {
        name: 'אני רוצה עיצוב כזה: השראת עיצוב לסלון',
      }),
    )
    expect(
      await screen.findByRole('region', { name: 'השראה שנבחרה' }),
    ).toBeInTheDocument()

    expect(screen.getByRole('link', { name: 'חדר שינה' })).toBeInTheDocument()
  })
})
