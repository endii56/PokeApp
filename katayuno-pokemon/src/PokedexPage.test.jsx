import '@testing-library/jest-dom/vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import PokedexPage from './PokedexPage'

const chain = {
  species: { name: 'shinx' }, evolution_details: [], evolves_to: [{
    species: { name: 'luxio' }, evolution_details: [{ min_level: 15 }], evolves_to: [{
      species: { name: 'luxray' }, evolution_details: [{ min_level: 30 }], evolves_to: [],
    }],
  }],
}

describe('PokedexPage', () => {
  beforeEach(() => localStorage.clear())

  it('loads progress, saves a capture and opens an informative modal', async () => {
    const user = userEvent.setup()
    const client = {
      getEvolution: vi.fn().mockResolvedValue(chain),
      getProgress: vi.fn().mockResolvedValue({ captured: [403] }),
      setCaptured: vi.fn().mockResolvedValue({ captured: true, pokemonId: 405 }),
    }
    render(<PokedexPage client={client} />)
    expect(await screen.findByLabelText('Desmarcar Shinx como capturado')).toBePressed()

    await user.type(screen.getByRole('searchbox'), 'Luxray')
    await user.click(screen.getByRole('button', { name: 'Marcar Luxray como capturado' }))
    expect(client.setCaptured).toHaveBeenCalledWith(405, true)

    await user.click(screen.getByRole('button', { name: /^#019Luxray$/ }))
    const dialog = await screen.findByRole('dialog', { name: 'Luxray' })
    expect(within(dialog).getByText('Nivel 15 →')).toBeInTheDocument()
    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('keeps browsing public but requests login before saving', async () => {
    const user = userEvent.setup()
    const openAuth = vi.fn()
    window.addEventListener('pokeapp:open-auth', openAuth, { once: true })
    render(<PokedexPage client={{ getProgress: () => Promise.resolve({ captured: null }) }} />)
    const button = await screen.findByRole('button', { name: 'Marcar Turtwig como capturado' })
    await user.click(button)
    expect(openAuth).toHaveBeenCalledOnce()
    expect(screen.getByRole('alert')).toHaveTextContent('Inicia sesión')
  })
})
