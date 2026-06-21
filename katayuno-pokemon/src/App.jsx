import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { translate } from './i18n'
import {
  addLimitedItem,
  buildTeamTypeSummary,
  MAX_COLLECTION_SIZE,
  removeItem,
  toggleLimitedItem,
} from './pokemonCollections'
import {
  buildTriviaQuestion,
  checkTriviaAnswer,
  getDailyPokemon,
  MEGA_EVOLUTIONS_BY_BASE_ID,
  REGIONS,
} from './pokemonExperience'
import { filterPokemon, pokeApi } from './pokeApiClient'
import {
  ATTACK_MULTIPLIERS,
  calculateDefensiveEffectiveness,
  calculateOffensiveEffectiveness,
  getTypeById,
  POKEMON_TYPES,
  MULTIPLIERS,
} from './pokemonTypes'

const FAVORITES_KEY = 'pokeapp:favorites'
const TEAM_KEY = 'pokeapp:team'
const THEME_KEY = 'pokeapp:theme'
const INITIAL_SEARCH_STATE = {
  query: '',
  selectedTypes: [],
  selectedRegions: [],
  selectedPokemonName: '',
}
const INITIAL_SEARCH_CATALOG = {
  pokemon: [],
  regionKey: '',
  status: 'idle',
}
const INITIAL_SPEED_STATE = {
  query: '',
  participants: [],
  tailwind: { blue: false, red: false },
  trickRoom: false,
  weather: 'none',
}
const INITIAL_SPEED_CATALOG = {
  pokemon: [],
  status: 'idle',
}
const WEATHER_OPTIONS = [
  { id: 'rain', label: 'Lluvia' },
  { id: 'sandstorm', label: 'Tormenta arena' },
  { id: 'snow', label: 'Nevada' },
  { id: 'sun', label: 'Sequía' },
]
const SPEED_TEAMS = ['blue', 'red']
const evolutionFamilyCache = new Map()
const WEATHER_SPEED_ABILITIES = {
  rain: ['swift swim', 'nado rapido'],
  sandstorm: ['sand rush', 'impetu arena'],
  snow: ['slush rush', 'quitanieves'],
  sun: ['chlorophyll', 'clorofila'],
}
const NAV_ITEMS = [
  {
    labels: { en: 'Home', es: 'Inicio' },
    path: '/pokedex',
    sections: { en: 'Daily', es: 'Diario' },
  },
  {
    labels: { en: 'Search', es: 'Buscar' },
    path: '/search',
    sections: { en: 'All regions', es: 'Todas las regiones' },
  },
  {
    labels: { en: 'Favorites', es: 'Favoritos' },
    path: '/favorites',
    sections: { en: 'Collection', es: 'Mi colección' },
  },
  {
    labels: { en: 'Team', es: 'Equipo' },
    path: '/team',
    sections: { en: 'Collection', es: 'Mi colección' },
  },
  {
    labels: { en: 'Speeds', es: 'Velocidades' },
    path: '/speeds',
    sections: { en: 'Battle order', es: 'Orden de turno' },
  },
]

