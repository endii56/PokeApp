import { JSDOM } from 'jsdom'
import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourceUrl = 'https://altissimo1.github.io/Main-Series/BDSP/locations.html'
const [pokedex, locationHtml] = await Promise.all([
  getJson('https://pokeapi.co/api/v2/pokedex/original-sinnoh'),
  fetch(sourceUrl).then(requireOk).then((response) => response.text()),
])

const regionalNumbers = new Map(pokedex.pokemon_entries.map((entry) => [speciesId(entry.pokemon_species.url), entry.entry_number]))
const locations = readLocations(locationHtml)
const ids = Array.from({ length: 493 }, (_, index) => index + 1)
const [species, pokemon] = await Promise.all([
  mapConcurrent(ids, 16, (id) => getJson(`https://pokeapi.co/api/v2/pokemon-species/${id}`)),
  mapConcurrent(ids, 16, (id) => getJson(`https://pokeapi.co/api/v2/pokemon/${id}`)),
])
const placeNames = [...new Set([...locations.values()].flatMap((entry) => entry.places))]
const translatedPlaces = new Map(await mapConcurrent(placeNames, 6, async (name) => [name, await resolveWikiDexPlace(name)]))

const catalog = species.map((entry) => {
  const englishName = entry.names.find((name) => name.language.name === 'en')?.name ?? entry.name
  const source = locations.get(normalizeName(englishName)) ?? {}
  return {
    id: entry.id,
    name: entry.names.find((name) => name.language.name === 'es')?.name ?? englishName,
    slug: entry.name,
    regionalNumber: regionalNumbers.get(entry.id) ?? null,
    exclusiveTo: source.exclusiveTo ?? null,
    acquisition: translatePlaces(translateAcquisition(source.acquisition), translatedPlaces) || fallbackAcquisition(entry),
    locations: (source.places ?? []).map((name) => translatedPlaces.get(name)).filter(Boolean),
    methods: (source.methods ?? []).map(translateAcquisition),
    notes: translateAcquisition(source.notes),
    types: pokemon[entry.id - 1].types.map((type) => type.type.name),
  }
})

await writeFile(
  path.join(root, 'src', 'data', 'bdspCatalog.json'),
  `${JSON.stringify({ catalog, generatedAt: new Date().toISOString(), source: sourceUrl }, null, 2)}\n`,
)
console.log(`Generated ${catalog.length} National and ${catalog.filter((entry) => entry.regionalNumber).length} regional entries.`)

function readLocations(html) {
  const document = new JSDOM(html).window.document
  const result = new Map()
  for (const row of document.querySelectorAll('table tr')) {
    if (row.cells.length < 6) continue
    const name = row.cells[1].textContent.trim()
    if (!name || name === 'Pokémon') continue
    const bdAvailable = [...row.cells[2].classList].some((name) => name.startsWith('brilliantdiamond-'))
    const spAvailable = [...row.cells[3].classList].some((name) => name.startsWith('shiningpearl-'))
    const bdExclusive = bdAvailable && !spAvailable
    const spExclusive = spAvailable && !bdAvailable
    const key = normalizeName(name.replace(/ \((West|East|Plant|Sandy|Trash).*\)$/i, ''))
    const value = {
      acquisition: clean(row.cells[4].textContent),
      exclusiveTo: bdExclusive ? 'brilliant-diamond' : spExclusive ? 'shining-pearl' : null,
      notes: clean(row.cells[5].textContent),
      places: [...row.cells[4].querySelectorAll('a')].map((link) => {
        const label = clean(link.textContent)
        return /^\d+$/.test(label) ? `Route ${label}` : label
      }),
      methods: [...row.cells[4].querySelectorAll('strong')].map((element) => clean(element.textContent)),
    }
    const current = result.get(key)
    if (!current || value.acquisition.length > current.acquisition.length) result.set(key, value)
  }
  return result
}

async function resolveWikiDexPlace(name) {
  if (/^Route \d+$/.test(name)) return wikiDexPlace(name.replace('Route', 'Ruta'))
  if (knownPlaces()[name]) return wikiDexPlace(knownPlaces()[name])
  try {
    const query = new URLSearchParams({ action: 'query', format: 'json', list: 'search', srlimit: '3', srsearch: name })
    const result = await getJson(`https://www.wikidex.net/api.php?${query}`)
    const match = result.query.search.find((item) => item.ns === 0 && !item.title.startsWith('Lista de'))
    if (!match) return { name: translatePlaceFallback(name), url: null }
    return { name: match.title, url: `https://www.wikidex.net/wiki/${encodeURIComponent(match.title.replaceAll(' ', '_'))}` }
  } catch {
    return { name: translatePlaceFallback(name), url: null }
  }
}

