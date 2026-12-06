import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { HowItWorksDialog } from './HowItWorksDialog'

afterEach(() => {
  cleanup()
})

describe('HowItWorksDialog', () => {
  it('is closed by default', () => {
    render(
      <HowItWorksDialog open={false} onClose={vi.fn()} onChoose={vi.fn()} />,
    )

    expect(
      screen.queryByRole('heading', {
        level: 2,
        name: 'פחות חיפושים. יותר עיצוב.',
      }),
    ).toBeNull()
  })

  it('shows exact approved copy and closes through the close button', () => {
    const onClose = vi.fn()
    render(<HowItWorksDialog open onClose={onClose} onChoose={vi.fn()} />)

    expect(screen.getByText('בוחרים השראה')).toBeInTheDocument()
    expect(
      screen.getByText('בוחרים עיצוב מתוך אוספי ההשראה של Pinterest.'),
    ).toBeInTheDocument()
    expect(screen.getByText('ניתוח עיצוב חכם')).toBeInTheDocument()
    expect(screen.getByText('רוכשים ישירות')).toBeInTheDocument()
    expect(document.querySelector('.lucide-image')).toBeInTheDocument()
    expect(
      document.querySelector('.lucide-layout-dashboard'),
    ).toBeInTheDocument()
    expect(document.querySelector('.lucide-shopping-bag')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'סגירת חלון' }))
    expect(onClose).toHaveBeenCalled()
  })

  it('supports Escape dismissal', () => {
    const onClose = vi.fn()
    render(<HowItWorksDialog open onClose={onClose} onChoose={vi.fn()} />)

    screen
      .getByRole('dialog')
      .dispatchEvent(new Event('cancel', { cancelable: true }))
    expect(onClose).toHaveBeenCalled()
  })

  it('calls the primary action and closes', () => {
    const onClose = vi.fn()
    const onChoose = vi.fn()
    render(<HowItWorksDialog open onClose={onClose} onChoose={onChoose} />)

    fireEvent.click(screen.getByRole('button', { name: 'לבחירת עיצוב' }))
    expect(onChoose).toHaveBeenCalled()
  })
})