function App({ api = pokeApi, initialPath = '/' }) {
  const [path, setPath] = useState(initialPath)
  const [pokemon, setPokemon] = useState([])
  const [catalogState, setCatalogState] = useState('loading')
  const [catalogError, setCatalogError] = useState('')
  const [favorites, setFavorites] = useState(() => readStoredList(FAVORITES_KEY))
  const [team, setTeam] = useState(() => readStoredList(TEAM_KEY))
  const [theme, setTheme] = useState(() => readStoredValue(THEME_KEY, 'light'))
  const language = 'es'
  const [online, setOnline] = useState(() => getOnlineStatus())
  const [searchState, setSearchState] = useState(INITIAL_SEARCH_STATE)
  const [searchCatalog, setSearchCatalog] = useState(INITIAL_SEARCH_CATALOG)
  const [speedState, setSpeedState] = useState(INITIAL_SPEED_STATE)
  const [speedCatalog, setSpeedCatalog] = useState(INITIAL_SPEED_CATALOG)

  useEffect(() => {
    let isActive = true

    const fetchRegionPokemon = api.fetchPokemonByRegion ?? (() => api.fetchKantoPokemon())

    fetchRegionPokemon('kanto')
      .then((entries) => {
        if (!isActive) return
        setPokemon(entries)
        setCatalogState('success')
      })
      .catch(() => {
        if (!isActive) return
        setPokemon([])
        setCatalogError('No hemos podido cargar el inicio. Reintenta en un momento.')
        setCatalogState('error')
      })

    return () => {
      isActive = false
    }
  }, [api])

  useEffect(() => {
    persistList(FAVORITES_KEY, favorites)
  }, [favorites])

  useEffect(() => {
    persistList(TEAM_KEY, team)
  }, [team])

  useEffect(() => {
    persistValue(THEME_KEY, theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    function handleOnline() {
      setOnline(true)
    }

    function handleOffline() {
      setOnline(false)
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const knownPokemon = mergePokemonLists(mergePokemonLists(pokemon, searchCatalog.pokemon), speedCatalog.pokemon)
  const favoritePokemon = knownPokemon.filter((entry) => favorites.includes(entry.name))
  const teamPokemon = team.map((name) => knownPokemon.find((entry) => entry.name === name)).filter(Boolean)
  const dailyPokemon = getDailyPokemon(pokemon)
  const t = (key) => translate(language, key)

  function navigate(nextPath) {
    setPath(nextPath)
    window.history.replaceState(null, '', `#${nextPath}`)
  }

  const normalizedPath = normalizeAppPath(path)

  if (normalizedPath.startsWith('/pokemon/')) {
    const pokemonRoute = parsePokemonRoute(normalizedPath)

    return (
      <AppLayout actions={headerActions} language={language} navigate={navigate} path={normalizedPath}>
        <PokemonDetailPage
          api={api}
          favorites={favorites}
          identifier={pokemonRoute.identifier}
          language={language}
          navigate={navigate}
          selectedTab={pokemonRoute.tab}
          setFavorites={setFavorites}
          setTeam={setTeam}
          team={team}
        />
      </AppLayout>
    )
  }

  if (normalizedPath.startsWith('/type/')) {
    return (
      <AppLayout actions={headerActions} language={language} navigate={navigate} path={normalizedPath}>
        <TypePage
          navigate={navigate}
          pokemon={pokemon}
          status={catalogState}
          typeId={normalizedPath.replace('/type/', '')}
        />
      </AppLayout>
    )
  }

  if (normalizedPath === '/favorites') {
    return (
      <AppLayout actions={headerActions} language={language} navigate={navigate} path={normalizedPath}>
        <FeaturePage eyebrow="Mi colección" title="Mis Favoritos" copy="Guarda hasta 6 Pokemon como favoritos, igual que un equipo canónico.">
          <CollectionPanel
            emptyMessage="Todavia no has marcado favoritos."
            items={favoritePokemon}
            navigate={navigate}
            onRemove={(name) => setFavorites((currentFavorites) => removeItem(currentFavorites, name))}
            title={`Favoritos ${favorites.length}/${MAX_COLLECTION_SIZE}`}
          />
        </FeaturePage>
      </AppLayout>
    )
  }

  if (normalizedPath === '/team') {
    return (
      <AppLayout actions={headerActions} language={language} navigate={navigate} path={normalizedPath}>
        <FeaturePage eyebrow="Mi colección" title="Mi Equipo" copy="Construye un equipo de hasta seis y revisa su cobertura de tipos.">
          <TeamPanel
            navigate={navigate}
            setTeam={setTeam}
            team={team}
            teamPokemon={teamPokemon}
          />
        </FeaturePage>
      </AppLayout>
    )
  }

  if (normalizedPath === '/search') {
    return (
      <AppLayout actions={headerActions} language={language} navigate={navigate} path={normalizedPath}>
        <SearchAllPage
          api={api}
          favorites={favorites}
          navigate={navigate}
          searchCatalog={searchCatalog}
          searchState={searchState}
          setSearchCatalog={setSearchCatalog}
          setFavorites={setFavorites}
          setSearchState={setSearchState}
          setTeam={setTeam}
          team={team}
        />
      </AppLayout>
    )
  }

  if (normalizedPath === '/speeds') {
    return (
      <AppLayout actions={headerActions} language={language} navigate={navigate} path={normalizedPath}>
        <SpeedOrderPage
          api={api}
          savedTeam={team}
          setSpeedCatalog={setSpeedCatalog}
          setSpeedState={setSpeedState}
          speedCatalog={speedCatalog}
          speedState={speedState}
        />
      </AppLayout>
    )
  }

  return (
    <AppLayout actions={headerActions} language={language} navigate={navigate} path={normalizedPath}>
      <Header
        eyebrow="PokeApp"
        title="Inicio"
        copy="Tu resumen diario Pokemon, sin ruido de búsqueda."
      />
      <CatalogState
        error={catalogError}
        onRetry={() => window.location.reload()}
        state={catalogState}
      />
      <HomeDashboard
        api={api}
        dailyPokemon={dailyPokemon}
        favorites={favorites}
        navigate={navigate}
        pokemon={pokemon}
        setFavorites={setFavorites}
        setTeam={setTeam}
        team={team}
        t={t}
      />
    </AppLayout>
  )

  function headerActions() {
    return (
      <div className="header-actions">
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} type="button">
          {theme === 'light' ? t('darkMode') : t('lightMode')}
        </button>
        <span className={online ? 'connection online' : 'connection offline'}>
          {online ? t('online') : t('offline')}
        </span>
      </div>
    )
  }
}

function AppLayout({ actions: Actions, children, language, navigate, path }) {
  return (
    <main className="app-shell">
      <div className="browser-shell" aria-label="PokeApp">
        <AppNav actions={Actions ? <Actions /> : null} language={language} navigate={navigate} path={path} />
        <div className="app-body">{children}</div>
      </div>
    </main>
  )
}

function AppNav({ actions, language, navigate, path }) {
  return (
    <nav className="app-nav" aria-label="Navegación principal">
      <a
        className="brand-mark"
        href="#/pokedex"
        onClick={(event) => {
          event.preventDefault()
          navigate('/pokedex')
        }}
      >
        <span className="brand-ball" aria-hidden="true" />
        PokeApp
      </a>
      <div className="nav-links">
        {NAV_ITEMS.map((item) => (
          <a
            aria-current={isActiveNavPath(path, item.path) ? 'page' : undefined}
            href={`#${item.path}`}
            key={item.path}
            onClick={(event) => {
              event.preventDefault()
              navigate(item.path)
            }}
          >
            <span>{item.labels[language] ?? item.labels.es}</span>
            <small>{item.sections[language] ?? item.sections.es}</small>
          </a>
        ))}
      </div>
      <div className="nav-meta">
        {actions}
      </div>
    </nav>
  )
}

function FeaturePage({ children, copy, eyebrow, title }) {
  return (
    <>
      <Header eyebrow={eyebrow} title={title} copy={copy} />
      <section className="single-feature-layout">{children}</section>
    </>
  )
}

function SearchAllPage({
  api,
  favorites,
  navigate,
  searchCatalog,
  searchState,
  setFavorites,
  setSearchCatalog,
  setSearchState,
  setTeam,
  team,
}) {
  const { query, selectedPokemonName, selectedRegions, selectedTypes } = searchState
  const { pokemon, status } = searchCatalog
  const searchCatalogRef = useRef(searchCatalog)
  const activeRegionKey = selectedRegions.length === 0 ? 'all' : selectedRegions.join('|')

  useEffect(() => {
    searchCatalogRef.current = searchCatalog
  }, [searchCatalog])

  useEffect(() => {
    let isActive = true
    const currentCatalog = searchCatalogRef.current
    const hasMatchingCache =
      currentCatalog.regionKey === activeRegionKey &&
      currentCatalog.status === 'success' &&
      currentCatalog.pokemon.length > 0

    if (hasMatchingCache) return undefined

    setSearchCatalog((currentCatalog) => ({
      pokemon: currentCatalog.regionKey === activeRegionKey ? currentCatalog.pokemon : [],
      regionKey: activeRegionKey,
      status: 'loading',
    }))

    async function loadSearchCatalog() {
      const primaryRegionIds = selectedRegions.length === 0 ? ['kanto'] : selectedRegions
      const primaryEntries = await loadPokemonForRegions(api, primaryRegionIds)

      if (!isActive) return

      setSearchCatalog({
        pokemon: primaryEntries,
        regionKey: activeRegionKey,
        status: selectedRegions.length === 0 ? 'loading' : 'success',
      })

      if (selectedRegions.length > 0) return

      let backgroundEntries = []

      try {
        backgroundEntries = await loadPokemonForRegions(api, REGIONS.map((region) => region.id))
      } catch {
        backgroundEntries = []
      }

      if (!isActive) return

      setSearchCatalog((currentCatalog) =>
        currentCatalog.regionKey === activeRegionKey
          ? {
              pokemon: mergePokemonLists(currentCatalog.pokemon, backgroundEntries),
              regionKey: activeRegionKey,
              status: 'success',
            }
          : currentCatalog,
      )
    }

    loadSearchCatalog()
      .catch(() => {
        if (!isActive) return
        setSearchCatalog({ pokemon: [], regionKey: activeRegionKey, status: 'error' })
      })

    return () => {
      isActive = false
    }
  }, [api, activeRegionKey, selectedRegions, setSearchCatalog])

  const filteredPokemon = useMemo(
    () => filterPokemon(pokemon, { query, selectedTypes }),
    [pokemon, query, selectedTypes],
  )
  const suggestions = filteredPokemon.slice(0, 12)

  function toggleType(typeId) {
    setSearchState((currentState) => ({
      ...currentState,
      selectedTypes: currentState.selectedTypes.includes(typeId)
        ? currentState.selectedTypes.filter((selectedType) => selectedType !== typeId)
        : [...currentState.selectedTypes, typeId],
    }))
  }

  function toggleRegion(regionId) {
    setSearchState((currentState) => ({
      ...currentState,
      selectedRegions: currentState.selectedRegions.includes(regionId)
        ? currentState.selectedRegions.filter((selectedRegion) => selectedRegion !== regionId)
        : [...currentState.selectedRegions, regionId],
    }))
  }

  return (
    <>
      <Header
        eyebrow="Búsqueda global"
        title="Buscar Pokemon"
        copy="Busca en todas las regiones o acota por una o varias generaciones."
      />
      <section className="toolbar-panel search-workbench" aria-label="Búsqueda global de Pokemon">
        <label className="search-field">
          <span>Nombre o número</span>
          <input
            list="pokemon-global-suggestions"
            onChange={(event) =>
              setSearchState((currentState) => ({ ...currentState, query: event.target.value }))
            }
            placeholder="Excadrill, Mega, #530..."
            type="search"
            value={query}
          />
        </label>
        <datalist id="pokemon-global-suggestions">
          {suggestions.map((entry) => (
            <option key={entry.name} value={entry.displayName} />
          ))}
        </datalist>
        <div className="region-filter" aria-label="Acotar por regiones">
          {REGIONS.map((region) => (
            <button
              aria-pressed={selectedRegions.includes(region.id)}
              key={region.id}
              onClick={() => toggleRegion(region.id)}
              type="button"
            >
              {region.name}
            </button>
          ))}
        </div>
        <div className="type-filter" aria-label="Filtrar por tipo">
          {POKEMON_TYPES.map((type) => (
            <button
              aria-pressed={selectedTypes.includes(type.id)}
              className="filter-chip"
              key={type.id}
              onClick={() => toggleType(type.id)}
              style={{ '--type-color': type.color }}
              type="button"
            >
              {type.name}
            </button>
          ))}
        </div>
      </section>
      {status === 'loading' && <p className="status-message">Cargando Pokemon...</p>}
      {status === 'error' && <EmptyState message="No hemos podido cargar la búsqueda global." />}
      {(status === 'success' || pokemon.length > 0) && (
        <>
          <div className="list-status">Mostrando {filteredPokemon.length} de {pokemon.length}</div>
          <PokemonGrid
            favorites={favorites}
            navigate={navigate}
            onSelect={(entry) =>
              setSearchState((currentState) => ({ ...currentState, selectedPokemonName: entry.name }))
            }
            pokemon={filteredPokemon.slice(0, 120)}
            setFavorites={setFavorites}
            setTeam={setTeam}
            team={team}
          />
          <PokemonDetailModal
            api={api}
            favorites={favorites}
            identifier={selectedPokemonName}
            onClose={() =>
              setSearchState((currentState) => ({ ...currentState, selectedPokemonName: '' }))
            }
            pokemon={pokemon}
            setFavorites={setFavorites}
            setTeam={setTeam}
            team={team}
          />
        </>
      )}
    </>
  )
}

function SpeedOrderPage({
  api,
  savedTeam = [],
  setSpeedCatalog,
  setSpeedState,
  speedCatalog,
  speedState,
}) {
  const { pokemon, status } = speedCatalog
  const { participants, query, tailwind, trickRoom, weather } = speedState
  const speedCatalogRef = useRef(speedCatalog)

  useEffect(() => {
    speedCatalogRef.current = speedCatalog
  }, [speedCatalog])

  const setParticipants = useCallback((updater) =>
    setSpeedState((currentState) => ({
      ...currentState,
      participants: typeof updater === 'function' ? updater(currentState.participants) : updater,
    })), [setSpeedState])
  const setTailwind = useCallback((updater) =>
    setSpeedState((currentState) => ({
      ...currentState,
      tailwind: typeof updater === 'function' ? updater(currentState.tailwind) : updater,
    })), [setSpeedState])
  const setTrickRoom = useCallback((updater) =>
    setSpeedState((currentState) => ({
      ...currentState,
      trickRoom: typeof updater === 'function' ? updater(currentState.trickRoom) : updater,
    })), [setSpeedState])
  const setWeather = useCallback((updater) =>
    setSpeedState((currentState) => ({
      ...currentState,
      weather: typeof updater === 'function' ? updater(currentState.weather) : updater,
    })), [setSpeedState])

  useEffect(() => {
    let isActive = true
    const currentCatalog = speedCatalogRef.current

    if (currentCatalog.status === 'success' && currentCatalog.pokemon.length > 0) return undefined

    setSpeedCatalog((currentCatalog) => ({
      pokemon: currentCatalog.pokemon,
      status: currentCatalog.pokemon.length > 0 ? currentCatalog.status : 'loading',
    }))

    async function loadSpeedCatalog() {
      const kantoEntries = await loadPokemonForRegions(api, ['kanto'])

      if (!isActive) return

      setSpeedCatalog({ pokemon: kantoEntries, status: 'loading' })

      let backgroundEntries = []

      try {
        backgroundEntries = await loadPokemonForRegions(api, REGIONS.map((region) => region.id))
      } catch {
        backgroundEntries = []
      }

      if (!isActive) return

      setSpeedCatalog((currentCatalog) => ({
        pokemon: mergePokemonLists(currentCatalog.pokemon, backgroundEntries),
        status: 'success',
      }))
    }

    loadSpeedCatalog()
      .catch(() => {
        if (!isActive) return
        setSpeedCatalog({ pokemon: [], status: 'error' })
      })

    return () => {
      isActive = false
    }
  }, [api, setSpeedCatalog])

  useEffect(() => {
    if (status !== 'success' || savedTeam.length === 0) return undefined

    let isActive = true

    async function hydrateSavedTeam() {
      const savedSummaries = savedTeam
        .map((name) => pokemon.find((entry) => entry.name === name))
        .filter(Boolean)
        .slice(0, MAX_COLLECTION_SIZE)
      const savedParticipants = await Promise.all(
        savedSummaries.map((summary) =>
          buildSpeedParticipant({
            api,
            baseSummary: summary,
            participantId: `blue-${summary.name}-saved-team`,
            summary,
            team: 'blue',
          }),
        ),
      )

      if (!isActive) return

      setParticipants((currentParticipants) => {
        const blueParticipants = currentParticipants.filter((participant) => participant.team === 'blue')
        const blueNames = new Set(blueParticipants.map((participant) => participant.name))
        const availableSlots = MAX_COLLECTION_SIZE - blueParticipants.length
        const missingParticipants = savedParticipants
          .filter((participant) => !blueNames.has(participant.name))
          .slice(0, availableSlots)

        return missingParticipants.length === 0
          ? currentParticipants
          : [...currentParticipants, ...missingParticipants]
      })
    }

    hydrateSavedTeam()

    return () => {
      isActive = false
    }
  }, [api, pokemon, savedTeam, setParticipants, status])

  const filteredPokemon = useMemo(
    () => filterPokemon(
      pokemon.filter((entry) => entry.variantKind === 'standard'),
      { query },
    ).slice(0, 27),
    [pokemon, query],
  )
  const orderedParticipants = useMemo(() => {
    const entries = participants.map((participant) => ({
      ...participant,
      effectiveSpeed: calculateEffectiveSpeed(participant, tailwind, weather),
    }))

    return entries.sort((left, right) =>
      trickRoom ? left.effectiveSpeed - right.effectiveSpeed : right.effectiveSpeed - left.effectiveSpeed,
    )
  }, [participants, tailwind, trickRoom, weather])

  async function addPokemon(summary, team) {
    const baseSummary = pokemon.find((entry) =>
      entry.canonicalId === summary.canonicalId && entry.variantKind === 'standard'
    ) ?? summary

    if (isPokemonBlockedForTeam(summary, team, participants)) return
    if (participants.some((participant) => participant.baseName === baseSummary.name && participant.team === team)) return
    if (participants.filter((participant) => participant.team === team).length >= 6) return

    const participant = await buildSpeedParticipant({
      api,
      baseSummary,
      participantId: `${team}-${summary.name}-${participants.length}`,
      summary,
      team,
    })

    setParticipants((currentParticipants) => [
      ...currentParticipants,
      participant,
    ])
  }

  async function changeParticipantForm(participant, formName) {
    const detail = await api.fetchPokemonDetail(formName)
    const speed = detail.stats.find((stat) => stat.name === 'Velocidad' || stat.name === 'Speed')?.value ?? 0

    setParticipants((currentParticipants) =>
      currentParticipants.map((currentParticipant) =>
        currentParticipant.id === participant.id
          ? {
              ...currentParticipant,
              currentFormName: formName,
              displayName: detail.displayName,
              image: detail.image,
              name: detail.name,
              speed,
              types: detail.types,
              abilities: detail.abilities,
              selectedAbility: detail.abilities.includes(currentParticipant.selectedAbility)
                ? currentParticipant.selectedAbility
                : detail.abilities[0] ?? '',
            }
          : currentParticipant,
      ),
    )
  }

  function setSpeedNature(id, nature) {
    setParticipants((currentParticipants) =>
      currentParticipants.map((participant) =>
        participant.id === id
          ? {
              ...participant,
              speedNature: nature === 'positive' ? !participant.speedNature : false,
              speedNatureNegative: nature === 'negative' ? !participant.speedNatureNegative : false,
            }
          : participant,
      ),
    )
  }

  function toggleChoiceScarf(id) {
    setParticipants((currentParticipants) =>
      currentParticipants.map((participant) =>
        participant.id === id ? { ...participant, choiceScarf: !participant.choiceScarf } : participant,
      ),
    )
  }

  function updateSpeedEvs(id, value) {
    const speedEvs = clampSpeedEvs(value)

    setParticipants((currentParticipants) =>
      currentParticipants.map((participant) =>
        participant.id === id ? { ...participant, speedEvs } : participant,
      ),
    )
  }

  function updateSpeedStage(id, delta) {
    setParticipants((currentParticipants) =>
      currentParticipants.map((participant) =>
        participant.id === id
          ? { ...participant, speedStage: Math.min(6, Math.max(-6, participant.speedStage + delta)) }
          : participant,
      ),
    )
  }

  function updateAbility(id, ability) {
    setParticipants((currentParticipants) =>
      currentParticipants.map((participant) =>
        participant.id === id ? { ...participant, selectedAbility: ability } : participant,
      ),
    )
  }

  function removeParticipant(id) {
    setParticipants((currentParticipants) =>
      currentParticipants.filter((participant) => participant.id !== id),
    )
  }

  function clearTeam(team) {
    setParticipants((currentParticipants) =>
      currentParticipants.filter((participant) => participant.team !== team),
    )
  }

  return (
    <>
      <Header
        eyebrow="Orden de turno"
        title="Velocidades"
        copy="Compara velocidades reales con naturaleza favorable, Tailwind y Trick Room."
      />
      <section className={`speed-board tool-card weather-${weather}`} aria-label="Orden de velocidades">
        <div className="speed-toolbar">
          <button
            aria-pressed={tailwind.blue}
            className="battle-toggle blue"
            onClick={() => setTailwind((current) => ({ ...current, blue: !current.blue }))}
            type="button"
          >
            Tailwind azul
          </button>
          <button
            aria-pressed={tailwind.red}
            className="battle-toggle red"
            onClick={() => setTailwind((current) => ({ ...current, red: !current.red }))}
            type="button"
          >
            Tailwind rojo
          </button>
          <button
            aria-pressed={trickRoom}
            className="battle-toggle trick-room"
            onClick={() => setTrickRoom((currentTrickRoom) => !currentTrickRoom)}
            type="button"
          >
            Trick Room
          </button>
        </div>
        <div className="weather-toolbar" aria-label="Clima">
          {WEATHER_OPTIONS.map((option) => (
            <button
              aria-pressed={weather === option.id}
              key={option.id}
              onClick={() => setWeather((currentWeather) => currentWeather === option.id ? 'none' : option.id)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="speed-order-grid">
          {orderedParticipants.length === 0 ? (
            <p className="muted">Añade Pokemon a un equipo para ver el orden.</p>
          ) : (
            orderedParticipants.map((participant, index) => (
              <article
                className={`speed-order-card ${participant.team}`}
                key={participant.id}
                style={getTypeStyle(participant.types)}
              >
                <span className="turn-rank">
                  #{index + 1}{isSpeedTie(orderedParticipants, index) ? ' =' : ''}
                </span>
                <img src={participant.image} alt="" />
                <strong>{participant.displayName}</strong>
                <small>{participant.selectedAbility}</small>
                <small>{participant.effectiveSpeed} Vel.</small>
              </article>
            ))
          )}
        </div>
      </section>
      <section className="speed-teams">
        {SPEED_TEAMS.map((team) => {
          const teamParticipants = participants.filter((participant) => participant.team === team)
          const teamSlots = Array.from({ length: 6 }, (_, index) => teamParticipants[index] ?? null)

          return (
          <section
            aria-label={team === 'blue' ? 'Equipo azul de velocidades' : 'Equipo rojo de velocidades'}
            className={`speed-team ${team}`}
            key={team}
          >
            <div className="speed-team-header">
              <h2>{team === 'blue' ? 'Equipo azul' : 'Equipo rojo'}</h2>
              <button onClick={() => clearTeam(team)} type="button">Vaciar equipo</button>
            </div>
            <div className="speed-team-list">
              {teamSlots.map((participant, index) => (
                participant ? (
                  <article
                    className={`speed-team-card ${team}`}
                    key={participant.id}
                    style={getTypeStyle(participant.types)}
                  >
                    <img src={participant.image} alt="" />
                    <strong>{participant.displayName}</strong>
                    <small>Base {participant.speed}</small>
                    <small>{participant.selectedAbility}</small>
                    <small>
                      {calculateBattleSpeed(participant)} Vel. {formatSpeedStage(participant.speedStage)}
                    </small>
                    {participant.abilities.length > 1 && hasWeatherSpeedAbility(participant.abilities) ? (
                      <label className="ability-control">
                        <span>Habilidad</span>
                        <select
                          aria-label={`Habilidad de ${participant.displayName}`}
                          onChange={(event) => updateAbility(participant.id, event.target.value)}
                          value={participant.selectedAbility}
                        >
                          {participant.abilities.map((ability) => (
                            <option key={ability} value={ability}>{ability}</option>
                          ))}
                        </select>
                      </label>
                    ) : null}
                    {participant.megaOptions.length > 0 ? (
                      <div className="mega-actions">
                        {participant.currentFormName !== participant.baseName ? (
                          <button
                            onClick={() => changeParticipantForm(participant, participant.baseName)}
                            type="button"
                          >
                            Volver
                          </button>
                        ) : (
                          participant.megaOptions.map((megaName) => (
                            <button
                              key={megaName}
                              onClick={() => changeParticipantForm(participant, megaName)}
                              type="button"
                            >
                              {getMegaButtonLabel(megaName)}
                            </button>
                          ))
                        )}
                      </div>
                    ) : null}
                    <label className="ev-control">
                      <span>Vel {participant.speedEvs}/32 · {toClassicSpeedEvs(participant.speedEvs)} EV</span>
                      <input
                        aria-label={`Puntos de velocidad de ${participant.displayName}`}
                        max="32"
                        min="0"
                        onChange={(event) => updateSpeedEvs(participant.id, event.target.value)}
                        step="1"
                        type="range"
                        value={participant.speedEvs}
                      />
                    </label>
                    <div className="stage-control" aria-label={`Modificador de velocidad de ${participant.displayName}`}>
                      <button
                        aria-label={`Bajar velocidad de ${participant.displayName}`}
                        onClick={() => updateSpeedStage(participant.id, -1)}
                        type="button"
                      >
                        -
                      </button>
                      <span>Vel {formatSpeedStage(participant.speedStage)}</span>
                      <button
                        aria-label={`Subir velocidad de ${participant.displayName}`}
                        onClick={() => updateSpeedStage(participant.id, 1)}
                        type="button"
                      >
                        +
                      </button>
                    </div>
                    <button
                      aria-pressed={participant.speedNature}
                      onClick={() => setSpeedNature(participant.id, 'positive')}
                      type="button"
                    >
                      +Vel
                    </button>
                    <button
                      aria-pressed={participant.speedNatureNegative}
                      onClick={() => setSpeedNature(participant.id, 'negative')}
                      type="button"
                    >
                      -Vel
                    </button>
                    <label className="item-toggle">
                      <input
                        checked={participant.choiceScarf}
                        onChange={() => toggleChoiceScarf(participant.id)}
                        type="checkbox"
                      />
                      Choice Scarf
                    </label>
                    <button onClick={() => removeParticipant(participant.id)} type="button">Quitar</button>
                  </article>
                ) : (
                  <div className="speed-empty-slot" key={`${team}-empty-${index}`}>
                    <span>Slot {index + 1}</span>
                  </div>
                )
              ))}
            </div>
          </section>
          )
        })}
      </section>
      <section className="speed-search tool-card" aria-label="Buscar Pokemon para equipos">
        <label className="search-field">
          <span>Buscar para asignar</span>
          <input
            onChange={(event) =>
              setSpeedState((currentState) => ({ ...currentState, query: event.target.value }))
            }
            placeholder="Busca un Pokemon..."
            type="search"
            value={query}
          />
        </label>
        {status === 'loading' && <p className="status-message">Cargando Pokemon...</p>}
        {status === 'error' && <EmptyState message="No hemos podido cargar Pokemon para velocidades." />}
        {(status === 'success' || pokemon.length > 0) && (
          <div className="speed-search-results">
            {filteredPokemon.map((entry) => (
              <article
                className={isPokemonBlockedForTeam(entry, 'blue', participants) && isPokemonBlockedForTeam(entry, 'red', participants)
                  ? 'is-disabled'
                  : ''}
                key={entry.name}
                style={getTypeStyle(entry.types)}
              >
                <img src={entry.image} alt="" />
                <strong>{entry.displayName}</strong>
                <div>
                  <button
                    className="assign-blue"
                    disabled={isPokemonBlockedForTeam(entry, 'blue', participants)}
                    onClick={() => addPokemon(entry, 'blue')}
                    type="button"
                  >
                    Azul
                  </button>
                  <button
                    className="assign-red"
                    disabled={isPokemonBlockedForTeam(entry, 'red', participants)}
                    onClick={() => addPokemon(entry, 'red')}
                    type="button"
                  >
                    Rojo
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  )
}

function Header({ actions = null, copy, eyebrow, title }) {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
      </div>
      <div className="header-side">
        <p>{copy}</p>
        {actions}
      </div>
    </header>
  )
}

function CatalogState({ error, onRetry, state }) {
  if (state === 'loading') {
    return <p className="status-message">Cargando Pokedex...</p>
  }

  if (state === 'error') {
    return (
      <div className="error-state" role="alert">
        <p>{error}</p>
        <button onClick={onRetry} type="button">Reintentar</button>
      </div>
    )
  }

  return null
}

function HomeDashboard({
  api,
  dailyPokemon,
  favorites,
  navigate,
  pokemon,
  setFavorites,
  setTeam,
  team,
  t,
}) {
  const [selectedPokemonName, setSelectedPokemonName] = useState('')

  return (
    <>
      <section className="home-grid" aria-label="Inicio Pokemon">
        <DailyPokemonPanel
          dailyPokemon={dailyPokemon}
          onSelect={(entry) => setSelectedPokemonName(entry.name)}
          t={t}
        />
        <TriviaPanel pokemon={pokemon} t={t} />
        <CuriosityPanel pokemon={pokemon} />
        <DailyChallengePanel dailyPokemon={dailyPokemon} navigate={navigate} />
        <TypeRadarPanel pokemon={pokemon} />
        <KantoRoutePanel />
        <HomeStatsPanel pokemon={pokemon} />
      </section>
      <PokemonDetailModal
        api={api}
        favorites={favorites}
        identifier={selectedPokemonName}
        onClose={() => setSelectedPokemonName('')}
        pokemon={pokemon}
        setFavorites={setFavorites}
        setTeam={setTeam}
        team={team}
      />
    </>
  )
}

function CuriosityPanel({ pokemon }) {
  const curiousPokemon = pokemon.find((entry) => entry.types.length > 1) ?? pokemon[0]

  return (
    <section className="tool-card curiosity-panel">
      <h2>Curiosidad</h2>
      {curiousPokemon ? (
        <>
          <p className="battle-result">{curiousPokemon.displayName}</p>
          <p className="muted">Una combinación de tipos cambia por completo sus debilidades y resistencias.</p>
          <div className="type-list aligned-left">
            {curiousPokemon.types.map((typeId) => (
              <TypePill key={typeId} type={getTypeById(typeId)} compact />
            ))}
          </div>
        </>
      ) : (
        <p className="muted">Cargando curiosidad...</p>
      )}
    </section>
  )
}
function DailyPokemonPanel({ dailyPokemon, onSelect, t }) {
  return (
    <section className="tool-card daily-panel">
      <h2>{t('dailyTitle')}</h2>
      {dailyPokemon ? (
        <button
          aria-label={t('dailyTitle')}
          className="daily-pokemon"
          onClick={() => onSelect(dailyPokemon)}
          type="button"
        >
          <img src={dailyPokemon.image} alt="" />
          <strong>{dailyPokemon.displayName}</strong>
          <span>{t('dailyCopy')}</span>
        </button>
      ) : (
        <p className="muted">Cargando selección diaria...</p>
      )}
    </section>
  )
}

function TriviaPanel({ pokemon, t }) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [result, setResult] = useState('')
  const [score, setScore] = useState({ correct: 0, total: 0 })
  const question = useMemo(() => buildTriviaQuestion(pokemon, questionIndex), [pokemon, questionIndex])

  if (pokemon.length === 0) {
    return (
      <section className="tool-card">
        <h2>{t('quizTitle')}</h2>
        <p className="muted">Cargando trivia...</p>
      </section>
    )
  }

  return (
    <section className="tool-card trivia-panel">
      <h2>{t('quizTitle')}</h2>
      <p className="muted">{t(question.prompt)}</p>
      <p className="trivia-score">Racha: {score.correct}/{score.total}</p>
      <div className="quiz-options">
        {question.options.map((name) => (
          <button
            disabled={Boolean(result)}
            key={name}
            onClick={() => {
              const isCorrect = checkTriviaAnswer(question, name)
              setResult(isCorrect ? t('correct') : t('wrong'))
              setScore((currentScore) => ({
                correct: currentScore.correct + (isCorrect ? 1 : 0),
                total: currentScore.total + 1,
              }))
            }}
            type="button"
          >
            {pokemon.find((entry) => entry.name === name)?.displayName ?? name}
          </button>
        ))}
      </div>
      {result && (
        <div className="trivia-result">
          <p className="battle-result">{result}</p>
          <button
            onClick={() => {
              setResult('')
              setQuestionIndex((currentIndex) => currentIndex + 1)
            }}
            type="button"
          >
            Siguiente pregunta
          </button>
        </div>
      )}
    </section>
  )
}

function DailyChallengePanel({ dailyPokemon, navigate }) {
  const primaryType = dailyPokemon?.types[0]
  const type = primaryType ? getTypeById(primaryType) : null

  return (
    <section className="tool-card home-challenge">
      <h2>Reto del día</h2>
      {dailyPokemon && type ? (
        <>
          <p className="battle-result">{dailyPokemon.displayName}</p>
          <p className="muted">Prepara una respuesta contra tipo {type.name} y comprueba quién mueve primero.</p>
          <div className="type-list aligned-left">
            <TypePill type={type} compact />
          </div>
          <div className="home-actions">
            <button onClick={() => navigate('/team')} type="button">Equipo</button>
            <button onClick={() => navigate('/speeds')} type="button">Velocidades</button>
          </div>
        </>
      ) : (
        <p className="muted">Cargando reto...</p>
      )}
    </section>
  )
}

function TypeRadarPanel({ pokemon }) {
  const typeCounts = POKEMON_TYPES.map((type) => ({
    count: pokemon.filter((entry) => entry.types.includes(type.id)).length,
    type,
  }))
    .filter((entry) => entry.count > 0)
    .sort((left, right) => right.count - left.count)
    .slice(0, 5)

  return (
    <section className="tool-card type-radar-panel">
      <h2>Radar de tipos</h2>
      {typeCounts.length > 0 ? (
        <div className="mini-list">
          {typeCounts.map(({ count, type }) => (
            <div className="mini-row type-radar-row" key={type.id}>
              <TypePill type={type} compact />
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      ) : (
        <p className="muted">Cargando tipos...</p>
      )}
    </section>
  )
}

function KantoRoutePanel() {
  return (
    <section className="tool-card kanto-panel">
      <h2>Ruta Kanto</h2>
      <div className="kanto-map" aria-label="Mapa estilizado de Kanto">
        <span className="map-zone zone-pallet">Pueblo Paleta</span>
        <span className="map-zone zone-viridian">Verde</span>
        <span className="map-zone zone-pewter">Plateada</span>
        <span className="map-zone zone-cerulean">Celeste</span>
        <span className="map-zone zone-lavender">Lavanda</span>
      </div>
    </section>
  )
}

function HomeStatsPanel({ pokemon }) {
  const dualTypes = pokemon.filter((entry) => entry.types.length > 1).length
  const uniqueTypes = new Set(pokemon.flatMap((entry) => entry.types)).size
  const featured = pokemon.find((entry) => entry.variantKind === 'mega') ?? pokemon.at(-1)

  return (
    <section className="tool-card home-stats-panel">
      <h2>Lectura rápida</h2>
      <div className="stat-strip">
        <span><strong>{pokemon.length}</strong> cargados</span>
        <span><strong>{dualTypes}</strong> doble tipo</span>
        <span><strong>{uniqueTypes}</strong> tipos vistos</span>
      </div>
      {featured ? (
        <div className="mini-feature">
          <img src={featured.image} alt="" />
          <div>
            <strong>{featured.displayName}</strong>
            <p className="muted">Último destacado del catálogo actual.</p>
          </div>
        </div>
      ) : (
        <p className="muted">Cargando lectura...</p>
      )}
    </section>
  )
}

function CollectionPanel({ emptyMessage, items, navigate, onRemove, title }) {
  return (
    <section className="tool-card">
      <h2>{title}</h2>
      {items.length === 0 ? (
        <p className="muted">{emptyMessage}</p>
      ) : (
        <CollectionCards
          actions={(entry) => (
            <button onClick={() => onRemove(entry.name)} type="button">
              Quitar
            </button>
          )}
          items={items}
          navigate={navigate}
        />
      )}
    </section>
  )
}

function TeamPanel({ navigate, setTeam, team, teamPokemon }) {
  const summary = buildTeamTypeSummary(teamPokemon)

  return (
    <section className="tool-card">
      <h2>Equipo {team.length}/{MAX_COLLECTION_SIZE}</h2>
      {teamPokemon.length === 0 ? (
        <p className="muted">Añade hasta seis Pokemon para analizar cobertura.</p>
      ) : (
        <>
          <CollectionCards
            actions={(entry) => (
              <button onClick={() => setTeam((currentTeam) => removeItem(currentTeam, entry.name))} type="button">
                Quitar
              </button>
            )}
            items={teamPokemon}
            navigate={navigate}
          />
          <div className="type-list aligned-left">
            {summary.uniqueTypes.map((typeId) => (
              <TypePill key={typeId} type={getTypeById(typeId)} compact />
            ))}
          </div>
          <p className="muted">
            {summary.isFull ? 'Equipo completo.' : 'Aún puedes añadir Pokemon.'}
          </p>
        </>
      )}
    </section>
  )
}

function CollectionCards({ actions, items, navigate }) {
  return (
    <div className="pokemon-grid collection-grid">
      {items.map((entry) => (
        <article className="pokemon-card collection-card" key={entry.name} style={getTypeStyle(entry.types)}>
          <a
            aria-label={`${entry.number} ${entry.displayName}`}
            className="pokemon-card-link"
            href={`#/pokemon/${entry.name}`}
            onClick={(event) => {
              event.preventDefault()
              navigate(`/pokemon/${entry.name}`)
            }}
          >
            <span className="pokemon-number">{entry.number}</span>
            {entry.variantKind && entry.variantKind !== 'standard' && (
              <span className={`variant-badge ${entry.variantKind}`}>{getVariantLabel(entry.variantKind)}</span>
            )}
            <img src={entry.image} alt="" />
            <strong>{entry.displayName}</strong>
            <span className="card-types">
              {entry.types.map((typeId) => (
                <TypePill key={typeId} type={getTypeById(typeId)} compact />
              ))}
            </span>
          </a>
          <div className="card-actions">
            {actions(entry)}
          </div>
        </article>
      ))}
    </div>
  )
}

function PokemonGrid({ favorites, navigate, onSelect, pokemon, setFavorites, setTeam, team }) {
  return (
    <section className="pokemon-grid" aria-label="Listado de Pokemon">
      {pokemon.map((entry) => (
        <article className="pokemon-card" key={entry.id} style={getTypeStyle(entry.types)}>
          <button
            aria-label={`${entry.number} ${entry.displayName}`}
            className="pokemon-card-link"
            onClick={() => onSelect ? onSelect(entry) : navigate(`/pokemon/${entry.name}`)}
            type="button"
          >
            <span className="pokemon-number">{entry.number}</span>
            {entry.variantKind && entry.variantKind !== 'standard' && (
              <span className={`variant-badge ${entry.variantKind}`}>{getVariantLabel(entry.variantKind)}</span>
            )}
            <img src={entry.image} alt="" />
            <strong>{entry.displayName}</strong>
            <span className="card-types">
              {entry.types.map((typeId) => (
                <TypePill key={typeId} type={getTypeById(typeId)} compact />
              ))}
            </span>
          </button>
          <div className="card-actions">
            <button
              aria-pressed={favorites.includes(entry.name)}
              onClick={() =>
                setFavorites((currentFavorites) => toggleLimitedItem(currentFavorites, entry.name))
              }
              type="button"
            >
              {favorites.includes(entry.name) ? 'Favorito' : 'Guardar'}
            </button>
            <button
              aria-pressed={team.includes(entry.name)}
              onClick={() => setTeam((currentTeam) => addLimitedItem(currentTeam, entry.name))}
              type="button"
            >
              Equipo
            </button>
          </div>
        </article>
      ))}
    </section>
  )
}

function PokemonDetailModal({
  api,
  favorites,
  identifier,
  onClose,
  pokemon,
  setFavorites,
  setTeam,
  team,
}) {
  const [modalNavigation, setModalNavigation] = useState({ current: identifier, source: identifier })

  useEffect(() => {
    if (!identifier) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [identifier])

  if (!identifier) return null

  const currentIdentifier = modalNavigation.source === identifier ? modalNavigation.current : identifier
  const selectModalPokemon = (nextIdentifier) =>
    setModalNavigation({ current: nextIdentifier, source: identifier })
  const closeModal = () => {
    setModalNavigation({ current: '', source: '' })
    onClose()
  }

  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeModal()
      }}
      role="presentation"
    >
      <section
        aria-label="Detalle Pokemon"
        aria-modal="true"
        className="pokemon-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button className="modal-close" onClick={closeModal} type="button">
          Cerrar
        </button>
        <PokemonDetailPanel
          api={api}
          favorites={favorites}
          identifier={currentIdentifier}
          onSelectPokemon={selectModalPokemon}
          pokemon={pokemon}
          setFavorites={setFavorites}
          setTeam={setTeam}
          team={team}
        />
      </section>
    </div>
  )
}

function PokemonDetailPanel({
  api,
  favorites,
  identifier,
  onSelectPokemon,
  pokemon = [],
  setFavorites,
  setTeam,
  team,
}) {
  const [detailResult, setDetailResult] = useState({
    detail: null,
    error: '',
    identifier: null,
    state: 'loading',
  })
  const [evolutionResult, setEvolutionResult] = useState({
    chain: [],
    identifier: null,
    state: 'loading',
  })
  const evolutionIdentifier = getEvolutionIdentifier(identifier, pokemon)

  useEffect(() => {
    let isActive = true

    api
      .fetchPokemonDetail(identifier)
      .then((pokemonDetail) => {
        if (!isActive) return
        setDetailResult({
          detail: pokemonDetail,
          error: '',
          identifier,
          state: 'success',
        })
      })
      .catch(() => {
        if (!isActive) return
        setDetailResult({
          detail: null,
          error: 'No hemos podido cargar este Pokemon.',
          identifier,
          state: 'error',
        })
      })

    return () => {
      isActive = false
    }
  }, [api, identifier])

  useEffect(() => {
    let isActive = true

    Promise.resolve(api.fetchEvolutionChain ? api.fetchEvolutionChain(evolutionIdentifier) : [])
      .then((chain) => {
        if (!isActive) return
        setEvolutionResult({ chain, identifier: evolutionIdentifier, state: 'success' })
      })
      .catch(() => {
        if (!isActive) return
        setEvolutionResult({ chain: [], identifier: evolutionIdentifier, state: 'error' })
      })

    return () => {
      isActive = false
    }
  }, [api, evolutionIdentifier])

  const isStale = detailResult.identifier !== identifier
  const state = isStale ? 'loading' : detailResult.state
  const { detail, error } = detailResult
  const evolutionState = evolutionResult.identifier !== evolutionIdentifier ? 'loading' : evolutionResult.state

  if (state === 'loading') return <p className="status-message">Cargando detalle...</p>
  if (state === 'error') return <EmptyState message={error} />
  if (!detail) return null

  const megaOptions = getMegaOptions(detail.canonicalId)
  const megaEntries = megaOptions.map((megaName) => pokemon.find((entry) => entry.name === megaName) ?? {
    displayName: getMegaDisplayName(megaName),
    image: '',
    name: megaName,
  })
  const evolutionEntries = evolutionResult.chain.map((name) => {
    const identifierName = toPokemonIdentifier(name)
    return pokemon.find((entry) => entry.name === identifierName) ?? {
      displayName: name,
      image: '',
      name: identifierName,
    }
  })

  return (
    <article className="detail-layout modal-detail">
      <section
        className="detail-hero"
        style={getTypeStyle(detail.types)}
      >
        <span className="pokemon-number">{detail.number}</span>
        <h1>{detail.displayName}</h1>
        <div className="sprite-pair">
          <figure>
            <img src={detail.image} alt="" />
            <figcaption>Normal</figcaption>
          </figure>
          {detail.shinySprite && (
            <figure>
              <img src={detail.shinySprite} alt="" />
              <figcaption>Variocolor</figcaption>
            </figure>
          )}
        </div>
        <div className="card-types">
          {detail.types.map((typeId) => (
            <TypePill key={typeId} type={getTypeById(typeId)} />
          ))}
        </div>
        <div className="detail-actions">
          <button
            aria-pressed={favorites.includes(detail.name)}
            onClick={() =>
              setFavorites((currentFavorites) => toggleLimitedItem(currentFavorites, detail.name))
            }
            type="button"
          >
            {favorites.includes(detail.name) ? 'Quitar favorito' : 'Guardar favorito'}
          </button>
          <button
            aria-pressed={team.includes(detail.name)}
            onClick={() =>
              setTeam((currentTeam) =>
                currentTeam.includes(detail.name)
                  ? removeItem(currentTeam, detail.name)
                  : addLimitedItem(currentTeam, detail.name),
              )
            }
            type="button"
          >
            {team.includes(detail.name) ? 'En el equipo' : 'Añadir al equipo'}
          </button>
        </div>
      </section>

      <section className="detail-info">
        <InfoCard title="Info">
          <p>Altura: {detail.height / 10} m</p>
          <p>Peso: {detail.weight / 10} kg</p>
          <p>Número canónico: {detail.number}</p>
        </InfoCard>
        <InfoCard title="Habilidades">
          <TagList items={detail.abilities} />
        </InfoCard>
        <InfoCard title="Estadísticas">
          <StatsList stats={detail.stats} />
        </InfoCard>
        <InfoCard title="Línea evolutiva">
          {evolutionState === 'loading' && <p className="muted">Cargando evoluciones...</p>}
          {evolutionState === 'error' && <p className="muted">No hay evoluciones disponibles.</p>}
          {evolutionState === 'success' && evolutionEntries.length > 0 && (
            <EvolutionLine entries={evolutionEntries} onSelect={onSelectPokemon} />
          )}
        </InfoCard>
        {megaEntries.length > 0 && (
          <InfoCard title="Mega">
            <MegaLine entries={megaEntries} onSelect={onSelectPokemon} />
          </InfoCard>
        )}
        <InfoCard title="Debilidades y resistencias">
          <DefensiveMatchups types={detail.types} />
        </InfoCard>
      </section>
    </article>
  )
}

function PokemonDetailPage({
  api,
  favorites,
  identifier,
  navigate,
  setFavorites,
  setTeam,
  team,
}) {
  return (
    <>
      <BackLink navigate={navigate} />
      <PokemonDetailPanel
        api={api}
        favorites={favorites}
        identifier={identifier}
        setFavorites={setFavorites}
        setTeam={setTeam}
        team={team}
      />
    </>
  )
}

function TypePage({ navigate, pokemon, status, typeId }) {
  const type = getTypeById(typeId)

  if (!type) {
    return (
      <>
        <BackLink navigate={navigate} />
        <EmptyState message="Ese tipo no esta disponible." />
      </>
    )
  }

  const defense = calculateDefensiveEffectiveness([typeId])
  const attack = calculateOffensiveEffectiveness([typeId])
  const typePokemon = pokemon.filter((entry) => entry.types.includes(typeId))

  return (
    <>
      <BackLink navigate={navigate} />
      <Header
        eyebrow="Tipos"
        title={`Tipo ${type.name}`}
        copy="Consulta sus Pokemon de Kanto, sus defensas y su cobertura al atacar."
      />
      <section className="type-page-layout">
        <div className="type-hero" style={{ '--type-color': type.color }}>
          <img src={type.nameIcon} alt="" />
          <TypePill type={type} />
        </div>
        <div className="tables-stack">
          <EffectivenessTable
            data={defense}
            testIdPrefix="type-defense"
            title="Defensa del tipo"
          />
          <EffectivenessTable
            data={attack}
            multipliers={ATTACK_MULTIPLIERS}
            testIdPrefix="type-attack"
            title="Ataque del tipo"
          />
        </div>
      </section>
      <section className="type-pokemon-section">
        <h2>Pokemon de Kanto</h2>
        <p className="section-copy">Con tipo {type.name}</p>
        {status === 'loading' && <p className="status-message">Cargando Pokemon...</p>}
        {status === 'success' && typePokemon.length > 0 && (
          <PokemonGrid
            favorites={[]}
            navigate={navigate}
            pokemon={typePokemon}
            setFavorites={() => {}}
            setTeam={() => {}}
            team={[]}
          />
        )}
        {status === 'success' && typePokemon.length === 0 && (
          <EmptyState message="No hay Pokemon de Kanto con este tipo en el catalogo cargado." />
        )}
      </section>
    </>
  )
}

function StatsList({ stats }) {
  return (
    <div className="stats-list">
      {stats.map((stat) => (
        <div className={`stat-row ${getStatQuality(stat.value)}`} key={stat.name}>
          <span>{stat.name}</span>
          <div
            aria-label={`${stat.name}: ${stat.value}`}
            aria-valuemax="255"
            aria-valuemin="0"
            aria-valuenow={stat.value}
            className="stat-bar"
            role="meter"
          >
            <span style={{ width: `${Math.min((stat.value / 255) * 100, 100)}%` }} />
          </div>
          <strong>{stat.value}</strong>
        </div>
      ))}
    </div>
  )
}

function EvolutionLine({ entries, onSelect }) {
  return (
    <div className="evolution-line" aria-label="Línea evolutiva">
      {entries.map((entry) => (
        <button
          key={entry.name}
          onClick={() => onSelect?.(entry.name)}
          type="button"
        >
          {entry.image ? <img src={entry.image} alt="" /> : <span className="evolution-placeholder" />}
          <strong>{entry.displayName}</strong>
        </button>
      ))}
    </div>
  )
}

function MegaLine({ entries, onSelect }) {
  return (
    <div className="mega-line" aria-label="Megaevoluciones">
      {entries.map((entry) => (
        <button
          key={entry.name}
          onClick={() => onSelect?.(entry.name)}
          type="button"
        >
          {entry.image ? <img src={entry.image} alt="" /> : <span className="evolution-placeholder" />}
          <strong>{entry.displayName}</strong>
        </button>
      ))}
    </div>
  )
}

function DefensiveMatchups({ types }) {
  const defense = calculateDefensiveEffectiveness(types)
  const groups = [
    { label: 'x4', multiplier: 4 },
    { label: 'x2', multiplier: 2 },
    { label: 'x0.5', multiplier: 0.5 },
    { label: 'x0.25', multiplier: 0.25 },
    { label: 'x0', multiplier: 0 },
  ]

  return (
    <div className="matchup-grid">
      {groups.map((group) => (
        <section className={`matchup-group multiplier-${group.multiplier.toString().replace('.', '-')}`} key={group.label}>
          <h3>{group.label}</h3>
          <div className="type-list aligned-left">
            {defense[group.multiplier].length === 0 ? (
              <span className="empty-state">-</span>
            ) : (
              defense[group.multiplier].map((typeId) => (
                <TypePill key={typeId} type={getTypeById(typeId)} compact />
              ))
            )}
          </div>
        </section>
      ))}
    </div>
  )
}

function EffectivenessTable({ data, multipliers = MULTIPLIERS, testIdPrefix, title }) {
  return (
    <section className="table-card" aria-label={title}>
      <h2>{title}</h2>
      <div className="effectiveness-table" role="table" aria-label={`Tabla ${title.toLowerCase()}`}>
        {multipliers.map((multiplier) => (
          <div
            className={`effectiveness-column multiplier-${multiplier.toString().replace('.', '-')}`}
            key={multiplier}
            role="row"
          >
            <h3>x{multiplier}</h3>
            <div className="type-list" data-testid={`${testIdPrefix}-${multiplier}`}>
              {data[multiplier].length === 0 ? (
                <span className="empty-state">-</span>
              ) : (
                data[multiplier].map((entryTypeId) => (
                  <TypePill key={entryTypeId} type={getTypeById(entryTypeId)} compact />
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function TypePill({ compact = false, type }) {
  return (
    <span
      className={compact ? 'type-pill compact' : 'type-pill'}
      style={{ '--type-color': type.color }}
    >
      <img src={type.symbolIcon} alt="" />
      {type.name}
    </span>
  )
}

function InfoCard({ children, title }) {
  return (
    <section className="info-card">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function TagList({ items }) {
  return (
    <div className="tag-list">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  )
}

function BackLink({ navigate }) {
  return (
    <a
      className="back-link"
      href="#/pokedex"
      onClick={(event) => {
        event.preventDefault()
        navigate('/pokedex')
      }}
    >
      Volver al listado
    </a>
  )
}

function EmptyState({ message }) {
  return <p className="empty-state-panel">{message}</p>
}

function readStoredList(key) {
  try {
    return JSON.parse(window.localStorage.getItem(key)) ?? []
  } catch {
    return []
  }
}

function readStoredValue(key, fallbackValue) {
  try {
    return window.localStorage.getItem(key) ?? fallbackValue
  } catch {
    return fallbackValue
  }
}

function persistList(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value))
}

function persistValue(key, value) {
  window.localStorage.setItem(key, value)
}

function getOnlineStatus() {
  return typeof navigator.onLine === 'boolean' ? navigator.onLine : true
}

function getTypeStyle(typeIds = []) {
  const primaryType = getTypeById(typeIds[0])
  const secondaryType = getTypeById(typeIds[1]) ?? primaryType

  return {
    '--primary-type-color': primaryType?.color ?? '#6e95fd',
    '--secondary-type-color': secondaryType?.color ?? primaryType?.color ?? '#6fdefa',
  }
}

function getStatQuality(value) {
  if (value < 45) return 'stat-low'
  if (value < 65) return 'stat-mid-low'
  if (value < 85) return 'stat-medium'
  if (value < 105) return 'stat-good'
  if (value < 130) return 'stat-great'
  return 'stat-excellent'
}

function getVariantLabel(variantKind) {
  const labels = {
    mega: 'Mega',
    primal: 'Primigenio',
    regional: 'Regional',
  }

  return labels[variantKind] ?? ''
}

async function loadPokemonForRegions(api, regionIds) {
  if (api.fetchPokemonByRegions) {
    return api.fetchPokemonByRegions(regionIds)
  }

  const regionLists = await Promise.all(regionIds.map((regionId) => api.fetchPokemonByRegion(regionId)))
  const seen = new Set()

  return regionLists.flat().filter((pokemon) => {
    if (seen.has(pokemon.name)) return false
    seen.add(pokemon.name)
    return true
  })
}

function mergePokemonLists(primaryEntries, nextEntries) {
  const seen = new Set()

  return [...primaryEntries, ...nextEntries].filter((entry) => {
    if (seen.has(entry.name)) return false
    seen.add(entry.name)
    return true
  })
}

async function buildSpeedParticipant({ api, baseSummary, participantId, summary, team }) {
  const detail = await api.fetchPokemonDetail(summary.name)
  const evolutionFamily = await loadEvolutionFamily(api, baseSummary.name)

  return {
    id: participantId,
    canonicalId: summary.canonicalId,
    baseName: baseSummary.name,
    baseDisplayName: baseSummary.displayName,
    currentFormName: summary.name,
    image: detail.image,
    name: summary.name,
    displayName: detail.displayName,
    speed: getSpeedStat(detail),
    speedEvs: 0,
    speedStage: 0,
    team,
    speedNature: false,
    speedNatureNegative: false,
    choiceScarf: false,
    types: detail.types,
    abilities: detail.abilities,
    selectedAbility: detail.abilities[0] ?? '',
    evolutionFamily,
    megaOptions: getMegaOptions(summary.canonicalId),
  }
}

function getSpeedStat(detail) {
  return detail.stats.find((stat) => stat.name === 'Velocidad' || stat.name === 'Speed')?.value ?? 0
}

function calculateEffectiveSpeed(participant, tailwind, weather = 'none') {
  const stagedSpeed = applySpeedStage(calculateBattleSpeed(participant), participant.speedStage)
  const tailwindMultiplier = tailwind[participant.team] ? 2 : 1
  const weatherMultiplier = getWeatherSpeedMultiplier(participant.selectedAbility, weather)
  const itemMultiplier = participant.choiceScarf ? 1.5 : 1

  return Math.floor(stagedSpeed * tailwindMultiplier * weatherMultiplier * itemMultiplier)
}

function calculateBattleSpeed(participant) {
  const speedEvs = toClassicSpeedEvs(participant.speedEvs ?? 0)
  const level = 50
  const iv = 31
  const rawSpeed = Math.floor((((2 * participant.speed + iv + Math.floor(speedEvs / 4)) * level) / 100) + 5)

  if (participant.speedNature) return Math.floor(rawSpeed * 1.1)
  if (participant.speedNatureNegative) return Math.floor(rawSpeed * 0.9)
  return rawSpeed
}

function clampSpeedEvs(value) {
  const numericValue = Number(value)
  const safeValue = Number.isFinite(numericValue) ? numericValue : 0
  const evs = Math.min(32, Math.max(0, safeValue))

  return Math.round(evs)
}

function toClassicSpeedEvs(speedPoints) {
  return clampSpeedEvs(speedPoints) * 8
}

function applySpeedStage(speed, stage = 0) {
  if (stage > 0) return Math.floor(speed * ((2 + stage) / 2))
  if (stage < 0) return Math.floor(speed * (2 / (2 + Math.abs(stage))))
  return speed
}

function formatSpeedStage(stage = 0) {
  if (stage > 0) return `+${stage}`
  return stage.toString()
}

function isSpeedTie(orderedParticipants, index) {
  return index > 0 && orderedParticipants[index].effectiveSpeed === orderedParticipants[index - 1].effectiveSpeed
}

function getWeatherSpeedMultiplier(ability = '', weather = 'none') {
  const normalizedAbility = normalizeAbilityName(ability)

  return WEATHER_SPEED_ABILITIES[weather]?.includes(normalizedAbility) ? 2 : 1
}

function hasWeatherSpeedAbility(abilities = []) {
  const speedAbilities = new Set(Object.values(WEATHER_SPEED_ABILITIES).flat())

  return abilities.some((ability) => speedAbilities.has(normalizeAbilityName(ability)))
}

function normalizeAbilityName(ability) {
  return ability
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-_]+/g, ' ')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
}

function getMegaOptions(canonicalId) {
  return (MEGA_EVOLUTIONS_BY_BASE_ID[canonicalId] ?? []).filter((identifier) => identifier.includes('-mega'))
}

async function loadEvolutionFamily(api, baseName) {
  if (evolutionFamilyCache.has(baseName)) return evolutionFamilyCache.get(baseName)
  if (!api.fetchEvolutionChain) return [baseName]

  try {
    const chain = await api.fetchEvolutionChain(baseName)
    const family = Array.from(new Set([baseName, ...chain.map((name) => toPokemonIdentifier(name))]))
    evolutionFamilyCache.set(baseName, family)

    return family
  } catch {
    const fallbackFamily = [baseName]
    evolutionFamilyCache.set(baseName, fallbackFamily)

    return fallbackFamily
  }
}

function isPokemonBlockedForTeam(entry, team, participants) {
  const teamParticipants = participants.filter((participant) => participant.team === team)
  const entryName = entry.name

  return teamParticipants.some((participant) => {
    const blockedNames = new Set([
      participant.baseName,
      participant.currentFormName,
      participant.name,
      ...(participant.evolutionFamily ?? []),
      ...(participant.megaOptions ?? []),
    ])

    return blockedNames.has(entryName) || participant.canonicalId === entry.canonicalId
  })
}

function getMegaButtonLabel(megaName) {
  if (megaName.endsWith('-mega-x')) return 'Megaevolución X'
  if (megaName.endsWith('-mega-y')) return 'Megaevolución Y'
  return 'Megaevoluciónar'
}

function getMegaDisplayName(megaName) {
  return megaName
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function getEvolutionIdentifier(identifier, pokemon = []) {
  const summary = pokemon.find((entry) => entry.name === identifier)
  const baseSummary = summary
    ? pokemon.find((entry) => entry.canonicalId === summary.canonicalId && entry.variantKind === 'standard')
    : null

  return baseSummary?.name ?? identifier.replace(/-mega(?:-[xy])?$/, '')
}

function toPokemonIdentifier(name) {
  return name.toString().trim().toLowerCase().replace(/\s+/g, '-')
}

function normalizeAppPath(path) {
  if (path === '/' || path === '/pokedex') return '/pokedex'
  if (path.startsWith('/types/')) return path.replace('/types/', '/type/')
  return path
}

function parsePokemonRoute(path) {
  const segments = path.replace('/pokemon/', '').split('/').filter(Boolean)
  const lastSegment = segments.at(-1)
  const tab = ['stats', 'evolution'].includes(lastSegment) ? lastSegment : 'about'
  const identifier = tab === 'about' ? segments.join('/') : segments.slice(0, -1).join('/')

  return { identifier, tab }
}

function isActiveNavPath(currentPath, navPath) {
  if (navPath === '/pokedex') {
    return currentPath === '/pokedex' || currentPath.startsWith('/pokemon/') || currentPath.startsWith('/type/')
  }

  return currentPath === navPath
}

export default App




