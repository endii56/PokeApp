import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { POKEMON_TYPES } from '../src/pokemonTypes.js'
import { buildTypeDataFromPokeApi } from '../src/pokeApiTypes.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const pokemonTypesPath = resolve(__dirname, '../src/pokemonTypes.js')

const apiTypes = await Promise.all(
  POKEMON_TYPES.map(async (type) => {
    const response = await fetch(`https://pokeapi.co/api/v2/type/${type.id}`)

    if (!response.ok) {
      throw new Error(`PokeAPI returned ${response.status} for ${type.id}`)
    }

    return response.json()
  }),
)

const refreshedData = buildTypeDataFromPokeApi(apiTypes)
const refreshedTypes = refreshedData.types.map((type) => ({
  id: type.id,
  pokeApiId: type.pokeApiId,
  name: type.name,
  shortName: type.shortName,
  color: type.color,
  introducedIn: type.introducedIn,
}))

const source = await readFile(pokemonTypesPath, 'utf8')
const nextSource = source
  .replace(
    /export const POKEMON_TYPES = withTypeIcons\(\[[\s\S]*?\]\)/,
    `export const POKEMON_TYPES = withTypeIcons(${formatObject(refreshedTypes)})`,
  )
  .replace(
    /const modernDefenseChart = \{[\s\S]*?\n\}/,
    `const modernDefenseChart = ${formatObject(refreshedData.modernDefenseChart)}`,
  )

if (source === nextSource) {
  console.log('pokemonTypes.js is already up to date.')
} else {
  await writeFile(pokemonTypesPath, nextSource)
  console.log('pokemonTypes.js refreshed from PokeAPI.')
}

function formatObject(value) {
  return JSON.stringify(value, null, 2)
    .replace(/"([A-Za-z_$][\w$]*)":/g, '$1:')
    .replace(/"/g, "'")
}
