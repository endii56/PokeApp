export function createLoginThrottle({ maxAttempts = 5, windowMs = 15 * 60_000 } = {}) {
  const attempts = new Map()

  return {
    clear(key) {
      attempts.delete(key)
    },
    consume(key, now = Date.now()) {
      const normalizedKey = key.trim().toLowerCase()
      const current = attempts.get(normalizedKey)
      if (!current || current.resetAt <= now) {
        attempts.set(normalizedKey, { count: 1, resetAt: now + windowMs })
        return true
      }
      if (current.count >= maxAttempts) return false
      current.count += 1
      return true
    },
  }
}
