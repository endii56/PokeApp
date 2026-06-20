import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  vi.clearAllMocks()
})

const pokemon = [
  pokemonSummary({ id: 1, name: 'bulbasaur', types: ['grass', 'poison'] }),
  pokemonSummary({ id: 4, name: 'charmander', types: ['fire'] }),
  pokemonSummary({ id: 6, name: 'charizard', types: ['fire', 'flying'] }),
  pokemonSummary({ id: 7, name: 'squirtle', types: ['water'] }),
]
const johtoPokemon = [
  pokemonSummary({ id: 152, name: 'chikorita', types: ['grass'] }),
  pokemonSummary({ id: 181, name: 'ampharos', types: ['electric'] }),
  pokemonSummary({
    canonicalId: 181,
    id: 10045,
    name: 'ampharos-mega',
    types: ['electric', 'dragon'],
    variantKind: 'mega',
  }),
]
const allPokemon = [...pokemon, ...johtoPokemon]

const api = {
  fetchPokemonByRegion: vi.fn((regionId) => Promise.resolve(regionId === 'johto' ? johtoPokemon : pokemon)),
  fetchKantoPokemon: vi.fn().mockResolvedValue(pokemon),
  fetchPokemonDetail: vi.fn((name) => {
    const selectedPokemon = allPokemon.find((entry) => entry.name === name || entry.id === Number(name))
    const stats = baseStats[selectedPokemon.name]

    return Promise.resolve({
      ...selectedPokemon,
      height: 7,
      weight: 69,
      backSprite: `https://img.test/${selectedPokemon.name}-back.png`,
      abilities: ['overgrow'],
      moves: ['tackle', 'vine-whip'],
      stats: [
        { name: 'HP', value: stats[0] },
        { name: 'Ataque', value: stats[1] },
        { name: 'Defensa', value: stats[2] },
        { name: 'At. especial', value: stats[3] },
        { name: 'Def. especial', value: stats[4] },
        { name: 'Velocidad', value: stats[5] },
      ],
    })
  }),
  fetchEvolutionChain: vi.fn(() => Promise.resolve(['Bulbasaur', 'Ivysaur', 'Venusaur'])),
}

