import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Pin } from '../../types/pin.types'
import { PinCard } from './PinCard'

afterEach(() => {
  cleanup()
})

const pin: Pin = {
  id: 'living-room-pin-1',
  boardId: 'living-room',
  image: {
    src: '/images/pins/living-rooms/living01.jpeg',
    alt: 'השראת עיצוב לסלון',
    width: 736,
    height: 919,
  },
}

describe('PinCard', () => {
  it('uses one accessible selection target', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<PinCard pin={pin} selected={false} onSelect={onSelect} />)

    await user.click(
      screen.getByRole('button', {
        name: 'אני רוצה עיצוב כזה: השראת עיצוב לסלון',
      }),
    )
    expect(onSelect).toHaveBeenCalledWith(pin)
    expect(document.querySelector('.lucide-arrow-left')).toBeInTheDocument()
  })

  it('shows CircleCheck and persistent selected feedback', () => {
    render(<PinCard pin={pin} selected={true} onSelect={vi.fn()} />)

    expect(document.querySelector('.lucide-circle-check')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'נבחר: השראת עיצוב לסלון' }),
    ).toBeInTheDocument()
  })

  it('does not render source navigation without a source URL', () => {
    render(<PinCard pin={pin} selected={false} onSelect={vi.fn()} />)

    expect(
      screen.queryByRole('link', { name: 'לתמונה המקורית ב־Pinterest' }),
    ).not.toBeInTheDocument()
  })

  it('keeps a valid source link separate from selection', () => {
    render(
      <PinCard
        pin={{ ...pin, sourceUrl: 'https://example.com/inspiration' }}
        selected={false}
        onSelect={vi.fn()}
      />,
    )

    const sourceLink = screen.getByRole('link', {
      name: 'לתמונה המקורית ב־Pinterest',
    })
    expect(sourceLink).toHaveAttribute('target', '_blank')
    expect(sourceLink).toHaveAttribute('rel', 'noopener noreferrer')
  })
})
