import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Board } from '../../types/board.types'
import { BoardCover } from './BoardCover'

describe('BoardCover', () => {
  it('renders one image and reusable placeholders for missing cover slots', () => {
    const board: Board = {
      id: 'teen-room',
      name: 'חדר נוער',
      coverImages: [
        {
          src: '/images/pins/teen-rooms/teen-room01.jpeg',
          alt: 'עיצוב חדר נוער בהשראה',
          width: 735,
          height: 919,
        },
      ],
    }

    const { container } = render(<BoardCover board={board} />)

    expect(container.querySelectorAll('img')).toHaveLength(1)
    expect(container.querySelector('[data-slot="main"]')).not.toBeNull()
    expect(container.querySelector('[data-slot="top"]')).not.toBeNull()
    expect(container.querySelector('[data-slot="bottom"]')).not.toBeNull()
  })
})
