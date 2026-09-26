# PokéApp

Aplicación web React para explorar Pokémon, consultar tipos y evoluciones, guardar favoritos, construir equipos y calcular el orden de velocidad en combate con datos de [PokeAPI](https://pokeapi.co/).

## Requisitos

- Node.js 20 o posterior.
- npm 10 o posterior.

## Desarrollo

```bash
npm ci
npm run dev
```

Vite mostrará la dirección local de la aplicación. La navegación usa rutas hash, por lo que enlaces como `#/search` y `#/team` funcionan también en un hosting estático.

## Comprobaciones

```bash
npm test
npm run test:coverage
npm run lint
npm run build
```

La cobertura exige al menos un 60 % global de líneas y sentencias. Los informes HTML se generan en `coverage/`.

## Datos y funcionamiento offline

- PokeAPI es la fuente de datos externa.
- Las peticiones se limitan para evitar picos de concurrencia y se cachean durante la sesión.
- El service worker se registra únicamente en producción y conserva la interfaz y respuestas ya visitadas para uso offline.
- Favoritos, equipo y tema se guardan en `localStorage`; si el navegador lo bloquea, la aplicación continúa funcionando sin persistencia.

## Estructura principal

- `src/App.jsx`: composición de pantallas e interacción.
- `src/pokeApiClient.js`: acceso y normalización de PokeAPI.
- `src/pokemonTypes.js`: reglas generacionales de tipos.
- `src/pokemonExperience.js`: regiones, variantes, trivia y Pokémon diario.
- `src/speedRules.js`: reglas puras del calculador de velocidad.
- `src/storage.js`: persistencia local tolerante a fallos.
- `src/useHashNavigation.js`: navegación y sincronización con el navegador.
- `public/sw.js`: estrategia offline de producción.

## Actualizar tipos

```bash
npm run refresh:pokemon-types
```

Este comando regenera el snapshot local de tipos desde PokeAPI. Después deben ejecutarse tests, lint y build.

## Despliegue

`npm run build` genera `dist/`, listo para un hosting estático. Aún no se ha configurado una URL pública de producción.
