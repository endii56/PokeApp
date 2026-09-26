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
const species = await mapConcurrent(ids, 16, (id) => getJson(`https://pokeapi.co/api/v2/pokemon-species/${id}`))

const catalog = species.map((entry) => {
  const englishName = entry.names.find((name) => name.language.name === 'en')?.name ?? entry.name
  const source = locations.get(normalizeName(englishName)) ?? {}
  return {
    id: entry.id,
    name: entry.names.find((name) => name.language.name === 'es')?.name ?? englishName,
    slug: entry.name,
    regionalNumber: regionalNumbers.get(entry.id) ?? null,
    exclusiveTo: source.exclusiveTo ?? null,
    acquisition: translateAcquisition(source.acquisition) || fallbackAcquisition(entry),
    notes: translateAcquisition(source.notes),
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
    }
    const current = result.get(key)
    if (!current || value.acquisition.length > current.acquisition.length) result.set(key, value)
  }
  return result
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
  return fetch(url).then(requireOk).then((response) => response.json())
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
