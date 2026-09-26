# PokéApp

Aplicación web React para explorar Pokémon, consultar tipos y evoluciones, guardar favoritos, construir equipos y calcular el orden de velocidad en combate con datos de [PokeAPI](https://pokeapi.co/).

## Requisitos

- Node.js 20 o posterior.
- npm 10 o posterior.

## Desarrollo

```bash
npm ci
npm run db:up
npm run dev:server
```

En otra terminal:

```bash
npm run dev
```

Vite mostrará la dirección local de la aplicación. La navegación usa rutas hash, por lo que enlaces como `#/pokedex`, `#/search` y `#/team` funcionan también en un hosting estático.

La sección `#/pokedex` incluye las Pokédex de Sinnoh y Nacional de Diamante Brillante/Perla Reluciente. El catálogo es un snapshot estático para no consumir recursos de PostgreSQL ni realizar cientos de peticiones en producción; solo el progreso de usuarios autenticados se guarda en la base de datos. Puede regenerarse con `npm.cmd run refresh:bdsp-catalog`.

Antes del primer arranque, copia `.env.example` como `.env` y sustituye todos los marcadores por secretos aleatorios. `.env` está ignorado por Git. PostgreSQL se publica solo en `127.0.0.1:5433` y conserva sus datos en un volumen Docker independiente.

La API crea las migraciones necesarias durante el arranque. Para detener los servicios locales:

```bash
npm run db:down
```

## Cuentas y sesiones

- Crear cuenta requiere nombre, correo y una contraseña de al menos 12 caracteres.
- Las contraseñas se almacenan con Argon2id; nunca se guardan ni se registran en texto plano.
- La sesión utiliza un identificador aleatorio en una cookie `HttpOnly`, `SameSite=Lax` y `Secure` en producción.
- PostgreSQL conserva únicamente un HMAC del identificador de sesión.
- Los endpoints privados envían `Cache-Control: no-store` y el service worker nunca los cachea.
- La aplicación completa continúa disponible sin iniciar sesión.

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
- `src/AuthControls.jsx`: registro, inicio y cierre de sesión opcionales.
- `server/`: API, seguridad, migraciones y acceso a PostgreSQL.
- `compose.yaml`: PostgreSQL 17 local aislado.
- `public/sw.js`: estrategia offline de producción.

## Actualizar tipos

```bash
npm run refresh:pokemon-types
```

Este comando regenera el snapshot local de tipos desde PokeAPI. Después deben ejecutarse tests, lint y build.

## Despliegue

`npm run build` genera `dist/`. En producción, `npm start` levanta la API y sirve también esa carpeta desde el mismo origen. Deben configurarse `DATABASE_URL`, `SESSION_SECRET`, `APP_ORIGIN` y `NODE_ENV=production`; el servidor usa automáticamente `PORT` cuando la plataforma lo proporciona. PostgreSQL no debe exponerse públicamente. El healthcheck está disponible en `/health`.
