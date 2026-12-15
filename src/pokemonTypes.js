export const MULTIPLIERS = [4, 2, 1, 0.5, 0.25, 0]
export const ATTACK_MULTIPLIERS = [2, 1, 0.5, 0]

export const POKEMON_TYPES = withTypeIcons([
  {
    id: 'normal',
    pokeApiId: 1,
    name: 'Normal',
    shortName: 'NO',
    color: '#a8a77a',
    introducedIn: 1
  },
  {
    id: 'fire',
    pokeApiId: 10,
    name: 'Fuego',
    shortName: 'FU',
    color: '#ee8130',
    introducedIn: 1
  },
  {
    id: 'water',
    pokeApiId: 11,
    name: 'Agua',
    shortName: 'AG',
    color: '#6390f0',
    introducedIn: 1
  },
  {
    id: 'electric',
    pokeApiId: 13,
    name: 'Eléctrico',
    shortName: 'EL',
    color: '#f7d02c',
    introducedIn: 1
  },
  {
    id: 'grass',
    pokeApiId: 12,
    name: 'Planta',
    shortName: 'PL',
    color: '#7ac74c',
    introducedIn: 1
  },
  {
    id: 'ice',
    pokeApiId: 15,
    name: 'Hielo',
    shortName: 'HI',
    color: '#96d9d6',
    introducedIn: 1
  },
  {
    id: 'fighting',
    pokeApiId: 2,
    name: 'Lucha',
    shortName: 'LU',
    color: '#c22e28',
    introducedIn: 1
  },
  {
    id: 'poison',
    pokeApiId: 4,
    name: 'Veneno',
    shortName: 'VE',
    color: '#a33ea1',
    introducedIn: 1
  },
  {
    id: 'ground',
    pokeApiId: 5,
    name: 'Tierra',
    shortName: 'TI',
    color: '#e2bf65',
    introducedIn: 1
  },
  {
    id: 'flying',
    pokeApiId: 3,
    name: 'Volador',
    shortName: 'VO',
    color: '#a98ff3',
    introducedIn: 1
  },
  {
    id: 'psychic',
    pokeApiId: 14,
    name: 'Psíquico',
    shortName: 'PS',
    color: '#f95587',
    introducedIn: 1
  },
  {
    id: 'bug',
    pokeApiId: 7,
    name: 'Bicho',
    shortName: 'BI',
    color: '#a6b91a',
    introducedIn: 1
  },
  {
    id: 'rock',
    pokeApiId: 6,
    name: 'Roca',
    shortName: 'RO',
    color: '#b6a136',
    introducedIn: 1
  },
  {
    id: 'ghost',
    pokeApiId: 8,
    name: 'Fantasma',
    shortName: 'FA',
    color: '#735797',
    introducedIn: 1
  },
  {
    id: 'dragon',
    pokeApiId: 16,
    name: 'Dragón',
    shortName: 'DR',
    color: '#6f35fc',
    introducedIn: 1
  },
  {
    id: 'dark',
    pokeApiId: 17,
    name: 'Siniestro',
    shortName: 'SI',
    color: '#705746',
    introducedIn: 2
  },
  {
    id: 'steel',
    pokeApiId: 9,
    name: 'Acero',
    shortName: 'AC',
    color: '#b7b7ce',
    introducedIn: 2
  },
  {
    id: 'fairy',
    pokeApiId: 18,
    name: 'Hada',
    shortName: 'HA',
    color: '#d685ad',
    introducedIn: 6
  }
])

const typeOrder = POKEMON_TYPES.map((type) => type.id)

export const GENERATION_RULESETS = [
  { id: 'gen-1', name: 'Gen I', maxTypeGeneration: 1 },
  { id: 'gen-2-to-5', name: 'Gen II-V', maxTypeGeneration: 2 },
  { id: 'gen-6-plus', name: 'Gen VI+', maxTypeGeneration: 6 },
]

