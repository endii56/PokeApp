# AGENTS.md

Guia de trabajo para agentes que desarrollen PokéApp en este workspace.

## Contexto Del Producto

PokéApp es una aplicacion web para fans de Pokemon creada para explorar, comparar y batallar con datos reales de PokeAPI.

Fuente principal de requisitos: `REQUISITOS.md`.

Stack actual del proyecto:

- App en `katayuno-pokemon/`
- React + Vite
- JavaScript actual, aunque requisitos sugieren React + TypeScript como opcion
- CSS plano actual
- Vitest + React Testing Library
- PokeAPI v2 como fuente externa
- Sin backend propio

## Principios De Producto

- La experiencia debe sentirse como una Pokedex real, cuidada y rapida.
- Priorizar reconocimiento visual: imagen oficial, nombre claro, numero canonico cuando aplique.
- Los usuarios principales son nostalgicos, curiosos casuales y usuarios estrategicos.
- Evitar pantallas vacias sin explicacion.
- Cualquier espera debe comunicar actividad.
- Cualquier fallo debe dar un mensaje amable, no tecnico y con opcion de reintento.
- El contenido y reglas Pokemon deben ser canonicos y verificables.

## Requisitos No Funcionales

Cumplir siempre que se toque funcionalidad visible:

- Primera carga objetivo menor de 3s en 4G.
- Lighthouse Performance deseado mayor de 80.
- Accesibilidad AA: contraste, teclado, `aria-labels`, foco visible.
- Sin errores en consola en flujo principal.
- Compatible con Chrome, Firefox y Safari en sus dos ultimas versiones.
- Responsive usable en 375px y 1440px.
- Tests en logica de negocio, objetivo minimo superior al 60%.

## Definition Of Done Local

Antes de dar por terminada una tarea:

- Implementacion visible en navegador o comprobable por tests.
- Estados de carga, vacio y error contemplados cuando hay datos remotos.
- Responsive revisado en movil y escritorio.
- Accesibilidad basica revisada: nombres accesibles, foco, botones reales.
- Ejecutar:
  - `npm.cmd test`
  - `npm.cmd run lint`
  - `npm.cmd run build`
- Si se modifica PokeAPI o datos de tipos, comprobar que no se rompen reglas generacionales.

El DoD global del documento tambien pide deploy publico y README con enlace. Si la tarea incluye release, actualizar README y preparar deploy.

## Estrategia De Desarrollo

- Usar TDD para logica de negocio y flujos importantes.
- Primero escribir o ampliar tests que expresen el comportamiento esperado.
- Mantener logica Pokemon en modulos puros testeables.
- Mantener componentes React enfocados en presentacion e interaccion.
- Evitar acoplar la UI directamente al formato bruto de PokeAPI.
- Normalizar datos en una capa intermedia.
- Preferir funciones puras para:
  - efectividad de tipos
  - filtrado
  - busqueda
  - favoritos/equipos
  - seleccion diaria
  - comparaciones

## PokeAPI

Base URL: `https://pokeapi.co/api/v2/`

Reglas:

- Cachear o limitar peticiones repetidas siempre que sea razonable.
- No depender del orden accidental de respuestas si se puede ordenar por id/canon.
- Manejar errores de red con mensajes amables.
- No mostrar errores tecnicos al usuario.
- Para datos complejos, crear adaptadores normalizadores con tests.
- Cuando un dato no exista, degradar con dignidad en vez de dejar huecos rotos.

Endpoints relevantes previstos:

- `/pokemon/{id|name}`
- `/pokemon-species/{id|name}`
- `/type/{id|name}`
- `/evolution-chain/{id}`
- `/generation/{id}`
- `/ability/{id|name}`
- `/move/{id|name}`

## Backlog Funcional Resumido

- F-01: Listado principal de Pokemon.
- F-02: Vista detalle de Pokemon.
- F-03: Busqueda por nombre.
- F-04: Filtro por tipo.
- F-05: Favoritos, maximo seis, persistentes localmente.
- F-06: Comparador de Pokemon.
- F-07: Cadena de evoluciones.
- F-08: Simulador de combate por turnos.
- F-09: Constructor de equipo, maximo seis, analisis de coberturas/debilidades.
- F-10: Modo oscuro/claro con persistencia.
- F-11: Historial de busquedas recientes, hasta cinco.
- F-12: Pagina de tipo con defensa, ataque y Pokemon del tipo.
- F-13: Modo offline/PWA.
- F-14: Animaciones y transiciones respetando `prefers-reduced-motion`.
- F-15: Compartir Pokemon/equipos.
- F-16: Internacionalizacion ES/EN.
- F-17: Trivia/Quiz Pokemon.
- F-18: Pokedex por regiones/generaciones, Kanto inicial, mapa y Pokemon del dia.

