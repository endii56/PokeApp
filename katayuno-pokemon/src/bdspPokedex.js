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
  if (detail.min_level) return `Nivel ${detail.min_level}`
  if (detail.item?.name) return `Usar ${humanize(detail.item.name)}`
  if (detail.trigger?.name === 'trade') return detail.held_item ? `Intercambio con ${humanize(detail.held_item.name)}` : 'Intercambio'
  if (detail.min_happiness) return 'Amistad alta'
  if (detail.known_move?.name) return `Conoce ${humanize(detail.known_move.name)}`
  if (detail.location?.name) return `En ${humanize(detail.location.name)}`
  return detail.trigger?.name ? humanize(detail.trigger.name) : 'Evolución'
}

export function flattenEvolutionChain(chain) {
  const entries = []
  function visit(node, from = null) {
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
    ?? details.find((detail) => detail.is_default)
    ?? details[0]
}

function humanize(value) {
  return value.replaceAll('-', ' ').replace(/^./, (letter) => letter.toUpperCase())
}
