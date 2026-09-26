import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AuthControls from './AuthControls'

afterEach(cleanup)

describe('AuthControls', () => {
  it('keeps anonymous access and creates an account from an accessible dialog', async () => {
    const user = userEvent.setup()
    const api = createApi()
    render(<AuthControls api={api} />)

    await user.click(await screen.findByRole('button', { name: /iniciar sesión/i }))
    await user.click(screen.getByRole('button', { name: /crear cuenta/i }))
    await user.type(screen.getByRole('textbox', { name: /nombre/i }), 'Ash')
    await user.type(screen.getByRole('textbox', { name: /correo/i }), 'ash@example.com')
    await user.type(screen.getByLabelText(/contraseña/i), 'a secure password')
    await user.click(screen.getByRole('button', { name: 'Crear mi cuenta' }))

    await waitFor(() => expect(api.register).toHaveBeenCalledWith({
      email: 'ash@example.com',
      name: 'Ash',
      password: 'a secure password',
    }))
    expect(await screen.findByText(/hola,/i)).toHaveTextContent('Hola, Ash')
  })

  it('restores a server session and logs out', async () => {
    const user = userEvent.setup()
    const api = createApi({ id: '1', email: 'misty@example.com', name: 'Misty' })
    render(<AuthControls api={api} />)

    expect(await screen.findByText(/hola,/i)).toHaveTextContent('Hola, Misty')
    await user.click(screen.getByRole('button', { name: /cerrar sesión/i }))

    expect(api.logout).toHaveBeenCalledOnce()
    expect(await screen.findByRole('button', { name: /iniciar sesión/i })).toBeInTheDocument()
  })

  it('shows friendly login errors without closing the dialog', async () => {
    const user = userEvent.setup()
    const api = createApi()
    api.login.mockRejectedValue(new Error('Correo o contraseña incorrectos.'))
    render(<AuthControls api={api} />)

    await user.click(await screen.findByRole('button', { name: /iniciar sesión/i }))
    await user.type(screen.getByRole('textbox', { name: /correo/i }), 'ash@example.com')
    await user.type(screen.getByLabelText(/contraseña/i), 'wrong')
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Correo o contraseña incorrectos.')
  })
})

function createApi(user = null) {
  return {
    getSession: vi.fn().mockResolvedValue({ user }),
    login: vi.fn().mockResolvedValue({ user: { id: '1', email: 'ash@example.com', name: 'Ash' } }),
    logout: vi.fn().mockResolvedValue(null),
    register: vi.fn().mockResolvedValue({ user: { id: '1', email: 'ash@example.com', name: 'Ash' } }),
  }
}