## Prioridad Recomendada Para MVP

Si el usuario no especifica prioridad, avanzar en este orden:

1. F-01 Listado principal.
2. F-02 Detalle.
3. F-03 Busqueda.
4. F-04 Filtro por tipo.
5. F-12 Pagina/calculadora de tipo, integrando lo ya construido.
6. F-05 Favoritos.
7. F-10 Tema claro/oscuro.
8. F-06 Comparador.
9. F-07 Evoluciones.
10. F-09 Equipo.
11. F-08 Combate.
12. F-13/F-14/F-15/F-16/F-17/F-18 segun necesidad.

## Reglas De UX

- No crear landing page si el usuario pide una app: la primera pantalla debe ser funcional.
- Priorizar interfaces de herramienta: densas pero legibles, sin marketing innecesario.
- Mostrar datos visuales reales: sprites oficiales, artwork o assets coherentes.
- En movil, evitar controles minimos dificiles de pulsar.
- No depender solo del color para comunicar comparaciones o estados.
- Mantener textos cortos y en tono amable.
- Evitar instrucciones largas dentro de la UI.

## Reglas Pokemon Importantes

- Equipo y favoritos tienen maximo canonico de seis cuando el requisito lo indique.
- La efectividad defensiva de doble tipo se multiplica.
- La cobertura ofensiva de dos tipos no se multiplica entre si; se evalua cada tipo atacante por separado y se muestra la mejor cobertura frente a cada objetivo.
- Las tablas de ataque no necesitan columnas `x4` ni `x0.25` para seleccion de tipos ofensivos simples.
- Las reglas de tipos cambian por generacion:
  - Gen I sin Siniestro, Acero ni Hada.
  - Gen II-V con Siniestro y Acero, sin Hada; Acero resiste Fantasma y Siniestro.
  - Gen VI+ con Hada; Acero ya no resiste Fantasma ni Siniestro.

## Testing

Usar Vitest y React Testing Library.

Patrones:

- Testear adaptadores de PokeAPI con fixtures.
- Testear reglas Pokemon como funciones puras.
- Testear interacciones de usuario con `user-event`.
- Preferir queries accesibles (`getByRole`, `getByLabelText`) sobre selectores internos.
- Usar `data-testid` solo para tablas o zonas donde el texto se repite mucho.

Comandos:

- `npm.cmd test`
- `npm.cmd run lint`
- `npm.cmd run build`
- `npm.cmd run refresh:pokemon-types` si se quiere regenerar snapshot local de tipos desde PokeAPI.

## Estado Actual Importante

Ya existe una calculadora/pagina basica de tipos:

- Seleccion de hasta dos tipos.
- Selector de reglas generacionales.
- Tabla defensiva con `x4`, `x2`, `x1`, `x0.5`, `x0.25`, `x0`.
- Tabla ofensiva con `x2`, `x1`, `x0.5`, `x0`.
- Refresco runtime desde PokeAPI.
- Script para refrescar `src/pokemonTypes.js`.
- Sprites oficiales de tipos desde PokeAPI.

Antes de introducir F-12 completa, revisar si esta pantalla debe convertirse en ruta `/types/:type` o integrarse dentro de una navegacion mas amplia.

## Dudas Abiertas A Resolver Por Feature

No bloquear tareas generales por estas dudas; resolverlas cuando impacten directamente:

- Tamano de pagina/bloque del listado principal.
- Semantica de multi-filtro por tipos: todos vs cualquiera.
- Rutas finales de la aplicacion y estrategia de routing.
- Si migrar de JavaScript a TypeScript y en que momento.
- Estrategia de cache local para PokeAPI.
- Criterio exacto del Pokemon del dia.
- Nivel de interactividad del mapa de Kanto.
- Estrategia de deploy publico.
- Sistema de i18n: libreria dedicada o solucion ligera propia.

## Cuando El Usuario Pida Desarrollar

1. Leer `REQUISITOS.md` para la feature concreta si no esta claro el alcance.
2. Revisar archivos existentes antes de proponer arquitectura.
3. Escribir o actualizar tests primero.
4. Implementar de forma incremental.
5. Ejecutar test/lint/build.
6. Resumir cambios, verificaciones y cualquier deuda o decision pendiente.
