import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { BDSP_CATALOG, filterDexEntries, flattenEvolutionChain, getDexEntries } from './bdspPokedex'
import { pokedexClient } from './pokedexClient'
import { readStoredValue, writeStoredValue } from './storage'

const VERSION_KEY = 'pokeapp:bdsp-version'
const BalatroBackground = lazy(() => import('./BalatroBackground'))

export default function PokedexPage({ client = pokedexClient }) {
  const [dex, setDex] = useState('regional')
  const [version, setVersion] = useState(() => readStoredValue(VERSION_KEY, 'brilliant-diamond'))
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [captured, setCaptured] = useState(new Set())
  const [progressState, setProgressState] = useState('loading')
  const [message, setMessage] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    let active = true
    client.getProgress().then((result) => {
      if (!active) return
      setCaptured(new Set(result.captured ?? []))
      setProgressState(result.captured ? 'authenticated' : 'anonymous')
    }).catch(() => active && setProgressState('error'))
    return () => { active = false }
  }, [client])

  const entries = getDexEntries(dex)
  const visibleEntries = useMemo(
    () => filterDexEntries(entries, { captured, filter, query, version }),
    [captured, entries, filter, query, version],
  )
  const capturedCount = entries.filter((entry) => captured.has(entry.id)).length

  async function toggleCaptured(entry) {
    if (progressState !== 'authenticated') {
      setMessage('Inicia sesión para guardar los Pokémon capturados.')
      window.dispatchEvent(new CustomEvent('pokeapp:open-auth'))
      return
    }
    const nextValue = !captured.has(entry.id)
    setCaptured((current) => toggleSet(current, entry.id, nextValue))
    setMessage('')
    try {
      await client.setCaptured(entry.id, nextValue)
    } catch (error) {
      setCaptured((current) => toggleSet(current, entry.id, !nextValue))
      setMessage(error.message)
    }
  }

  return (
    <div className="pokedex-page">
      <header className="page-header pokedex-header">
        <div><span>Sinnoh · BDSP</span><h1>Pokédex</h1><p>Marca los Pokémon que ya has capturado.</p></div>
        <div className="pokedex-progress" aria-label={`${capturedCount} de ${entries.length} capturados`}>
          <strong>{capturedCount}/{entries.length}</strong><span>capturados</span>
          <progress max={entries.length} value={capturedCount} />
        </div>
      </header>

      <section className="pokedex-toolbar" aria-label="Controles de la Pokédex">
        <div className="segmented-control">
          <button aria-pressed={dex === 'regional'} onClick={() => setDex('regional')} type="button">Sinnoh</button>
          <button aria-pressed={dex === 'national'} onClick={() => setDex('national')} type="button">Nacional</button>
        </div>
        <label>Edición
          <select value={version} onChange={(event) => { setVersion(event.target.value); writeStoredValue(VERSION_KEY, event.target.value) }}>
            <option value="brilliant-diamond">Diamante Brillante</option>
            <option value="shining-pearl">Perla Reluciente</option>
          </select>
        </label>
        <label className="pokedex-search">Buscar
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nombre o número" type="search" />
        </label>
        <label>Mostrar
          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option value="all">Todos</option><option value="captured">Capturados</option>
            <option value="missing">Pendientes</option><option value="exclusive">Exclusivos de mi edición</option>
          </select>
        </label>
      </section>

      {progressState === 'loading' && <p className="pokedex-notice">Cargando tu progreso…</p>}
      {progressState === 'anonymous' && <p className="pokedex-notice">Puedes consultar la Pokédex. Inicia sesión para guardar capturas.</p>}
      {progressState === 'error' && <p className="pokedex-notice error" role="alert">No hemos podido cargar tu progreso.</p>}
      {message && <p className="pokedex-notice error" role="alert">{message}</p>}

      {visibleEntries.length ? (
        <section className="pokedex-grid" aria-label={`Pokédex ${dex === 'regional' ? 'de Sinnoh' : 'Nacional'}`}>
          {visibleEntries.map((entry) => (
            <article className={`dex-entry ${captured.has(entry.id) ? 'is-captured' : ''}`} key={entry.id} style={typeBackground(entry.types)}>
              <button className="dex-entry-detail" onClick={() => setSelected(entry)} type="button">
                <span className="dex-number">#{String(dex === 'regional' ? entry.regionalNumber : entry.id).padStart(3, '0')}</span>
                <img alt="" loading="lazy" src={entry.sprite} width="72" height="72" />
                <span className="dex-name">{entry.name}</span>
                {entry.exclusiveTo && <span className="dex-exclusive">Exclusivo</span>}
              </button>
              <button
                aria-label={`${captured.has(entry.id) ? 'Desmarcar' : 'Marcar'} ${entry.name} como capturado`}
                aria-pressed={captured.has(entry.id)} className="capture-toggle"
                onClick={() => toggleCaptured(entry)} type="button"
              >{captured.has(entry.id) ? '✓ Capturado' : 'Capturar'}</button>
            </article>
          ))}
        </section>
      ) : <p className="pokedex-empty">No hay Pokémon que coincidan con estos filtros.</p>}

      {selected && <PokedexModal client={client} entry={selected} onClose={() => setSelected(null)} version={version} />}
    </div>
  )
}

