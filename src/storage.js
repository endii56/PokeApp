function getDefaultStorage() {
  return typeof window === 'undefined' ? null : window.localStorage
}

export function readStoredList(key, storage = getDefaultStorage()) {
  try {
    const value = JSON.parse(storage?.getItem(key) ?? 'null')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

export function readStoredValue(key, fallbackValue, storage = getDefaultStorage()) {
  try {
    return storage?.getItem(key) ?? fallbackValue
  } catch {
    return fallbackValue
  }
}

export function writeStoredValue(key, value, storage = getDefaultStorage()) {
  try {
    storage?.setItem(key, value)
    return Boolean(storage)
  } catch {
    return false
  }
}

export function writeStoredList(key, value, storage = getDefaultStorage()) {
  return writeStoredValue(key, JSON.stringify(value), storage)
}
