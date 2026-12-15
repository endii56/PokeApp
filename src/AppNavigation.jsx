import { lazy, Suspense } from 'react'

const NAV_ITEMS = [
  { labels: { en: 'Home', es: 'Inicio' }, path: '/', sections: { en: 'Daily', es: 'Diario' } },
  { labels: { en: 'Pokedex', es: 'Pokédex' }, path: '/pokedex', sections: { en: 'BDSP', es: 'BDSP' } },
  { labels: { en: 'Search', es: 'Buscar' }, path: '/search', sections: { en: 'All regions', es: 'Todas las regiones' } },
  { labels: { en: 'Favorites', es: 'Favoritos' }, path: '/favorites', sections: { en: 'Collection', es: 'Mi colección' } },
  { labels: { en: 'Team', es: 'Equipo' }, path: '/team', sections: { en: 'Collection', es: 'Mi colección' } },
  { labels: { en: 'Speeds', es: 'Velocidades' }, path: '/speeds', sections: { en: 'Battle order', es: 'Orden de turno' } },
]

const BalatroBackground = lazy(() => import('./BalatroBackground'))

export default function AppLayout({ actions: Actions, children, language, navigate, path }) {
  return (
    <main className="app-shell">
      <Suspense fallback={null}>
        <BalatroBackground color1="#1676c4" color2="#dd4b9a" color3="#704fc4" />
      </Suspense>
      <div className="browser-shell" aria-label="PokeApp">
        <AppNav actions={Actions ? <Actions /> : null} language={language} navigate={navigate} path={path} />
        <div className="app-body">{children}</div>
      </div>
    </main>
  )
}

function AppNav({ actions, language, navigate, path }) {
  return (
    <nav className="app-nav" aria-label="Navegación principal">
      <a
        className="brand-mark"
        href="#/"
        onClick={(event) => {
          event.preventDefault()
          navigate('/')
        }}
      >
        <span className="brand-ball" aria-hidden="true" />
        PokeApp
      </a>
      <div className="nav-links">
        {NAV_ITEMS.map((item) => (
          <a
            aria-current={isActiveNavPath(path, item.path) ? 'page' : undefined}
            href={`#${item.path}`}
            key={item.path}
            onClick={(event) => {
              event.preventDefault()
              navigate(item.path)
            }}
          >
            <span>{item.labels[language] ?? item.labels.es}</span>
            <small>{item.sections[language] ?? item.sections.es}</small>
          </a>
        ))}
      </div>
      <div className="nav-meta">{actions}</div>
    </nav>
  )
}

function isActiveNavPath(currentPath, navPath) {
  if (navPath === '/') {
    return currentPath === '/' || currentPath.startsWith('/pokemon/') || currentPath.startsWith('/type/')
  }
  return currentPath === navPath
}