describe('App', () => {
  it('shows the Kanto Pokedex list with official-looking cards', async () => {
    render(<App api={api} />)

    expect(screen.getByText(/cargando pokedex/i)).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: /pokedex de kanto/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /#001 bulbasaur/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /#004 charmander/i })).toBeInTheDocument()
    expect(screen.getByText(/mostrando 4 de 4/i)).toBeInTheDocument()
  })

  it('filters by search text and type together', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /pokedex de kanto/i })
    await user.type(screen.getByLabelText(/buscar pokemon/i), 'char')
    await user.click(screen.getByRole('button', { name: /^fuego$/i }))

    expect(screen.getByRole('link', { name: /charmander/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /charizard/i })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /bulbasaur/i })).not.toBeInTheDocument()

    await user.clear(screen.getByLabelText(/buscar pokemon/i))

    expect(screen.queryByRole('link', { name: /squirtle/i })).not.toBeInTheDocument()
  })

  it('opens a Pokemon detail page and returns to the list', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await user.click(await screen.findByRole('link', { name: /#001 bulbasaur/i }))

    expect(await screen.findByRole('heading', { name: /bulbasaur/i })).toBeInTheDocument()
    expect(screen.getByText(/altura/i)).toBeInTheDocument()
    expect(screen.getByText(/overgrow/i)).toBeInTheDocument()
    expect(screen.getByText(/vine-whip/i)).toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: /evolucion/i }))
    expect(await screen.findByText(/ivysaur/i)).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /volver al listado/i }))

    expect(await screen.findByRole('heading', { name: /pokedex de kanto/i })).toBeInTheDocument()
  })

  it('stores favorites, team members, theme and recent searches locally', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /pokedex de kanto/i })
    await user.click(screen.getAllByRole('button', { name: /guardar/i })[0])
    await user.click(screen.getAllByRole('button', { name: /^equipo$/i })[0])
    await user.click(screen.getByRole('button', { name: /modo oscuro/i }))
    await user.type(screen.getByLabelText(/buscar pokemon/i), 'char{Enter}')

    expect(screen.getByRole('heading', { name: /favoritos 1\/6/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /equipo 1\/6/i })).toBeInTheDocument()
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(screen.getByRole('button', { name: 'char' })).toBeInTheDocument()
  })

  it('shows regions, the daily Pokemon, Kanto map and trivia', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /pokedex de kanto/i })

    expect(screen.getByRole('heading', { name: /regiones/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /johto/i })).toBeEnabled()
    expect(screen.getByRole('heading', { name: /pokemon del dia/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/mapa visual de kanto/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /charmander/i }))
    expect(screen.getByText(/correcto/i)).toBeInTheDocument()
  })

  it('loads another region and keeps mega evolutions next to the base species', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /pokedex de kanto/i })
    await user.click(screen.getByRole('button', { name: /johto/i }))

    expect(await screen.findByRole('heading', { name: /pokedex de johto/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /#152 chikorita/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /#181 ampharos-mega/i })).toBeInTheDocument()
    expect(screen.getAllByText(/^mega$/i)).toHaveLength(1)
  })

  it('switches the main interface language to English', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /pokedex de kanto/i })
    await user.click(screen.getByRole('button', { name: /english/i }))

    expect(screen.getByRole('heading', { name: /kanto pokedex/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /pokemon trivia/i })).toBeInTheDocument()
  })

  it('shares the current team with a clipboard fallback', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /pokedex de kanto/i })
    await user.click(screen.getAllByRole('button', { name: /^equipo$/i })[0])
    await user.click(screen.getByRole('button', { name: /compartir equipo/i }))

    expect(writeText).toHaveBeenCalledWith('PokeApp team: bulbasaur')
    expect(screen.getByText(/equipo listo para compartir/i)).toBeInTheDocument()
  })

  it('compares two Pokemon and simulates a battle', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /pokedex de kanto/i })
    await user.selectOptions(screen.getByLabelText(/comparar primero/i), 'bulbasaur')
    await user.selectOptions(screen.getByLabelText(/comparar segundo/i), 'charmander')
    await user.click(screen.getByRole('button', { name: /comparar pokemon/i }))

    expect(await screen.findByText(/ataque/i)).toBeInTheDocument()
    expect(screen.getByText('52')).toBeInTheDocument()

    await user.selectOptions(screen.getByLabelText(/combatiente a/i), 'bulbasaur')
    await user.selectOptions(screen.getByLabelText(/combatiente b/i), 'charizard')
    await user.click(screen.getByRole('button', { name: /simular combate/i }))

    expect(await screen.findByText(/charizard gana/i)).toBeInTheDocument()
  })

  it('opens a type page with Pokemon, defense table and attack table', async () => {
    const user = userEvent.setup()
    render(<App api={api} initialPath="/type/fire" />)

    expect(await screen.findByRole('heading', { name: /tipo fuego/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /#004 charmander/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /#006 charizard/i })).toBeInTheDocument()
    expect(within(screen.getByTestId('type-defense-2')).getByText('Agua')).toBeInTheDocument()
    expect(within(screen.getByTestId('type-attack-2')).getByText('Planta')).toBeInTheDocument()
    expect(screen.queryByTestId('type-attack-4')).not.toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /volver al listado/i }))
    expect(await screen.findByRole('heading', { name: /pokedex de kanto/i })).toBeInTheDocument()
  })

  it('matches the design navigation routes for collection and battle tools', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /pokedex de kanto/i })
    expect(screen.getByRole('navigation', { name: /navegacion principal/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /favoritos/i }))
    expect(screen.getByRole('heading', { name: /mis favoritos/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /equipo/i }))
    expect(screen.getByRole('heading', { name: /mi equipo/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /^compararcomparar y combatir$/i }))
    expect(screen.getByRole('heading', { name: /comparador de pokemon/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /combate/i }))
    expect(screen.getByRole('heading', { name: /simulador de combate/i })).toBeInTheDocument()
  })
})

const baseStats = {
  bulbasaur: [45, 49, 49, 65, 65, 45],
  charmander: [39, 52, 43, 60, 50, 65],
  charizard: [78, 84, 78, 109, 85, 100],
  chikorita: [45, 49, 65, 49, 65, 45],
  ampharos: [90, 75, 85, 115, 90, 55],
  'ampharos-mega': [90, 95, 105, 165, 110, 45],
  squirtle: [44, 48, 65, 50, 64, 43],
}

function pokemonSummary({ canonicalId, id, name, types, variantKind = 'standard' }) {
  return {
    canonicalId: canonicalId ?? id,
    id,
    name,
    displayName: name,
    number: `#${(canonicalId ?? id).toString().padStart(3, '0')}`,
    image: `https://img.test/${name}.png`,
    types,
    variantKind,
  }
}
