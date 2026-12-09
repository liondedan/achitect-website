import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Header from '@/components/Header'
import { navLinks } from '@/config/site'

describe('Header', () => {
  it('renders every navigation link', () => {
    render(<Header />)

    navLinks.forEach(({ href, label }) => {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', href)
    })
  })

  it('opens and closes the mobile menu from the button', async () => {
    const user = userEvent.setup()
    render(<Header />)

    const button = screen.getByRole('button', { name: /menu/i })
    expect(button).toHaveAttribute('aria-expanded', 'false')

    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')

    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the menu when a link is followed or Escape is pressed', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const button = screen.getByRole('button', { name: /menu/i })

    await user.click(button)
    await user.click(screen.getByRole('link', { name: 'About' }))
    expect(button).toHaveAttribute('aria-expanded', 'false')

    await user.click(button)
    await user.keyboard('{Escape}')
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })
})