const modernDefenseChart = {
  normal: {
    ghost: 0,
    fighting: 2
  },
  fire: {
    bug: 0.5,
    steel: 0.5,
    fire: 0.5,
    grass: 0.5,
    ice: 0.5,
    fairy: 0.5,
    ground: 2,
    rock: 2,
    water: 2
  },
  water: {
    steel: 0.5,
    fire: 0.5,
    water: 0.5,
    ice: 0.5,
    grass: 2,
    electric: 2
  },
  electric: {
    flying: 0.5,
    steel: 0.5,
    electric: 0.5,
    ground: 2
  },
  grass: {
    ground: 0.5,
    water: 0.5,
    grass: 0.5,
    electric: 0.5,
    flying: 2,
    poison: 2,
    bug: 2,
    fire: 2,
    ice: 2
  },
  ice: {
    ice: 0.5,
    fighting: 2,
    rock: 2,
    steel: 2,
    fire: 2
  },
  fighting: {
    rock: 0.5,
    bug: 0.5,
    dark: 0.5,
    flying: 2,
    psychic: 2,
    fairy: 2
  },
  poison: {
    fighting: 0.5,
    poison: 0.5,
    bug: 0.5,
    grass: 0.5,
    fairy: 0.5,
    ground: 2,
    psychic: 2
  },
  ground: {
    electric: 0,
    poison: 0.5,
    rock: 0.5,
    water: 2,
    grass: 2,
    ice: 2
  },
  flying: {
    ground: 0,
    fighting: 0.5,
    bug: 0.5,
    grass: 0.5,
    rock: 2,
    electric: 2,
    ice: 2
  },
  psychic: {
    fighting: 0.5,
    psychic: 0.5,
    bug: 2,
    ghost: 2,
    dark: 2
  },
  bug: {
    fighting: 0.5,
    ground: 0.5,
    grass: 0.5,
    flying: 2,
    rock: 2,
    fire: 2
  },
  rock: {
    normal: 0.5,
    flying: 0.5,
    poison: 0.5,
    fire: 0.5,
    fighting: 2,
    ground: 2,
    steel: 2,
    water: 2,
    grass: 2
  },
  ghost: {
    normal: 0,
    fighting: 0,
    poison: 0.5,
    bug: 0.5,
    ghost: 2,
    dark: 2
  },
  dragon: {
    fire: 0.5,
    water: 0.5,
    grass: 0.5,
    electric: 0.5,
    ice: 2,
    dragon: 2,
    fairy: 2
  },
  dark: {
    psychic: 0,
    ghost: 0.5,
    dark: 0.5,
    fighting: 2,
    bug: 2,
    fairy: 2
  },
  steel: {
    poison: 0,
    normal: 0.5,
    flying: 0.5,
    rock: 0.5,
    bug: 0.5,
    steel: 0.5,
    grass: 0.5,
    psychic: 0.5,
    ice: 0.5,
    dragon: 0.5,
    fairy: 0.5,
    fighting: 2,
    ground: 2,
    fire: 2
  },
  fairy: {
    dragon: 0,
    fighting: 0.5,
    bug: 0.5,
    dark: 0.5,
    poison: 2,
    steel: 2
  }
}

const chartOverrides = {
  'gen-1': {
    fire: { ice: 1 },
    psychic: { ghost: 0 },
    bug: { poison: 2 },
    poison: { bug: 2 },
  },
  'gen-2-to-5': {
    steel: { ghost: 0.5, dark: 0.5 },
  },
}

export function getTypeById(typeId, types = POKEMON_TYPES) {
  return types.find((type) => type.id === typeId)
}

export function getRulesetById(rulesetId) {
  return GENERATION_RULESETS.find((ruleset) => ruleset.id === rulesetId) ?? GENERATION_RULESETS.at(-1)
}

export function getTypesForGeneration(rulesetId, types = POKEMON_TYPES) {
  const ruleset = getRulesetById(rulesetId)

  return types.filter((type) => type.introducedIn <= ruleset.maxTypeGeneration)
}

export function calculateDefensiveEffectiveness(
  selectedTypeIds,
  rulesetId = 'gen-6-plus',
  typeData = {},
) {
  const availableTypes = getTypesForGeneration(rulesetId, typeData.types)
  const availableTypeIds = new Set(availableTypes.map((type) => type.id))
  const selectedTypes = selectedTypeIds
    .filter((typeId) => availableTypeIds.has(typeId))
    .slice(0, 2)
  const defenseChart = buildDefenseChart(rulesetId, typeData.modernDefenseChart)

  return availableTypes.map((type) => type.id).reduce(
    (groups, attackingType) => {
      const multiplier = selectedTypes.reduce((total, defendingType) => {
        return total * (defenseChart[defendingType]?.[attackingType] ?? 1)
      }, 1)

      groups[multiplier].push(attackingType)
      return groups
    },
    Object.fromEntries(MULTIPLIERS.map((multiplier) => [multiplier, []])),
  )
}

export function calculateOffensiveEffectiveness(
  selectedTypeIds,
  rulesetId = 'gen-6-plus',
  typeData = {},
) {
  const availableTypes = getTypesForGeneration(rulesetId, typeData.types)
  const availableTypeIds = new Set(availableTypes.map((type) => type.id))
  const selectedTypes = selectedTypeIds
    .filter((typeId) => availableTypeIds.has(typeId))
    .slice(0, 2)
  const defenseChart = buildDefenseChart(rulesetId, typeData.modernDefenseChart)

  return availableTypes.map((type) => type.id).reduce(
    (groups, defendingType) => {
      const multiplier =
        selectedTypes.length === 0
          ? 1
          : Math.max(
              ...selectedTypes.map(
                (attackingType) => defenseChart[defendingType]?.[attackingType] ?? 1,
              ),
            )

      groups[multiplier].push(defendingType)
      return groups
    },
    Object.fromEntries(MULTIPLIERS.map((multiplier) => [multiplier, []])),
  )
}

function buildDefenseChart(rulesetId, baseChart = modernDefenseChart) {
  const overrides = chartOverrides[rulesetId] ?? {}

  return Object.fromEntries(
    typeOrder.map((defendingType) => [
      defendingType,
      {
        ...baseChart[defendingType],
        ...overrides[defendingType],
      },
    ]),
  )
}

function withTypeIcons(types) {
  return types.map((type) => ({
    ...type,
    nameIcon: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/${type.pokeApiId}.png`,
    symbolIcon: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/small/${type.pokeApiId}.png`,
  }))
}
