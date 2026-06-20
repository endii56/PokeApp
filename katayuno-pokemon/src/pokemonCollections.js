export const MAX_COLLECTION_SIZE = 6

export function toggleLimitedItem(currentItems, item, maxSize = MAX_COLLECTION_SIZE) {
  if (currentItems.includes(item)) {
    return currentItems.filter((currentItem) => currentItem !== item)
  }

  if (currentItems.length >= maxSize) {
    return currentItems
  }

  return [...currentItems, item]
}

export function addLimitedItem(currentItems, item, maxSize = MAX_COLLECTION_SIZE) {
  if (currentItems.includes(item)) return currentItems
  if (currentItems.length >= maxSize) return currentItems

  return [...currentItems, item]
}

export function removeItem(currentItems, item) {
  return currentItems.filter((currentItem) => currentItem !== item)
}

export function buildTeamTypeSummary(teamPokemon) {
  const uniqueTypes = [...new Set(teamPokemon.flatMap((pokemon) => pokemon.types))]

  return {
    count: teamPokemon.length,
    isFull: teamPokemon.length >= MAX_COLLECTION_SIZE,
    uniqueTypes,
  }
}