function PokedexModal({ client, entry, onClose, version }) {
  const dialogRef = useRef(null)
  const [evolution, setEvolution] = useState({ entries: [], status: 'loading' })
  useEffect(() => {
    const previousFocus = document.activeElement
    dialogRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = getFocusableElements(dialogRef.current)
      if (!focusable.length) {
        event.preventDefault()
        dialogRef.current?.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    let active = true
    client.getEvolution(entry.slug)
      .then((chain) => active && setEvolution({ entries: flattenEvolutionChain(chain), status: 'success' }))
      .catch(() => active && setEvolution({ entries: [], status: 'error' }))
    return () => { active = false; window.removeEventListener('keydown', onKeyDown); previousFocus?.focus?.() }
  }, [client, entry.slug, onClose])

  const exclusiveLabel = entry.exclusiveTo === 'brilliant-diamond' ? 'Diamante Brillante' : 'Perla Reluciente'
  const unavailable = entry.exclusiveTo && entry.exclusiveTo !== version
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()} role="presentation">
      <section aria-labelledby="pokedex-modal-title" aria-modal="true" className="pokemon-modal pokedex-modal" ref={dialogRef} role="dialog" style={typeBackground(entry.types)} tabIndex="-1">
        <Suspense fallback={null}><BalatroBackground {...getBalatroColors(entry.types)} /></Suspense>
        {entry.exclusiveTo && <p className="version-banner">Exclusivo de Pokémon {exclusiveLabel}</p>}
        <div className="pokedex-modal-heading">
          <img alt={`Sprite de ${entry.name}`} src={entry.sprite} width="120" height="120" />
          <div><span>Pokédex Nacional #{String(entry.id).padStart(3, '0')}</span><h2 id="pokedex-modal-title">{entry.name}</h2></div>
        </div>
        <section><h3>Cómo conseguirlo</h3>
          {unavailable && <p className="exclusive-warning">Necesita intercambio con Pokémon {exclusiveLabel}.</p>}
          {entry.locations?.length ? <>
            {entry.methods?.length > 0 && <p>{entry.methods.join(' · ')}</p>}
            <ul className="location-links">{uniqueLocations(entry.locations).map((location) => <li key={location.name}>
              {location.url ? <a href={location.url} rel="noreferrer" target="_blank">{location.name}</a> : location.name}
            </li>)}</ul>
          </> : <p>{entry.acquisition}</p>}
          {entry.notes && <p className="muted">{entry.notes}</p>}
        </section>
        <section><h3>Línea evolutiva</h3>
          {evolution.status === 'loading' && <p className="muted">Cargando evoluciones…</p>}
          {evolution.status === 'error' && <p className="muted">No hemos podido cargar la evolución.</p>}
          {evolution.status === 'success' && <EvolutionSteps entries={evolution.entries} />}
        </section>
      </section>
    </div>
  )
}