function wikiDexPlace(name) {
  return { name, url: `https://www.wikidex.net/wiki/${encodeURIComponent(name.replaceAll(' ', '_'))}` }
}

function knownPlaces() {
  return {
  'Canalave City': 'Ciudad Canal', 'Celestic Town': 'Pueblo Caelestis', 'Eterna City': 'Ciudad Vetusta',
  'Eterna Condominiums': 'Edificio Vetusta', 'Eterna Forest': 'Bosque Vetusto', 'Floaroma Meadow': 'Prado Aromaflor',
  'Fuego Ironworks': 'Forja Fuego', 'Glacial Cavern': 'Caverna Glacial', 'Hallowed Tower': 'Torre Sagrada',
  'Hearthome City': 'Ciudad Corazón', 'Icy Cave': 'Cueva Helada', 'Lake Verity': 'Lago Veraz',
  'Maniac Tunnel': 'Túnel Ruinamaníaco', 'Old Chateau': 'Vieja Mansión', 'Oreburgh City': 'Ciudad Pirita',
  'Oreburgh Museum': 'Museo Minero de Ciudad Pirita', 'Pastoria City': 'Ciudad Pradera', 'Pokémon League': 'Liga Pokémon de Sinnoh',
  'Ramanas Park': 'Parque Hansa', 'Resort Area': 'Zona Descanso', 'Sendoff Spring': 'Fuente Despedida',
  'Snowpoint Temple': 'Templo Puntaneva', 'Solaceon Ruins': 'Ruinas Sosiego', 'Spear Pillar': 'Columna Lanza',
  'Stark Mountain': 'Montaña Dura', 'Sunyshore City': 'Ciudad Marina', 'Turnback Cave': 'Cueva Retorno',
  'Valley Windworks': 'Valle Eólico', 'Valor Lakefront': 'Orilla Valor', 'Victory Road': 'Calle Victoria de Sinnoh',
  'Whiteout Cave': 'Cueva Ventisca',
  }
}

function translatePlaces(text, translations) {
  return [...translations.entries()].sort(([a], [b]) => b.length - a.length)
    .reduce((result, [english, place]) => result.replaceAll(english, place.name), text)
}

function translatePlaceFallback(name) {
  return name.replace(/^Route (\d+)$/, 'Ruta $1')
}

function fallbackAcquisition(speciesEntry) {
  const previous = speciesEntry.evolves_from_species?.name
  return previous ? `Evoluciona de ${title(previous)}.` : 'Consulta los métodos especiales de obtención de BDSP.'
}

function translateAcquisition(value = '') {
  return value
    .replaceAll('Grand Underground', 'Gran Subsuelo')
    .replaceAll('Evolve ', 'Evoluciona de ')
    .replaceAll('Walking', 'Hierba alta')
    .replaceAll('Surfing', 'Surf')
    .replaceAll('Fishing', 'Pesca')
    .replaceAll('Gift', 'Regalo')
    .replaceAll('Static', 'Encuentro fijo')
    .replaceAll('Breed ', 'Cría de ')
    .trim()
}

function normalizeName(value) {
  return value.toLowerCase().replace(/[.'’:\-♀♂]/g, '').replace(/\s+/g, '')
}

function clean(value) {
  return value.replace(/\s+/g, ' ').trim()
}

function title(value) {
  return value.charAt(0).toUpperCase() + value.slice(1).replaceAll('-', ' ')
}

function speciesId(url) {
  return Number(url.match(/\/(\d+)\/$/)[1])
}

async function getJson(url) {
  return fetch(url, { headers: { 'User-Agent': 'PokeApp/1.0 (BDSP catalog generator)' } }).then(requireOk).then((response) => response.json())
}

function requireOk(response) {
  if (!response.ok) throw new Error(`Request failed: ${response.status} ${response.url}`)
  return response
}

async function mapConcurrent(values, concurrency, mapper) {
  const results = new Array(values.length)
  let cursor = 0
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (cursor < values.length) {
      const index = cursor++
      results[index] = await mapper(values[index])
    }
  }))
  return results
}
