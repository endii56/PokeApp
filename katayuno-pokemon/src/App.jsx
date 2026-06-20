import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { translate } from './i18n'
import { comparePokemon, simulateBattle } from './pokemonBattle'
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
const NAV_ITEMS = [
  {
    labels: { en: 'Pokedex', es: 'Pokedex' },
    path: '/pokedex',
    sections: { en: 'Discover', es: 'Descubrir' },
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
    labels: { en: 'Compare', es: 'Comparar' },
    path: '/compare',
    sections: { en: 'Tools', es: 'Comparar y combatir' },
  },
  {
    labels: { en: 'Battle', es: 'Combate' },
    path: '/battle',
    sections: { en: 'Tools', es: 'Comparar y combatir' },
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

  if (normalizedPath === '/compare') {
    return (
      <AppLayout actions={headerActions} language={language} navigate={navigate} path={normalizedPath}>
        <FeaturePage eyebrow="Comparar y combatir" title="Comparador de Pokemon" copy="Compara estadisticas base y detecta ventajas de un vistazo.">
          <ComparePanel api={api} pokemon={pokemon} />
        </FeaturePage>
      </AppLayout>
    )
  }

  if (normalizedPath === '/battle') {
    return (
      <AppLayout actions={headerActions} language={language} navigate={navigate} path={normalizedPath}>
        <FeaturePage eyebrow="Comparar y combatir" title="Simulador de Combate" copy="Simula un enfrentamiento rapido usando stats y ventaja de tipos.">
          <BattlePanel api={api} pokemon={pokemon} />
        </FeaturePage>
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
        <span>Gen I</span>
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
  api,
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
      <ComparePanel api={api} pokemon={pokemon} />
      <BattlePanel api={api} pokemon={pokemon} />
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

function ComparePanel({ api, pokemon }) {
  const [left, setLeft] = useState(pokemon[0]?.name ?? '')
  const [right, setRight] = useState(pokemon[1]?.name ?? pokemon[0]?.name ?? '')
  const [result, setResult] = useState({ state: 'idle', rows: [] })

  async function compareSelectedPokemon() {
    if (!left || !right) return

    setResult({ state: 'loading', rows: [] })
    try {
      const [leftDetail, rightDetail] = await Promise.all([
        api.fetchPokemonDetail(left),
        api.fetchPokemonDetail(right),
      ])
      setResult({
        left: leftDetail,
        right: rightDetail,
        rows: comparePokemon(leftDetail, rightDetail),
        state: 'success',
      })
    } catch {
      setResult({ state: 'error', rows: [] })
    }
  }

  return (
    <section className="tool-card">
      <h2>Comparador</h2>
      <div className="compact-form">
        <SelectPokemon
          label="Comparar primero"
          onChange={setLeft}
          pokemon={pokemon}
          value={left}
        />
        <SelectPokemon
          label="Comparar segundo"
          onChange={setRight}
          pokemon={pokemon}
          value={right}
        />
        <button onClick={compareSelectedPokemon} type="button">Comparar Pokemon</button>
      </div>
      {result.state === 'loading' && <p className="muted">Comparando...</p>}
      {result.state === 'error' && <p className="muted">No se pudo comparar ahora.</p>}
      {result.state === 'success' && (
        <div className="comparison-table">
          <strong>{result.left.displayName}</strong>
          <strong>Estadistica</strong>
          <strong>{result.right.displayName}</strong>
          {result.rows.map((row) => (
            <ComparisonRow key={row.name} row={row} />
          ))}
        </div>
      )}
    </section>
  )
}

function ComparisonRow({ row }) {
  return (
    <>
      <span className={row.difference > 0 ? 'positive' : ''}>{row.left}</span>
      <span>{row.name}</span>
      <span className={row.difference < 0 ? 'positive' : ''}>{row.right}</span>
    </>
  )
}

function BattlePanel({ api, pokemon }) {
  const [left, setLeft] = useState(pokemon[0]?.name ?? '')
  const [right, setRight] = useState(pokemon[1]?.name ?? pokemon[0]?.name ?? '')
  const [result, setResult] = useState({ state: 'idle', summary: '' })

  async function simulateSelectedBattle() {
    if (!left || !right) return

    setResult({ state: 'loading', summary: '' })
    try {
      const [leftDetail, rightDetail] = await Promise.all([
        api.fetchPokemonDetail(left),
        api.fetchPokemonDetail(right),
      ])
      setResult({ state: 'success', ...simulateBattle(leftDetail, rightDetail) })
    } catch {
      setResult({ state: 'error', summary: 'No se pudo simular ahora.' })
    }
  }

  return (
    <section className="tool-card">
      <h2>Combate rapido</h2>
      <div className="compact-form">
        <SelectPokemon
          label="Combatiente A"
          onChange={setLeft}
          pokemon={pokemon}
          value={left}
        />
        <SelectPokemon
          label="Combatiente B"
          onChange={setRight}
          pokemon={pokemon}
          value={right}
        />
        <button onClick={simulateSelectedBattle} type="button">Simular combate</button>
      </div>
      {result.state === 'loading' && <p className="muted">Calculando combate...</p>}
      {result.state !== 'idle' && result.state !== 'loading' && (
        <p className="battle-result">{result.summary}</p>
      )}
    </section>
  )
}

function SelectPokemon({ label, onChange, pokemon, value }) {
  return (
    <label className="select-field">
      <span>{label}</span>
      <select onChange={(event) => onChange(event.target.value)} value={value}>
        {pokemon.map((entry) => (
          <option key={entry.name} value={entry.name}>
            {entry.number} {entry.displayName}
          </option>
        ))}
      </select>
    </label>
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
