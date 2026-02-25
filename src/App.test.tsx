import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('password checker', () => {
  it('initial render has empty input and shows Weak Password in red', () => {
    render(<App />)
    const input = screen.getByTestId('password-input')
    expect(input).toHaveValue('')
    const strength = screen.getByTestId('password-strength')
    expect(strength).toHaveTextContent('Weak Password')
    expect(strength).toHaveStyle({ backgroundColor: 'rgb(255, 0, 0)' })
  })

  it('initial render shows toggle button as "Show Password" and input type is password', () => {
    render(<App />)
    const toggle = screen.getByTestId('toggle-visibility')
    expect(toggle).toHaveTextContent('Show Password')
    const input = screen.getByTestId('password-input')
    expect(input).toHaveAttribute('type', 'password')
  })

  it('clicking toggle changes button to "Hide Password" and input type to text', async () => {
    const user = userEvent.setup()
    render(<App />)
    const toggle = screen.getByTestId('toggle-visibility')
    await user.click(toggle)
    expect(toggle).toHaveTextContent('Hide Password')
    const input = screen.getByTestId('password-input')
    expect(input).toHaveAttribute('type', 'text')
  })

  it('clicking toggle twice restores "Show Password" and input type to password', async () => {
    const user = userEvent.setup()
    render(<App />)
    const toggle = screen.getByTestId('toggle-visibility')
    await user.click(toggle)
    await user.click(toggle)
    expect(toggle).toHaveTextContent('Show Password')
    const input = screen.getByTestId('password-input')
    expect(input).toHaveAttribute('type', 'password')
  })

  describe('Password Strength', () => {
    // test 0 to 2 case
    it('typing a weak password updates strength to Weak Password in red', async () => {
      const user = userEvent.setup()
      render(<App />)
      const strength = screen.getByTestId('password-strength')
      expect(strength).toHaveTextContent('Weak Password')
      expect(strength).toHaveStyle({ backgroundColor: 'rgb(255, 0, 0)' })
      const input = screen.getByTestId('password-input')
      await user.type(input, 'weak')
      expect(strength).toHaveTextContent('Weak Password')
      expect(strength).toHaveStyle({ backgroundColor: 'rgb(255, 0, 0)' })
    })

    // test 3 to 4 case
    it('typing a medium strength password updates strength to Medium Password in orange', async () => {
      const user = userEvent.setup()
      render(<App />)
      const strength = screen.getByTestId('password-strength')
      expect(strength).toHaveTextContent('Weak Password')
      expect(strength).toHaveStyle({ backgroundColor: 'rgb(255, 0, 0)' })
      const input = screen.getByTestId('password-input')
      await user.type(input, 'Medium1')
      expect(strength).toHaveTextContent('Medium Password')
      expect(strength).toHaveStyle({ backgroundColor: 'rgb(255, 165, 0)' })
    })

    // test 5 case
    it('typing a strong password updates strength to Strong Password in green', async () => {
      const user = userEvent.setup()
      render(<App />)
      const strength = screen.getByTestId('password-strength')
      expect(strength).toHaveTextContent('Weak Password')
      expect(strength).toHaveStyle({ backgroundColor: 'rgb(255, 0, 0)' })
      const input = screen.getByTestId('password-input')
      await user.type(input, 'StrongP@ss1')
      expect(strength).toHaveTextContent('Strong Password')
      expect(strength).toHaveStyle({ backgroundColor: 'rgb(0, 128, 0)' })
    })

    // test that all cases work in sequence
    it('typing passwords of varying strength updates the strength indicator accordingly', async () => {
      const user = userEvent.setup()
      render(<App />)
      const strength = screen.getByTestId('password-strength')
      const input = screen.getByTestId('password-input')

      await user.type(input, 'weak')
      expect(strength).toHaveTextContent('Weak Password')
      expect(strength).toHaveStyle({ backgroundColor: 'rgb(255, 0, 0)' })

      await user.type(input, 'M1')
      expect(strength).toHaveTextContent('Medium Password')
      expect(strength).toHaveStyle({ backgroundColor: 'rgb(255, 165, 0)' })

      await user.type(input, '@0')
      expect(strength).toHaveTextContent('Strong Password')
      expect(strength).toHaveStyle({ backgroundColor: 'rgb(0, 128, 0)' })
    })
  })
})
