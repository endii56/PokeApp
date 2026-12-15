import '@testing-library/jest-dom/vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import PokedexPage from './PokedexPage'

const chain = {
  species: { name: 'shinx', url: 'https://pokeapi.co/api/v2/pokemon-species/403/' }, evolution_details: [], evolves_to: [{
    species: { name: 'luxio', url: 'https://pokeapi.co/api/v2/pokemon-species/404/' }, evolution_details: [{ min_level: 15, version_group: { name: 'diamond-pearl' } }], evolves_to: [{
      species: { name: 'luxray', url: 'https://pokeapi.co/api/v2/pokemon-species/405/' }, evolution_details: [{ min_level: 30, version_group: { name: 'diamond-pearl' } }], evolves_to: [],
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

  it('keeps keyboard focus inside the detail modal', async () => {
    const user = userEvent.setup()
    const client = {
      getEvolution: vi.fn().mockResolvedValue(chain),
      getProgress: vi.fn().mockResolvedValue({ captured: [] }),
    }
    render(<PokedexPage client={client} />)

    const turtwigCards = await screen.findAllByRole('button', { name: /^#001Turtwig$/ })
    await user.click(turtwigCards.at(-1))
    const dialog = await screen.findByRole('dialog', { name: 'Turtwig' })
    const links = within(dialog).getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)

    links[0].focus()
    await user.tab({ shift: true })
    expect(document.activeElement).toBe(links.at(-1))

    await user.tab()
    expect(document.activeElement).toBe(links[0])
  })
})
