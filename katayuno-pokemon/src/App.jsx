import { useEffect, useMemo, useState } from 'react'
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
  getRegionById,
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

const PAGE_SIZE = 24
const FAVORITES_KEY = 'pokeapp:favorites'
const TEAM_KEY = 'pokeapp:team'
const THEME_KEY = 'pokeapp:theme'
const SEARCH_HISTORY_KEY = 'pokeapp:search-history'
const LANGUAGE_KEY = 'pokeapp:language'
const WEATHER_OPTIONS = [
  { id: 'rain', label: 'Lluvia' },
  { id: 'sandstorm', label: 'Tormenta arena' },
  { id: 'snow', label: 'Nevada' },
  { id: 'sun', label: 'Sequia' },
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
    labels: { en: 'Pokedex', es: 'Pokedex' },
    path: '/pokedex',
    sections: { en: 'Discover', es: 'Descubrir' },
  },
  {
    labels: { en: 'Search', es: 'Buscar' },
    path: '/search',
    sections: { en: 'All regions', es: 'Todas las regiones' },
  },
  {
    labels: { en: 'Favorites', es: 'Favoritos' },
    path: '/favorites',
    sections: { en: 'Collection', es: 'Mi coleccion' },
  },
  {
    labels: { en: 'Team', es: 'Equipo' },
    path: '/team',
    sections: { en: 'Collection', es: 'Mi coleccion' },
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
  const [query, setQuery] = useState('')
  const [selectedTypes, setSelectedTypes] = useState([])
  const [page, setPage] = useState(0)
  const [favorites, setFavorites] = useState(() => readStoredList(FAVORITES_KEY))
  const [team, setTeam] = useState(() => readStoredList(TEAM_KEY))
  const [theme, setTheme] = useState(() => readStoredValue(THEME_KEY, 'light'))
  const [language, setLanguage] = useState(() => readStoredValue(LANGUAGE_KEY, 'es'))
  const [searchHistory, setSearchHistory] = useState(() => readStoredList(SEARCH_HISTORY_KEY))
  const [online, setOnline] = useState(() => getOnlineStatus())
  const [selectedRegionId, setSelectedRegionId] = useState('kanto')

  useEffect(() => {
    let isActive = true

    const fetchRegionPokemon = api.fetchPokemonByRegion ?? (() => api.fetchKantoPokemon())

    fetchRegionPokemon(selectedRegionId)
      .then((entries) => {
        if (!isActive) return
        setPokemon(entries)
        setCatalogState('success')
      })
      .catch(() => {
        if (!isActive) return
        setPokemon([])
        setCatalogError('No hemos podido cargar esta region. Reintenta en un momento.')
        setCatalogState('error')
      })

    return () => {
      isActive = false
    }
  }, [api, selectedRegionId])

  useEffect(() => {
    persistList(FAVORITES_KEY, favorites)
  }, [favorites])

  useEffect(() => {
    persistList(TEAM_KEY, team)
  }, [team])

  useEffect(() => {
    persistList(SEARCH_HISTORY_KEY, searchHistory)
  }, [searchHistory])

  useEffect(() => {
    persistValue(THEME_KEY, theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    persistValue(LANGUAGE_KEY, language)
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

  const filteredPokemon = useMemo(
    () => filterPokemon(pokemon, { query, selectedTypes }),
    [pokemon, query, selectedTypes],
  )
  const currentPage = Math.min(page, Math.max(Math.ceil(filteredPokemon.length / PAGE_SIZE) - 1, 0))
  const visiblePokemon = filteredPokemon.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE,
  )
  const favoritePokemon = pokemon.filter((entry) => favorites.includes(entry.name))
  const teamPokemon = team.map((name) => pokemon.find((entry) => entry.name === name)).filter(Boolean)
  const dailyPokemon = getDailyPokemon(pokemon)
  const selectedRegion = getRegionById(selectedRegionId)
  const t = (key) => translate(language, key)

  function navigate(nextPath) {
    setPath(nextPath)
    window.history.replaceState(null, '', `#${nextPath}`)
  }

  function toggleType(typeId) {
    setPage(0)
    setSelectedTypes((currentTypes) =>
      currentTypes.includes(typeId)
        ? currentTypes.filter((selectedType) => selectedType !== typeId)
        : [...currentTypes, typeId],
    )
  }

  function updateQuery(nextQuery) {
    setPage(0)
    setQuery(nextQuery)
  }

  function rememberSearch(value) {
    const normalizedValue = value.trim()
    if (normalizedValue.length < 2) return

    setSearchHistory((currentHistory) => [
      normalizedValue,
      ...currentHistory.filter((entry) => entry.toLowerCase() !== normalizedValue.toLowerCase()),
    ].slice(0, 5))
  }

  function selectRegion(regionId) {
    setSelectedRegionId(regionId)
    setCatalogState('loading')
    setCatalogError('')
    setPage(0)
    setQuery('')
    setSelectedTypes([])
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
        <FeaturePage eyebrow="Mi coleccion" title="Mis Favoritos" copy="Guarda hasta 6 Pokemon como favoritos, igual que un equipo canonico.">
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
        <FeaturePage eyebrow="Mi coleccion" title="Mi Equipo" copy="Construye un equipo de hasta seis y revisa su cobertura de tipos.">
          <TeamPanel
            navigate={navigate}
            setTeam={setTeam}
            t={t}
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
        <SearchAllPage api={api} navigate={navigate} />
      </AppLayout>
    )
  }

  if (normalizedPath === '/speeds') {
    return (
      <AppLayout actions={headerActions} language={language} navigate={navigate} path={normalizedPath}>
        <SpeedOrderPage api={api} />
      </AppLayout>
    )
  }

  return (
    <AppLayout actions={headerActions} language={language} navigate={navigate} path={normalizedPath}>
      <Header
        eyebrow={selectedRegion.name}
        title={language === 'en' ? `${selectedRegion.name} Pokedex` : `Pokedex de ${selectedRegion.name}`}
        copy={t('appCopy')}
      />

      <section
        className="toolbar-panel"
        aria-label="Herramientas de busqueda"
        style={getTypeStyle(selectedTypes)}
      >
        <label className="search-field">
          <span>Buscar Pokemon</span>
          <input
            onBlur={(event) => rememberSearch(event.target.value)}
            onChange={(event) => updateQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') rememberSearch(event.currentTarget.value)
            }}
            placeholder="Bulbasaur, char, #025..."
            type="search"
            value={query}
          />
        </label>
        <SearchHistory
          history={searchHistory}
          onPick={(historyEntry) => {
            updateQuery(historyEntry)
            rememberSearch(historyEntry)
          }}
        />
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

      <CatalogState
        error={catalogError}
        onRetry={() => window.location.reload()}
        state={catalogState}
      />

      <FeatureStatusBar t={t} />
      <FeatureDashboard
        api={api}
        dailyPokemon={dailyPokemon}
        favoritePokemon={favoritePokemon}
        favorites={favorites}
        language={language}
        navigate={navigate}
        pokemon={pokemon}
        selectedRegionId={selectedRegionId}
        setSelectedRegionId={selectRegion}
        setFavorites={setFavorites}
        setTeam={setTeam}
        t={t}
        team={team}
        teamPokemon={teamPokemon}
      />

      {catalogState === 'success' && (
        <>
          <div className="list-status">
            Mostrando {filteredPokemon.length} de {pokemon.length} en {selectedRegion.name}
          </div>
          {filteredPokemon.length === 0 ? (
            <EmptyState message="No hay Pokemon que cumplan esos filtros." />
          ) : (
            <PokemonGrid
              favorites={favorites}
              navigate={navigate}
              pokemon={visiblePokemon}
              setFavorites={setFavorites}
              setTeam={setTeam}
              team={team}
            />
          )}
          <Pagination
            currentPage={currentPage}
            pageCount={Math.ceil(filteredPokemon.length / PAGE_SIZE)}
            setPage={setPage}
          />
        </>
      )}
    </AppLayout>
  )

  function headerActions() {
    return (
      <div className="header-actions">
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} type="button">
          {theme === 'light' ? t('darkMode') : t('lightMode')}
        </button>
        <button onClick={() => setLanguage(language === 'es' ? 'en' : 'es')} type="button">
          {t('language')}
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
        <div className="browser-chrome" aria-hidden="true">
          <span />
          <span />
          <span />
          <p>pokedex.app/#{path === '/' ? '/pokedex' : path}</p>
        </div>
        <AppNav actions={Actions ? <Actions /> : null} language={language} navigate={navigate} path={path} />
        <div className="app-body">{children}</div>
      </div>
    </main>
  )
}

