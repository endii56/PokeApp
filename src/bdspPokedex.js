import data from './data/bdspCatalog.json'

export const BDSP_CATALOG = data.catalog.map((entry) => ({
  ...entry,
  sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${entry.id}.png`,
}))

export function getDexEntries(dex) {
  return dex === 'regional'
    ? BDSP_CATALOG.filter((entry) => entry.regionalNumber).sort((a, b) => a.regionalNumber - b.regionalNumber)
    : BDSP_CATALOG
}

export function filterDexEntries(entries, { captured, filter, query, version }) {
  const normalizedQuery = query.trim().toLocaleLowerCase('es')
  return entries.filter((entry) => {
    if (filter === 'captured' && !captured.has(entry.id)) return false
    if (filter === 'missing' && captured.has(entry.id)) return false
    if (filter === 'exclusive' && entry.exclusiveTo !== version) return false
    return !normalizedQuery || entry.name.toLocaleLowerCase('es').includes(normalizedQuery) || String(entry.id) === normalizedQuery
  })
}

export function formatEvolutionCondition(detail = {}) {
  const conditions = []
  const trigger = detail.trigger?.name
  if (detail.min_level) conditions.push(`nivel ${detail.min_level}`)
  if (detail.item?.name) conditions.push(`usar ${translateItem(detail.item.name)}`)
  if (detail.held_item?.name) conditions.push(`con ${translateItem(detail.held_item.name)} equipada`)
  if (trigger === 'trade') conditions.push('mediante intercambio')
  if (detail.min_happiness) conditions.push('con amistad alta')
  if (detail.min_beauty) conditions.push('con belleza alta')
  if (detail.min_affection) conditions.push('con afecto alto')
  if (detail.known_move?.name) conditions.push(`conociendo ${humanize(detail.known_move.name)}`)
  if (detail.party_species?.name) conditions.push(`con ${humanize(detail.party_species.name)} en el equipo`)
  if (detail.party_type?.name) conditions.push(`con un Pokémon de tipo ${humanize(detail.party_type.name)} en el equipo`)
  if (detail.trade_species?.name) conditions.push(`a cambio de ${humanize(detail.trade_species.name)}`)
  if (detail.location?.name) conditions.push(`en ${humanize(detail.location.name)}`)
  if (detail.needs_overworld_rain) conditions.push('mientras llueve')
  if (detail.relative_physical_stats === 1) conditions.push('con Ataque mayor que Defensa')
  if (detail.relative_physical_stats === -1) conditions.push('con Ataque menor que Defensa')
  if (detail.relative_physical_stats === 0) conditions.push('con Ataque igual a Defensa')
  if (detail.time_of_day === 'night') conditions.push('de noche')
  if (detail.time_of_day === 'day') conditions.push('de día')
  if (detail.gender === 1) conditions.push('si es hembra')
  if (detail.gender === 2) conditions.push('si es macho')
  if (!conditions.length) return trigger ? humanize(trigger) : 'Evolución'
  const text = conditions.join(' ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function flattenEvolutionChain(chain) {
  const entries = []
  function visit(node, from = null) {
    const id = Number(node.species.url?.match(/\/(\d+)\/$/)?.[1] ?? 0)
    if (id > 493 || (from && !selectBdspDetail(node.evolution_details))) return
    entries.push({
      from,
      name: node.species.name,
      condition: from ? formatEvolutionCondition(selectBdspDetail(node.evolution_details)) : '',
    })
    node.evolves_to.forEach((child) => visit(child, node.species.name))
  }
  visit(chain)
  return entries
}

function selectBdspDetail(details = []) {
  return details.find((detail) => detail.version_group?.name === 'brilliant-diamond-shining-pearl')
    ?? details.find((detail) => detail.version_group?.name === 'diamond-pearl')
    ?? details.find((detail) => detail.version_group?.name === 'platinum')
    ?? details.find((detail) => detail.is_default)
    ?? details[0]
}

const ITEM_NAMES = {
  'razor-claw': 'Garra Afilada', 'razor-fang': 'Colmillo Agudo', 'reaper-cloth': 'Tela Terrible',
  'dubious-disc': 'Disco Extraño', 'electirizer': 'Electrizador', magmarizer: 'Magmatizador',
  'protector': 'Protector', 'oval-stone': 'Piedra Oval', 'shiny-stone': 'Piedra Día',
  'dusk-stone': 'Piedra Noche', 'dawn-stone': 'Piedra Alba', 'moon-stone': 'Piedra Lunar',
  'sun-stone': 'Piedra Solar', 'water-stone': 'Piedra Agua', 'fire-stone': 'Piedra Fuego',
  'thunder-stone': 'Piedra Trueno', 'leaf-stone': 'Piedra Hoja', 'kings-rock': 'Roca del Rey',
  'metal-coat': 'Revestimiento Metálico', 'deep-sea-tooth': 'Diente Marino', 'deep-sea-scale': 'Escama Marina',
  'up-grade': 'Mejora', 'dragon-scale': 'Escama Dragón',
}

function translateItem(name) {
  return ITEM_NAMES[name] ?? humanize(name)
}

function humanize(value) {
  return value.replaceAll('-', ' ').replace(/^./, (letter) => letter.toUpperCase())
}