function EvolutionSteps({ entries }) {
  return <div className="pokedex-evolution">{entries.map((item) => {
    const pokemon = BDSP_CATALOG.find((entry) => entry.slug === item.name)
    return <div className="evolution-step" key={`${item.from}-${item.name}`}>
      {item.condition && <span className="evolution-condition">{item.condition} →</span>}
      <img alt="" src={pokemon?.sprite} width="56" height="56" /><strong>{pokemon?.name ?? item.name}</strong>
    </div>
  })}</div>
}

function toggleSet(current, value, included) {
  const next = new Set(current)
  if (included) next.add(value); else next.delete(value)
  return next
}

const TYPE_COLORS = { bug: '#b8c96a', dark: '#88766d', dragon: '#8d7bd1', electric: '#f3d66b', fairy: '#e9a7c5', fighting: '#d78678', fire: '#ef9a68', flying: '#aabce0', ghost: '#968bb8', grass: '#91c987', ground: '#d6b57a', ice: '#9ed5d1', normal: '#c8c6bc', poison: '#b98ac2', psychic: '#e99aaa', rock: '#c6b276', steel: '#aebdca', water: '#83afe0' }

function typeBackground(types = []) {
  const first = TYPE_COLORS[types[0]] ?? '#eef2f6'
  const second = TYPE_COLORS[types[1]] ?? first
  const firstPastel = `color-mix(in srgb, ${first} 28%, var(--surface, white))`
  const secondPastel = `color-mix(in srgb, ${second} 28%, var(--surface, white))`
  return { '--dex-type-background': `linear-gradient(135deg, ${firstPastel} 0 50%, ${secondPastel} 50% 100%)` }
}

function getBalatroColors(types = []) {
  const first = BALATRO_TYPE_COLORS[types[0]] ?? '#91a2b4'
  const second = BALATRO_TYPE_COLORS[types[1]] ?? first
  const isMonotype = !types[1]
  return {
    color1: isMonotype ? adjustColor(first, -.2) : first,
    color2: second,
    color3: isMonotype ? adjustColor(first, .24) : mixWithWhite(mixColors(first, second), .06),
  }
}

const BALATRO_TYPE_COLORS = {
  bug: '#91ad16', dark: '#59443b', dragon: '#6738e8', electric: '#f2c400', fairy: '#e66aaa', fighting: '#b82f28',
  fire: '#ed5a21', flying: '#7897dc', ghost: '#6651a0', grass: '#45a83d', ground: '#c99032', ice: '#58c7c0',
  normal: '#969487', poison: '#93389f', psychic: '#e84e76', rock: '#a58b2d', steel: '#879bae', water: '#367edb',
}

function mixWithWhite(hex, amount) {
  const channels = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16))
  return `#${channels.map((channel) => Math.round(channel + (255 - channel) * amount).toString(16).padStart(2, '0')).join('')}`
}

function mixColors(first, second) {
  const channels = [1, 3, 5].map((start) => Math.round(
    (Number.parseInt(first.slice(start, start + 2), 16) + Number.parseInt(second.slice(start, start + 2), 16)) / 2,
  ))
  return `#${channels.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`
}

function adjustColor(hex, amount) {
  const channels = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16))
  return `#${channels.map((channel) => Math.round(channel + (amount < 0 ? channel : 255 - channel) * amount).toString(16).padStart(2, '0')).join('')}`
}

function uniqueLocations(locations) {
  return [...new Map(locations.map((location) => [location.name, location])).values()]
}

function getFocusableElements(container) {
  if (!container) return []
  return [...container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
}
