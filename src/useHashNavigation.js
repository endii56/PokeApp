import { useCallback, useEffect, useState } from 'react'

function readHashPath() {
  const hash = window.location.hash.replace(/^#/, '')
  return hash.startsWith('/') ? hash : '/'
}

export function useHashNavigation(initialPath) {
  const [path, setPath] = useState(() => initialPath ?? readHashPath())

  useEffect(() => {
    if (initialPath !== undefined) return undefined

    const syncPath = () => setPath(readHashPath())
    window.addEventListener('hashchange', syncPath)
    window.addEventListener('popstate', syncPath)

    return () => {
      window.removeEventListener('hashchange', syncPath)
      window.removeEventListener('popstate', syncPath)
    }
  }, [initialPath])

  const navigate = useCallback((nextPath, { replace = false } = {}) => {
    const nextUrl = `#${nextPath}`
    if (replace) window.history.replaceState(null, '', nextUrl)
    else window.history.pushState(null, '', nextUrl)
    setPath(nextPath)
  }, [])

  return { navigate, path }
}