function AppNav({ actions, language, navigate, path }) {
  return (
    <nav className="app-nav" aria-label="Navegacion principal">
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

function SearchAllPage({ api, navigate }) {
  const [pokemon, setPokemon] = useState([])
  const [status, setStatus] = useState('loading')
  const [query, setQuery] = useState('')
  const [selectedTypes, setSelectedTypes] = useState([])
  const [selectedRegions, setSelectedRegions] = useState([])
  const activeRegionKey = selectedRegions.length === 0 ? 'all' : selectedRegions.join('|')

  useEffect(() => {
    let isActive = true
    const regionIds = selectedRegions.length === 0 ? REGIONS.map((region) => region.id) : selectedRegions

    loadPokemonForRegions(api, regionIds)
      .then((entries) => {
        if (!isActive) return
        setPokemon(entries)
        setStatus('success')
      })
      .catch(() => {
        if (!isActive) return
        setPokemon([])
        setStatus('error')
      })

    return () => {
      isActive = false
    }
  }, [api, activeRegionKey, selectedRegions])

  const filteredPokemon = useMemo(
    () => filterPokemon(pokemon, { query, selectedTypes }),
    [pokemon, query, selectedTypes],
  )
  const suggestions = filteredPokemon.slice(0, 12)

  function toggleType(typeId) {
    setSelectedTypes((currentTypes) =>
      currentTypes.includes(typeId)
        ? currentTypes.filter((selectedType) => selectedType !== typeId)
        : [...currentTypes, typeId],
    )
  }

  function toggleRegion(regionId) {
    setStatus('loading')
    setSelectedRegions((currentRegions) =>
      currentRegions.includes(regionId)
        ? currentRegions.filter((selectedRegion) => selectedRegion !== regionId)
        : [...currentRegions, regionId],
    )
  }

  return (
    <>
      <Header
        eyebrow="Busqueda global"
        title="Buscar Pokemon"
        copy="Busca en todas las regiones o acota por una o varias generaciones."
      />
      <section className="toolbar-panel search-workbench" aria-label="Busqueda global de Pokemon">
        <label className="search-field">
          <span>Nombre o numero</span>
          <input
            list="pokemon-global-suggestions"
            onChange={(event) => setQuery(event.target.value)}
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
      {status === 'error' && <EmptyState message="No hemos podido cargar la busqueda global." />}
      {status === 'success' && (
        <>
          <div className="list-status">Mostrando {filteredPokemon.length} de {pokemon.length}</div>
          <PokemonGrid
            favorites={[]}
            navigate={navigate}
            pokemon={filteredPokemon.slice(0, 120)}
            setFavorites={() => {}}
            setTeam={() => {}}
            team={[]}
          />
        </>
      )}
    </>
  )
}

function SpeedOrderPage({ api }) {
  const [pokemon, setPokemon] = useState([])
  const [status, setStatus] = useState('loading')
  const [query, setQuery] = useState('')
  const [participants, setParticipants] = useState([])
  const [tailwind, setTailwind] = useState({ blue: false, red: false })
  const [trickRoom, setTrickRoom] = useState(false)
  const [weather, setWeather] = useState('none')

  useEffect(() => {
    let isActive = true

    loadPokemonForRegions(api, REGIONS.map((region) => region.id))
      .then((entries) => {
        if (!isActive) return
        setPokemon(entries)
        setStatus('success')
      })
      .catch(() => {
        if (!isActive) return
        setPokemon([])
        setStatus('error')
      })

    return () => {
      isActive = false
    }
  }, [api])

  const filteredPokemon = useMemo(
    () => filterPokemon(pokemon, { query }).slice(0, 27),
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

    const detail = await api.fetchPokemonDetail(summary.name)
    const speed = detail.stats.find((stat) => stat.name === 'Velocidad' || stat.name === 'Speed')?.value ?? 0
    const evolutionFamily = await loadEvolutionFamily(api, baseSummary.name)

    setParticipants((currentParticipants) => [
      ...currentParticipants,
      {
        id: `${team}-${summary.name}-${currentParticipants.length}`,
        canonicalId: summary.canonicalId,
        baseName: baseSummary.name,
        baseDisplayName: baseSummary.displayName,
        currentFormName: summary.name,
        image: detail.image,
        name: summary.name,
        displayName: detail.displayName,
        speed,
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
      },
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
            onClick={() => setTrickRoom(!trickRoom)}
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
            <p className="muted">Anade Pokemon a un equipo para ver el orden.</p>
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
          <div className={`speed-team ${team}`} key={team}>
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
          </div>
          )
        })}
      </section>
      <section className="speed-search tool-card" aria-label="Buscar Pokemon para equipos">
        <label className="search-field">
          <span>Buscar para asignar</span>
          <input
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Busca un Pokemon..."
            type="search"
            value={query}
          />
        </label>
        {status === 'loading' && <p className="status-message">Cargando Pokemon...</p>}
        {status === 'error' && <EmptyState message="No hemos podido cargar Pokemon para velocidades." />}
        {status === 'success' && (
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

function FeatureStatusBar({ t }) {
  const features = [
    t('pwaReady'),
    t('motionReady'),
    t('sharingReady'),
    t('i18nReady'),
    t('triviaReady'),
    t('regionsReady'),
  ]

  return (
    <section className="feature-status" aria-label={t('featureStatus')}>
      <strong>{t('featureStatus')}</strong>
      <div>
        {features.map((feature) => (
          <span key={feature}>{feature}</span>
        ))}
      </div>
    </section>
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

function FeatureDashboard({
  dailyPokemon,
  favoritePokemon,
  favorites,
  language,
  navigate,
  pokemon,
  selectedRegionId,
  setSelectedRegionId,
  setFavorites,
  setTeam,
  t,
  team,
  teamPokemon,
}) {
  return (
    <>
      <section className="discovery-grid" aria-label="Exploracion Pokemon">
        <RegionPanel
          selectedRegionId={selectedRegionId}
          setSelectedRegionId={setSelectedRegionId}
          t={t}
        />
        <DailyPokemonPanel dailyPokemon={dailyPokemon} navigate={navigate} t={t} />
        <KantoMapPanel t={t} />
        <TriviaPanel language={language} pokemon={pokemon} t={t} />
      </section>
      <section className="feature-dashboard" aria-label="Herramientas Pokemon">
      <CollectionPanel
        emptyMessage="Todavia no has marcado favoritos."
        items={favoritePokemon}
        navigate={navigate}
        onRemove={(name) => setFavorites((currentFavorites) => removeItem(currentFavorites, name))}
        title={`Favoritos ${favorites.length}/${MAX_COLLECTION_SIZE}`}
      />
      <TeamPanel
        navigate={navigate}
        setTeam={setTeam}
        t={t}
        team={team}
        teamPokemon={teamPokemon}
      />
      </section>
    </>
  )
}

function RegionPanel({ selectedRegionId, setSelectedRegionId, t }) {
  return (
    <section className="tool-card region-panel">
      <h2>{t('regionTitle')}</h2>
      <div className="region-list">
        {REGIONS.map((region) => (
          <button
            aria-pressed={selectedRegionId === region.id}
            key={region.id}
            onClick={() => setSelectedRegionId(region.id)}
            type="button"
          >
            <span>{region.name}</span>
            <small>
              Gen {region.generation} · {region.range[0]}-{region.range[1]}
              {region.status !== 'available' ? ` · ${t('comingSoon')}` : ''}
            </small>
          </button>
        ))}
      </div>
    </section>
  )
}

function DailyPokemonPanel({ dailyPokemon, navigate, t }) {
  return (
    <section className="tool-card daily-panel">
      <h2>{t('dailyTitle')}</h2>
      {dailyPokemon ? (
        <button
          className="daily-pokemon"
          onClick={() => navigate(`/pokemon/${dailyPokemon.name}`)}
          type="button"
        >
          <img src={dailyPokemon.image} alt="" />
          <strong>{dailyPokemon.displayName}</strong>
          <span>{t('dailyCopy')}</span>
        </button>
      ) : (
        <p className="muted">Cargando seleccion diaria...</p>
      )}
    </section>
  )
}

function KantoMapPanel({ t }) {
  return (
    <section className="tool-card kanto-panel">
      <h2>{t('mapTitle')}</h2>
      <div className="kanto-map" aria-label="Mapa visual de Kanto">
        <span className="map-zone zone-pallet">Pueblo Paleta</span>
        <span className="map-zone zone-viridian">Ciudad Verde</span>
        <span className="map-zone zone-pewter">Ciudad Plateada</span>
        <span className="map-zone zone-cerulean">Ciudad Celeste</span>
        <span className="map-zone zone-lavender">Lavanda</span>
      </div>
    </section>
  )
}

function TriviaPanel({ pokemon, t }) {
  const question = useMemo(() => buildTriviaQuestion(pokemon), [pokemon])
  const [result, setResult] = useState('')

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
      <div className="quiz-options">
        {question.options.map((name) => (
          <button
            key={name}
            onClick={() => setResult(checkTriviaAnswer(question, name) ? t('correct') : t('wrong'))}
            type="button"
          >
            {pokemon.find((entry) => entry.name === name)?.displayName ?? name}
          </button>
        ))}
      </div>
      {result && <p className="battle-result">{result}</p>}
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
        <div className="mini-list">
          {items.map((entry) => (
            <div className="mini-row" key={entry.name}>
              <button
                className="mini-link"
                onClick={() => navigate(`/pokemon/${entry.name}`)}
                type="button"
              >
                {entry.number} {entry.displayName}
              </button>
              <button onClick={() => onRemove(entry.name)} type="button">
                Quitar
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function TeamPanel({ navigate, setTeam, t, team, teamPokemon }) {
  const summary = buildTeamTypeSummary(teamPokemon)
  const [shareMessage, setShareMessage] = useState('')

  async function shareTeam() {
    const teamText = teamPokemon.map((entry) => entry.displayName).join(', ')
    const text = `PokeApp team: ${teamText || 'empty team'}`

    if (navigator.share) {
      await navigator.share({ text, title: 'PokeApp team' })
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text)
    }

    setShareMessage(t('teamShared'))
  }

  return (
    <section className="tool-card">
      <h2>Equipo {team.length}/{MAX_COLLECTION_SIZE}</h2>
      {teamPokemon.length === 0 ? (
        <p className="muted">Anade hasta seis Pokemon para analizar cobertura.</p>
      ) : (
        <>
          <div className="mini-list">
            {teamPokemon.map((entry) => (
              <div className="mini-row" key={entry.name}>
                <button
                  className="mini-link"
                  onClick={() => navigate(`/pokemon/${entry.name}`)}
                  type="button"
                >
                  {entry.number} {entry.displayName}
                </button>
                <button onClick={() => setTeam((currentTeam) => removeItem(currentTeam, entry.name))} type="button">
                  Quitar
                </button>
              </div>
            ))}
          </div>
          <div className="type-list aligned-left">
            {summary.uniqueTypes.map((typeId) => (
              <TypePill key={typeId} type={getTypeById(typeId)} compact />
            ))}
          </div>
          <p className="muted">
            {summary.isFull ? 'Equipo completo.' : 'Aun puedes anadir Pokemon.'}
          </p>
        </>
      )}
      <button onClick={shareTeam} type="button">{t('shareTeam')}</button>
      {shareMessage && <p className="muted">{shareMessage}</p>}
    </section>
  )
}

function SearchHistory({ history, onPick }) {
  if (history.length === 0) return null

  return (
    <div className="search-history" aria-label="Busquedas recientes">
      <span>Recientes</span>
      {history.map((entry) => (
        <button key={entry} onClick={() => onPick(entry)} type="button">
          {entry}
        </button>
      ))}
    </div>
  )
}

function PokemonGrid({ favorites, navigate, pokemon, setFavorites, setTeam, team }) {
  return (
    <section className="pokemon-grid" aria-label="Listado de Pokemon">
      {pokemon.map((entry) => (
        <article className="pokemon-card" key={entry.id} style={getTypeStyle(entry.types)}>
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

function Pagination({ currentPage, pageCount, setPage }) {
  if (pageCount <= 1) return null

  return (
    <nav className="pagination" aria-label="Paginacion">
      <button
        disabled={currentPage === 0}
        onClick={() => setPage((page) => Math.max(page - 1, 0))}
        type="button"
      >
        Anterior
      </button>
      <span>Bloque {currentPage + 1} de {pageCount}</span>
      <button
        disabled={currentPage >= pageCount - 1}
        onClick={() => setPage((page) => Math.min(page + 1, pageCount - 1))}
        type="button"
      >
        Siguiente
      </button>
    </nav>
  )
}

function PokemonDetailPage({
  api,
  favorites,
  identifier,
  language,
  navigate,
  selectedTab,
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
  const [shareMessage, setShareMessage] = useState('')

  useEffect(() => {
    let isActive = true

    api
      .fetchPokemonDetail(identifier)
      .then((pokemon) => {
        if (!isActive) return
        setDetailResult({
          detail: pokemon,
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

    Promise.resolve(api.fetchEvolutionChain ? api.fetchEvolutionChain(identifier) : [])
      .then((chain) => {
        if (!isActive) return
        setEvolutionResult({ chain, identifier, state: 'success' })
      })
      .catch(() => {
        if (!isActive) return
        setEvolutionResult({ chain: [], identifier, state: 'error' })
      })

    return () => {
      isActive = false
    }
  }, [api, identifier])

  const isStale = detailResult.identifier !== identifier
  const state = isStale ? 'loading' : detailResult.state
  const { detail, error } = detailResult
  const evolutionState = evolutionResult.identifier !== identifier ? 'loading' : evolutionResult.state
  const activeTab = ['about', 'stats', 'evolution'].includes(selectedTab) ? selectedTab : 'about'

  async function sharePokemon() {
    const text = `${detail.displayName} en PokeApp`

    if (navigator.share) {
      await navigator.share({ text, title: text, url: window.location.href })
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href)
    }

    setShareMessage('Enlace listo para compartir.')
  }

  return (
    <>
      <BackLink navigate={navigate} />
      {state === 'loading' && <p className="status-message">Cargando detalle...</p>}
      {state === 'error' && <EmptyState message={error} />}
      {state === 'success' && detail && (
        <article className="detail-layout">
          <section
            className="detail-hero"
            style={getTypeStyle(detail.types)}
          >
            <span className="pokemon-number">{detail.number}</span>
            <h1>{detail.displayName}</h1>
            <div className="sprite-pair">
              <img src={detail.image} alt="" />
              {detail.backSprite && <img src={detail.backSprite} alt="" />}
            </div>
            <div className="card-types">
              {detail.types.map((typeId) => (
                <TypeLink key={typeId} navigate={navigate} typeId={typeId} />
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
                onClick={() => setTeam((currentTeam) => addLimitedItem(currentTeam, detail.name))}
                type="button"
              >
                Anadir al equipo
              </button>
              <button onClick={sharePokemon} type="button">Compartir Pokemon</button>
            </div>
            {shareMessage && <p className="muted">{shareMessage}</p>}
          </section>
          <section className="detail-info">
            <DetailTabs activeTab={activeTab} detail={detail} language={language} navigate={navigate} />
            {(activeTab === 'about' || selectedTab === 'about') && (
              <>
                <InfoCard title="Medidas">
                  <p>Altura: {detail.height / 10} m</p>
                  <p>Peso: {detail.weight / 10} kg</p>
                </InfoCard>
                <InfoCard title="Habilidades">
                  <TagList items={detail.abilities} />
                </InfoCard>
                <InfoCard title="Movimientos">
                  <TagList items={detail.moves} />
                </InfoCard>
              </>
            )}
            {activeTab === 'evolution' && (
              <InfoCard title="Cadena evolutiva">
                {evolutionState === 'loading' && <p className="muted">Cargando evoluciones...</p>}
                {evolutionState === 'error' && <p className="muted">No hay evoluciones disponibles.</p>}
                {evolutionState === 'success' && evolutionResult.chain.length > 0 && (
                  <div className="evolution-chain">
                    {evolutionResult.chain.map((name) => (
                      <a
                        href={`#/pokemon/${toPokemonIdentifier(name)}`}
                        key={name}
                        onClick={(event) => {
                          event.preventDefault()
                          navigate(`/pokemon/${toPokemonIdentifier(name)}`)
                        }}
                      >
                        {name}
                      </a>
                    ))}
                  </div>
                )}
                <p className="muted">Toca una etapa para ver su ficha.</p>
              </InfoCard>
            )}
            {activeTab === 'stats' && (
              <InfoCard title="Stats base">
                <div className="stats-list">
                  {detail.stats.map((stat) => (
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
              </InfoCard>
            )}
          </section>
        </article>
      )}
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

function DetailTabs({ activeTab, detail, language, navigate }) {
  const tabs = [
    { id: 'about', labels: { en: 'About', es: 'Acerca de' }, path: `/pokemon/${detail.name}` },
    { id: 'stats', labels: { en: 'Stats', es: 'Estadisticas' }, path: `/pokemon/${detail.name}/stats` },
    {
      id: 'evolution',
      labels: { en: 'Evolution', es: 'Evolucion' },
      path: `/pokemon/${detail.name}/evolution`,
    },
  ]

  return (
    <div className="segmented-tabs" role="tablist" aria-label="Secciones del Pokemon">
      {tabs.map((tab) => (
        <a
          aria-selected={activeTab === tab.id}
          href={`#${tab.path}`}
          key={tab.id}
          onClick={(event) => {
            event.preventDefault()
            navigate(tab.path)
          }}
          role="tab"
        >
          {tab.labels[language] ?? tab.labels.es}
        </a>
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

function TypeLink({ navigate, typeId }) {
  const type = getTypeById(typeId)

  return (
    <a
      className="type-link"
      href={`#/type/${typeId}`}
      onClick={(event) => {
        event.preventDefault()
        navigate(`/type/${typeId}`)
      }}
      style={{ '--type-color': type.color }}
    >
      {type.name}
    </a>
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
    .toLowerCase()
    .trim()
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
  if (megaName.endsWith('-mega-x')) return 'Megaevolucion X'
  if (megaName.endsWith('-mega-y')) return 'Megaevolucion Y'
  return 'Megaevolucionar'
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
