import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  window.history.replaceState(null, '', '/')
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
const unovaPokemon = [
  pokemonSummary({ id: 530, name: 'excadrill', types: ['ground', 'steel'] }),
]
const formPokemon = [
  pokemonSummary({
    canonicalId: 6,
    id: 10034,
    name: 'charizard-mega-x',
    types: ['fire', 'dragon'],
    variantKind: 'mega',
  }),
  pokemonSummary({
    canonicalId: 6,
    id: 10035,
    name: 'charizard-mega-y',
    types: ['fire', 'flying'],
    variantKind: 'mega',
  }),
]
const allPokemon = [...pokemon, ...johtoPokemon, ...unovaPokemon, ...formPokemon]

const api = {
  fetchPokemonByRegions: vi.fn((regionIds) => {
    if (regionIds.length > 1) return Promise.resolve(allPokemon)
    if (regionIds.includes('johto')) return Promise.resolve(johtoPokemon)
    if (regionIds.includes('unova')) return Promise.resolve(unovaPokemon)
    return Promise.resolve(pokemon)
  }),
  fetchPokemonByRegion: vi.fn((regionId) => {
    if (regionId === 'johto') return Promise.resolve(johtoPokemon)
    if (regionId === 'unova') return Promise.resolve(unovaPokemon)
    return Promise.resolve(pokemon)
  }),
  fetchKantoPokemon: vi.fn().mockResolvedValue(pokemon),
  fetchPokemonDetail: vi.fn((name) => {
    const selectedPokemon = allPokemon.find((entry) => entry.name === name || entry.id === Number(name))
    const stats = baseStats[selectedPokemon.name]

    return Promise.resolve({
      ...selectedPokemon,
      height: 7,
      weight: 69,
      backSprite: `https://img.test/${selectedPokemon.name}-back.png`,
      shinySprite: `https://img.test/${selectedPokemon.name}-shiny.png`,
      abilities: abilityOptions[selectedPokemon.name] ?? ['overgrow'],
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
  fetchEvolutionChain: vi.fn((name) =>
    Promise.resolve(name === 'charizard' ? ['Charmander', 'Charmeleon', 'Charizard'] : ['Bulbasaur', 'Ivysaur', 'Venusaur']),
  ),
}

describe('App', () => {
  it('shows the home panels without the search catalog', async () => {
    render(<App api={api} />)

    expect(screen.getByText(/cargando pokedex/i)).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: /inicio/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /pokemon del d.a/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /trivia pokemon/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /curiosidad/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /reto del d.a/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /radar de tipos/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /ruta kanto/i })).toBeInTheDocument()
    expect(screen.queryByLabelText(/buscar pokemon/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/mostrando/i)).not.toBeInTheDocument()
  })

  it('filters in search by text and type together', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /buscar/i }))
    await user.type(await screen.findByLabelText(/nombre o n.mero/i), 'char')
    await user.click(screen.getByRole('button', { name: /^fuego$/i }))

    expect(screen.getByRole('button', { name: /charmander/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^#006 charizard$/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /bulbasaur/i })).not.toBeInTheDocument()

    await user.clear(screen.getByLabelText(/nombre o n.mero/i))

    expect(screen.queryByRole('button', { name: /squirtle/i })).not.toBeInTheDocument()
  })

  it('opens Pokemon detail in a modal from search', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /buscar/i }))
    await user.click(await screen.findByRole('button', { name: /#001 bulbasaur/i }))

    const dialog = await screen.findByRole('dialog', { name: /detalle pokemon/i })
    expect(within(dialog).getByRole('heading', { name: /bulbasaur/i })).toBeInTheDocument()
    expect(screen.getByText(/altura/i)).toBeInTheDocument()
    expect(screen.getByText(/overgrow/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /estad.sticas/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /l.nea evolutiva/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /debilidades y resistencias/i })).toBeInTheDocument()
    expect(within(dialog).getByText(/^normal$/i)).toBeInTheDocument()
    expect(within(dialog).getByText(/variocolor/i)).toBeInTheDocument()
    expect(screen.queryByText(/tiene megaevoluci.n disponible/i)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /compartir pokemon/i })).not.toBeInTheDocument()
    expect(await screen.findByText(/ivysaur/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /cerrar/i }))
    expect(screen.queryByRole('dialog', { name: /detalle pokemon/i })).not.toBeInTheDocument()
  })

  it('closes the detail modal by clicking outside it', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /buscar/i }))
    await user.click(await screen.findByRole('button', { name: /#001 bulbasaur/i }))

    const dialog = await screen.findByRole('dialog', { name: /detalle pokemon/i })
    expect(document.body.style.overflow).toBe('hidden')
    fireEvent.click(dialog.parentElement)

    expect(screen.queryByRole('dialog', { name: /detalle pokemon/i })).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
  })

  it('changes modal detail from evolution and mega entries', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /buscar/i }))
    await user.click(await screen.findByRole('button', { name: /^#006 charizard$/i }))

    const dialog = await screen.findByRole('dialog', { name: /detalle pokemon/i })
    expect(within(dialog).getByRole('heading', { name: /^charizard$/i })).toBeInTheDocument()
    expect(await within(dialog).findByRole('button', { name: /charizard-mega-x/i })).toBeInTheDocument()

    await user.click(within(dialog).getByRole('button', { name: /charmander/i }))
    expect(await within(dialog).findByRole('heading', { name: /^charmander$/i })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /cerrar/i }))
    await user.click(await screen.findByRole('button', { name: /^#006 charizard$/i }))
    const nextDialog = await screen.findByRole('dialog', { name: /detalle pokemon/i })
    await user.click(await within(nextDialog).findByRole('button', { name: /charizard-mega-x/i }))
    expect(await within(nextDialog).findByRole('heading', { name: /charizard-mega-x/i })).toBeInTheDocument()
  })

  it('stores favorites, team members and theme locally from search', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /buscar/i }))
    await user.click(screen.getAllByRole('button', { name: /guardar/i })[0])
    await user.click(screen.getAllByRole('button', { name: /^equipo$/i })[0])
    await user.click(screen.getByRole('button', { name: /modo oscuro/i }))

    await user.click(screen.getByRole('link', { name: /favoritos/i }))
    expect(screen.getByRole('heading', { name: /favoritos 1\/6/i })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /equipo/i }))
    expect(screen.getByRole('heading', { name: /equipo 1\/6/i })).toBeInTheDocument()
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('toggles the current Pokemon from the team inside the modal', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /buscar/i }))
    await user.click(screen.getAllByRole('button', { name: /^equipo$/i })[0])
    await user.click(await screen.findByRole('button', { name: /#001 bulbasaur/i }))

    const dialog = await screen.findByRole('dialog', { name: /detalle pokemon/i })
    await user.click(await within(dialog).findByRole('button', { name: /en el equipo/i }))

    expect(within(dialog).getByRole('button', { name: /a.adir al equipo/i })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /cerrar/i }))
    await user.click(screen.getByRole('link', { name: /^equipo/i }))
    expect(screen.getByRole('heading', { name: /equipo 0\/6/i })).toBeInTheDocument()
  })

  it('shows daily Pokemon, curiosity and trivia', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })

    expect(screen.getByRole('heading', { name: /pokemon del d.a/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /curiosidad/i })).toBeInTheDocument()

    const triviaPanel = screen.getByRole('heading', { name: /trivia pokemon/i }).closest('section')
    await user.click(within(triviaPanel).getByRole('button', { name: /bulbasaur/i }))
    expect(screen.getByText(/correcto/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /siguiente pregunta/i }))
    expect(screen.getByText(/racha: 1\/1/i)).toBeInTheDocument()
    expect(screen.queryByText(/correcto/i)).not.toBeInTheDocument()
  })

  it('opens the daily Pokemon in the same detail modal as search', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('button', { name: /pokemon del d.a/i }))

    expect(await screen.findByRole('dialog', { name: /detalle pokemon/i })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /volver al listado/i })).not.toBeInTheDocument()
  })

  it('loads another region in search and keeps mega evolutions next to the base species', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /buscar/i }))
    await user.click(screen.getByRole('button', { name: /johto/i }))

    expect(await screen.findByRole('heading', { name: /buscar pokemon/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /#152 chikorita/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /#181 ampharos-mega/i })).toBeInTheDocument()
    expect(screen.getAllByText(/^mega$/i)).toHaveLength(1)
  })

  it('keeps the main interface in Spanish without an English toggle', async () => {
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })

    expect(screen.getByRole('heading', { name: /inicio/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /trivia pokemon/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /english/i })).not.toBeInTheDocument()
  })

  it('does not show the share team action in the team panel', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /buscar/i }))
    await user.click(screen.getAllByRole('button', { name: /^equipo$/i })[0])
    await user.click(screen.getByRole('link', { name: /^equipo/i }))

    expect(screen.getByRole('heading', { name: /equipo 1\/6/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /compartir equipo/i })).not.toBeInTheDocument()
  })

  it('searches globally and can limit results by region', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /buscar/i }))

    expect(await screen.findByRole('heading', { name: /buscar pokemon/i })).toBeInTheDocument()
    await user.type(screen.getByLabelText(/nombre o n.mero/i), 'amph')
    expect(await screen.findByRole('button', { name: /^#181 ampharos$/i })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /kanto/i }))
    expect(screen.queryByRole('button', { name: /^#181 ampharos$/i })).not.toBeInTheDocument()
  })

  it('keeps search input, region filters and results after navigating away', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /buscar/i }))
    await user.type(await screen.findByLabelText(/nombre o n.mero/i), 'amph')
    await user.click(screen.getByRole('button', { name: /johto/i }))
    expect(await screen.findByRole('button', { name: /^#181 ampharos$/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /velocidades/i }))
    await screen.findByRole('heading', { name: /velocidades/i })
    await user.click(screen.getByRole('link', { name: /buscar/i }))

    expect(screen.getByLabelText(/nombre o n.mero/i)).toHaveValue('amph')
    expect(screen.getByRole('button', { name: /johto/i })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /^#181 ampharos$/i })).toBeInTheDocument()
  })

  it('builds a visual speed order with nature, tailwind and trick room', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /velocidades/i }))

    expect(await screen.findByRole('heading', { name: /velocidades/i })).toBeInTheDocument()
    await user.type(screen.getByLabelText(/buscar para asignar/i), 'charizard')
    await user.click(await screen.findByRole('button', { name: /^azul$/i }))
    await user.clear(screen.getByLabelText(/buscar para asignar/i))
    await user.type(screen.getByLabelText(/buscar para asignar/i), 'squirtle')
    await user.click(await screen.findByRole('button', { name: /^rojo$/i }))

    expect(await screen.findAllByText(/charizard/i)).toHaveLength(2)
    expect(await screen.findAllByText(/squirtle/i)).toHaveLength(3)
    await user.click(screen.getByRole('button', { name: /tailwind rojo/i }))
    await user.click(screen.getByRole('button', { name: /trick room/i }))
    expect(screen.getByRole('button', { name: /trick room/i })).toHaveAttribute('aria-pressed', 'true')
  })

  it('updates speed EVs and marks speed ties visually', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /velocidades/i }))
    await user.type(await screen.findByLabelText(/buscar para asignar/i), 'charizard')
    await user.click(await screen.findByRole('button', { name: /^azul$/i }))
    await user.click(await screen.findByRole('button', { name: /^rojo$/i }))

    expect(screen.getByText(/#2 =/i)).toBeInTheDocument()
    const charizardSpeedPoints = await screen.findAllByLabelText(/puntos de velocidad de charizard/i)
    fireEvent.change(charizardSpeedPoints[0], { target: { value: '32' } })

    expect(screen.getByText(/Vel 32\/32/i)).toBeInTheDocument()
    expect(screen.getByText(/256 EV/i)).toBeInTheDocument()
  })

  it('keeps speed teams and modifiers after navigating away', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /velocidades/i }))
    await user.type(await screen.findByLabelText(/buscar para asignar/i), 'charizard')
    await user.click(await screen.findByRole('button', { name: /^azul$/i }))
    const charizardSpeedPoints = await screen.findAllByLabelText(/puntos de velocidad de charizard/i)
    fireEvent.change(charizardSpeedPoints[0], { target: { value: '32' } })
    await user.clear(screen.getByLabelText(/buscar para asignar/i))
    await user.type(screen.getByLabelText(/buscar para asignar/i), 'squirtle')
    await user.click(await screen.findByRole('button', { name: /^rojo$/i }))
    await user.click(screen.getByRole('button', { name: /tailwind rojo/i }))

    await user.click(screen.getByRole('link', { name: /buscar/i }))
    await screen.findByRole('heading', { name: /buscar pokemon/i })
    await user.click(screen.getByRole('link', { name: /velocidades/i }))

    expect(screen.getByLabelText(/buscar para asignar/i)).toHaveValue('squirtle')
    expect(screen.getByText(/Vel 32\/32/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /tailwind rojo/i })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getAllByText(/charizard/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/squirtle/i).length).toBeGreaterThan(0)
  })

  it('can mega evolve and choose abilities affected by weather', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /velocidades/i }))
    await user.type(await screen.findByLabelText(/buscar para asignar/i), 'charizard')
    await user.click(await screen.findByRole('button', { name: /^azul$/i }))

    expect(await screen.findByRole('button', { name: /megaevoluci.n x/i })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /megaevoluci.n x/i }))
    expect(await screen.findAllByText(/charizard-mega-x/i)).toHaveLength(2)
    await user.selectOptions(screen.getByLabelText(/habilidad de charizard-mega-x/i), 'Swift Swim')
    await user.click(screen.getByRole('button', { name: /lluvia/i }))

    expect(screen.getByRole('button', { name: /lluvia/i })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(/240 Vel\./i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /volver/i }))
    expect(await screen.findAllByText(/^charizard$/i)).not.toHaveLength(0)
  })

  it('applies Sand Rush in sandstorm weather', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /velocidades/i }))
    await user.type(await screen.findByLabelText(/buscar para asignar/i), 'excadrill')
    await user.click(await screen.findByRole('button', { name: /^azul$/i }))
    await user.click(screen.getByRole('button', { name: /tormenta arena/i }))

    expect(screen.getByRole('button', { name: /tormenta arena/i })).toHaveAttribute('aria-pressed', 'true')
    expect(await screen.findByText(/216 Vel\./i)).toBeInTheDocument()
  })

  it('loads the saved team into the blue speed team', async () => {
    window.localStorage.setItem('pokeapp:team', JSON.stringify(['bulbasaur']))
    render(<App api={api} initialPath="/speeds" />)

    const blueTeam = await screen.findByLabelText(/equipo azul de velocidades/i)

    await waitFor(() => {
      expect(within(blueTeam).getByText(/^bulbasaur$/i)).toBeInTheDocument()
      expect(within(blueTeam).getByText(/Base 45/i)).toBeInTheDocument()
    })
  })

  it('applies speed stages and can clear a speed team', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /velocidades/i }))
    await user.type(await screen.findByLabelText(/buscar para asignar/i), 'charizard')
    await user.click(await screen.findByRole('button', { name: /^azul$/i }))

    await user.click(await screen.findByLabelText(/subir velocidad de charizard/i))

    expect(screen.getAllByText(/Vel \+1/i).length).toBeGreaterThan(0)
    expect(screen.getByText(/180 Vel\./i)).toBeInTheDocument()
    await user.click(screen.getAllByRole('button', { name: /vaciar equipo/i })[0])
    expect(screen.getAllByText(/^charizard$/i)).toHaveLength(1)
  })

  it('applies negative speed nature and Choice Scarf', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /velocidades/i }))
    await user.type(await screen.findByLabelText(/buscar para asignar/i), 'charizard')
    await user.click(await screen.findByRole('button', { name: /^azul$/i }))

    expect(screen.queryByLabelText(/habilidad de charizard/i)).not.toBeInTheDocument()
    await user.click(await screen.findByRole('button', { name: /^-vel$/i }))
    expect(screen.getAllByText(/108 Vel\./i).length).toBeGreaterThan(0)
    await user.click(screen.getByLabelText(/choice scarf/i))
    expect(screen.getAllByText(/162 Vel\./i).length).toBeGreaterThan(0)
  })

  it('disables selected Pokemon, evolutions and megas for the same team', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    await user.click(screen.getByRole('link', { name: /velocidades/i }))
    await user.type(await screen.findByLabelText(/buscar para asignar/i), 'charizard')
    await user.click(await screen.findByRole('button', { name: /^azul$/i }))
    await user.clear(screen.getByLabelText(/buscar para asignar/i))
    await user.type(screen.getByLabelText(/buscar para asignar/i), 'charmander')

    expect(await screen.findByRole('button', { name: /^azul$/i })).toBeDisabled()
    expect(screen.getByRole('button', { name: /^rojo$/i })).not.toBeDisabled()
  })

  it('opens a type page with Pokemon, defense table and attack table', async () => {
    const user = userEvent.setup()
    render(<App api={api} initialPath="/type/fire" />)

    expect(await screen.findByRole('heading', { name: /tipo fuego/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /#004 charmander/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /#006 charizard/i })).toBeInTheDocument()
    expect(within(screen.getByTestId('type-defense-2')).getByText('Agua')).toBeInTheDocument()
    expect(within(screen.getByTestId('type-attack-2')).getByText('Planta')).toBeInTheDocument()
    expect(screen.queryByTestId('type-attack-4')).not.toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /volver al listado/i }))
    expect(await screen.findByRole('heading', { name: /inicio/i })).toBeInTheDocument()
  })

  it('matches the design navigation routes for collection, search and speeds', async () => {
    const user = userEvent.setup()
    render(<App api={api} />)

    await screen.findByRole('heading', { name: /inicio/i })
    expect(screen.getByRole('navigation', { name: /navegaci.n principal/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /favoritos/i }))
    expect(screen.getByRole('heading', { name: /mis favoritos/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /equipo/i }))
    expect(screen.getByRole('heading', { name: /mi equipo/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /buscar/i }))
    expect(screen.getByRole('heading', { name: /buscar pokemon/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /velocidades/i }))
    expect(screen.getByRole('heading', { name: /velocidades/i })).toBeInTheDocument()
  })

  it('restores a shared hash route and follows browser history changes', async () => {
    window.history.replaceState(null, '', '#/team')
    render(<App api={api} />)

    expect(await screen.findByRole('heading', { name: /mi equipo/i })).toBeInTheDocument()

    window.history.pushState(null, '', '#/favorites')
    window.dispatchEvent(new HashChangeEvent('hashchange'))

    expect(await screen.findByRole('heading', { name: /mis favoritos/i })).toBeInTheDocument()
  })

  it('closes the detail modal with Escape and restores focus', async () => {
    const user = userEvent.setup()
    render(<App api={api} initialPath="/search" />)
    const card = await screen.findByRole('button', { name: /#001 bulbasaur/i })

    await user.click(card)
    const dialog = await screen.findByRole('dialog', { name: /detalle pokemon/i })
    expect(dialog).toContainElement(document.activeElement)

    await user.keyboard('{Escape}')

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(card).toHaveFocus()
  })
})

const baseStats = {
  bulbasaur: [45, 49, 49, 65, 65, 45],
  charmander: [39, 52, 43, 60, 50, 65],
  charizard: [78, 84, 78, 109, 85, 100],
  'charizard-mega-x': [78, 130, 111, 130, 85, 100],
  'charizard-mega-y': [78, 104, 78, 159, 115, 100],
  chikorita: [45, 49, 65, 49, 65, 45],
  ampharos: [90, 75, 85, 115, 90, 55],
  'ampharos-mega': [90, 95, 105, 165, 110, 45],
  excadrill: [110, 135, 60, 50, 65, 88],
  squirtle: [44, 48, 65, 50, 64, 43],
}

const abilityOptions = {
  charizard: ['Blaze', 'Solar Power'],
  'charizard-mega-x': ['Tough Claws', 'Swift Swim'],
  'charizard-mega-y': ['Drought'],
  excadrill: ['Sand Rush', 'Sand Force', 'Mold Breaker'],
  squirtle: ['Torrent', 'Swift Swim'],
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


