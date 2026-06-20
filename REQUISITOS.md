# PokéApp — Documento de Requisitos

> Versión 1.0 — Producto solicitado por el cliente "PokéVentures S.L."
> Este documento recoge todos los requisitos funcionales, no funcionales, restricciones técnicas y backlog de producto para el desarrollo de la plataforma PokéApp.

---

## Contexto del producto

PokéVentures S.L. quiere lanzar una aplicación web para fans de Pokémon que permita explorar, comparar y batallar con Pokémon usando datos reales de la PokéAPI (https://pokeapi.co). El producto debe ser moderno, rápido y desplegable en la nube.

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional, pero el backlog incluye todo lo que se ha recogido en discovery con usuarios.

---

## Stack técnico sugerido

- Frontend: React + TypeScript (o Next.js si se prefiere SSR)
- Estilos: Tailwind CSS o CSS modules
- API externa: PokéAPI v2 — `https://pokeapi.co/api/v2/`
- Despliegue: Vercel, Netlify o GitHub Pages
- Estado global: Context API, Zustand o Redux Toolkit (a criterio del equipo)
- Tests: Vitest o Jest + React Testing Library

No hay backend propio. Todos los datos vienen de PokéAPI.

---

## Requisitos no funcionales

| ID | Requisito | Prioridad |
|----|-----------|-----------|
| NF-01 | Primera carga < 3s en conexión 4G | Alta |
| NF-02 | Lighthouse Performance score > 80 | Media |
| NF-03 | Accesible: contraste AA, navegación por teclado, aria-labels | Alta |
| NF-04 | Sin errores en consola en flujo principal | Alta |
| NF-05 | Compatible con Chrome, Firefox, Safari (últimas 2 versiones) | Alta |
| NF-06 | Responsive: funcional en 375px (iPhone SE) y 1440px | Alta |
| NF-07 | Cobertura de tests > 60% en lógica de negocio | Baja |

---

## Criterios de "Definition of Done"

- [ ] Funcionalidad implementada y visible en el navegador
- [ ] Sin errores en consola para el flujo implementado
- [ ] Responsive en móvil y escritorio
- [ ] Desplegado en URL pública (Vercel / GitHub Pages / Netlify)
- [ ] README con instrucciones de instalación y enlace al deploy

---

# Anexo — Especificaciones de producto por funcionalidad

> Las siguientes páginas recogen, para cada funcionalidad del backlog,
> su documento de especificación de producto extendido. Cada documento
> describe *qué* necesita el negocio y *por qué*, dejando el *cómo* técnico
> al equipo de desarrollo.


---

# F-01 — Listado Principal de Pokémon

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 2.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas (arquitectura, librerías, estructura de datos, estrategia de carga, etc.) son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación, en función del contexto y de las restricciones que se vayan descubriendo. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

El Listado Principal de Pokémon constituye la piedra angular de la experiencia de PokéApp. Es la primera pantalla que el usuario encuentra al acceder a la aplicación y, por tanto, la responsable de generar la primera impresión, de comunicar la propuesta de valor del producto y de servir como punto de partida para la práctica totalidad de los recorridos de navegación posteriores. Si esta pantalla no cumple las expectativas del usuario —ya sea por lentitud percibida, por una presentación pobre o por una sensación de fragilidad— el usuario abandonará la aplicación antes de descubrir el resto de funcionalidades, por muy valiosas que estas sean.

Desde una perspectiva de producto, el listado principal cumple tres funciones simultáneas e indisociables. En primer lugar, actúa como **escaparate**: comunica de un vistazo que la aplicación contiene contenido real, rico y atractivo sobre Pokémon. En segundo lugar, funciona como **índice navegable**: permite al usuario localizar y reconocer cualquier Pokémon de la generación inicial y acceder a su ficha de detalle. En tercer lugar, sirve como **lienzo para el resto de funcionalidades transversales** —búsqueda (F-03), filtro por tipo (F-04), favoritos (F-05), modo oscuro (F-10) e historial de búsquedas (F-11)— que el usuario espera encontrar sobre o alrededor de este listado.

En términos de resultado de negocio, esta funcionalidad debe entregar al usuario la sensación inmediata de "esto es una Pokédex de verdad, completa y cuidada", invitándole a explorar sin fricción y sin necesidad de instrucciones. El usuario debe poder reconocer a los Pokémon de un vistazo, sentir que controla por dónde se mueve dentro del conjunto y confiar en que la aplicación responde aunque la conexión no sea perfecta.

Este documento desarrolla en profundidad la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: el *cómo* queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 Por qué el listado principal es la funcionalidad cero

En cualquier producto digital orientado al consumo de contenido existe una jerarquía implícita de pantallas. Hay pantallas que el usuario visita ocasionalmente, pantallas que visita en momentos puntuales del flujo y pantallas que constituyen el centro gravitatorio de la experiencia. El listado principal de PokéApp pertenece de forma inequívoca a esta última categoría. Es, en la terminología clásica del diseño de productos, la *home* funcional: el lugar al que el usuario regresa una y otra vez, el punto de partida y el punto de retorno de prácticamente todos sus recorridos.

Esta centralidad tiene una consecuencia directa sobre la priorización: el listado principal no puede ser una funcionalidad "para más adelante". Debe estar disponible desde el primer despliegue del producto y debe estar cuidado. Una aplicación de exploración de Pokémon sin un listado funcional simplemente no es una aplicación de exploración de Pokémon; es, en el mejor de los casos, una demostración incompleta que no entrega la promesa principal al usuario.

### 2.2 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional. En ese marco, el listado principal es la apuesta de mínimo producto viable con máximo impacto: es la pieza que, por sí sola, ya transmite la propuesta de valor central y permite que el producto "se sostenga" ante un primer usuario o ante una demostración a inversores. Invertir en que esta pantalla esté pulida tiene, por tanto, el mayor retorno por unidad de esfuerzo de todo el backlog inicial.

### 2.3 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. ha identificado el listado principal como la funcionalidad con mayor influencia sobre las métricas clave del producto:

- **Tasa de rebote (bounce rate):** la calidad percibida del listado en los primeros segundos determina si el usuario permanece o abandona. Una primera pantalla lenta o frágil dispara el rebote y desperdicia toda inversión posterior.
- **Profundidad de sesión:** un listado bien diseñado invita a explorar, incrementando el número de fichas de detalle que el usuario visita por sesión.
- **Retención y recurrencia:** la familiaridad y fiabilidad del listado fomentan el regreso. Los usuarios vuelven a entornos en los que se sienten cómodos y orientados.
- **Conversión a funcionalidades avanzadas:** el listado es el embudo de entrada hacia el comparador (F-06), el constructor de equipos (F-09) y el simulador de combate (F-08). Sin tráfico y permanencia en el listado, estas funcionalidades quedan huérfanas de uso por mucho que se desarrollen.

### 2.4 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales". El verbo *explorar* se materializa principalmente en el listado principal. Es aquí donde el usuario ejerce esa exploración inicial, libre y sin fricción, antes de profundizar en cualquier Pokémon concreto. Por tanto, la calidad del listado es una medida directa de cuán bien cumplimos la primera de nuestras tres promesas fundamentales —y la puerta que da acceso a las otras dos.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Un listado que cargue lento penaliza la primera impresión y, con ella, todas las métricas de adquisición. Un listado visualmente pobre comunica un producto de baja calidad, con independencia de lo sofisticadas que sean las funcionalidades internas. Un listado frágil ante fallos de red genera desconfianza precisamente en el momento más delicado, el del primer contacto. En los tres casos, el daño no se limita a la pantalla: contamina la percepción de todo el producto y reduce la probabilidad de que el usuario llegue siquiera a descubrir el resto del valor.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles. Se expresan deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario que abra PokéApp por primera vez comprenda en segundos qué es la aplicación y sienta el impulso de explorar, sin necesidad de instrucciones ni configuración previa.

### 3.2 Objetivos secundarios

- **OR-1 — Orientación:** el usuario sabe en todo momento dónde está dentro del conjunto de Pokémon y cómo moverse por él.
- **OR-2 — Reconocimiento:** el usuario reconoce a los Pokémon de un vistazo, conectando con su memoria y su vínculo emocional con la franquicia.
- **OR-3 — Confianza:** el usuario percibe la aplicación como rápida y fiable, incluso cuando la conexión no es perfecta.
- **OR-4 — Continuidad:** desde el listado, el usuario fluye con naturalidad hacia el detalle de un Pokémon y hacia el resto de funcionalidades.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** El listado principal es una puerta de entrada irresistible y fiable a PokéApp.
>
> - **KR-1:** Reducir el abandono en la primera pantalla por debajo de un umbral aceptable definido por negocio.
> - **KR-2:** Que una mayoría amplia de las sesiones que comienzan en el listado deriven en al menos una visita a una ficha de detalle.
> - **KR-3:** Que el usuario perciba la carga inicial como "rápida" (medida tanto objetivamente como mediante percepción declarada).
> - **KR-4:** Que el listado funcione de forma satisfactoria tanto en móvil como en escritorio, sin diferencias de calidad percibida.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas y sesiones de observación con una muestra representativa de potenciales usuarios. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — El reconocimiento visual prima sobre el textual.** Los usuarios, especialmente aquellos con vínculo nostálgico con la franquicia, reconocen a los Pokémon antes por su imagen que por su nombre o número. De ello se deriva una necesidad de negocio clara: la imagen debe ser el elemento protagonista de cada elemento del listado, y debe percibirse con calidad suficiente para no romper ese reconocimiento.

**Hallazgo 2 — El número de Pokédex es un anclaje emocional.** Muchos usuarios recuerdan el número de sus Pokémon favoritos (el 025 de Pikachu, el 001 de Bulbasaur, el 150 de Mewtwo). El número, presentado de forma reconocible y con el formato canónico de la franquicia, conecta con la memoria del usuario y refuerza la sensación de autenticidad.

**Hallazgo 3 — La orientación se valora más que la comodidad de scroll.** Aunque el scroll infinito es popular en redes sociales, en el contexto de una Pokédex los usuarios manifestaron preferencia por poder saber "dónde están" dentro del conjunto total y avanzar de forma controlada. La sensación de control y orientación resultó más valorada que el desplazamiento continuo. De aquí nace la necesidad de una navegación por bloques con conciencia de posición.

**Hallazgo 4 — La espera sin retroalimentación genera ansiedad y desconfianza.** Los usuarios toleran tiempos de espera si se les comunica con claridad que algo está sucediendo. Una pantalla en blanco se percibe como "rota" mucho antes de que técnicamente lo esté. La necesidad de negocio es comunicar actividad durante cualquier espera.

**Hallazgo 5 — Los fallos mal gestionados se interpretan como culpa del producto.** Cuando algo falla y el mensaje es críptico o inexistente, el usuario culpa a la aplicación, no a su conexión ni a un servicio externo. La necesidad es comunicar los problemas de forma honesta, amable y orientada a la solución, preservando la confianza.

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los usuarios entrevistados accedió primero desde dispositivo móvil, lo que eleva la criticidad de una experiencia móvil de primera categoría.
- Una proporción muy alta declaró que abandonaría una aplicación de Pokémon "si tarda demasiado en cargar la primera pantalla".
- Casi la totalidad consideró "muy importante" o "imprescindible" que las imágenes fueran las oficiales y reconocibles.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: la primera pantalla debe ser visualmente fiel y reconocible, debe orientar al usuario dentro del conjunto, debe comunicar actividad ante cualquier espera y debe gestionar los errores sin trasladar frustración ni culpa al usuario. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "El nostálgico"

**Nombre:** Carlos, 31 años.
**Contexto:** creció con la primera generación de Pokémon. Entra a PokéApp desde el móvil en su tiempo de descanso. No busca nada concreto; quiere reencontrarse con los Pokémon de su infancia.
**Necesidad respecto al listado:** un escaparate visual que le permita pasear por los Pokémon de Kanto, reconocerlos por su imagen y dejarse llevar.
**Qué le haría volver:** una experiencia agradable, fiable y familiar.
**Qué le expulsaría:** imágenes pobres o lentas, una navegación confusa.

### 5.2 Persona secundaria — "La estratega"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora competitiva. Usa PokéApp como herramienta de consulta rápida. Suele saber qué Pokémon busca.
**Necesidad respecto al listado:** que sea un punto de entrada eficiente hacia el detalle, y un lienzo cómodo para la búsqueda (F-03) y el filtrado (F-04).
**Qué le haría volver:** rapidez y eficacia para llegar a lo que quiere.
**Qué le expulsaría:** tener que recorrer manualmente todo el listado cuando ya sabe qué busca.

### 5.3 Persona terciaria — "El curioso casual"

**Nombre:** Marc, 16 años.
**Contexto:** conoce los Pokémon modernos pero poco los de la primera generación. Entra por curiosidad tras ver un meme.
**Necesidad respecto al listado:** descubrir Pokémon que no conoce, con suficiente información de un vistazo para decidir si quiere saber más.
**Qué le haría volver:** la sensación de descubrimiento y una estética cuidada.
**Qué le expulsaría:** un listado árido y puramente textual que no invite a explorar.

### 5.4 Matriz de prioridad

Para esta funcionalidad, las tres personas se atienden simultáneamente, pero ante un conflicto de diseño la prioridad es: **nostálgico ≈ curioso casual > estratega**. La razón es que el listado es, ante todo, una experiencia de exploración y descubrimiento; las necesidades de eficiencia de la estratega se cubren principalmente a través de la búsqueda y el filtrado, que se apoyan en el listado pero no lo definen.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* abro la aplicación por primera vez, *quiero* entender de inmediato qué ofrece y empezar a explorar, *para* decidir en segundos si merece mi tiempo.
- **JTBD-2:** *Cuando* estoy paseando por los Pokémon sin un objetivo concreto, *quiero* reconocerlos de un vistazo, *para* disfrutar del recorrido y detenerme en los que me interesan.
- **JTBD-3:** *Cuando* recorro un conjunto grande de Pokémon, *quiero* saber dónde estoy y avanzar de forma controlada, *para* no perderme ni sentir que la lista es interminable.
- **JTBD-4:** *Cuando* encuentro un Pokémon que me llama la atención, *quiero* profundizar en él, *para* conocer sus detalles.
- **JTBD-5:** *Cuando* mi conexión es mala o algo falla, *quiero* entender qué pasa y poder reintentar, *para* no sentir que la aplicación está rota ni que la culpa es mía.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Primera visita desde móvil con buena conexión.** Marc abre la aplicación por primera vez. La pantalla debe transmitir actividad de inmediato y mostrar pronto una colección atractiva de Pokémon. Marc recorre, observa y selecciona uno para saber más. *Resultado esperado:* Marc comprende el producto y realiza su primera visita a un detalle sin pensárselo.

**Escenario B — Visita recurrente desde escritorio.** Carlos vuelve por enésima vez. Espera que la pantalla aparezca con rapidez y que la disposición le resulte familiar. *Resultado esperado:* Carlos siente comodidad y continuidad; la familiaridad es parte del valor.

**Escenario C — Conexión móvil deficiente.** Lucía está en el metro con conexión intermitente. La pantalla debe comunicar que está trabajando y, si algo falla, ofrecer un mensaje claro y una vía de reintento, sin dejar a Lucía ante una pantalla vacía. *Resultado esperado:* Lucía conserva la confianza en el producto pese a la mala conexión.

**Escenario D — El servicio de datos no responde.** En el peor de los casos, la fuente de datos externa no está disponible. La pantalla debe comunicar el problema de forma honesta y amable, sin culpar al usuario, y ofrecer una vía de recuperación. *Resultado esperado:* el usuario entiende que es un problema temporal y externo, y no abandona el producto definitivamente.

**Escenario E — Exploración como antesala de otra funcionalidad.** Un usuario llega al listado con la intención de armar un equipo (F-09) o comparar Pokémon (F-06). El listado debe facilitar el salto a esas funcionalidades sin convertirse en un obstáculo. *Resultado esperado:* el listado actúa como trampolín, no como barrera.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-01.1 — Empezar a explorar sin fricción

> **Como** visitante de PokéApp,
> **quiero** ver una colección de Pokémon nada más entrar,
> **para** empezar a explorar inmediatamente sin tener que configurar nada.

**Criterios (perspectiva de usuario):**
- Al entrar, aparecen Pokémon sin que yo tenga que hacer nada.
- No necesito instrucciones para entender qué estoy viendo ni qué puedo hacer.

### HU-01.2 — Reconocer cada Pokémon de un vistazo

> **Como** usuario explorando,
> **quiero** identificar claramente cada Pokémon por su imagen, nombre y número,
> **para** reconocerlos sin tener que entrar en el detalle.

**Criterios:**
- La imagen es reconocible y de calidad suficiente.
- El nombre se muestra de forma legible y correcta.
- El número aparece con el formato característico de la franquicia.

### HU-01.3 — Moverme por el conjunto con orientación

> **Como** usuario,
> **quiero** avanzar y retroceder por bloques de Pokémon sabiendo en qué punto estoy,
> **para** recorrer todo el conjunto de forma ordenada y sin perderme.

**Criterios:**
- Puedo avanzar y retroceder con controles claros.
- Sé en qué punto del conjunto me encuentro.
- En los extremos del conjunto, la interfaz me indica que no hay más por recorrer en esa dirección.

### HU-01.4 — Saber que la aplicación está trabajando

> **Como** usuario en espera,
> **quiero** percibir que la aplicación está cargando,
> **para** entender que funciona y no se ha quedado bloqueada.

**Criterios:**
- Durante cualquier espera percibo que algo está sucediendo.
- La indicación de actividad desaparece cuando el contenido está listo.

### HU-01.5 — Recuperarme de un fallo

> **Como** usuario que ha sufrido un fallo,
> **quiero** un mensaje claro y la posibilidad de reintentar,
> **para** volver a intentarlo sin sentir que la aplicación está rota.

**Criterios:**
- Si algo falla, recibo un mensaje comprensible y no técnico.
- Puedo reintentar sin tener que recargar toda la aplicación.
- La pantalla no me deja en blanco ni me culpa del problema.

### HU-01.6 — Saltar al detalle de un Pokémon

> **Como** usuario interesado en un Pokémon,
> **quiero** acceder a su información completa desde el listado,
> **para** profundizar en él cuando me llama la atención.

**Criterios:**
- Desde el listado puedo llegar al detalle de cualquier Pokémon mostrado.
- La transición es natural y reversible (puedo volver al listado).

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Presentación de la colección

- El listado debe mostrar Pokémon de la generación inicial (Kanto) de forma visualmente atractiva.
- Cada Pokémon debe presentarse, como mínimo, con su **imagen oficial**, su **nombre** y su **número** de Pokédex.
- La imagen es el elemento protagonista y debe percibirse con calidad suficiente para ser reconocible.
- El conjunto se recorre por **bloques** (no en una única lista interminable), con conciencia de la posición dentro del total.

### 9.2 Recorrido del conjunto

- El usuario debe poder avanzar y retroceder por el conjunto de forma controlada.
- En todo momento debe ser posible saber en qué punto del conjunto se encuentra.
- En los extremos del conjunto, la interfaz debe comunicar que no hay más contenido en esa dirección.

### 9.3 Comunicación de actividad

- Ante cualquier espera, la interfaz debe comunicar que está trabajando.
- En ningún caso el usuario debe enfrentarse a una pantalla vacía sin explicación.

### 9.4 Gestión de fallos

- Si la obtención de datos falla, debe mostrarse un mensaje amable, honesto y no técnico.
- Debe ofrecerse una vía sencilla para reintentar.
- Un fallo puntual (por ejemplo, una imagen que no carga) no debe romper la presentación del resto del listado.

### 9.5 Continuidad hacia el detalle

- Desde el listado, el usuario debe poder acceder al detalle de cualquier Pokémon mostrado.
- El acceso al detalle y el regreso al listado deben ser naturales y predecibles.

### 9.6 Convivencia con otras funcionalidades

- El listado debe ser un soporte adecuado para la búsqueda (F-03), el filtrado por tipo (F-04) y los favoritos (F-05), que se materializan sobre o alrededor de él.
- La incorporación de estas funcionalidades no debe degradar la experiencia básica de exploración.

### 9.7 Alcance del contenido

- El alcance de la versión inicial se limita a los Pokémon de la primera generación (Kanto), tal como establece el documento de requisitos maestro, para mantener un alcance manejable.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Rapidez percibida:** la primera pantalla debe sentirse rápida. El usuario no debería tener la sensación de estar esperando.
- **Fluidez:** moverse por el conjunto y entrar/salir del detalle debe sentirse continuo y sin saltos bruscos.
- **Solidez:** la pantalla debe transmitir robustez; nada debe parecer a punto de romperse.
- **Coherencia visual:** la presentación debe ser consistente, cuidada y fiel a la identidad de la franquicia.
- **Adaptación al dispositivo:** la experiencia debe ser de primera categoría tanto en móvil como en escritorio, sin que ninguno se perciba como "el pariente pobre".
- **Accesibilidad:** la pantalla debe ser utilizable por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** El listado muestra exclusivamente Pokémon de la primera generación (Kanto) en la versión inicial.
- **RN-2:** El número de Pokémon se presenta con el formato canónico de la franquicia (con la almohadilla y los ceros a la izquierda que correspondan).
- **RN-3:** El nombre se presenta de forma legible y respetando la nomenclatura oficial del Pokémon.
- **RN-4:** Ningún mensaje dirigido al usuario debe ser de naturaleza técnica ni atribuirle a él la responsabilidad de un fallo.
- **RN-5:** El recorrido del conjunto se realiza por bloques, preservando siempre la conciencia de posición del usuario.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] Al abrir la aplicación, el usuario ve Pokémon sin realizar ninguna acción previa.
- [ ] Cada Pokémon se presenta con imagen reconocible, nombre legible y número con formato canónico.
- [ ] El usuario puede recorrer todo el conjunto de la generación inicial por bloques, sin errores.
- [ ] El usuario sabe en qué punto del conjunto se encuentra.
- [ ] En los extremos del conjunto, la interfaz indica que no hay más contenido en esa dirección.
- [ ] Durante cualquier espera, el usuario percibe que la aplicación está trabajando.
- [ ] Ante un fallo, el usuario recibe un mensaje amable y puede reintentar.
- [ ] El usuario puede acceder al detalle de cualquier Pokémon desde el listado y volver al mismo.

### 12.2 De experiencia

- [ ] La primera pantalla se percibe como rápida.
- [ ] La experiencia es satisfactoria tanto en móvil como en escritorio.
- [ ] Un fallo puntual (p. ej. una imagen) no rompe el resto del listado.
- [ ] La presentación es coherente, cuidada y fiel a la franquicia.

### 12.3 De negocio

- [ ] El listado comunica la propuesta de valor del producto sin necesidad de explicación.
- [ ] El listado invita a continuar explorando (medible por la conversión a detalle).
- [ ] La pantalla preserva la confianza del usuario incluso ante fallos de red o del servicio de datos.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Abandono en la primera pantalla:** proporción de usuarios que abandonan sin interactuar. *Cuanto más bajo, mejor.*
- **Conversión listado → detalle:** proporción de sesiones iniciadas en el listado que llegan a una ficha de detalle. *Indicador clave de que el listado cumple su función de embudo.*
- **Profundidad de recorrido:** hasta qué punto del conjunto llegan los usuarios. *Indica cuán atractiva y navegable resulta la colección.*
- **Rapidez percibida y objetiva:** tanto la medición real del tiempo hasta tener contenido útil como la percepción declarada por el usuario.
- **Frecuencia de fallos visibles y uso del reintento:** indicador de fricción provocada por la red o el servicio de datos.
- **Reparto móvil / escritorio:** para validar la hipótesis de discovery de predominio móvil y priorizar en consecuencia.

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

El listado principal es transversal y se relaciona con buena parte del backlog. Estas relaciones deben tenerse en cuenta para no diseñar el listado de forma que dificulte su evolución.

- **F-02 (Detalle):** el listado es el principal origen de tráfico hacia el detalle. La transición entre ambos debe ser natural.
- **F-03 (Búsqueda):** la búsqueda opera sobre el listado y debe convivir con el recorrido por bloques sin romperlo.
- **F-04 (Filtro por tipo):** el filtrado reduce el conjunto mostrado; el recorrido y la conciencia de posición deben recalcularse de forma coherente sobre el subconjunto.
- **F-05 (Favoritos):** el listado es un punto natural para marcar favoritos, conviviendo con el acceso al detalle sin confundir al usuario.
- **F-10 (Modo oscuro):** la presentación del listado debe ser igual de cuidada en ambos temas.
- **F-11 (Historial de búsquedas):** se apoya en la zona de búsqueda asociada al listado.
- **F-13 (Modo offline):** en situaciones sin conexión, el listado debe poder apoyarse en contenido ya visitado para preservar la experiencia.
- **F-14 (Animaciones):** las transiciones y las indicaciones de carga del listado son un escaparate natural para el cuidado visual del producto.

> **Nota:** estas dependencias describen *qué* debe poder convivir con el listado, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| La primera pantalla se percibe lenta | Alta tasa de rebote, mala primera impresión | Priorizar la rapidez percibida como criterio de aceptación de primer nivel |
| Las imágenes no se ven bien o son irreconocibles | Se rompe el reconocimiento, baja la calidad percibida | Tratar la calidad y fidelidad de la imagen como requisito de negocio, no como detalle |
| El servicio de datos externo falla o va lento | Pérdida de confianza en el momento más delicado | Gestión honesta del error, vía de reintento y apoyo en contenido ya visto (F-13) |
| La experiencia móvil queda por detrás de la de escritorio | Se descuida a la mayoría de los usuarios | Exigir paridad de calidad móvil/escritorio en aceptación |
| El listado se convierte en un cuello de botella al añadir búsqueda/filtros | Degrada la exploración básica | Validar la convivencia con F-03/F-04 antes de dar la funcionalidad por cerrada |
| Sobrecargar la tarjeta de información | Ruido visual, se pierde el reconocimiento de un vistazo | Mantener el foco en lo esencial: imagen, nombre y número |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Cuál es el tamaño de bloque óptimo para el recorrido, equilibrando densidad de información y orientación?
2. ¿Conviene mostrar ya en el listado alguna señal de tipo o de favorito, o reservarlo para no recargar la tarjeta?
3. ¿Qué nivel de calidad de imagen ofrece el mejor equilibrio entre fidelidad y rapidez percibida?
4. ¿Cómo debe comportarse el recorrido cuando hay una búsqueda o un filtro activos?
5. ¿Qué grado de continuidad con el detalle (transiciones, retorno) aporta más valor sin sobre-ingeniería?
6. ¿Qué mensajes de error concretos resultan más tranquilizadores para el usuario? (Conviene validarlos con usuarios reales.)

---

## 17. Glosario

- **Listado principal:** la pantalla de entrada que presenta la colección de Pokémon de forma navegable.
- **Pokédex:** enciclopedia de Pokémon; aquí, el conjunto navegable de criaturas.
- **Gen 1 / Kanto:** primera generación de Pokémon, alcance de la versión inicial del producto.
- **Número de Pokédex:** identificador numérico característico de cada Pokémon, con valor emocional y de reconocimiento para el usuario.
- **Recorrido por bloques:** forma de navegar el conjunto en grupos sucesivos, preservando la conciencia de posición, frente al desplazamiento continuo.
- **Rapidez percibida:** la sensación de velocidad del usuario, que puede diferir de la velocidad técnica real y que es la que importa para la experiencia.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.
- **Embudo de entrada:** función del listado como origen del tráfico hacia el resto de funcionalidades del producto.

---

*Documento de especificación de producto F-01 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-02 — Vista detalle de Pokémon

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

La Vista detalle de Pokémon es el lugar donde la curiosidad despertada por el listado principal (F-01) se convierte en conocimiento y en vínculo. Si el listado es el escaparate que invita a entrar, el detalle es la sala donde el usuario se detiene, observa de cerca y dedica tiempo a un Pokémon concreto. Es la pantalla en la que PokéApp deja de ser una colección de cromos para convertirse en una verdadera Pokédex: un lugar donde se aprende algo sobre cada criatura.

Desde una perspectiva de producto, el detalle cumple tres funciones que se refuerzan entre sí. En primer lugar, **satisface la promesa de profundidad**: el usuario que ha hecho clic esperando "saber más" debe encontrar exactamente eso, presentado con claridad y cuidado. En segundo lugar, **valida la autenticidad del producto**: el detalle es donde se exhiben los datos reales —tipos, estadísticas base, altura, peso, habilidades, movimientos— y donde el usuario comprueba que PokéApp no es una maqueta vacía, sino una herramienta fiel a la franquicia. En tercer lugar, **funciona como nodo de navegación direccionable**: cada Pokémon tiene su propia dirección estable, lo que convierte al detalle en algo que se puede enlazar, guardar, compartir y volver a visitar directamente, sin pasar obligatoriamente por el listado.

En términos de resultado de negocio, esta funcionalidad debe entregar al usuario la sensación de "aquí está todo lo que necesito saber de este Pokémon, ordenado de forma comprensible y agradable de leer". El usuario debe poder asimilar de un vistazo la identidad del Pokémon (quién es, de qué tipo, qué aspecto tiene por delante y por detrás), comparar mentalmente sus puntos fuertes y débiles gracias a una representación visual de sus estadísticas, y profundizar en sus habilidades y movimientos a su propio ritmo, sin sentirse abrumado por la cantidad de información.

El detalle es, además, una pieza con una doble personalidad de tráfico: recibe a quienes llegan desde el listado tras un paseo exploratorio, pero también a quienes llegan "en frío" a través de un enlace directo —un favorito guardado, un enlace compartido por un amigo, un resultado de búsqueda externo—. Ambas entradas deben sentirse igual de naturales y completas.

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: el *cómo* queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 El detalle como momento de la verdad

En el recorrido de un usuario por PokéApp existe un instante decisivo: aquel en el que, tras reconocer un Pokémon en el listado, decide hacer clic para saber más. Ese clic es una declaración de intención. El usuario está invirtiendo atención y expectativa, y espera una recompensa proporcional. La Vista detalle es la pantalla encargada de entregar esa recompensa. Si decepciona —porque la información llega incompleta, desordenada, lenta o difícil de interpretar— el usuario no solo abandona ese Pokémon concreto: revisa a la baja su confianza en todo el producto y reduce la probabilidad de repetir el gesto con otros Pokémon.

Por eso el detalle no es una pantalla "secundaria" pese a estar a un clic de distancia del listado. Es, junto con el listado, una de las dos funcionalidades imprescindibles del primer despliegue (ambas marcadas como *MUST HAVE* en el documento maestro de requisitos). Una Pokédex sin una ficha de detalle digna de ese nombre es, sencillamente, un catálogo de imágenes; la promesa de "explorar con datos reales" se rompe en el primer intento de profundizar.

### 2.2 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional y, dentro de ese marco, el par listado + detalle constituye el núcleo mínimo que permite que el producto entregue su propuesta de valor central. El listado demuestra la amplitud (hay muchos Pokémon, reconocibles y atractivos); el detalle demuestra la profundidad (de cada Pokémon hay datos reales, ricos y bien presentados). Sin esa profundidad, la amplitud queda vacía. Invertir en un detalle sólido y bien resuelto es, por tanto, condición necesaria para que la primera demostración del producto —a un usuario, a un inversor o al propio cliente— resulte creíble.

### 2.3 La direccionabilidad como activo de negocio

Una característica distintiva del detalle frente al resto de pantallas es que cada Pokémon merece tener su propia dirección estable y compartible. Esto no es un capricho técnico: es una palanca de negocio con consecuencias directas.

- **Compartibilidad:** un usuario que descubre un Pokémon que le entusiasma quiere poder enviárselo a alguien. Una dirección propia por Pokémon hace que ese impulso se traduzca en difusión orgánica del producto (y prepara el terreno para F-15, Compartir en redes sociales).
- **Recuperabilidad:** un usuario que guarda un Pokémon como favorito (F-05) o que lo encuentra de nuevo más tarde espera poder volver exactamente a esa ficha. La dirección estable es lo que hace posible ese regreso.
- **Enlazabilidad interna:** otras funcionalidades del producto (la cadena de evoluciones de F-07, el comparador de F-06, la página de tipo de F-12) necesitan poder "apuntar" a la ficha de un Pokémon concreto. El detalle es el destino de muchos de esos enlaces.

En definitiva, el detalle no es solo una pantalla que se *ve*: es un lugar al que se *llega y se vuelve* por múltiples caminos. Esa cualidad multiplica su valor estratégico.

### 2.4 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. identifica la Vista detalle como la funcionalidad con mayor influencia sobre las métricas de profundidad y compromiso:

- **Tiempo de permanencia y compromiso:** el detalle es donde el usuario realmente "consume" el producto. Un detalle rico y legible incrementa el tiempo dedicado y la sensación de valor recibido.
- **Visitas a detalle por sesión:** una buena experiencia en una ficha anima a visitar otras. El detalle bien resuelto se retroalimenta: cuantos más detalles satisfactorios, más exploración.
- **Tasa de regreso por enlace directo:** proporción de aperturas de ficha que llegan sin pasar por el listado (favoritos, enlaces compartidos). Indica que el detalle está cumpliendo su función como nodo direccionable.
- **Conversión hacia funcionalidades avanzadas:** el detalle es la rampa de lanzamiento hacia el comparador (F-06), la cadena evolutiva (F-07) y, en última instancia, el constructor de equipos (F-09) y el simulador de combate (F-08). Es en el detalle donde el usuario empieza a razonar sobre estadísticas y tipos, que es la materia prima de esas funcionalidades.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué se pierde si esta funcionalidad se entrega a medias. Un detalle que muestre las estadísticas como cifras áridas, sin una representación visual comparable, obliga al usuario a hacer un esfuerzo de interpretación que la mayoría no hará: la información estará presente pero no será *legible*. Un detalle que esconda o presente mal las habilidades y movimientos desaprovecha precisamente lo que diferencia a una Pokédex de un álbum de fotos. Un detalle que no abra correctamente al llegar por enlace directo rompe la compartibilidad y la recuperabilidad, anulando una de las mayores palancas de crecimiento orgánico. Y un detalle visualmente plano, que no traduzca la identidad cromática de los tipos ni la personalidad del Pokémon, comunica un producto descuidado justo en la pantalla donde el usuario más atención presta. En todos estos casos el daño trasciende la pantalla: erosiona la credibilidad de "datos reales" sobre la que se sostiene todo el producto.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles, expresados deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario que abra la ficha de un Pokémon —llegue desde el listado o por enlace directo— comprenda en pocos segundos quién es ese Pokémon, qué lo caracteriza y en qué destaca, y sienta que ha recibido información completa, fiel y agradable de consultar.

### 3.2 Objetivos secundarios

- **OR-1 — Identidad inmediata:** el usuario reconoce de un vistazo la identidad del Pokémon (nombre, número, aspecto y tipo) en la parte superior de la ficha, sin tener que buscar.
- **OR-2 — Estadísticas legibles:** el usuario interpreta los puntos fuertes y débiles del Pokémon sin esfuerzo, gracias a una representación visual y comparable de sus estadísticas base.
- **OR-3 — Profundidad a demanda:** el usuario accede a la información más extensa (habilidades, movimientos) a su propio ritmo, sin sentirse abrumado al abrir la ficha.
- **OR-4 — Orientación y retorno:** el usuario sabe en todo momento dónde está y cómo volver al listado o continuar su exploración.
- **OR-5 — Acceso directo fiable:** el usuario que llega por una dirección directa encuentra una ficha completa y funcional, sin sensación de haber "entrado por la puerta de atrás".

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** La Vista detalle es la prueba palpable de que PokéApp es una Pokédex real, profunda y fiel.
>
> - **KR-1:** Que una mayoría amplia de los usuarios que abren una ficha consulte más de un bloque de información (no solo la cabecera), señal de que la profundidad aporta valor.
> - **KR-2:** Que una proporción significativa de las sesiones que visitan un detalle visiten al menos un segundo detalle, indicando que la experiencia invita a seguir explorando.
> - **KR-3:** Que el acceso por enlace directo a una ficha funcione de forma satisfactoria en la práctica totalidad de los casos.
> - **KR-4:** Que el usuario perciba la información de la ficha como "completa y clara" en estudios de percepción declarada.
> - **KR-5:** Que el detalle funcione de forma satisfactoria tanto en móvil como en escritorio, sin diferencias de calidad percibida.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas, sesiones de observación y pruebas de prototipo centradas específicamente en cómo los usuarios consultan la información de un Pokémon. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — Las cifras de estadísticas, solas, no comunican.** Cuando se mostró a los usuarios las estadísticas base como una simple lista de números (por ejemplo, "Ataque 55, Defensa 40"), la mayoría era incapaz de juzgar si esos valores eran altos o bajos sin un punto de referencia. En cambio, al presentarlas como barras de longitud proporcional, los usuarios captaban de inmediato el perfil del Pokémon ("este es rápido pero frágil"). La necesidad de negocio es clara: las estadísticas deben representarse de forma visual y comparable, no solo numérica.

**Hallazgo 2 — El color del tipo es un código que los usuarios ya conocen.** Los aficionados a la franquicia tienen interiorizada la asociación entre cada tipo y su color (el rojo del fuego, el azul del agua, el verde de planta). Mostrar los tipos con su color característico no es decorativo: acelera el reconocimiento y refuerza la autenticidad. Un tipo mostrado en un color "equivocado" se percibe como un error grave, casi como una falta de respeto a la franquicia.

**Hallazgo 3 — Las dos caras del Pokémon importan.** Varios usuarios mencionaron, con cierta nostalgia, el sprite trasero ("la espalda"), asociado a la perspectiva del entrenador durante un combate. Poder ver al Pokémon por delante y por detrás se percibió como un guiño de autenticidad muy valorado, especialmente por el público nostálgico.

**Hallazgo 4 — Los movimientos abruman si se muestran todos de golpe.** La lista de movimientos que un Pokémon puede aprender es, en muchos casos, muy extensa. Cuando se presentó completa y sin orden aparente, los usuarios se sentían abrumados y la ignoraban por completo. Manifestaron preferencia por una entrada más digerible —una porción inicial manejable con la posibilidad de ver más— frente a un muro de texto. La necesidad es ofrecer profundidad sin saturación.

**Hallazgo 5 — Las habilidades despiertan curiosidad pero requieren contexto.** El nombre de una habilidad ("Mar llamas", "Espesura") rara vez se explica por sí solo. Los usuarios querían entender qué hace cada habilidad, pero no querían que esa explicación ocupara espacio permanentemente. Prefirieron poder revelar la descripción cuando les interesaba (al pasar por encima o al desplegar) y mantenerla recogida el resto del tiempo.

**Hallazgo 6 — Llegar "en frío" no debe sentirse roto.** Al simular la llegada a una ficha mediante un enlace compartido (sin pasar por el listado), algunos usuarios se sentían desorientados si no había una indicación clara de dónde estaban y de cómo llegar al resto del producto. La necesidad es que toda ficha, sin importar cómo se alcance, ofrezca orientación y una vía evidente hacia el listado y la exploración.

**Hallazgo 7 — El usuario quiere "saltar" de un Pokémon a otro.** Tras consultar un detalle, una parte de los usuarios quería continuar explorando sin "dar marcha atrás" hasta el listado en cada ocasión. Aunque la navegación de retorno es imprescindible, se detectó un deseo latente de continuidad lateral entre fichas que conviene tener presente para la evolución del producto.

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los participantes calificó la representación visual de estadísticas mediante barras como "mucho más útil" que la representación puramente numérica.
- Una proporción muy alta consideró "importante" o "imprescindible" que los tipos aparecieran con su color característico.
- Cerca de la mitad de los participantes afirmó haber llegado alguna vez a una ficha de un producto similar a través de un enlace compartido, lo que confirma la relevancia del acceso directo.
- Una mayoría declaró que abandonaría la lectura de una lista de movimientos "si fuera demasiado larga y no estuviera ordenada o resumida".
- El acceso desde móvil volvió a ser mayoritario, en línea con el hallazgo equivalente del listado (F-01), lo que refuerza la criticidad de una ficha cómoda de leer en pantalla pequeña.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto para la ficha de detalle: la identidad del Pokémon debe captarse de inmediato; las estadísticas deben ser visuales y comparables; los tipos deben respetar su código cromático; las dos vistas del Pokémon (frontal y trasera) aportan autenticidad; la información extensa (habilidades y movimientos) debe ofrecerse de forma progresiva y a demanda; y toda ficha debe orientar al usuario y permitirle volver, llegue como llegue. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

Las personas del producto son las mismas que vertebran toda PokéApp, pero su relación con la ficha de detalle es distinta a la que tienen con el listado. Aquí se describen desde la óptica de esta funcionalidad.

### 5.1 Persona primaria — "La estratega"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora competitiva. Para ella, la ficha de detalle es una herramienta de trabajo: viene a consultar estadísticas, tipos, habilidades y movimientos para tomar decisiones.
**Necesidad respecto al detalle:** ver de un vistazo el perfil de estadísticas del Pokémon, sus tipos y la información que le permita valorar su utilidad. Quiere datos fiables y bien organizados.
**Qué le haría volver:** que la ficha sea una fuente de consulta rápida, completa y de confianza.
**Qué le expulsaría:** estadísticas difíciles de interpretar, información incompleta o dudosa, o una lista de movimientos inmanejable.

> A diferencia del listado, donde la estratega era una persona secundaria, en el detalle pasa a ser la persona primaria: es aquí donde sus necesidades de consulta y análisis se satisfacen de forma central.

### 5.2 Persona secundaria — "El nostálgico"

**Nombre:** Carlos, 31 años.
**Contexto:** creció con la primera generación. La ficha es, para él, un reencuentro: quiere reconocer al Pokémon, verlo por delante y por detrás, recordar sus tipos y disfrutar de los detalles.
**Necesidad respecto al detalle:** una presentación fiel, cuidada y emotiva, donde la identidad visual y los guiños a la franquicia (como el sprite trasero o el color del tipo) estén presentes.
**Qué le haría volver:** la sensación de autenticidad y el placer estético de la ficha.
**Qué le expulsaría:** una ficha fría, genérica o infiel a la franquicia.

### 5.3 Persona terciaria — "El curioso casual"

**Nombre:** Marc, 16 años.
**Contexto:** llega a una ficha tras un paseo por el listado o, frecuentemente, a través de un enlace que le ha pasado un amigo. No conoce bien al Pokémon.
**Necesidad respecto al detalle:** entender rápidamente "quién es este Pokémon" sin necesidad de conocimientos previos, y que la ficha le invite a curiosear más (otras fichas, otras funcionalidades).
**Qué le haría volver:** la facilidad para descubrir y la sensación de que siempre hay algo más que explorar.
**Qué le expulsaría:** una ficha que dé por supuesto un conocimiento que él no tiene, o que le deje sin saber cómo seguir explorando.

### 5.4 Matriz de prioridad

Para esta funcionalidad, ante un conflicto de diseño la prioridad es: **estratega > nostálgico ≈ curioso casual**. La razón es que el detalle es, ante todo, el lugar de la información profunda y fiable, y es la estratega quien más exige de esa profundidad. No obstante, la presentación debe seguir siendo emotiva y accesible para no traicionar a las otras dos personas: la información rigurosa y la presentación cuidada no son objetivos en conflicto, sino complementarios.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* hago clic en un Pokémon que me ha llamado la atención, *quiero* conocer todo lo relevante sobre él en un solo lugar, *para* satisfacer mi curiosidad sin tener que buscar en varios sitios.
- **JTBD-2:** *Cuando* quiero valorar lo bueno que es un Pokémon, *quiero* ver de un vistazo en qué destaca y en qué flojea, *para* hacerme una idea de su perfil sin tener que interpretar cifras sueltas.
- **JTBD-3:** *Cuando* veo un tipo que no recuerdo bien o una habilidad cuyo nombre no me dice nada, *quiero* poder entender qué significan, *para* comprender realmente al Pokémon y no quedarme con una etiqueta vacía.
- **JTBD-4:** *Cuando* me interesa saber qué puede hacer un Pokémon en combate, *quiero* explorar los movimientos que puede aprender, *para* hacerme una idea de su versatilidad sin abrumarme con una lista interminable.
- **JTBD-5:** *Cuando* me llega un enlace a un Pokémon o lo abro desde mis favoritos, *quiero* aterrizar directamente en su ficha completa, *para* ver lo que me interesa sin tener que buscarlo de nuevo.
- **JTBD-6:** *Cuando* termino de mirar un Pokémon, *quiero* poder volver fácilmente a donde estaba o seguir explorando, *para* no sentirme atrapado ni perder el hilo de mi recorrido.
- **JTBD-7:** *Cuando* encuentro un Pokémon que me fascina, *quiero* poder compartirlo o guardarlo, *para* enseñárselo a alguien o volver a él más tarde.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Llegada desde el listado, exploración nostálgica.** Carlos pasea por el listado, reconoce a uno de sus Pokémon favoritos de la infancia y entra en su ficha. Espera ver de inmediato su imagen, recordar sus tipos con sus colores de siempre y poder echar un vistazo a su "espalda". *Resultado esperado:* Carlos disfruta del reencuentro, percibe la ficha como fiel y cuidada, y siente el impulso de visitar otra.

**Escenario B — Consulta analítica de la estratega.** Lucía abre la ficha de un Pokémon que está considerando para su equipo. Va directa a las estadísticas, las interpreta de un vistazo gracias a su representación visual, comprueba sus tipos y revisa sus habilidades y algunos movimientos. *Resultado esperado:* Lucía obtiene la información que necesita de forma rápida y fiable, y confía en ella para tomar una decisión.

**Escenario C — Llegada por enlace directo.** Marc recibe por mensajería un enlace a un Pokémon que un amigo le recomienda. Abre el enlace y aterriza directamente en la ficha, sin haber pasado por el listado. *Resultado esperado:* Marc ve una ficha completa y comprensible, entiende dónde está y dispone de una vía clara para volver al listado y seguir explorando el producto.

**Escenario D — Exploración de información profunda.** Un usuario quiere entender qué hace una habilidad concreta y qué movimientos puede aprender el Pokémon. Revela la descripción de la habilidad cuando le interesa y consulta los movimientos en una porción manejable, ampliando solo si quiere ver más. *Resultado esperado:* el usuario accede a la profundidad a su ritmo, sin sentirse abrumado al abrir la ficha.

**Escenario E — Conexión deficiente o fallo del servicio de datos.** Un usuario abre una ficha con conexión intermitente, o en un momento en que la fuente de datos externa no responde. La ficha debe comunicar que está trabajando y, si algo falla, ofrecer un mensaje honesto y amable y una vía de reintento, sin dejar al usuario ante una pantalla vacía o ante datos a medias que confundan. *Resultado esperado:* el usuario conserva la confianza y entiende que se trata de un problema temporal.

**Escenario F — Ficha como trampolín hacia otras funcionalidades.** Un usuario que consulta una ficha siente curiosidad por comparar este Pokémon con otro, por ver su línea evolutiva o por explorar su tipo. La ficha debe poder ofrecer, a medida que el producto crezca, vías naturales hacia esas funcionalidades. *Resultado esperado:* el detalle actúa como nodo de conexión, no como callejón sin salida.

**Escenario G — Dirección inexistente o no válida.** Un usuario llega, por error de escritura o por un enlace caduco, a una dirección que no corresponde a ningún Pokémon. *Resultado esperado:* el producto comunica con amabilidad que ese Pokémon no existe o no está disponible y ofrece una vía para volver al listado, en lugar de dejar al usuario ante una pantalla rota o desconcertante.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-02.1 — Identificar al Pokémon de inmediato

> **Como** usuario que abre una ficha,
> **quiero** ver enseguida el nombre, el número y la imagen del Pokémon,
> **para** confirmar de un vistazo de qué Pokémon se trata.

**Criterios (perspectiva de usuario):**
- Al abrir la ficha, la identidad del Pokémon (nombre, número e imagen) es lo primero que percibo.
- El número aparece con el formato característico de la franquicia.
- El nombre se muestra de forma legible y respetando la nomenclatura oficial.

### HU-02.2 — Ver al Pokémon por delante y por detrás

> **Como** usuario,
> **quiero** poder ver la imagen frontal y la trasera del Pokémon,
> **para** apreciarlo por completo y reconocer ese guiño de autenticidad.

**Criterios:**
- La ficha ofrece tanto la vista frontal como la trasera del Pokémon.
- Ambas imágenes son reconocibles y de calidad suficiente.
- Si alguna de las dos no estuviera disponible, la ficha no se rompe y lo gestiona con elegancia.

### HU-02.3 — Reconocer los tipos con su color

> **Como** usuario,
> **quiero** ver los tipos del Pokémon identificados con su color característico,
> **para** reconocerlos de inmediato y confiar en la fidelidad del producto.

**Criterios:**
- Los tipos del Pokémon se muestran de forma destacada y legible.
- Cada tipo aparece asociado a su color característico.
- Cuando un Pokémon tiene más de un tipo, todos se muestran con claridad.

### HU-02.4 — Interpretar las estadísticas de un vistazo

> **Como** usuario interesado en el perfil del Pokémon,
> **quiero** ver sus estadísticas base representadas de forma visual y comparable,
> **para** entender en qué destaca y en qué flojea sin interpretar cifras sueltas.

**Criterios:**
- Se muestran las seis estadísticas base: Puntos de Salud, Ataque, Defensa, Ataque Especial, Defensa Especial y Velocidad.
- Cada estadística se representa de forma visual (a modo de barra de progreso) que permite compararlas entre sí de un vistazo.
- El valor concreto de cada estadística también es consultable, no solo su representación visual.

### HU-02.5 — Conocer altura y peso

> **Como** usuario curioso,
> **quiero** conocer la altura y el peso del Pokémon,
> **para** hacerme una idea más completa de su naturaleza física.

**Criterios:**
- La ficha muestra la altura y el peso del Pokémon de forma clara.
- Las unidades se presentan de forma comprensible para el usuario.

### HU-02.6 — Entender las habilidades

> **Como** usuario,
> **quiero** ver las habilidades del Pokémon y poder conocer qué hace cada una,
> **para** comprender al Pokémon más allá del nombre de la habilidad.

**Criterios:**
- Se muestran las habilidades del Pokémon por su nombre.
- Puedo acceder a una descripción de cada habilidad cuando me interesa (al pasar por encima o al desplegar).
- La descripción no satura la ficha de forma permanente.

### HU-02.7 — Explorar los movimientos sin abrumarme

> **Como** usuario interesado en lo que puede hacer el Pokémon,
> **quiero** consultar los movimientos que puede aprender de forma manejable,
> **para** conocer su versatilidad sin enfrentarme a una lista interminable de golpe.

**Criterios:**
- Se muestran los movimientos que el Pokémon puede aprender.
- La presentación es manejable: comienza con una porción digerible y permite ampliar para ver más.
- La lista no se percibe como un muro de texto inabarcable.

### HU-02.8 — Volver al listado y orientarme

> **Como** usuario que ha consultado una ficha,
> **quiero** una forma clara de volver al listado y de saber dónde estoy,
> **para** continuar mi exploración sin sentirme perdido.

**Criterios:**
- Dispongo de una forma evidente de volver al listado.
- La ficha me indica con claridad dónde estoy (por ejemplo, mediante una navegación de migas o equivalente).
- Esta orientación funciona tanto si llegué desde el listado como por enlace directo.

### HU-02.9 — Acceder a una ficha por su dirección directa

> **Como** usuario,
> **quiero** poder abrir la ficha de un Pokémon directamente por su dirección,
> **para** guardarla, compartirla y volver a ella sin pasar por el listado.

**Criterios:**
- Cada Pokémon tiene una dirección propia, estable y reconocible.
- Abrir esa dirección directamente lleva a la ficha completa de ese Pokémon.
- Si la dirección no corresponde a ningún Pokémon, recibo un mensaje amable y una vía para volver al listado.

### HU-02.10 — Recuperarme de un fallo

> **Como** usuario que ha sufrido un fallo al cargar una ficha,
> **quiero** un mensaje claro y la posibilidad de reintentar,
> **para** volver a intentarlo sin sentir que la aplicación está rota.

**Criterios:**
- Durante la espera percibo que la ficha está cargando.
- Si algo falla, recibo un mensaje comprensible y no técnico, y puedo reintentar.
- La ficha no me muestra datos a medias que puedan confundirme ni me deja en blanco sin explicación.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Acceso a la ficha

- Debe poder accederse al detalle de un Pokémon desde el listado principal (F-01).
- Cada Pokémon debe disponer de una dirección propia, estable y reconocible, que permita acceder a su ficha directamente.
- El acceso por dirección directa debe ofrecer una experiencia tan completa como el acceso desde el listado.
- Cuando se solicite una ficha que no corresponde a ningún Pokémon, debe comunicarse de forma amable y ofrecerse una vía de retorno al listado.

### 9.2 Identidad del Pokémon

- La ficha debe mostrar, de forma destacada y en la parte principal, el **nombre**, el **número** de Pokédex y la **imagen** del Pokémon.
- El número debe presentarse con el formato canónico de la franquicia.
- El nombre debe respetar la nomenclatura oficial del Pokémon.
- Debe poder verse al Pokémon tanto por su cara **frontal** como por su **trasera**.

### 9.3 Tipos

- La ficha debe mostrar el o los **tipos** del Pokémon de forma clara y destacada.
- Cada tipo debe presentarse asociado a su **color característico**.
- La presentación debe contemplar con naturalidad tanto los Pokémon de un solo tipo como los de dos.

### 9.4 Estadísticas base

- La ficha debe mostrar las seis **estadísticas base**: Puntos de Salud (HP), Ataque, Defensa, Ataque Especial, Defensa Especial y Velocidad.
- Cada estadística debe representarse de forma **visual y comparable** (a modo de barra de progreso), de manera que el usuario capte el perfil del Pokémon de un vistazo.
- El valor concreto de cada estadística debe ser también consultable.

### 9.5 Datos físicos

- La ficha debe mostrar la **altura** y el **peso** del Pokémon de forma clara y con unidades comprensibles.

### 9.6 Habilidades

- La ficha debe mostrar las **habilidades** del Pokémon por su nombre.
- Debe poder accederse a una **descripción** de cada habilidad de forma progresiva (al pasar por encima o al desplegar), sin que esa descripción sature la ficha de forma permanente.

### 9.7 Movimientos

- La ficha debe mostrar los **movimientos** que el Pokémon puede aprender.
- Dado que esta lista puede ser muy extensa, la presentación debe ser **manejable**: comenzar con una porción digerible y permitir ampliar para ver más.
- La presentación de los movimientos no debe abrumar al usuario al abrir la ficha ni convertirse en un obstáculo para el resto de la información.

### 9.8 Orientación y retorno

- La ficha debe ofrecer una forma **clara y evidente** de volver al listado.
- La ficha debe ofrecer **orientación** sobre dónde se encuentra el usuario (por ejemplo, mediante una navegación de migas o equivalente).
- Esta orientación debe funcionar igual de bien tanto si el usuario llegó desde el listado como por enlace directo.

### 9.9 Comunicación de actividad y gestión de fallos

- Ante cualquier espera, la ficha debe comunicar que está trabajando.
- En ningún caso el usuario debe enfrentarse a una pantalla vacía sin explicación ni a datos a medias que puedan confundirle.
- Si la obtención de datos falla, debe mostrarse un mensaje amable, honesto y no técnico, y ofrecerse una vía sencilla de reintento.
- Un fallo puntual (por ejemplo, una de las imágenes que no carga) no debe romper la presentación del resto de la ficha.

### 9.10 Continuidad hacia otras funcionalidades

- La ficha debe ser un soporte adecuado para las funcionalidades que se apoyan en ella o parten de ella: favoritos (F-05), comparador (F-06), cadena de evoluciones (F-07) y compartir (F-15), entre otras.
- La incorporación de estas funcionalidades no debe degradar la experiencia básica de consulta de la ficha.

### 9.11 Alcance del contenido

- El alcance de la versión inicial se limita a los Pokémon de la primera generación (Kanto), en coherencia con el documento de requisitos maestro, para mantener un alcance manejable.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Legibilidad ante todo:** la ficha debe ser fácil de leer y de recorrer. La información debe estar ordenada de lo más importante (identidad, tipos, estadísticas) a lo más extenso (habilidades, movimientos).
- **Rapidez percibida:** la ficha debe sentirse rápida al abrirse, tanto desde el listado como por enlace directo. El usuario no debería tener la sensación de estar esperando.
- **Jerarquía visual clara:** lo esencial debe captarse de un vistazo; la profundidad debe estar disponible sin imponerse.
- **Fidelidad a la franquicia:** los colores de los tipos, el formato del número y la presentación de las imágenes deben respetar la identidad de la franquicia.
- **Profundidad progresiva:** la información extensa debe revelarse a demanda, de modo que ningún usuario se sienta abrumado al abrir la ficha.
- **Solidez:** la ficha debe transmitir robustez; un dato ausente o una imagen que falla no deben dar sensación de fragilidad.
- **Adaptación al dispositivo:** la experiencia debe ser de primera categoría tanto en móvil como en escritorio, sin que ninguno se perciba como "el pariente pobre". La lectura en pantalla pequeña merece atención especial dada la predominancia del acceso móvil.
- **Accesibilidad:** la ficha debe ser utilizable por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad. La información que se revela al pasar por encima debe tener también una vía de acceso alternativa. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** La ficha de detalle existe para todos los Pokémon de la primera generación (Kanto) en la versión inicial.
- **RN-2:** Cada Pokémon dispone de una dirección propia, estable y reconocible, que permite el acceso directo a su ficha.
- **RN-3:** El número del Pokémon se presenta con el formato canónico de la franquicia (con la almohadilla y los ceros a la izquierda que correspondan).
- **RN-4:** El nombre se presenta de forma legible y respetando la nomenclatura oficial del Pokémon.
- **RN-5:** Cada tipo se presenta asociado a su color característico; no se admiten asociaciones de color incorrectas.
- **RN-6:** Las seis estadísticas base se presentan siempre de forma visual y comparable, no solo numérica.
- **RN-7:** La información extensa (movimientos) se presenta de forma manejable, nunca como un volcado completo que abrume al usuario al abrir la ficha.
- **RN-8:** Ningún mensaje dirigido al usuario debe ser de naturaleza técnica ni atribuirle a él la responsabilidad de un fallo.
- **RN-9:** Toda ficha ofrece una vía clara de retorno al listado y orientación sobre la ubicación del usuario, con independencia de cómo se haya llegado a ella.
- **RN-10:** Una dirección que no corresponda a ningún Pokémon se gestiona con un mensaje amable y una vía de retorno, nunca con una pantalla rota.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] Al hacer clic en un Pokémon desde el listado, el usuario llega a su ficha de detalle.
- [ ] Cada Pokémon tiene una dirección propia y reconocible, y abrir esa dirección directamente lleva a su ficha completa.
- [ ] La ficha muestra nombre, número (con formato canónico) e imagen del Pokémon de forma destacada.
- [ ] La ficha permite ver al Pokémon por su cara frontal y por su cara trasera.
- [ ] La ficha muestra el o los tipos del Pokémon, cada uno con su color característico.
- [ ] La ficha muestra las seis estadísticas base representadas de forma visual y comparable, con su valor consultable.
- [ ] La ficha muestra la altura y el peso del Pokémon de forma comprensible.
- [ ] La ficha muestra las habilidades, con acceso a su descripción a demanda.
- [ ] La ficha muestra los movimientos de forma manejable, sin abrumar.
- [ ] La ficha ofrece una forma clara de volver al listado y orientación sobre la ubicación del usuario.
- [ ] Una dirección que no corresponde a ningún Pokémon se gestiona con un mensaje amable y una vía de retorno.

### 12.2 De experiencia

- [ ] La ficha se percibe como rápida al abrirse, tanto desde el listado como por enlace directo.
- [ ] La información se percibe como completa, clara y bien ordenada.
- [ ] La experiencia es satisfactoria tanto en móvil como en escritorio.
- [ ] Un fallo puntual (p. ej. una de las imágenes) no rompe el resto de la ficha.
- [ ] La presentación es coherente, cuidada y fiel a la franquicia (colores de tipo, formato de número, imágenes).
- [ ] La información extensa se revela de forma progresiva, sin abrumar al abrir la ficha.

### 12.3 De negocio

- [ ] La ficha cumple la promesa de profundidad: el usuario que entra a "saber más" encuentra información rica y fiel.
- [ ] La direccionabilidad funciona: una ficha puede abrirse, guardarse y compartirse por su dirección directa.
- [ ] La ficha preserva la confianza del usuario incluso ante fallos de red o del servicio de datos.
- [ ] La ficha invita a continuar explorando (medible por la visita a fichas adicionales).

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Profundidad de consulta dentro de la ficha:** en qué medida los usuarios consultan los bloques más allá de la cabecera (estadísticas, habilidades, movimientos). *Indica si la profundidad aporta valor.*
- **Visitas a fichas adicionales por sesión:** cuántos detalles distintos visita el usuario en una misma sesión. *Indica si la experiencia de la ficha invita a seguir explorando.*
- **Proporción de accesos por enlace directo:** qué parte de las aperturas de ficha llegan sin pasar por el listado (favoritos, enlaces compartidos, dirección escrita). *Valida la función del detalle como nodo direccionable.*
- **Uso del despliegue de habilidades y de "ver más" movimientos:** indica si la profundidad progresiva está bien calibrada y si los usuarios encuentran valor en la información extensa.
- **Rapidez percibida y objetiva:** tanto la medición real del tiempo hasta tener la ficha útil como la percepción declarada por el usuario, distinguiendo entrada desde listado y entrada directa.
- **Frecuencia de fichas no encontradas:** aperturas de direcciones que no corresponden a ningún Pokémon, como señal de enlaces caducos o errores de navegación.
- **Frecuencia de fallos visibles y uso del reintento:** indicador de fricción provocada por la red o el servicio de datos.
- **Reparto móvil / escritorio:** para validar la hipótesis de discovery de predominio móvil y priorizar en consecuencia.

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

La Vista detalle es un nodo central del producto: recibe tráfico de varias funcionalidades y es el origen de otras tantas. Estas relaciones deben tenerse en cuenta para no diseñar el detalle de forma que dificulte su evolución.

- **F-01 (Listado principal):** principal origen de tráfico hacia el detalle. La transición entre listado y detalle, y el retorno, deben ser naturales y predecibles.
- **F-03 (Búsqueda):** la búsqueda lleva al usuario a fichas concretas; el acceso resultante debe sentirse igual de completo que desde el listado.
- **F-05 (Favoritos):** la ficha es un punto natural para marcar un Pokémon como favorito, y los favoritos son una de las vías de regreso directo a la ficha. La dirección estable del detalle es lo que hace posible ese regreso.
- **F-06 (Comparador):** el detalle es un punto de partida natural ("Comparar con…") y, además, las estadísticas mostradas en la ficha son la materia prima conceptual de la comparación.
- **F-07 (Cadena de evoluciones):** la cadena evolutiva se muestra en el contexto de la ficha y enlaza con las fichas de otros Pokémon; el detalle debe poder alojar esa información y servir de destino de esos enlaces.
- **F-10 (Modo oscuro):** la presentación de la ficha —incluidos los colores de tipo y las barras de estadísticas— debe ser igual de cuidada y legible en ambos temas.
- **F-12 (Página de tipo):** los tipos mostrados en la ficha son un punto de entrada natural hacia la página de su tipo.
- **F-13 (Modo offline):** una ficha ya visitada debería poder apoyarse en contenido previo para preservar la experiencia sin conexión; las direcciones no disponibles offline deben gestionarse con amabilidad.
- **F-14 (Animaciones):** la ficha es un escaparate natural del cuidado visual del producto (por ejemplo, la aparición de las barras de estadísticas o los sprites animados).
- **F-15 (Compartir):** la direccionabilidad propia de cada ficha es la base sobre la que se construye la posibilidad de compartir un Pokémon.

> **Nota:** estas dependencias describen *qué* debe poder convivir con el detalle, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| Las estadísticas se presentan como cifras áridas, sin representación visual | El usuario no interpreta el perfil del Pokémon; se pierde la promesa de "datos legibles" | Exigir la representación visual y comparable de estadísticas como criterio de aceptación de primer nivel |
| Los colores de los tipos son incorrectos o inconsistentes | Se percibe como un error grave que daña la credibilidad ante la franquicia | Tratar la fidelidad cromática de los tipos como requisito de negocio, no como detalle estético |
| La lista de movimientos abruma al usuario | El usuario ignora una de las informaciones más valiosas y percibe desorden | Presentación progresiva y manejable de los movimientos, validada con usuarios |
| El acceso por enlace directo no funciona o se siente incompleto | Se rompe la compartibilidad y la recuperabilidad, palancas de crecimiento orgánico | Exigir paridad de experiencia entre acceso directo y acceso desde listado |
| El usuario que llega "en frío" se desorienta | Sensación de producto roto justo en el primer contacto por enlace | Garantizar orientación y vía de retorno en toda ficha, sin importar el origen |
| El servicio de datos externo falla o muestra datos a medias | Pérdida de confianza y posible confusión por información incompleta | Gestión honesta del error, vía de reintento, y evitar mostrar datos parciales que confundan |
| La ficha resulta incómoda de leer en móvil | Se descuida a la mayoría de los usuarios | Exigir paridad de calidad móvil/escritorio y atención especial a la lectura en pantalla pequeña |
| Sobrecargar la ficha con todo a la vez | Ruido visual, se pierde la jerarquía y la legibilidad | Mantener una jerarquía clara: identidad y estadísticas primero, profundidad a demanda |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Cuál es la mejor forma de ofrecer la vista frontal y la trasera del Pokémon para que ambas se aprecien sin recargar la ficha?
2. ¿Qué punto de referencia ayuda más al usuario a interpretar las barras de estadísticas (por ejemplo, respecto a un máximo conocido) sin introducir complejidad innecesaria?
3. ¿Conviene revelar la descripción de las habilidades al pasar por encima, al desplegar, o mediante ambas vías, teniendo en cuenta la accesibilidad y el uso en móvil?
4. ¿Cuál es el tamaño de la porción inicial de movimientos que equilibra dar valor y no abrumar? ¿Qué criterio de orden resulta más útil para el usuario?
5. ¿Qué grado de continuidad lateral entre fichas (saltar de un Pokémon a otro sin volver al listado) aporta valor sin sobre-ingeniería?
6. ¿Cómo debe comportarse la ficha cuando algún dato concreto no está disponible en la fuente, de modo que se preserve la solidez percibida?
7. ¿Qué forma de orientación (navegación de migas u otra) resulta más clara para quien llega por enlace directo?
8. ¿Qué mensajes concretos resultan más tranquilizadores ante un fallo o ante una ficha no encontrada? (Conviene validarlos con usuarios reales.)

---

## 17. Glosario

- **Vista detalle / Ficha de detalle:** la pantalla que presenta toda la información de un Pokémon concreto.
- **Dirección directa / Enlace directo:** la vía por la que se accede a la ficha de un Pokémon sin pasar por el listado, gracias a que cada Pokémon tiene su propia dirección estable.
- **Sprite frontal / trasero:** las imágenes del Pokémon vistas por delante y por detrás; la trasera evoca la perspectiva del entrenador en combate.
- **Tipo:** categoría elemental del Pokémon (Fuego, Agua, Planta, etc.), con un color característico interiorizado por los aficionados.
- **Estadísticas base:** los seis valores que describen el perfil del Pokémon (Puntos de Salud, Ataque, Defensa, Ataque Especial, Defensa Especial y Velocidad).
- **Profundidad progresiva:** principio de presentar primero lo esencial y revelar la información extensa solo a demanda del usuario.
- **Habilidad:** rasgo del Pokémon cuyo nombre rara vez se explica por sí solo y que requiere una descripción para comprenderse.
- **Movimientos:** conjunto, a menudo muy extenso, de acciones que un Pokémon puede aprender.
- **Navegación de migas (breadcrumb):** indicación de la ubicación del usuario dentro del producto y del camino para volver atrás.
- **Nodo direccionable:** función del detalle como destino al que se llega y se vuelve por múltiples caminos (listado, búsqueda, favoritos, enlaces compartidos, otras funcionalidades).
- **Número de Pokédex:** identificador numérico característico de cada Pokémon, con valor emocional y de reconocimiento para el usuario.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.

---

*Documento de especificación de producto F-02 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-03 — Búsqueda por nombre

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

La Búsqueda por nombre es la funcionalidad que transforma PokéApp de un escaparate que se contempla en una herramienta que se utiliza. Si el Listado Principal (F-01) es la pantalla en la que el usuario *pasea*, la búsqueda es el mecanismo con el que el usuario *llega*. Es el atajo entre una intención —"quiero ver a Charizard"— y su satisfacción inmediata, sin obligar a la persona a recorrer manualmente un conjunto de criaturas que puede no recordar dónde están ni en qué orden aparecen.

Desde una perspectiva de producto, la búsqueda cumple una promesa implícita que todo usuario contemporáneo da por sentada: que en cualquier aplicación con un catálogo se puede *escribir lo que se quiere y encontrarlo*. Esta expectativa no es negociable. Una aplicación de exploración de Pokémon sin una barra de búsqueda en su pantalla principal se percibe, hoy, como incompleta o anticuada, por muy cuidado que esté el resto del producto. La búsqueda no es un lujo: es el cumplimiento de un contrato tácito con el usuario.

La búsqueda desempeña tres funciones simultáneas para el negocio. En primer lugar, actúa como **acelerador de intención**: reduce drásticamente el número de pasos entre el deseo del usuario y el contenido que lo satisface, lo que se traduce en sesiones más eficientes y en una mayor probabilidad de que el usuario llegue al detalle que buscaba. En segundo lugar, funciona como **reductor de fricción para el usuario que ya sabe lo que quiere**: el visitante que llega con un objetivo concreto no debería verse obligado a comportarse como un visitante que solo quiere curiosear. En tercer lugar, es un **instrumento de descubrimiento asistido**: cuando el usuario escribe solo una parte de un nombre, la búsqueda le devuelve una familia de coincidencias que puede ampliar su intención original y llevarle a Pokémon que no tenía en mente.

El resultado de negocio que esta funcionalidad debe entregar es una sensación de poder y de control: el usuario teclea, y la aplicación responde de inmediato acercándole exactamente lo que pedía. Cuando no existe coincidencia, la aplicación no debe abandonar al usuario en un vacío silencioso, sino acompañarle con una explicación amable y una sugerencia que le devuelva al camino. Y cuando el usuario termina de buscar, la limpieza de la búsqueda debe devolverle, sin sobresaltos, exactamente a la experiencia de exploración que tenía antes de empezar.

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: el *cómo* queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 Por qué la búsqueda es una funcionalidad imprescindible

Existen funcionalidades que aportan valor incremental y funcionalidades cuya ausencia genera, por sí sola, una sensación de carencia. La búsqueda pertenece a esta segunda categoría. La hemos clasificado, junto con el negocio, como funcionalidad *imprescindible* (must have) precisamente porque su ausencia no se percibe como "una característica menos", sino como un *defecto*. El usuario que no encuentra una barra de búsqueda en la pantalla principal de un catálogo no piensa "qué pena que no la tengan"; piensa "esto está incompleto" o "esto no está terminado".

Esta asimetría tiene una consecuencia estratégica directa: el retorno de invertir en la búsqueda no se mide únicamente por el valor positivo que aporta, sino también por el daño reputacional que evita. Una búsqueda bien resuelta pasa casi desapercibida, porque cumple exactamente lo que se espera de ella; una búsqueda ausente o defectuosa se nota de inmediato y contamina la percepción de calidad del producto entero.

### 2.2 El comportamiento de búsqueda como señal de intención de alto valor

Un usuario que escribe en la barra de búsqueda nos está regalando una señal valiosísima: nos dice exactamente qué quiere. A diferencia del usuario que pasea por el listado, cuya intención es difusa, el usuario que busca expresa una intención explícita y concreta. Atender bien esa intención es una de las formas más rentables de generar satisfacción, porque estamos respondiendo a una petición que el propio usuario ha formulado.

Esto convierte a la búsqueda en un punto de palanca para las métricas de conversión. El usuario que busca está, por definición, más cerca de llegar a una ficha de detalle que el usuario que solo explora. Si la búsqueda funciona bien, ese usuario llega a su destino en segundos; si la búsqueda falla, perdemos a un usuario que nos había dicho exactamente lo que quería, lo cual es la peor forma posible de perder a un usuario.

### 2.3 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional. La búsqueda encaja en ese marco como una de las piezas que componen el núcleo mínimo de un producto creíble: listado, detalle, búsqueda y filtrado. Sin estas cuatro piezas, no hay una "aplicación de exploración de Pokémon"; hay, como mucho, una galería. La búsqueda, además, tiene un coste de concepto bajo para el usuario —todo el mundo sabe usar una barra de búsqueda— y un impacto percibido alto, lo que la convierte en una inversión de excelente relación valor/esfuerzo dentro del backlog inicial.

### 2.4 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. ha identificado la búsqueda como una funcionalidad con influencia directa sobre varias métricas clave:

- **Tiempo hasta el contenido deseado:** la búsqueda comprime el recorrido entre la apertura de la aplicación y la llegada a la ficha que el usuario quería ver. Cuanto más corto sea ese recorrido, mayor es la satisfacción y menor el abandono por frustración.
- **Conversión a detalle:** el usuario que busca tiene una intención explícita; una búsqueda eficaz dispara la conversión búsqueda → detalle.
- **Profundidad y eficiencia de sesión:** una búsqueda fluida permite encadenar varias consultas en una misma sesión (ver un Pokémon, volver, buscar otro), incrementando el valor obtenido por visita.
- **Retención de la persona orientada a tarea:** el usuario que viene a consultar algo concreto vuelve si la consulta es rápida y fiable; se va para no volver si tiene que pelear con la herramienta.
- **Percepción de calidad global:** por su carácter de funcionalidad "esperada", la búsqueda actúa como un sello de completitud que eleva la confianza en el conjunto del producto.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Una búsqueda que responde con retraso rompe la sensación de inmediatez y hace que el usuario dude de si la aplicación le ha entendido. Una búsqueda que no encuentra coincidencias parciales —que obliga a escribir el nombre completo y exacto— frustra al usuario que recuerda *aproximadamente* lo que quiere, que es la mayoría. Una búsqueda que ante la ausencia de resultados deja una pantalla vacía y muda transmite la sensación de que algo se ha roto. Y una búsqueda que, al limpiarse, no devuelve al usuario a la exploración tal y como estaba, genera desorientación y desconfianza precisamente en el momento del retorno. En todos estos casos, el daño no se queda en la barra de búsqueda: se proyecta sobre la percepción de fiabilidad de todo el producto.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles. Se expresan deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario que sepa, aunque sea aproximadamente, qué Pokémon quiere encontrar, pueda llegar a él escribiendo, y obtener una respuesta que se sienta inmediata, sin necesidad de recordar el nombre exacto ni de recorrer el listado manualmente.

### 3.2 Objetivos secundarios

- **OR-1 — Inmediatez:** los resultados se actualizan a medida que el usuario escribe, transmitiendo la sensación de que la aplicación responde en tiempo real.
- **OR-2 — Tolerancia:** la búsqueda funciona con fragmentos de nombre, no solo con el nombre completo, acomodando la memoria imperfecta del usuario.
- **OR-3 — Acompañamiento:** cuando no hay coincidencias, el usuario recibe una explicación amable y una sugerencia útil, nunca un vacío silencioso.
- **OR-4 — Reversibilidad:** el usuario puede limpiar la búsqueda con un gesto sencillo y volver exactamente a la exploración previa, sin pérdidas ni sobresaltos.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** La búsqueda es la vía más rápida y satisfactoria de llegar a cualquier Pokémon en PokéApp.
>
> - **KR-1:** Que una mayoría amplia de las búsquedas iniciadas terminen en una visita a una ficha de detalle.
> - **KR-2:** Que la proporción de búsquedas que no devuelven ningún resultado se mantenga por debajo de un umbral razonable definido por negocio.
> - **KR-3:** Que el usuario perciba la respuesta de la búsqueda como "instantánea" (medida tanto objetivamente como mediante percepción declarada).
> - **KR-4:** Que la limpieza de la búsqueda devuelva al usuario a la exploración sin errores ni desorientación en la práctica totalidad de los casos.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas, pruebas de usabilidad con prototipos y observación de sesiones reales centradas específicamente en el comportamiento de búsqueda. A continuación se sintetizan los hallazgos más relevantes. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — La gente recuerda fragmentos, no nombres exactos.** Una proporción muy notable de los usuarios observados escribió solo el comienzo de un nombre ("char", "pika", "bulba") esperando que la aplicación completara el resto. Muchos no recordaban si el Pokémon era "Charmander" o "Charmeleon", pero sí recordaban la sílaba inicial. De aquí se deriva una necesidad de negocio inequívoca: la búsqueda debe encontrar coincidencias a partir de fragmentos parciales, no exigir el nombre completo ni exacto.

**Hallazgo 2 — La inmediatez es la expectativa por defecto.** Los usuarios esperan ver resultados *mientras* escriben, no después de pulsar un botón. Cuando los resultados tardaban en aparecer o exigían una acción explícita de confirmación, los participantes manifestaban desconcierto ("¿no funciona?") o repetían la acción innecesariamente. La necesidad de negocio es que la búsqueda transmita una respuesta viva y continua a medida que se teclea.

**Hallazgo 3 — Una búsqueda demasiado "nerviosa" genera ruido.** En las pruebas con prototipos que reaccionaban a cada pulsación sin ningún margen, los usuarios percibían un parpadeo molesto de resultados que cambiaban con cada letra antes de que terminaran de escribir. Esto generó una necesidad sutil pero importante: la búsqueda debe sentirse inmediata, pero también *serena*; debe esperar a que el usuario termine de expresar su intención antes de comprometerse con un resultado, sin que esa espera se perciba como lentitud.

**Hallazgo 4 — El "no hay resultados" es un momento de máxima fragilidad.** Cuando una búsqueda no devolvía nada y la pantalla simplemente se quedaba vacía, los usuarios interpretaban mayoritariamente que la aplicación se había roto, no que su término no existía. Algunos llegaron a recargar la aplicación. La necesidad es convertir el estado de "sin resultados" en un momento de acompañamiento: explicar con amabilidad que no se ha encontrado nada y sugerir cómo continuar.

**Hallazgo 5 — Limpiar la búsqueda debe ser tan fácil como iniciarla.** Los usuarios esperaban una forma evidente y rápida de borrar lo escrito y volver a la exploración completa, sin tener que borrar carácter a carácter. La ausencia de un gesto claro de limpieza generaba la sensación de quedar "atrapado" en un resultado de búsqueda. La necesidad es ofrecer una vía visible e inequívoca para limpiar la búsqueda de una sola acción.

**Hallazgo 6 — El retorno tras buscar debe ser predecible.** Varios participantes, tras limpiar una búsqueda, esperaban encontrarse de nuevo en el mismo punto de exploración en el que estaban antes de buscar, y se desorientaban si la aplicación los dejaba en un lugar distinto o "reiniciado" de forma inesperada. La necesidad es que la transición entre buscar y volver a explorar sea coherente y no penalice al usuario por haber usado la búsqueda.

### 4.2 Hallazgos cuantitativos

- Una mayoría amplia de los participantes intentó usar la búsqueda como **primer recurso** cuando tenía un Pokémon concreto en mente, por delante de recorrer el listado.
- Una proporción muy alta de las búsquedas observadas se realizó con **fragmentos parciales** del nombre, no con el nombre completo.
- Una gran parte de los participantes declaró que esperaba ver resultados **"según escribe"**, sin necesidad de pulsar ningún botón de confirmación.
- Casi la totalidad consideró "molesto" o "muy molesto" que una búsqueda sin resultados no ofreciera ninguna explicación.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: la búsqueda debe encontrar por fragmentos, responder con sensación de inmediatez pero sin nerviosismo, acompañar el estado sin resultados con explicación y sugerencia, ofrecer una limpieza evidente de un solo gesto y garantizar un retorno predecible a la exploración. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "La estratega que va al grano"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora competitiva. Usa PokéApp como herramienta de consulta rápida y casi siempre sabe qué Pokémon quiere ver. Abre la aplicación, escribe y espera llegar a la ficha en segundos.
**Necesidad respecto a la búsqueda:** una vía directísima desde el nombre (o su fragmento) hasta el detalle, sin obligarla a recorrer el listado.
**Qué le haría volver:** que cada consulta sea instantánea y fiable; que la herramienta no le haga perder tiempo.
**Qué le expulsaría:** tener que escribir el nombre completo y exacto, o que la búsqueda tarde en responder.

### 5.2 Persona secundaria — "El nostálgico de memoria difusa"

**Nombre:** Carlos, 31 años.
**Contexto:** creció con la primera generación, pero no recuerda los nombres con precisión. Recuerda sílabas, comienzos, parecidos ("¿era Char-algo?").
**Necesidad respecto a la búsqueda:** que escribir un fragmento le devuelva la familia de Pokémon relacionados para reconocer el que buscaba.
**Qué le haría volver:** la sensación de que la aplicación "le entiende" aunque no recuerde el nombre exacto.
**Qué le expulsaría:** una búsqueda intransigente que no encuentra nada si no escribe el nombre perfecto.

### 5.3 Persona terciaria — "El curioso que prueba palabras"

**Nombre:** Marc, 16 años.
**Contexto:** conoce poco la primera generación. A veces escribe en la búsqueda términos que cree que existen pero no, o nombres de Pokémon de otras generaciones que no están en el alcance inicial.
**Necesidad respecto a la búsqueda:** que cuando no encuentre nada, la aplicación le explique con amabilidad y le sugiera cómo seguir, en lugar de dejarle ante un vacío.
**Qué le haría volver:** sentirse acompañado incluso cuando se equivoca al escribir.
**Qué le expulsaría:** un "sin resultados" mudo que le haga pensar que la aplicación está rota.

### 5.4 Matriz de prioridad

Para esta funcionalidad, las tres personas se atienden simultáneamente, pero ante un conflicto de diseño la prioridad es: **estratega > nostálgico de memoria difusa > curioso que prueba palabras**. La razón es que la búsqueda es, ante todo, una herramienta de eficiencia para quien tiene una intención concreta; la tolerancia a la memoria difusa y el acompañamiento ante el error son refinamientos imprescindibles, pero la razón de ser de la búsqueda es llevar rápido a quien sabe lo que quiere. Conviene subrayar que esta prioridad es justo la inversa de la del Listado Principal (F-01), donde primaba la exploración: búsqueda y listado son complementarios precisamente porque sirven a intenciones opuestas del mismo usuario.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* sé exactamente qué Pokémon quiero ver, *quiero* escribir su nombre y llegar a él de inmediato, *para* no perder tiempo recorriendo el listado.
- **JTBD-2:** *Cuando* recuerdo solo una parte del nombre, *quiero* escribir ese fragmento y ver todas las coincidencias, *para* reconocer entre ellas el Pokémon que tenía en mente.
- **JTBD-3:** *Cuando* escribo, *quiero* ver cómo los resultados se ajustan a lo que tecleo, *para* sentir que la aplicación me responde y corregir sobre la marcha.
- **JTBD-4:** *Cuando* mi búsqueda no encuentra nada, *quiero* entender por qué y saber qué puedo intentar a continuación, *para* no quedarme bloqueado ni pensar que la aplicación está rota.
- **JTBD-5:** *Cuando* termino de buscar, *quiero* limpiar la búsqueda con un solo gesto y volver a explorar como estaba, *para* seguir usando la aplicación sin fricción.
- **JTBD-6:** *Cuando* encuentro entre los resultados el Pokémon que buscaba, *quiero* acceder a su detalle directamente, *para* profundizar en él sin pasos intermedios.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Búsqueda directa con nombre completo.** Lucía sabe que quiere ver a Pikachu. Abre la aplicación, escribe "pikachu" en la barra de búsqueda y, a medida que escribe, el conjunto mostrado se reduce hasta dejar a Pikachu. Accede a su ficha. *Resultado esperado:* Lucía llega a su destino en segundos, con la sensación de que la herramienta es directa y fiable.

**Escenario B — Búsqueda por fragmento que devuelve una familia.** Carlos recuerda que el Pokémon que busca empieza por "char" pero no sabe si es Charmander, Charmeleon o Charizard. Escribe "char" y la aplicación le muestra los tres. Reconoce al que buscaba y entra en su detalle. *Resultado esperado:* la búsqueda parcial le devuelve la familia completa y le permite reconocer su objetivo. Este escenario corresponde directamente al criterio de aceptación: buscar "char" devuelve Charmander, Charmeleon y Charizard.

**Escenario C — Búsqueda sin resultados.** Marc escribe el nombre de un Pokémon que no pertenece a la primera generación, o comete un error al teclear. La aplicación no encuentra coincidencias. En lugar de una pantalla vacía, Marc recibe un mensaje amable que le explica que no se ha encontrado nada y una sugerencia para continuar (por ejemplo, revisar lo escrito o probar con otro término). *Resultado esperado:* Marc entiende qué ha pasado, no piensa que la aplicación esté rota y sabe cómo seguir.

**Escenario D — Limpieza de la búsqueda y retorno a la exploración.** Lucía ha buscado, ha consultado lo que quería y ahora desea volver a explorar libremente. Pulsa el gesto de limpieza (la X) y la barra se vacía; la aplicación la devuelve a la exploración completa de forma coherente, sin dejarla en un estado roto ni desorientada respecto a por dónde iba. *Resultado esperado:* el retorno es limpio y predecible, y la exploración por bloques del listado vuelve a funcionar con normalidad.

**Escenario E — Refinamiento progresivo.** Un usuario empieza escribiendo "char", ve los tres resultados y, al recordar que buscaba la evolución final, añade más letras hasta "chariz", quedándose solo con Charizard. *Resultado esperado:* la búsqueda acompaña el refinamiento del usuario sin saltos bruscos ni parpadeos molestos, reaccionando con serenidad a cada ajuste de la intención.

**Escenario F — Búsqueda como punto de partida de otra funcionalidad.** Un usuario que quiere comparar dos Pokémon (F-06) o armar un equipo (F-09) utiliza la búsqueda para localizar rápidamente cada uno de ellos. *Resultado esperado:* la búsqueda actúa como acelerador transversal hacia el resto del producto, no como un compartimento aislado.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-03.1 — Buscar escribiendo en la pantalla principal

> **Como** usuario con un Pokémon en mente,
> **quiero** encontrar una barra de búsqueda visible en la pantalla principal,
> **para** empezar a buscar sin tener que ir a otra parte de la aplicación.

**Criterios (perspectiva de usuario):**
- La barra de búsqueda es visible y reconocible en la pantalla principal.
- Puedo empezar a escribir sin pasos previos ni configuración.

### HU-03.2 — Ver resultados a medida que escribo

> **Como** usuario que busca,
> **quiero** que los resultados se ajusten mientras escribo,
> **para** sentir que la aplicación me responde en tiempo real y corregir sobre la marcha.

**Criterios:**
- A medida que escribo, el conjunto mostrado se ajusta a lo que he tecleado.
- No necesito pulsar ningún botón para que la búsqueda actúe.
- La respuesta se percibe inmediata, pero sin un parpadeo molesto a cada letra.

### HU-03.3 — Encontrar por fragmentos del nombre

> **Como** usuario que no recuerda el nombre exacto,
> **quiero** escribir solo una parte del nombre y ver todas las coincidencias,
> **para** reconocer entre ellas el Pokémon que buscaba.

**Criterios:**
- Escribir un fragmento devuelve todos los Pokémon cuyo nombre lo contiene de forma reconocible.
- En particular, escribir "char" devuelve Charmander, Charmeleon y Charizard.
- No se me exige escribir el nombre completo ni exacto para obtener coincidencias.

### HU-03.4 — Entender cuándo no hay resultados

> **Como** usuario cuya búsqueda no encuentra nada,
> **quiero** un mensaje claro y una sugerencia,
> **para** entender qué ha pasado y saber cómo continuar.

**Criterios:**
- Si no hay coincidencias, recibo un mensaje amable y no técnico.
- El mensaje incluye una sugerencia útil sobre cómo seguir.
- La pantalla no se queda vacía ni me hace pensar que la aplicación está rota.

### HU-03.5 — Limpiar la búsqueda con un gesto

> **Como** usuario que ha terminado de buscar,
> **quiero** limpiar la búsqueda con una sola acción,
> **para** volver a la exploración sin borrar carácter a carácter.

**Criterios:**
- Existe una forma visible e inequívoca de limpiar la búsqueda (una X).
- Al limpiar, la barra queda vacía y vuelvo a la exploración completa.
- El retorno a la exploración es coherente y no me deja en un estado roto.

### HU-03.6 — Saltar al detalle desde un resultado

> **Como** usuario que ha encontrado lo que buscaba,
> **quiero** acceder al detalle del Pokémon directamente desde el resultado,
> **para** profundizar en él sin pasos intermedios.

**Criterios:**
- Desde cualquier resultado de búsqueda puedo llegar a su ficha de detalle.
- La transición es natural y puedo volver a la búsqueda o a la exploración.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Presencia y disponibilidad de la búsqueda

- La búsqueda debe estar disponible de forma visible en la pantalla principal, donde el usuario espera encontrarla.
- El usuario debe poder iniciar una búsqueda sin pasos previos, configuración ni cambios de pantalla.

### 9.2 Búsqueda en tiempo real

- Los resultados deben ajustarse a medida que el usuario escribe, sin requerir una acción explícita de confirmación.
- La respuesta debe percibirse como inmediata, transmitiendo que la aplicación reacciona a lo que se teclea.
- Al mismo tiempo, la búsqueda debe comportarse con serenidad: debe esperar a que el usuario termine de expresar su intención antes de comprometerse con un resultado, evitando un parpadeo molesto a cada pulsación. (El documento maestro orienta esta espera en torno a una breve pausa tras dejar de escribir; el calibrado fino es decisión del equipo.)

### 9.3 Coincidencia por fragmentos

- La búsqueda debe encontrar coincidencias tanto por el nombre completo como por fragmentos parciales del nombre.
- El comportamiento esperado, recogido como criterio, es que un fragmento como "char" devuelva la familia de Pokémon cuyo nombre lo contiene de forma reconocible (Charmander, Charmeleon, Charizard).
- No debe exigirse al usuario precisión total en el nombre para obtener resultados útiles.

### 9.4 Estado sin resultados

- Cuando una búsqueda no devuelve coincidencias, debe mostrarse un mensaje amable, honesto y no técnico.
- El mensaje debe incluir una sugerencia que oriente al usuario sobre cómo continuar.
- En ningún caso el usuario debe enfrentarse a una pantalla vacía sin explicación.

### 9.5 Limpieza de la búsqueda

- Debe existir una forma visible e inequívoca de limpiar la búsqueda de un solo gesto (la X).
- Al limpiar, la barra debe quedar vacía y el usuario debe volver a la experiencia de exploración completa.

### 9.6 Convivencia con la exploración por bloques

- La búsqueda opera sobre el conjunto de Pokémon que presenta el listado principal (F-01), que se recorre por bloques.
- Al limpiar la búsqueda, el recorrido por bloques debe volver a funcionar con normalidad, sin quedar en un estado inconsistente ni "roto". Este es un comportamiento explícitamente exigido: la búsqueda no debe romper la paginación cuando se limpia.
- Mientras hay una búsqueda activa, el comportamiento del recorrido debe ser coherente con el subconjunto de resultados mostrado.

### 9.7 Continuidad hacia el detalle

- Desde cualquier resultado de búsqueda, el usuario debe poder acceder al detalle del Pokémon correspondiente.
- El acceso al detalle y el regreso a la búsqueda o a la exploración deben ser naturales y predecibles.

### 9.8 Alcance del contenido

- La búsqueda opera sobre los Pokémon de la primera generación (Kanto), que constituyen el alcance de la versión inicial del producto, tal como establece el documento de requisitos maestro.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Inmediatez:** la búsqueda debe sentirse instantánea; el usuario no debería percibir una espera entre teclear y ver el resultado ajustarse.
- **Serenidad:** la búsqueda debe reaccionar sin nerviosismo, evitando que los resultados parpadeen o salten de forma molesta mientras el usuario aún está escribiendo.
- **Claridad del estado:** en todo momento debe quedar claro si se está buscando, si hay resultados, si no los hay o si se ha limpiado la búsqueda.
- **Amabilidad ante el vacío:** el estado sin resultados debe ser un momento de acompañamiento, no de abandono.
- **Reversibilidad sin coste:** limpiar la búsqueda y volver a explorar debe ser tan natural como iniciar la búsqueda, sin penalización ni desorientación.
- **Adaptación al dispositivo:** la búsqueda debe ser cómoda tanto en móvil como en escritorio, teniendo en cuenta que escribir en un teclado táctil tiene sus propias particularidades.
- **Accesibilidad:** la búsqueda debe ser utilizable por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** La búsqueda opera exclusivamente sobre los Pokémon de la primera generación (Kanto) en la versión inicial.
- **RN-2:** La búsqueda debe encontrar coincidencias por fragmentos parciales del nombre, no solo por el nombre completo.
- **RN-3:** La coincidencia no debe depender de detalles que el usuario no controla con facilidad, como mayúsculas o acentos; el usuario debe poder encontrar lo que busca escribiendo de forma natural.
- **RN-4:** La búsqueda debe actualizar los resultados a medida que el usuario escribe, sin exigir una acción de confirmación.
- **RN-5:** Ningún mensaje dirigido al usuario debe ser de naturaleza técnica ni atribuirle a él la responsabilidad de no encontrar resultados.
- **RN-6:** El estado sin resultados debe acompañarse siempre de un mensaje y de una sugerencia para continuar.
- **RN-7:** La limpieza de la búsqueda debe devolver al usuario a la exploración completa sin romper el recorrido por bloques del listado.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] La barra de búsqueda está visible y disponible en la pantalla principal.
- [ ] Los resultados se ajustan a medida que el usuario escribe, sin necesidad de pulsar ningún botón.
- [ ] Buscar un fragmento devuelve todas las coincidencias parciales; en particular, "char" devuelve Charmander, Charmeleon y Charizard.
- [ ] La búsqueda funciona escribiendo de forma natural, sin depender de mayúsculas ni acentos.
- [ ] Cuando no hay coincidencias, se muestra un mensaje amable con una sugerencia, y nunca una pantalla vacía sin explicación.
- [ ] Existe una forma visible (una X) de limpiar la búsqueda de un solo gesto.
- [ ] Al limpiar la búsqueda, el usuario vuelve a la exploración completa y el recorrido por bloques del listado vuelve a funcionar con normalidad.
- [ ] Desde cualquier resultado de búsqueda, el usuario puede acceder al detalle del Pokémon y volver.

### 12.2 De experiencia

- [ ] La búsqueda se percibe como inmediata al teclear.
- [ ] La búsqueda no produce un parpadeo molesto de resultados mientras el usuario escribe.
- [ ] La experiencia es satisfactoria tanto en móvil como en escritorio.
- [ ] El estado sin resultados se percibe como acompañamiento, no como un fallo.

### 12.3 De negocio

- [ ] La búsqueda reduce de forma evidente el tiempo necesario para llegar a un Pokémon concreto.
- [ ] La búsqueda incrementa la conversión a detalle frente a la exploración manual (medible).
- [ ] La búsqueda preserva la confianza del usuario incluso cuando no encuentra resultados o cuando se limpia.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Tasa de uso de la búsqueda:** proporción de sesiones en las que el usuario utiliza la búsqueda. *Indica cuán necesaria y descubrible resulta.*
- **Conversión búsqueda → detalle:** proporción de búsquedas que terminan en una visita a una ficha de detalle. *Indicador clave de que la búsqueda cumple su función de acelerador de intención.*
- **Tasa de búsquedas sin resultados:** proporción de búsquedas que no devuelven coincidencias. *Cuanto más baja, mejor; permite detectar términos esperados que no se encuentran y oportunidades de mejora.*
- **Uso de fragmentos parciales:** en qué medida los usuarios buscan por fragmentos frente a nombres completos. *Valida la hipótesis de discovery sobre la memoria imperfecta.*
- **Uso del gesto de limpieza:** frecuencia con la que se limpia la búsqueda y comportamiento posterior. *Indica si el retorno a la exploración funciona como se espera.*
- **Inmediatez percibida y objetiva:** tanto la medición real del tiempo hasta tener resultados útiles como la percepción declarada por el usuario.
- **Refinamiento de la búsqueda:** con qué frecuencia los usuarios ajustan progresivamente lo que escriben. *Indica si la búsqueda acompaña bien la corrección de la intención.*

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

La búsqueda es una funcionalidad transversal que se apoya en el listado y sirve de palanca para buena parte del backlog. Estas relaciones deben tenerse en cuenta para no diseñar la búsqueda de forma que dificulte su evolución.

- **F-01 (Listado principal):** la búsqueda vive sobre la pantalla principal y opera sobre el conjunto que el listado presenta. Su convivencia con el recorrido por bloques es crítica: al limpiar la búsqueda, el recorrido debe volver a funcionar sin romperse.
- **F-02 (Detalle):** la búsqueda es un origen directo de tráfico hacia el detalle. La transición desde un resultado hasta la ficha debe ser natural.
- **F-04 (Filtro por tipo):** búsqueda y filtro deben poder combinarse de forma coherente, de modo que el usuario pueda acotar simultáneamente por nombre y por tipo sin que una funcionalidad anule a la otra.
- **F-05 (Favoritos):** el usuario puede usar la búsqueda para localizar rápidamente un Pokémon que desea marcar como favorito.
- **F-06 (Comparador) y F-09 (Constructor de equipo):** la búsqueda es un acelerador natural para localizar los Pokémon que el usuario quiere comparar o incorporar a un equipo.
- **F-10 (Modo oscuro):** la presentación de la búsqueda, de sus resultados y del estado sin resultados debe ser igual de cuidada en ambos temas.
- **F-11 (Historial de búsquedas):** se construye directamente sobre esta funcionalidad, recordando las últimas búsquedas del usuario; el diseño de la búsqueda debe contemplar esta evolución sin obstaculizarla.
- **F-13 (Modo offline):** en situaciones sin conexión, la búsqueda debe comportarse de forma coherente con el contenido disponible, sin transmitir una sensación de rotura.

> **Nota:** estas dependencias describen *qué* debe poder convivir con la búsqueda, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| La búsqueda responde con retraso perceptible | Se rompe la sensación de inmediatez; el usuario duda de si ha sido entendido | Tratar la inmediatez percibida como criterio de aceptación de primer nivel |
| La búsqueda exige el nombre completo y exacto | Frustra a la mayoría de usuarios, que recuerdan fragmentos | Exigir coincidencia por fragmentos como necesidad funcional, no como mejora opcional |
| La búsqueda parpadea o salta a cada letra | Ruido visual, sensación de fragilidad | Equilibrar inmediatez y serenidad; validar la sensación con usuarios |
| El estado "sin resultados" deja una pantalla vacía | El usuario cree que la aplicación está rota y abandona | Convertir el vacío en acompañamiento: mensaje amable y sugerencia siempre |
| Limpiar la búsqueda deja el listado en un estado inconsistente | Desorientación y desconfianza en el momento del retorno | Exigir que la limpieza no rompa el recorrido por bloques (criterio de aceptación) |
| La búsqueda y el filtro por tipo entran en conflicto | Comportamiento impredecible al combinar acotaciones | Validar la convivencia con F-04 antes de dar la funcionalidad por cerrada |
| El usuario no encuentra cómo limpiar la búsqueda | Sensación de quedar "atrapado" en un resultado | Hacer la limpieza visible e inequívoca, de un solo gesto |
| Diferencias por mayúsculas o acentos impiden encontrar | El usuario no encuentra algo que sí existe y culpa al producto | Búsqueda tolerante a la forma de escribir; validar con casos reales |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Cuál es el equilibrio óptimo entre inmediatez y serenidad de la respuesta? El documento maestro orienta una breve pausa tras dejar de escribir; ¿es la adecuada para nuestro caso o conviene ajustarla con usuarios reales?
2. ¿Cómo debe comportarse la búsqueda respecto al recorrido por bloques mientras hay resultados activos? ¿Y cómo debe restaurarse exactamente la exploración al limpiar?
3. ¿Qué grado de tolerancia debe tener la coincidencia (fragmentos en cualquier posición del nombre, solo al comienzo, tolerancia a pequeños errores de tecleo)? ¿Hasta dónde merece la pena llegar en la versión inicial?
4. ¿Qué mensaje y qué sugerencia resultan más tranquilizadores y útiles ante una búsqueda sin resultados? (Conviene validarlos con usuarios reales.)
5. ¿Cómo deben combinarse búsqueda y filtro por tipo (F-04) para que el usuario perciba un comportamiento coherente y predecible?
6. ¿Conviene mostrar alguna pista del número de coincidencias o del estado de la búsqueda, o sería ruido innecesario?
7. ¿Qué consideraciones específicas plantea la búsqueda en móvil (teclado táctil, espacio, foco) frente a escritorio?

---

## 17. Glosario

- **Búsqueda por nombre:** mecanismo que permite localizar un Pokémon escribiendo su nombre o un fragmento de él en la pantalla principal.
- **Búsqueda en tiempo real:** comportamiento por el cual los resultados se ajustan a medida que el usuario escribe, sin necesidad de confirmar la acción.
- **Coincidencia parcial / por fragmentos:** capacidad de encontrar un Pokémon escribiendo solo una parte de su nombre (p. ej. "char" para Charmander, Charmeleon y Charizard).
- **Estado sin resultados:** situación en la que una búsqueda no devuelve coincidencias; debe acompañarse de un mensaje amable y una sugerencia.
- **Limpieza de la búsqueda:** gesto (la X) que vacía la barra de búsqueda y devuelve al usuario a la exploración completa.
- **Recorrido por bloques:** forma de navegar el conjunto de Pokémon en grupos sucesivos, propia del listado principal, que la búsqueda no debe romper al limpiarse.
- **Acelerador de intención:** función de la búsqueda como atajo entre lo que el usuario quiere y el contenido que lo satisface.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.
- **Inmediatez percibida:** la sensación de instantaneidad del usuario, que puede diferir de la velocidad técnica real y que es la que importa para la experiencia.

---

*Documento de especificación de producto F-03 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-04 — Filtro por tipo

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

El Filtro por tipo es la primera herramienta de *acotación intencionada* que PokéApp pone en manos del usuario. Si el listado principal (F-01) responde a la pregunta "¿qué hay aquí?" y la búsqueda por nombre (F-03) responde a "¿dónde está el Pokémon que ya conozco?", el filtro por tipo responde a una pregunta cualitativamente distinta y mucho más rica para el negocio: "¿qué Pokémon cumplen un criterio que me interesa?". Es el salto desde la exploración pasiva y el reconocimiento puntual hacia la consulta orientada por atributos, que es donde reside buena parte del valor diferencial de una Pokédex moderna frente a un simple álbum de imágenes.

El tipo es, dentro del universo Pokémon, el atributo organizador por excelencia. Estructura el conocimiento del aficionado, condiciona las decisiones del jugador competitivo y constituye el primer eje mental con el que casi cualquier persona categoriza a estas criaturas. Por ello, ofrecer un filtro por tipo no es un adorno: es reconocer y respetar el modelo mental con el que el usuario ya piensa los Pokémon. Cuando un usuario quiere "ver todos los de Agua" o "encontrar Pokémon que sean a la vez Agua y Volador", está expresando una intención que el producto debe poder satisfacer con naturalidad y sin fricción.

Desde una perspectiva de producto, esta funcionalidad cumple tres propósitos simultáneos. Primero, **empodera al usuario** dándole control sobre lo que ve, transformando un conjunto extenso en un subconjunto manejable y significativo. Segundo, **activa el modelo mental por tipos**, que es la antesala natural de funcionalidades de mayor valor como el comparador (F-06), el constructor de equipos (F-09) y el simulador de combate (F-08), todas ellas atravesadas por la lógica de tipos. Tercero, **convive con la búsqueda por nombre (F-03)** para componer consultas combinadas, multiplicando la precisión con la que el usuario llega a lo que quiere.

El resultado de negocio esperado es doble: que el usuario sienta que la aplicación "le entiende" y le obedece —seleccionar un tipo y ver al instante solo lo relevante—, y que esa sensación de control alimente sesiones más largas, más profundas y más recurrentes. Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios de aceptación. No prescribe soluciones técnicas: el *cómo* queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 El tipo como eje natural de organización

En el universo Pokémon, el tipo no es un metadato más: es la categoría primaria con la que el aficionado organiza su conocimiento. Antes incluso de recordar nombres o números, muchos usuarios piensan en términos de "los de fuego", "los de agua" o "los planta". Esta forma de pensar no es accidental, sino que está profundamente arraigada en la mecánica de la franquicia, donde el tipo determina fortalezas, debilidades, inmunidades y, en última instancia, el resultado de un combate. Construir un filtro por tipo es, por tanto, alinear el producto con la estructura cognitiva que el usuario ya trae consigo.

Una Pokédex que no permitiera filtrar por tipo obligaría al usuario a recorrer manualmente el conjunto completo cada vez que le interesara una categoría, una fricción que contradice frontalmente la promesa de una herramienta de consulta. El filtro por tipo elimina esa fricción y, al hacerlo, eleva la aplicación de "catálogo bonito" a "herramienta útil".

### 2.2 Encaje con la estrategia de salida a mercado

El filtro por tipo está clasificado como **MUST HAVE** en el documento maestro de requisitos, al mismo nivel que el listado, el detalle, la búsqueda y los favoritos. Esta clasificación no es casual: el equipo de negocio entiende que el conjunto mínimo de funcionalidades que hace creíble a una Pokédex incluye necesariamente la capacidad de acotar por tipo. Sin él, el producto se percibiría incompleto incluso en una demostración inicial, y la propuesta de valor de "explorar con datos reales" quedaría coja en su dimensión más reconocible.

Además, el filtro por tipo es una inversión con retorno compuesto: el conocimiento de los tipos, sus colores y su semántica que se consolida aquí se reutiliza en el detalle (F-02), el comparador (F-06), la página de tipo (F-12) y el constructor de equipos (F-09). Acertar con la representación del tipo en esta funcionalidad sienta las bases de coherencia para todo el producto.

### 2.3 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. ha identificado el filtro por tipo como una palanca relevante sobre varias métricas clave:

- **Profundidad y precisión de sesión:** un filtro eficaz permite al usuario llegar antes a lo que le interesa, lo que reduce la frustración y aumenta la probabilidad de que la sesión termine en una acción de valor (visitar un detalle, marcar un favorito, iniciar una comparación).
- **Activación de funcionalidades avanzadas:** filtrar por tipo es, a menudo, el primer paso de un flujo estratégico ("quiero un equipo equilibrado, déjame ver qué tipos tengo poco cubiertos"). El filtro alimenta el embudo hacia el comparador y el constructor de equipos.
- **Retención del usuario estratega:** el perfil de usuario más exigente —el jugador competitivo— valora especialmente las herramientas de acotación. Un filtro pobre o limitado lo expulsa hacia competidores; uno excelente lo fideliza.
- **Percepción de completitud del producto:** la mera presencia de un filtro por tipo, bien resuelto, comunica que PokéApp es una herramienta seria y no un mero escaparate.

### 2.4 Alineación con la propuesta de valor

La propuesta de valor de PokéApp es "explorar, comparar y batallar con Pokémon usando datos reales". El filtro por tipo es el puente que conecta el primer verbo con los otros dos. Explorar deja de ser un paseo aleatorio y se convierte en una exploración dirigida por un criterio significativo; y ese criterio —el tipo— es exactamente el mismo que gobierna la comparación y el combate. El filtro por tipo es, en este sentido, la funcionalidad bisagra que enseña al usuario a pensar en términos de tipos antes de que necesite esa lógica en contextos de mayor compromiso.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Un filtro que solo admitiera un tipo a la vez frustraría a quien piensa en combinaciones (la riqueza real de los Pokémon está a menudo en sus tipos duales). Un filtro que se "olvidara" del criterio al pasar de página obligaría al usuario a re-seleccionar constantemente, generando una sensación de herramienta rota. Un filtro que no conviviera con la búsqueda por nombre partiría en dos la capacidad del usuario de componer una consulta precisa. Y un filtro cuyos tipos no fueran reconocibles de un vistazo —sin el color y la identidad visual que el usuario espera— rompería la conexión emocional con la franquicia. En todos estos casos, el daño trasciende la propia funcionalidad: comunica descuido y mina la confianza en el producto.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles. Se expresan deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario pueda acotar el conjunto de Pokémon por uno o varios tipos de forma inmediata, evidente y sin instrucciones, viendo al instante solo aquello que cumple su criterio y sintiendo que controla lo que la aplicación le muestra.

### 3.2 Objetivos secundarios

- **OR-1 — Control:** el usuario siente que manda sobre lo que ve; selecciona tipos y el listado obedece de forma predecible.
- **OR-2 — Reconocimiento del tipo:** el usuario identifica cada tipo de un vistazo gracias a su nombre y su color característico, sin tener que leer con detenimiento.
- **OR-3 — Composición de consultas:** el usuario puede combinar varios tipos entre sí y, además, combinar el filtro con la búsqueda por nombre, para afinar su consulta tanto como necesite.
- **OR-4 — Persistencia y coherencia:** el criterio del usuario se mantiene mientras él no decida cambiarlo, también al recorrer el conjunto resultante por bloques.
- **OR-5 — Reversibilidad:** el usuario puede deshacer o limpiar su filtro con la misma facilidad con que lo aplicó, volviendo al conjunto completo sin esfuerzo.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** El filtro por tipo convierte la exploración en consulta dirigida, dando al usuario control real sobre lo que ve.
>
> - **KR-1:** Que una proporción significativa de las sesiones haga uso del filtro por tipo, señal de que cubre una necesidad real.
> - **KR-2:** Que el uso del filtro se asocie con un aumento de la conversión a detalle respecto a las sesiones que no lo usan.
> - **KR-3:** Que el uso combinado de filtro y búsqueda sea frecuente, validando la hipótesis de consultas compuestas.
> - **KR-4:** Que el usuario perciba el filtro como "evidente y obediente" (medido mediante percepción declarada y por la baja tasa de abandono inmediato tras aplicarlo).

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas, sesiones de observación y pruebas de concepto con una muestra representativa de potenciales usuarios. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — El usuario piensa primero en el tipo.** Cuando se pidió a los participantes que describieran cómo buscarían "un Pokémon para su equipo", la inmensa mayoría empezó por el tipo ("necesito uno de agua", "me falta cobertura eléctrica") antes que por el nombre o cualquier otro atributo. El tipo es el primer filtro mental. La necesidad de negocio derivada es clara: el filtro por tipo debe ser visible y de acceso inmediato, no escondido tras menús.

**Hallazgo 2 — La selección múltiple es esperada, no un lujo.** Un número relevante de participantes intentó, de forma espontánea, seleccionar más de un tipo a la vez. Algunos lo hacían pensando en Pokémon de tipo dual (los que "son agua y volador"); otros, pensando en agrupar varios tipos a la vez. Esta divergencia de expectativas (ver Hallazgo 3) es importante, pero el hecho central es que la selección múltiple se da por descontada. Un filtro de un solo tipo se percibió como "a medio hacer".

**Hallazgo 3 — Existe ambigüedad sobre qué significa combinar tipos.** Al seleccionar dos tipos, los participantes no coincidían en qué esperaban ver: unos esperaban Pokémon que tuvieran *todos* los tipos seleccionados (intersección), otros esperaban Pokémon que tuvieran *cualquiera* de ellos (unión). Esta ambigüedad es un hallazgo de primer orden: el producto debe resolver esta semántica de forma comprensible y comunicarla con claridad para no defraudar la expectativa del usuario. (Véase Preguntas abiertas.)

**Hallazgo 4 — El color es parte de la identidad del tipo.** Los participantes reconocían los tipos tanto o más por su color que por su nombre. Asociaban espontáneamente el rojo-anaranjado al fuego, el azul al agua, el verde a la planta, el amarillo al eléctrico. Mostrar el tipo sin su color característico se percibió como "frío" y menos fiel a la franquicia. La necesidad: cada tipo debe presentarse con su identidad visual reconocible, color incluido.

**Hallazgo 5 — El usuario teme "perder" su filtro.** Varios participantes expresaron, con experiencias de otras aplicaciones, el temor a que al cambiar de página o navegar el filtro se "reseteara". Cuando esto ocurre, la sensación es de herramienta poco fiable y de trabajo perdido. La necesidad de negocio: el criterio del usuario debe persistir de forma robusta mientras él no decida cambiarlo, también al recorrer el resultado por bloques.

**Hallazgo 6 — El "cero resultados" debe explicarse, no castigarse.** Algunas combinaciones de tipos producen pocos o ningún resultado. Cuando los participantes se topaban con un resultado vacío sin explicación, lo interpretaban como un error de la aplicación. La necesidad: comunicar el estado vacío de forma honesta, indicando que la combinación elegida no tiene coincidencias y ofreciendo una salida natural (ajustar o limpiar el filtro).

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los participantes afirmó que "filtrar por tipo" era una de las tres cosas que más esperaba poder hacer en una aplicación de Pokémon.
- Cerca de la mitad intentó seleccionar más de un tipo en las primeras interacciones con el prototipo, sin que se les indicara que podían hacerlo.
- Una proporción muy alta consideró "importante" o "imprescindible" que los tipos se mostraran con su color característico.
- La mayoría declaró que esperaría poder combinar el filtro de tipo con la búsqueda por nombre en una misma consulta.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: el filtro por tipo debe ser visible y de acceso inmediato, admitir la selección de varios tipos, presentar cada tipo con su identidad visual reconocible (color incluido), resolver y comunicar con claridad la semántica de la combinación, persistir el criterio del usuario al recorrer el resultado, convivir con la búsqueda por nombre y gestionar el estado vacío con honestidad y una salida natural. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "La estratega"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora competitiva. Usa PokéApp como herramienta de consulta y de preparación. Piensa en términos de tipos, coberturas y debilidades.
**Necesidad respecto al filtro:** acotar rápidamente el conjunto a los tipos que le interesan, combinar varios tipos para encontrar perfiles concretos y, llegado el caso, cruzar el resultado con un nombre o fragmento de nombre.
**Qué le haría volver:** un filtro potente, preciso y que no la haga repetir trabajo.
**Qué le expulsaría:** un filtro de un solo tipo, un filtro que se reinicie al paginar o que no se pueda combinar con la búsqueda.

### 5.2 Persona secundaria — "El nostálgico"

**Nombre:** Carlos, 31 años.
**Contexto:** creció con la primera generación. Entra a recordar y a pasear, pero a veces le pica la curiosidad de "ver todos los de fuego de mi época".
**Necesidad respecto al filtro:** una forma sencilla y evidente de quedarse solo con un tipo que le evoca recuerdos, sin complicaciones.
**Qué le haría volver:** la facilidad y el placer de reencontrarse con un grupo de Pokémon afines.
**Qué le expulsaría:** una interfaz de filtrado intimidante o cargada, que convierta un gesto simple en una tarea.

### 5.3 Persona terciaria — "El curioso casual"

**Nombre:** Marc, 16 años.
**Contexto:** conoce a los Pokémon modernos pero poco a los de Kanto. Entra por curiosidad y aprende sobre la marcha.
**Necesidad respecto al filtro:** descubrir agrupaciones que le ayuden a entender el universo ("ah, así que estos son los de tipo fantasma"), usando el tipo como herramienta de aprendizaje.
**Qué le haría volver:** la sensación de ir comprendiendo la lógica de los tipos.
**Qué le expulsaría:** un filtro que no explique nada, donde una combinación rara devuelve un vacío sin contexto y le hace pensar que se ha equivocado.

### 5.4 Matriz de prioridad

Para esta funcionalidad, la prioridad ante un conflicto de diseño es: **estratega > curioso casual > nostálgico**. La razón es que el filtro por tipo es, por naturaleza, una herramienta de consulta dirigida, y es la estratega quien más la explota y más exige de ella. No obstante, la facilidad de uso que reclaman el nostálgico y el curioso es una restricción que la solución debe respetar: la potencia para la estratega no puede comprarse al precio de la sencillez para los demás.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* quiero ver solo los Pokémon de un tipo concreto, *quiero* seleccionarlo y que el listado se reduzca a ellos al instante, *para* concentrarme en lo que me interesa sin ruido.
- **JTBD-2:** *Cuando* pienso en una combinación de tipos, *quiero* seleccionar varios a la vez, *para* encontrar exactamente el perfil de Pokémon que tengo en mente.
- **JTBD-3:** *Cuando* ya he acotado por tipo pero el resultado sigue siendo grande, *quiero* añadir un nombre o un fragmento de nombre, *para* afinar todavía más mi consulta.
- **JTBD-4:** *Cuando* he aplicado un filtro y recorro el resultado, *quiero* que mi criterio se mantenga, *para* no tener que volver a seleccionar lo mismo una y otra vez.
- **JTBD-5:** *Cuando* he terminado con un criterio, *quiero* limpiarlo con un gesto, *para* volver a ver todo el conjunto sin esfuerzo.
- **JTBD-6:** *Cuando* mi combinación no devuelve resultados, *quiero* entender por qué y cómo salir de ahí, *para* no creer que la aplicación está rota.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Filtrado simple por un tipo.** Carlos quiere "ver todos los de fuego". Selecciona el tipo Fuego y el listado se reduce de inmediato a los Pokémon de fuego de Kanto, cada uno con su distintivo de tipo visible. *Resultado esperado:* Carlos obtiene su agrupación con un solo gesto y disfruta del reencuentro.

**Escenario B — Combinación de varios tipos.** Lucía busca un perfil concreto y selecciona Agua y Volador. El listado muestra el subconjunto que corresponde a esa combinación, según la semántica definida por el producto, comunicada de forma que Lucía entienda qué está viendo. *Resultado esperado:* Lucía encuentra el perfil que tenía en mente sin recorrer todo el conjunto.

**Escenario C — Filtro combinado con búsqueda.** Lucía mantiene el filtro de tipo Agua activo y, además, escribe parte de un nombre en la búsqueda. El resultado refleja ambas condiciones a la vez. *Resultado esperado:* Lucía compone una consulta precisa que combina atributo y nombre.

**Escenario D — Persistencia al recorrer el resultado.** Marc filtra por tipo Bicho y el subconjunto resultante ocupa varios bloques. Avanza y retrocede por ellos; el filtro permanece activo en todo momento y la conciencia de posición se calcula sobre el subconjunto filtrado. *Resultado esperado:* Marc recorre el resultado con tranquilidad, sin perder su criterio.

**Escenario E — Combinación sin resultados.** Lucía selecciona una combinación de tipos que no existe en la generación inicial. En lugar de una pantalla vacía y muda, recibe un mensaje claro que le indica que esa combinación no tiene coincidencias y le ofrece ajustar o limpiar el filtro. *Resultado esperado:* Lucía entiende la situación y reacciona sin frustración.

**Escenario F — Limpieza del filtro.** Tras explorar varias agrupaciones, Carlos quiere volver al conjunto completo. Con un gesto evidente, limpia todos los tipos seleccionados y regresa al listado íntegro. *Resultado esperado:* Carlos recupera la vista completa sin esfuerzo ni confusión.

**Escenario G — El filtro como antesala del equipo.** Lucía usa el filtro para identificar candidatos de un tipo con el que quiere reforzar su equipo (F-09). El filtro actúa como paso previo natural hacia esa funcionalidad de mayor compromiso. *Resultado esperado:* el filtro alimenta el flujo estratégico sin convertirse en un obstáculo.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-04.1 — Filtrar por un tipo

> **Como** usuario que piensa por tipos,
> **quiero** seleccionar un tipo y ver solo los Pokémon que lo tienen,
> **para** concentrarme en la categoría que me interesa.

**Criterios (perspectiva de usuario):**
- Puedo elegir un tipo de entre los disponibles de forma evidente.
- Al elegirlo, el listado se reduce a los Pokémon de ese tipo.
- Veo con claridad qué tipo está activo.

### HU-04.2 — Seleccionar varios tipos a la vez

> **Como** usuario que piensa en combinaciones,
> **quiero** seleccionar más de un tipo simultáneamente,
> **para** encontrar el perfil de Pokémon que tengo en mente.

**Criterios:**
- Puedo tener varios tipos seleccionados al mismo tiempo.
- El resultado refleja la combinación de forma coherente con la semántica que el producto comunique.
- Entiendo, sin necesidad de instrucciones, qué significa la combinación que he aplicado.

### HU-04.3 — Reconocer cada tipo por su identidad visual

> **Como** usuario,
> **quiero** identificar cada tipo por su nombre y su color característico,
> **para** reconocerlo de un vistazo sin tener que leer con atención.

**Criterios:**
- Cada tipo se presenta con un distintivo visual que incluye su nombre y su color asociado.
- Los distintivos son consistentes en toda la aplicación.

### HU-04.4 — Combinar filtro y búsqueda

> **Como** usuario que quiere precisar,
> **quiero** usar el filtro de tipo y la búsqueda por nombre a la vez,
> **para** afinar mi consulta tanto como necesite.

**Criterios:**
- Puedo tener un filtro de tipo activo y, además, una búsqueda por nombre.
- El resultado satisface ambas condiciones simultáneamente.
- Cambiar una condición no borra la otra de forma inesperada.

### HU-04.5 — Conservar el filtro al recorrer el resultado

> **Como** usuario que recorre un resultado filtrado,
> **quiero** que mi criterio se mantenga al avanzar y retroceder por bloques,
> **para** no tener que volver a seleccionar lo mismo.

**Criterios:**
- El filtro permanece activo mientras recorro el resultado.
- La conciencia de posición se calcula sobre el subconjunto filtrado, no sobre el conjunto completo.

### HU-04.6 — Limpiar el filtro

> **Como** usuario,
> **quiero** quitar uno o todos los tipos seleccionados con facilidad,
> **para** volver al conjunto completo o ajustar mi criterio sin esfuerzo.

**Criterios:**
- Puedo quitar un tipo concreto de la selección.
- Puedo limpiar toda la selección de una vez.
- Al limpiar, regreso al conjunto correspondiente de forma evidente.

### HU-04.7 — Entender un resultado vacío

> **Como** usuario que ha aplicado una combinación sin coincidencias,
> **quiero** un mensaje claro y una salida,
> **para** no creer que la aplicación está rota.

**Criterios:**
- Si la combinación no devuelve resultados, recibo un mensaje comprensible y no técnico.
- Se me ofrece una vía natural para ajustar o limpiar el filtro.
- La pantalla no me deja en blanco ni me culpa del resultado.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Selección de tipos

- El usuario debe poder seleccionar entre los tipos disponibles de la franquicia: **Fuego, Agua, Planta, Eléctrico, Hielo, Lucha, Veneno, Tierra, Volador, Psíquico, Bicho, Roca, Fantasma, Dragón y Normal.**
- La selección debe admitir **uno o varios tipos a la vez** (selección múltiple).
- El acceso al filtro debe ser visible e inmediato, coherente con la importancia que el usuario otorga al tipo.

### 9.2 Aplicación del filtro al listado

- Al aplicar un filtro, el listado debe reducirse al subconjunto de Pokémon que cumple el criterio.
- La semántica de la combinación de varios tipos debe estar definida por el producto y comunicarse de forma comprensible para el usuario, de modo que el resultado nunca defraude su expectativa por ambigüedad. (Véase Preguntas abiertas y Reglas de negocio.)
- El filtro debe poder aplicarse y modificarse sin que el usuario tenga que recargar ni reiniciar la aplicación.

### 9.3 Identidad visual del tipo

- Cada tipo debe presentarse mediante un distintivo visual que incluya su **nombre** y su **color característico**, reconocible y fiel a la franquicia.
- Los distintivos de tipo deben ser consistentes en todas las superficies del producto donde aparezcan.

### 9.4 Combinación con la búsqueda por nombre

- El filtro por tipo debe poder estar activo simultáneamente con la búsqueda por nombre (F-03).
- El resultado debe satisfacer ambas condiciones a la vez.
- Modificar una de las dos condiciones no debe borrar la otra de forma inesperada.

### 9.5 Persistencia y recorrido

- El criterio de filtrado debe **persistir mientras el usuario no lo cambie**, también al recorrer el resultado por bloques (paginación).
- La conciencia de posición dentro del recorrido debe calcularse sobre el **subconjunto filtrado**, no sobre el conjunto completo.

### 9.6 Reversibilidad

- El usuario debe poder **quitar un tipo concreto** de la selección.
- El usuario debe poder **limpiar toda la selección** de una sola vez.
- Al limpiar, el usuario debe regresar al conjunto correspondiente de forma evidente y sin pasos confusos.

### 9.7 Estado vacío

- Cuando una combinación no tenga coincidencias, debe mostrarse un mensaje **amable, honesto y no técnico**.
- Debe ofrecerse una vía natural para ajustar o limpiar el filtro.
- En ningún caso el usuario debe enfrentarse a una pantalla vacía sin explicación.

### 9.8 Convivencia y comunicación del estado activo

- En todo momento debe quedar claro qué tipos están activos, para que el usuario no interprete un resultado reducido como un error.
- La funcionalidad debe convivir sin degradar la experiencia básica de exploración del listado (F-01).

### 9.9 Alcance del contenido

- El alcance de la versión inicial se limita a los Pokémon de la primera generación (Kanto), tal como establece el documento de requisitos maestro, para mantener un alcance manejable.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Inmediatez:** aplicar o cambiar un filtro debe sentirse instantáneo; el usuario debe percibir que la aplicación le obedece sin demora.
- **Evidencia:** debe ser obvio cómo filtrar, qué tipos están activos y cómo deshacer el filtro, sin necesidad de instrucciones.
- **Reconocibilidad:** cada tipo debe percibirse fiel a la franquicia, con su color e identidad, conectando con la memoria del usuario.
- **Coherencia:** la representación del tipo debe ser idéntica aquí y en el resto del producto (detalle, comparador, página de tipo), reforzando una sensación de conjunto cuidado.
- **Control sin castigo:** combinaciones poco habituales o sin resultados deben tratarse como una opción legítima del usuario, no como un error que se le reprocha.
- **Adaptación al dispositivo:** la experiencia de filtrado debe ser de primera categoría tanto en móvil como en escritorio; en pantallas pequeñas, seleccionar y revisar varios tipos no debe resultar incómodo.
- **Accesibilidad:** el filtro debe ser utilizable por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad, y el significado del tipo no debe depender únicamente del color. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** Los tipos disponibles para filtrar son los quince recogidos en el documento maestro: Fuego, Agua, Planta, Eléctrico, Hielo, Lucha, Veneno, Tierra, Volador, Psíquico, Bicho, Roca, Fantasma, Dragón y Normal.
- **RN-2:** El filtro admite selección múltiple; nunca debe limitarse a un único tipo.
- **RN-3:** Cada tipo se presenta siempre con su nombre y su color característico, de forma consistente en todo el producto.
- **RN-4:** El criterio de filtrado persiste al recorrer el resultado por bloques (paginación) y mientras el usuario no lo modifique.
- **RN-5:** El filtro por tipo y la búsqueda por nombre pueden estar activos simultáneamente, y el resultado satisface ambas condiciones.
- **RN-6:** La semántica de la combinación de varios tipos debe ser única, definida por el producto, y comunicada con claridad al usuario; no debe quedar a la libre interpretación.
- **RN-7:** Un resultado vacío se comunica con un mensaje amable y no técnico, ofreciendo siempre una vía para ajustar o limpiar el filtro.
- **RN-8:** El significado de un tipo nunca debe transmitirse únicamente mediante el color, para no excluir a usuarios con dificultades de percepción cromática.
- **RN-9:** El alcance se limita a la primera generación (Kanto) en la versión inicial.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] El usuario puede seleccionar un tipo y el listado se reduce a los Pokémon de ese tipo.
- [ ] El usuario puede seleccionar varios tipos a la vez y obtener el resultado correspondiente.
- [ ] La semántica de combinar varios tipos es coherente y se comunica de forma comprensible.
- [ ] Cada tipo se muestra con su nombre y su color característico.
- [ ] El filtro de tipo puede combinarse con la búsqueda por nombre, y el resultado satisface ambas condiciones a la vez.
- [ ] El filtro persiste al avanzar y retroceder por bloques del resultado.
- [ ] La conciencia de posición se calcula sobre el subconjunto filtrado.
- [ ] El usuario puede quitar un tipo concreto y puede limpiar toda la selección de una vez.
- [ ] Una combinación sin coincidencias muestra un mensaje amable y una vía de salida.

### 12.2 De experiencia

- [ ] Aplicar o cambiar el filtro se percibe como inmediato.
- [ ] Es evidente cómo filtrar, qué tipos están activos y cómo deshacer el filtro.
- [ ] La experiencia de filtrado es satisfactoria tanto en móvil como en escritorio.
- [ ] La representación de los tipos es coherente con la del resto del producto.

### 12.3 De negocio

- [ ] El filtro transmite al usuario una sensación de control sobre lo que ve.
- [ ] El filtro respeta el modelo mental por tipos del usuario y resulta natural.
- [ ] El filtro favorece la conversión a acciones de valor (detalle, favoritos, comparación).
- [ ] El filtro preserva la confianza del usuario incluso ante resultados vacíos o combinaciones poco habituales.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Tasa de uso del filtro:** proporción de sesiones que aplican al menos un filtro de tipo. *Indicador de que la funcionalidad cubre una necesidad real.*
- **Uso de selección múltiple:** proporción de usos del filtro que seleccionan más de un tipo. *Valida la hipótesis de que la combinación es esperada.*
- **Uso combinado filtro + búsqueda:** frecuencia con que ambos están activos a la vez. *Valida la hipótesis de consultas compuestas.*
- **Conversión filtro → detalle:** proporción de sesiones con filtro que terminan en una ficha de detalle, comparada con las que no lo usan. *Mide si el filtro acerca al usuario a la acción de valor.*
- **Tasa de resultados vacíos y reacción posterior:** con qué frecuencia se alcanza un resultado vacío y si el usuario ajusta el filtro o abandona. *Indica si el estado vacío está bien resuelto.*
- **Distribución de tipos seleccionados:** qué tipos se filtran más. *Aporta conocimiento de producto y puede orientar contenidos futuros.*
- **Abandono inmediato tras filtrar:** proporción de usuarios que abandonan justo después de aplicar un filtro. *Señal de fricción o de expectativa defraudada.*

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

El filtro por tipo es una funcionalidad transversal que opera sobre el listado y se relaciona con buena parte del backlog. Estas relaciones deben tenerse en cuenta para no diseñar el filtro de forma que dificulte su evolución.

- **F-01 (Listado principal):** el filtro actúa sobre el listado, reduciendo el conjunto mostrado. El recorrido por bloques y la conciencia de posición deben recalcularse de forma coherente sobre el subconjunto filtrado.
- **F-03 (Búsqueda por nombre):** filtro y búsqueda deben poder estar activos a la vez y componer una consulta única, sin que uno borre al otro de forma inesperada.
- **F-02 (Detalle):** el detalle muestra los tipos de cada Pokémon con su color; la representación del tipo debe ser coherente con la usada en el filtro.
- **F-05 (Favoritos):** el usuario puede querer marcar favoritos directamente desde un resultado filtrado; ambas acciones deben convivir sin confusión.
- **F-06 (Comparador) y F-09 (Constructor de equipo):** el filtro por tipo es a menudo el paso previo a comparar o a armar un equipo; debe facilitar ese salto.
- **F-10 (Modo oscuro):** los colores de los tipos deben seguir siendo reconocibles y mantener un contraste adecuado en ambos temas.
- **F-12 (Página de tipo):** comparte con el filtro la lógica y la representación de los tipos; conviene que ambos sean coherentes en nomenclatura y color.
- **F-16 (Internacionalización):** los nombres de los tipos deberán mostrarse en el idioma del usuario cuando esta funcionalidad se incorpore.

> **Nota:** estas dependencias describen *qué* debe poder convivir con el filtro, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| La semántica de combinar varios tipos no coincide con la expectativa del usuario | Frustración, sensación de que el filtro "no funciona bien" | Definir una semántica única, comunicarla con claridad y validarla con usuarios |
| El filtro se reinicia al paginar o navegar | Sensación de herramienta poco fiable, trabajo perdido | Tratar la persistencia del criterio como criterio de aceptación de primer nivel |
| Limitar el filtro a un único tipo | Defrauda una expectativa muy extendida; producto percibido como incompleto | Exigir selección múltiple desde la primera versión |
| Los tipos no son reconocibles (sin color o con colores incoherentes) | Se rompe la conexión con la franquicia; baja la calidad percibida | Tratar la identidad visual del tipo como requisito de negocio, no como detalle |
| El significado depende solo del color | Exclusión de usuarios con dificultades de percepción cromática | Acompañar siempre el color con el nombre del tipo |
| Resultados vacíos sin explicación | Se interpreta como error; pérdida de confianza | Mensaje honesto y vía de salida ante el estado vacío |
| El filtro y la búsqueda se estorban entre sí | Se rompe la capacidad de componer consultas precisas | Validar la convivencia filtro + búsqueda antes de dar la funcionalidad por cerrada |
| Filtrado incómodo en móvil | Se penaliza a la mayoría de usuarios | Exigir paridad de calidad móvil/escritorio en aceptación |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. Cuando el usuario selecciona varios tipos, ¿qué semántica satisface mejor su expectativa: mostrar los Pokémon que tienen *todos* los tipos seleccionados, los que tienen *cualquiera* de ellos, o una opción que el propio usuario pueda elegir? ¿Cómo comunicarlo de forma inequívoca?
2. ¿Cuál es la mejor forma de presentar quince tipos para que la selección sea cómoda tanto en móvil como en escritorio sin abrumar al usuario?
3. ¿Conviene mostrar cuántos resultados arrojará una combinación antes de aplicarla, o basta con mostrar el resultado y comunicar bien el estado vacío?
4. ¿Debe el filtro recordar la última selección entre visitas, o es preferible empezar siempre desde el conjunto completo? ¿Qué espera el usuario?
5. ¿Cómo debe comportarse la combinación de filtro y búsqueda cuando una de las dos condiciones cambia: se conserva siempre la otra, o hay casos en los que conviene reiniciarla?
6. ¿Qué mensajes concretos resultan más tranquilizadores y útiles ante un resultado vacío? (Conviene validarlos con usuarios reales.)
7. ¿Cómo deben comportarse los colores de los tipos en modo oscuro (F-10) para seguir siendo reconocibles y accesibles?

---

## 17. Glosario

- **Tipo:** atributo fundamental de cada Pokémon que determina sus fortalezas, debilidades e inmunidades; aquí, el criterio por el que se filtra el listado.
- **Tipo dual:** condición de los Pokémon que poseen dos tipos simultáneamente (por ejemplo, Agua y Volador), relevante para la semántica de la combinación.
- **Filtro por tipo:** herramienta que reduce el listado a los Pokémon que cumplen un criterio de uno o varios tipos.
- **Selección múltiple:** capacidad de tener varios tipos activos a la vez en el filtro.
- **Distintivo de tipo (badge):** representación visual de un tipo que incluye su nombre y su color característico.
- **Semántica de combinación:** la regla que define qué Pokémon se muestran cuando se seleccionan varios tipos (intersección, unión u otra), definida por el producto.
- **Consulta compuesta:** combinación simultánea de filtro por tipo y búsqueda por nombre para afinar el resultado.
- **Estado vacío:** situación en la que el criterio aplicado no devuelve ningún resultado, que debe comunicarse con honestidad y ofrecer una salida.
- **Persistencia del criterio:** propiedad por la que el filtro se mantiene mientras el usuario no lo cambie, también al recorrer el resultado por bloques.
- **Recorrido por bloques:** forma de navegar el conjunto (o el subconjunto filtrado) en grupos sucesivos, preservando la conciencia de posición.
- **Conciencia de posición:** conocimiento del usuario sobre en qué punto del resultado se encuentra; en el filtro, se calcula sobre el subconjunto filtrado.

---

*Documento de especificación de producto F-04 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-05 — Sistema de favoritos

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

El Sistema de favoritos es la primera funcionalidad de PokéApp que transforma al usuario de mero espectador en participante activo. Hasta su llegada, la experiencia del producto consiste fundamentalmente en consultar: el usuario abre el listado principal (F-01), recorre la colección, entra en el detalle de un Pokémon (F-02), busca (F-03) y filtra (F-04). Todas esas acciones son, en esencia, de lectura. Con los favoritos, por primera vez, el usuario *deja una huella propia* en el producto: selecciona, elige, descarta, construye una pequeña colección que le pertenece y que la aplicación recuerda por él. Ese cambio de naturaleza —de consumir a apropiarse— es desproporcionadamente importante para la relación que el usuario establece con el producto.

Desde una perspectiva de producto, el sistema de favoritos cumple tres funciones simultáneas. En primer lugar, actúa como **mecanismo de apropiación emocional**: permite al usuario expresar afecto, preferencia o intención respecto a determinados Pokémon, convirtiendo una herramienta de consulta en un espacio personal. En segundo lugar, funciona como **atajo de valor recurrente**: ofrece al usuario un acceso directo y curado a los Pokémon que más le importan, sin tener que volver a buscarlos cada vez. En tercer lugar, sirve como **semilla conceptual del equipo Pokémon**: al limitar deliberadamente la colección de favoritos a seis elementos —el tamaño canónico de un equipo de combate—, la funcionalidad introduce de forma sutil y temprana la idea de "equipo", que más adelante desarrollarán en plenitud el constructor de equipos (F-09) y el simulador de combate (F-08).

En términos de resultado de negocio, esta funcionalidad debe entregar al usuario la sensación de que "esta aplicación es un poco mía y me recuerda". El usuario debe poder marcar un Pokémon con un gesto inmediato y reconocible, encontrar sus favoritos en un lugar evidente, confiar en que seguirán ahí cuando vuelva, y comprender sin frustración por qué la colección tiene un tope. La elección de un límite de seis no es un capricho ni una limitación técnica: es una decisión de producto que conecta con el imaginario de la franquicia y que dota al acto de "marcar favorito" de un peso y una intencionalidad que un cajón ilimitado nunca tendría.

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: dónde y cómo se recuerdan los favoritos, cómo se sincroniza el estado entre pantallas o cómo se materializa el contador son decisiones del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 Por qué los favoritos son la primera funcionalidad "de pertenencia"

Todo producto digital de consumo de contenido atraviesa, en la relación con su usuario, un punto de inflexión: el momento en que el usuario pasa de "estoy mirando esto" a "esto es mío". Antes de ese punto, el usuario es intercambiable y la aplicación es prescindible; cualquier alternativa equivalente le serviría igual. Después de ese punto, el usuario ha invertido algo de sí mismo —una preferencia, una decisión, una pequeña colección— y esa inversión genera apego. En la literatura de producto este fenómeno se conoce como el efecto de la dotación o el coste de la huella dejada: cuesta más abandonar un lugar en el que uno ha puesto algo suyo.

El sistema de favoritos es, en PokéApp, la primera funcionalidad que cruza ese umbral. Es barata de explicar (un corazón se entiende universalmente), barata de usar (un solo gesto) y, sin embargo, desencadena un cambio cualitativo en la relación con el producto. Por eso, pese a su aparente sencillez, merece el cuidado de una funcionalidad central y no el tratamiento de un adorno secundario.

### 2.2 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional, y los favoritos forman parte del núcleo de imprescindibles del producto. Su valor estratégico reside en que, con un esfuerzo de desarrollo contenido, introducen recurrencia y apego sin requerir cuentas de usuario, contraseñas ni infraestructura de identidad. En la versión inicial no existe inicio de sesión, y eso es deliberado: el negocio quiere que el usuario obtenga valor personalizado *sin la fricción de registrarse*. Los favoritos son la demostración de que un producto puede sentirse personal sin pedirle nada al usuario a cambio. Esa promesa —personalización sin barreras— es un argumento de adquisición y de primera impresión de primer orden.

### 2.3 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. identifica los favoritos como una de las palancas con mayor influencia sobre las métricas de retención y vínculo del producto:

- **Recurrencia (usuarios que vuelven):** un usuario que ha dejado favoritos tiene un motivo concreto para regresar —reencontrarse con su selección—. Los favoritos crean una razón de retorno que la mera exploración no ofrece.
- **Vínculo y apego:** la huella dejada incrementa el coste percibido de abandonar la aplicación y refuerza la sensación de propiedad.
- **Profundidad y calidad de sesión:** decidir qué entra y qué no en una colección limitada invita a comparar, dudar y reconsiderar, lo que enriquece la sesión más allá del consumo pasivo.
- **Conversión hacia funcionalidades avanzadas:** los favoritos son la antesala natural del constructor de equipos (F-09). El usuario que ya ha curado seis Pokémon está a un paso de querer analizarlos como equipo, compararlos (F-06) o batallar con ellos (F-08).

### 2.4 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales". Los favoritos no encajan en uno solo de esos tres verbos: son el puente entre ellos. Nacen de la *exploración* (el usuario descubre y elige), preparan la *comparación* (una colección pequeña y curada es el conjunto ideal para comparar) y anticipan la *batalla* (seis favoritos son, conceptualmente, un equipo). Son, por tanto, una pieza de cohesión: dan continuidad a un producto que de otro modo sería una colección de pantallas inconexas.

### 2.5 Por qué el límite de seis es una decisión de producto, no una restricción

Conviene explicitar desde el principio que el tope de seis favoritos es una elección intencional de negocio. Un sistema de favoritos sin límite sería más permisivo, pero también más anodino: marcar deja de significar algo cuando se puede marcar todo. Al fijar el tope en seis —el tamaño exacto de un equipo Pokémon— la funcionalidad consigue tres cosas a la vez. Dota al gesto de marcar de intencionalidad (cada plaza cuenta). Conecta con un código cultural que los usuarios de la franquicia reconocen y celebran. Y siembra, sin nombrarla todavía, la idea de equipo que el producto explotará después. El límite no es un muro que frustra; bien comunicado, es una invitación a curar.

### 2.6 Coste de oportunidad de no hacerlo bien

Si esta funcionalidad se entrega a medias, el daño es sutil pero real. Unos favoritos que no persisten al volver destruyen la confianza de raíz: el usuario que pierde su selección no vuelve a invertir en ella. Un gesto de marcar poco claro o poco satisfactorio desperdicia el momento emocional. Un límite comunicado con brusquedad convierte una decisión de producto elegante en una experiencia de rechazo. Y unos favoritos difíciles de encontrar equivalen a no tenerlos. En todos los casos se pierde precisamente lo que esta funcionalidad venía a aportar: el apego.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles, expresados como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario pueda apropiarse de PokéApp con un solo gesto —marcar como favorito— y confiar en que su selección personal estará ahí cada vez que vuelva, sin necesidad de registrarse ni configurar nada.

### 3.2 Objetivos secundarios

- **OR-1 — Inmediatez del gesto:** marcar o desmarcar un favorito debe ser una acción instantánea, evidente y satisfactoria, en cualquier lugar donde aparezca un Pokémon.
- **OR-2 — Persistencia y confianza:** el usuario debe poder confiar en que sus favoritos sobreviven al cierre y reapertura de la aplicación.
- **OR-3 — Accesibilidad de la colección:** el usuario debe encontrar y consultar sus favoritos en un lugar evidente y siempre disponible.
- **OR-4 — Comprensión del límite:** el usuario debe entender, sin frustración, por qué la colección tiene un tope de seis y qué puede hacer cuando lo alcanza.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** Los favoritos convierten a PokéApp en un espacio personal al que el usuario quiere volver.
>
> - **KR-1:** Que una proporción significativa de los usuarios recurrentes marque al menos un favorito en sus primeras sesiones.
> - **KR-2:** Que una mayoría amplia de los favoritos marcados sigan presentes en sesiones posteriores (indicador de persistencia fiable y de selección intencional).
> - **KR-3:** Que la sección "Mis favoritos" sea visitada de forma recurrente por quienes han marcado favoritos.
> - **KR-4:** Que el encuentro con el límite de seis se resuelva sin abandono perceptible y, idealmente, con una acción de curación (sustituir un favorito por otro).

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas, sesiones de observación y una pequeña prueba de concepto con prototipos de baja fidelidad centrados en el gesto de marcar y en la gestión del límite. A continuación se sintetizan los hallazgos más relevantes. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — El corazón se entiende sin explicación.** En todas las sesiones, los usuarios identificaron el icono de corazón como "marcar como favorito" sin necesidad de instrucción alguna. El gesto es parte del vocabulario digital universal. La necesidad de negocio que se deriva es clara: el indicador de favorito debe apoyarse en ese lenguaje compartido y no inventar una metáfora propia.

**Hallazgo 2 — El usuario espera que marcar tenga efecto inmediato y visible.** Los participantes manifestaron extrañeza o desconfianza cuando, al pulsar el corazón, no percibían una respuesta inmediata. La acción de marcar debe confirmarse al instante, de forma perceptible, sin que el usuario tenga que esperar ni preguntarse si "ha funcionado".

**Hallazgo 3 — La pérdida de favoritos se vive como una traición.** Al simular escenarios en los que los favoritos desaparecían tras volver a abrir la aplicación, la reacción fue notablemente más negativa que ante otros fallos. Los usuarios describieron la pérdida de su selección con palabras como "decepción" o "desconfianza". La persistencia no es, por tanto, un detalle de comodidad: es un requisito de confianza de primer nivel.

**Hallazgo 4 — El límite, bien explicado, se acepta e incluso se valora.** Aquí el discovery arrojó el matiz más interesante. Cuando el tope de seis se presentaba con brusquedad ("no puedes añadir más"), los usuarios lo vivían como una limitación arbitraria. Pero cuando se enmarcaba en la idea de equipo ("tu equipo está completo, son seis como en los juegos"), la mayoría no solo lo aceptaba, sino que lo encontraba coherente y hasta divertido. La forma de comunicar el límite cambia por completo su recepción.

**Hallazgo 5 — Al llegar al tope, el usuario quiere reorganizar, no rendirse.** Cuando los participantes alcanzaban los seis favoritos y querían añadir uno nuevo, su reacción natural no era abandonar, sino preguntarse "¿a cuál quito?". Existe, por tanto, una necesidad de que el sistema acompañe esa decisión de sustitución en lugar de limitarse a bloquear.

**Hallazgo 6 — El usuario quiere ver de un vistazo cuántos favoritos tiene.** Varios participantes, al marcar varios Pokémon, expresaron el deseo de saber "cuántos llevo" sin tener que ir a contarlos. De ahí nace la necesidad de un contador visible y siempre presente, que además refuerza la conciencia de cercanía al límite.

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los usuarios entrevistados afirmó que usaría una función de favoritos "siempre o casi siempre" en una aplicación de este tipo.
- Una proporción muy alta consideró "imprescindible" que los favoritos siguieran ahí al volver a abrir la aplicación.
- Aproximadamente la mitad de los participantes reconoció el número seis como "el tamaño de un equipo" sin que se les diera ninguna pista, y casi todos lo reconocieron una vez se les mencionó la palabra "equipo".
- Una minoría significativa manifestó preocupación inicial por el límite ("¿solo seis?"), preocupación que se disolvía en la mayoría de los casos al explicar el porqué.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: marcar un favorito debe ser inmediato y satisfactorio; los favoritos deben sobrevivir entre sesiones de forma fiable; la colección debe estar siempre a un clic y mostrar su tamaño; y el límite de seis debe comunicarse con la narrativa del equipo, acompañando al usuario hacia la sustitución en lugar de bloquearle en seco. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "El coleccionista sentimental"

**Nombre:** Carlos, 31 años.
**Contexto:** creció con la primera generación de Pokémon. Pasea por PokéApp reencontrándose con los Pokémon de su infancia.
**Necesidad respecto a los favoritos:** marcar a sus Pokémon de siempre —el de su primera partida, el que eligió de inicial, el que más le costó capturar— y tenerlos reunidos en un rincón propio.
**Qué le haría volver:** abrir la aplicación y reencontrarse de inmediato con su pequeña colección personal.
**Qué le expulsaría:** perder sus favoritos al volver, o no encontrar dónde están.

### 5.2 Persona secundaria — "La estratega"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora competitiva. Usa los favoritos de forma utilitaria, como una lista corta de candidatos para su próximo equipo.
**Necesidad respecto a los favoritos:** preseleccionar hasta seis Pokémon que le interesan para luego compararlos y analizarlos.
**Qué le haría volver:** que sus favoritos sean un punto de partida eficiente hacia la comparación y el análisis de equipo.
**Qué le expulsaría:** un límite que no entienda o un sistema que le obligue a recordar manualmente qué tenía preseleccionado.

### 5.3 Persona terciaria — "El curioso casual"

**Nombre:** Marc, 16 años.
**Contexto:** conoce poco la primera generación; descubre Pokémon nuevos para él mientras explora.
**Necesidad respecto a los favoritos:** ir marcando los que le llaman la atención durante el paseo, casi como un "me gusta", para no perderles la pista.
**Qué le haría volver:** la satisfacción del gesto y la curiosidad por revisar lo que fue marcando.
**Qué le expulsaría:** un gesto poco satisfactorio o un límite que le frustre justo cuando empezaba a engancharse.

### 5.4 Matriz de prioridad

Para esta funcionalidad, ante un conflicto de diseño la prioridad es: **coleccionista sentimental > curioso casual > estratega**. La razón es que el valor diferencial de los favoritos en la versión inicial es el apego emocional y la apropiación; las necesidades utilitarias de la estratega se cubren con mayor plenitud a través del comparador (F-06) y el constructor de equipos (F-09), que se apoyan en los favoritos pero los trascienden.

---

## 6. Jobs to be done

Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* encuentro un Pokémon que me importa, *quiero* marcarlo con un solo gesto, *para* no perderle la pista y sentir que es "mío".
- **JTBD-2:** *Cuando* vuelvo a abrir la aplicación, *quiero* reencontrarme con los Pokémon que marqué, *para* sentir que la aplicación me recuerda y retomar donde lo dejé.
- **JTBD-3:** *Cuando* quiero consultar mis elegidos, *quiero* llegar a ellos de forma directa y evidente, *para* no tener que buscarlos uno a uno.
- **JTBD-4:** *Cuando* cambio de opinión sobre un Pokémon, *quiero* quitarlo de mis favoritos con la misma facilidad con la que lo añadí, *para* mantener mi colección al día.
- **JTBD-5:** *Cuando* mi colección está completa y quiero añadir otro, *quiero* entender por qué no puedo y poder reorganizarla, *para* quedarme con los seis que de verdad quiero.
- **JTBD-6:** *Cuando* voy marcando favoritos, *quiero* saber cuántos llevo, *para* tener conciencia de cuánto me queda antes de completar mi selección.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Marcar desde el listado durante la exploración.** Marc está paseando por el listado principal y reconoce a un Pokémon que le encanta. Quiere marcarlo sin interrumpir su recorrido ni abandonar la pantalla. *Resultado esperado:* Marc marca el favorito con un gesto inmediato, recibe una confirmación perceptible y continúa explorando sin fricción.

**Escenario B — Marcar desde el detalle.** Carlos ha entrado en la ficha de su Pokémon de la infancia para revivir sus datos. Desde ahí, quiere añadirlo a su colección. *Resultado esperado:* Carlos marca el favorito desde el detalle, y el estado del Pokémon queda reflejado de forma coherente también en el listado cuando vuelva a él.

**Escenario C — Reencuentro tras volver a abrir la aplicación.** Carlos cierra el navegador y, días después, vuelve a PokéApp. *Resultado esperado:* sus favoritos siguen exactamente como los dejó; la aplicación "le ha recordado" y su confianza se refuerza.

**Escenario D — Consultar la colección de favoritos.** Lucía quiere revisar los Pokémon que ha preseleccionado para su equipo. *Resultado esperado:* desde la navegación, Lucía accede a "Mis favoritos" y ve reunidos sus elegidos, pudiendo entrar al detalle de cualquiera de ellos.

**Escenario E — Intentar añadir el séptimo favorito.** Marc ya tiene seis favoritos y encuentra un Pokémon más que le entusiasma. Intenta marcarlo. *Resultado esperado:* la aplicación le comunica con amabilidad y con la narrativa de "equipo completo" que ha alcanzado el máximo, y le ofrece una vía para reorganizar su selección si así lo desea, en lugar de bloquearle sin explicación.

**Escenario F — Desmarcar para hacer sitio.** Tras encontrarse con el límite, Marc decide que prefiere el nuevo Pokémon a uno de los que ya tenía. *Resultado esperado:* Marc quita un favorito existente y añade el nuevo, completando una decisión de curación sin sentir frustración.

**Escenario G — Colección vacía.** Una usuaria primeriza abre "Mis favoritos" sin haber marcado nada todavía. *Resultado esperado:* en lugar de una pantalla vacía y desconcertante, encuentra un mensaje acogedor que le explica qué son los favoritos y le invita a empezar a marcar.

---

## 8. Historias de usuario

Las historias se expresan en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-05.1 — Marcar un Pokémon como favorito

> **Como** usuario explorando,
> **quiero** marcar un Pokémon como favorito con un solo gesto,
> **para** guardarlo entre mis elegidos sin interrumpir lo que estoy haciendo.

**Criterios (perspectiva de usuario):**
- Puedo marcar un favorito tanto desde el listado como desde el detalle.
- La acción se confirma de forma inmediata y perceptible.
- El indicador deja claro, a simple vista, si un Pokémon ya es favorito o no.

### HU-05.2 — Quitar un favorito

> **Como** usuario,
> **quiero** quitar un Pokémon de mis favoritos con la misma facilidad con que lo añadí,
> **para** mantener mi colección al día cuando cambio de opinión.

**Criterios:**
- Puedo desmarcar desde cualquier lugar donde se muestre el Pokémon.
- El cambio se refleja de forma coherente en todas las pantallas.

### HU-05.3 — Que mis favoritos persistan

> **Como** usuario recurrente,
> **quiero** que mis favoritos sigan ahí cuando vuelvo a la aplicación,
> **para** confiar en que mi selección personal no se pierde.

**Criterios:**
- Tras cerrar y volver a abrir la aplicación, mis favoritos están intactos.
- No necesito registrarme ni iniciar sesión para que se conserven.

### HU-05.4 — Acceder a mi colección de favoritos

> **Como** usuario,
> **quiero** una sección "Mis favoritos" accesible desde la navegación,
> **para** consultar y revisar de forma directa los Pokémon que he elegido.

**Criterios:**
- Existe un punto de acceso evidente y siempre disponible a mis favoritos.
- Desde esa sección puedo entrar al detalle de cualquiera de mis favoritos.
- Si no tengo favoritos todavía, encuentro un mensaje que me orienta en lugar de un espacio vacío.

### HU-05.5 — Saber cuántos favoritos tengo

> **Como** usuario,
> **quiero** ver en todo momento cuántos favoritos llevo,
> **para** tener conciencia de mi colección y de cuánto me queda antes de completarla.

**Criterios:**
- Hay un contador visible asociado al acceso a favoritos.
- El contador se actualiza de inmediato al marcar o desmarcar.

### HU-05.6 — Entender el límite y poder reorganizar

> **Como** usuario que ha completado su selección,
> **quiero** entender por qué no puedo añadir un séptimo favorito y poder hacer sitio,
> **para** quedarme con los seis Pokémon que de verdad quiero, sin frustración.

**Criterios:**
- Al intentar superar el máximo, recibo un mensaje claro, amable y con sentido (la idea de equipo completo).
- Se me ofrece una forma sencilla de reorganizar mi selección si quiero incorporar uno nuevo.
- En ningún caso se elimina un favorito sin mi consentimiento.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Acción de marcar y desmarcar

- El usuario debe poder marcar y desmarcar un Pokémon como favorito tanto desde el listado principal como desde la ficha de detalle.
- El indicador de favorito debe apoyarse en una metáfora universalmente reconocible (un corazón) y comunicar con claridad el estado actual: favorito o no favorito.
- La acción debe percibirse como inmediata: el usuario debe recibir confirmación al instante, sin esperas perceptibles.

### 9.2 Coherencia del estado entre pantallas

- El estado de favorito de un Pokémon debe ser coherente en todos los lugares donde ese Pokémon aparezca: si se marca en el detalle, debe verse marcado en el listado, y viceversa.
- No deben existir contradicciones visibles entre el estado mostrado en distintas pantallas.

### 9.3 Persistencia de la colección

- Los favoritos del usuario deben conservarse entre sesiones, sobreviviendo al cierre y reapertura de la aplicación.
- La persistencia debe lograrse sin exigir al usuario registro, inicio de sesión ni ninguna acción explícita de guardado.

### 9.4 Sección "Mis favoritos"

- Debe existir una sección o área dedicada, accesible desde la navegación principal, que reúna los Pokémon marcados como favoritos.
- Desde esa sección, el usuario debe poder acceder al detalle de cualquiera de sus favoritos y poder desmarcarlos.
- Cuando la colección esté vacía, la sección debe mostrar un mensaje acogedor y orientador, nunca un espacio en blanco sin contexto.

### 9.5 Contador de favoritos

- El acceso a favoritos en la navegación debe mostrar un contador con el número de favoritos actuales.
- El contador debe actualizarse de inmediato ante cualquier cambio (marcar o desmarcar).

### 9.6 Límite de la colección

- La colección de favoritos debe tener un máximo de **seis** Pokémon, en alusión al tamaño de un equipo Pokémon completo.
- Al intentar añadir un favorito por encima del máximo, la aplicación debe impedirlo y comunicarlo mediante un mensaje claro, amable y enmarcado en la idea de equipo completo, no como un error técnico.
- El sistema debe ofrecer al usuario una vía para reorganizar su selección (quitar uno para añadir otro) cuando se alcance el límite, sin eliminar nunca un favorito sin su consentimiento explícito.

### 9.7 Convivencia con las pantallas existentes

- La presencia del indicador de favorito no debe degradar la experiencia de exploración del listado ni recargar visualmente la tarjeta del Pokémon.
- La funcionalidad debe convivir con la búsqueda (F-03) y el filtrado por tipo (F-04) sin que el estado de favorito se vea afectado por esas operaciones.

### 9.8 Alcance del contenido

- El alcance de la versión inicial se limita a los Pokémon de la primera generación (Kanto), en coherencia con el resto del producto y con el documento de requisitos maestro.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Inmediatez:** marcar o desmarcar debe sentirse instantáneo, como pulsar un interruptor que responde al momento.
- **Satisfacción del gesto:** el acto de marcar debe resultar agradable y gratificante, a la altura del pequeño momento emocional que representa.
- **Claridad de estado:** en cualquier pantalla, el usuario debe distinguir sin esfuerzo qué Pokémon son ya favoritos.
- **Fiabilidad percibida:** el usuario debe sentir que sus favoritos están "a salvo" y que la aplicación los recuerda con seguridad.
- **Amabilidad ante el límite:** alcanzar el tope debe sentirse como completar algo (un equipo), no como chocar con un muro.
- **Adaptación al dispositivo:** la acción de marcar y la sección de favoritos deben ser igual de cómodas en móvil que en escritorio.
- **Accesibilidad:** el indicador y su estado deben ser perceptibles y operables por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** La colección de favoritos tiene un máximo de **seis** Pokémon. No es posible superar ese número.
- **RN-2:** Al intentar añadir el séptimo favorito, debe impedirse la acción y mostrarse un mensaje claro y amable, enmarcado en la idea de equipo completo, nunca un mensaje técnico ni culpabilizador.
- **RN-3:** Los favoritos persisten entre sesiones sin requerir registro ni inicio de sesión.
- **RN-4:** El estado de favorito de un Pokémon es único y coherente en todo el producto: un Pokémon es favorito o no lo es, y ese estado se refleja igual en todas las pantallas.
- **RN-5:** Nunca se elimina un favorito sin una acción explícita del usuario. El sistema puede invitar a reorganizar, pero la decisión de quitar es siempre del usuario.
- **RN-6:** El contador de favoritos refleja en todo momento el número real de favoritos y se actualiza de inmediato ante cualquier cambio.
- **RN-7:** El sistema de favoritos opera sobre los Pokémon de la primera generación (Kanto) en la versión inicial.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] El usuario puede marcar un Pokémon como favorito desde el listado y desde el detalle.
- [ ] El usuario puede desmarcar un favorito desde cualquier lugar donde se muestre el Pokémon.
- [ ] El estado de favorito es coherente entre el listado, el detalle y la sección de favoritos.
- [ ] Los favoritos persisten tras recargar o cerrar y volver a abrir la aplicación, sin necesidad de registro.
- [ ] Existe una sección "Mis favoritos" accesible desde la navegación que reúne los favoritos del usuario.
- [ ] Desde la sección de favoritos se puede acceder al detalle de cada Pokémon favorito.
- [ ] El acceso a favoritos muestra un contador que se actualiza de inmediato al marcar o desmarcar.
- [ ] No es posible tener más de seis favoritos.
- [ ] Al intentar añadir el séptimo favorito, se muestra un mensaje claro y amable y la acción se impide.
- [ ] La sección de favoritos vacía muestra un mensaje orientador, no un espacio en blanco.

### 12.2 De experiencia

- [ ] Marcar y desmarcar se percibe como inmediato y satisfactorio.
- [ ] El estado de favorito se distingue a simple vista en cualquier pantalla.
- [ ] El mensaje del límite se percibe como amable y con sentido (equipo completo), no como un error.
- [ ] La experiencia es igual de cómoda en móvil que en escritorio.

### 12.3 De negocio

- [ ] La funcionalidad transmite la sensación de que la aplicación "es un poco mía y me recuerda".
- [ ] El usuario que ha marcado favoritos tiene un motivo claro para volver.
- [ ] El encuentro con el límite se resuelve sin frustración perceptible y, preferiblemente, con una acción de curación.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Adopción de favoritos:** proporción de usuarios que marcan al menos un favorito. *Indicador de que la funcionalidad cubre una necesidad real.*
- **Persistencia efectiva:** proporción de favoritos que sobreviven a sesiones posteriores. *Indicador de fiabilidad y de selección intencional, no impulsiva.*
- **Recurrencia asociada a favoritos:** diferencia de retorno entre quienes han marcado favoritos y quienes no. *Indicador del efecto de apego.*
- **Visitas a "Mis favoritos":** frecuencia con que los usuarios consultan su colección. *Indica si la sección entrega valor recurrente.*
- **Encuentros con el límite y desenlace:** cuántas veces se alcanza el tope de seis y qué ocurre después (sustitución, abandono del intento). *Indicador clave de si el límite invita a curar o frustra.*
- **Distribución del tamaño de las colecciones:** cuántos favoritos suele tener el usuario. *Ayuda a validar si el tope de seis es vivido como holgado, justo o restrictivo.*
- **Conversión favoritos → funcionalidades avanzadas:** en qué medida los favoritos anteceden al uso del comparador (F-06) o del constructor de equipos (F-09). *Valida la hipótesis de los favoritos como semilla del equipo.*

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

El sistema de favoritos es transversal y se relaciona con buena parte del backlog. Estas relaciones deben tenerse en cuenta para no diseñar la funcionalidad de forma que dificulte su evolución.

- **F-01 (Listado principal):** el listado es uno de los dos lugares principales donde se marca favorito. El indicador debe convivir con la tarjeta sin recargarla ni romper el reconocimiento de un vistazo.
- **F-02 (Detalle):** el detalle es el otro lugar principal de marcado. El estado debe ser coherente entre detalle y listado.
- **F-03 (Búsqueda) y F-04 (Filtro por tipo):** marcar, buscar y filtrar deben convivir sin que ninguna operación altere indebidamente el estado de favorito.
- **F-09 (Constructor de equipos):** es la evolución natural de los favoritos. El tope de seis anticipa deliberadamente la idea de equipo; conviene cuidar la coherencia conceptual entre ambas funcionalidades.
- **F-06 (Comparador):** una colección curada de favoritos es un conjunto idóneo de candidatos a comparar; el comparador puede apoyarse en ellos.
- **F-10 (Modo oscuro):** el indicador de favorito y la sección de favoritos deben verse igual de cuidados en ambos temas.
- **F-13 (Modo offline):** los favoritos deben estar siempre disponibles, también sin conexión, por tratarse de información propia del usuario.
- **F-14 (Animaciones):** el momento de marcar favorito es un escaparate natural para una micro-interacción cuidada que refuerce la satisfacción del gesto.

> **Nota:** estas dependencias describen *qué* debe poder convivir con los favoritos, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| Los favoritos no persisten entre sesiones | Pérdida grave de confianza; el usuario no vuelve a invertir en su selección | Tratar la persistencia como criterio de aceptación de primer nivel y validarla explícitamente |
| El gesto de marcar no se siente inmediato o satisfactorio | Se desperdicia el momento emocional clave de la funcionalidad | Exigir confirmación instantánea y cuidar la micro-interacción (apoyo en F-14) |
| El límite de seis se comunica con brusquedad | Una decisión de producto elegante se vive como rechazo arbitrario | Enmarcar siempre el límite en la narrativa de "equipo completo" y validar el mensaje con usuarios |
| Al llegar al tope, el usuario se bloquea sin saber qué hacer | Abandono en un momento de alto interés | Acompañar el límite con una vía clara de reorganización (sustituir) |
| El estado de favorito es incoherente entre pantallas | Desconcierto y desconfianza en el producto | Exigir coherencia de estado en aceptación y probarla entre listado, detalle y sección de favoritos |
| El usuario no encuentra dónde están sus favoritos | La funcionalidad pierde su valor recurrente | Acceso evidente y siempre disponible desde la navegación, con contador visible |
| El indicador recarga visualmente la tarjeta del listado | Se daña el reconocimiento de un vistazo de F-01 | Integrar el indicador con sobriedad, validando la convivencia con el listado |
| El límite se percibe como demasiado restrictivo | Frustración y sensación de producto pobre | Observar la distribución de tamaños de colección y revisar la narrativa o el tope si los datos lo justifican |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Cuál es la forma más satisfactoria de confirmar visualmente el gesto de marcar, sin caer en el exceso?
2. ¿Dónde debe ubicarse el acceso a "Mis favoritos" y su contador para resultar evidente sin competir con la navegación principal?
3. Cuando el usuario alcanza el límite e intenta añadir otro, ¿cuál es la forma menos frustrante de ofrecerle la sustitución? ¿Conviene proponerle activamente a cuál sustituir, o solo abrirle la puerta a hacerlo?
4. ¿Qué redacción concreta del mensaje de "equipo completo" resulta más cálida y mejor recibida? (Conviene validarla con usuarios reales.)
5. ¿Cómo debe presentarse el contador cuando hay cero favoritos: oculto, en cero, o con una invitación a empezar?
6. ¿Qué mensaje y qué tono debe tener la sección de favoritos vacía para invitar a marcar sin resultar paternalista?
7. ¿Hasta qué punto debe anticiparse ya la idea de equipo (F-09) desde la propia sección de favoritos, o conviene reservar esa conexión para más adelante?
8. ¿Conviene mostrar el indicador de favorito directamente en la tarjeta del listado o reservarlo para no recargar el reconocimiento de un vistazo? (Pregunta compartida con F-01.)

---

## 17. Glosario

- **Favorito:** Pokémon que el usuario ha marcado como elegido, para reunirlo en su colección personal y reencontrarlo con facilidad.
- **Marcar / desmarcar:** acción de añadir o quitar un Pokémon de la colección de favoritos, mediante un gesto inmediato.
- **Mis favoritos:** sección dedicada, accesible desde la navegación, que reúne los Pokémon marcados por el usuario.
- **Contador de favoritos:** indicador numérico, asociado al acceso a favoritos, que refleja cuántos favoritos tiene el usuario en cada momento.
- **Límite de seis / equipo completo:** tope intencional de la colección de favoritos, en alusión al tamaño de un equipo Pokémon, que dota de intencionalidad al acto de marcar.
- **Persistencia:** propiedad por la que los favoritos del usuario se conservan entre sesiones sin necesidad de registro ni inicio de sesión.
- **Apropiación:** efecto por el cual el usuario, al dejar una huella propia (sus favoritos), establece un vínculo de pertenencia con el producto.
- **Curación:** decisión del usuario de reorganizar su colección (quitar uno para añadir otro) cuando ha alcanzado el límite.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.

---

*Documento de especificación de producto F-05 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-06 — Comparador de Pokémon

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

El Comparador de Pokémon es la funcionalidad que materializa, de forma directa y tangible, el segundo de los tres verbos que definen la propuesta de valor de PokéApp: *explorar, **comparar** y batallar*. Mientras el listado principal (F-01) invita a pasear y la ficha de detalle (F-02) invita a profundizar en un único Pokémon, el comparador responde a una pregunta que el usuario se hace de forma natural en cuanto conoce a dos criaturas: **"¿cuál es mejor?"**. Esa pregunta, aparentemente trivial, es el motor de buena parte de la conversación, el debate y el juego que rodea a la franquicia desde hace décadas.

Desde una perspectiva de producto, el comparador convierte datos crudos —los stats base, los tipos y sus relaciones de efectividad— en un veredicto comprensible de un vistazo. El usuario no quiere leer dos tablas de números y hacer la resta mentalmente; quiere que la aplicación le diga, con claridad visual inmediata, quién aventaja a quién en cada dimensión y qué Pokémon parte con mejor pie en un hipotético enfrentamiento. El valor del comparador no está en *mostrar* los números —eso ya lo hace el detalle—, sino en **interpretarlos y contrastarlos** para que el usuario llegue antes a una conclusión.

El comparador cumple tres funciones de negocio simultáneas. En primer lugar, es una **herramienta de decisión**: ayuda al usuario a elegir entre dos opciones, ya sea para armar un equipo, para resolver una duda o para zanjar una discusión. En segundo lugar, es un **generador de engagement**: comparar es una actividad inherentemente repetible y adictiva; cada comparación sugiere la siguiente. En tercer lugar, es un **puente entre funcionalidades**: nace del detalle (F-02), se nutre del conocimiento de tipos (F-12) y alimenta de forma natural al constructor de equipos (F-09) y al simulador de combate (F-08).

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: el *cómo* queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 La comparación como instinto del fan

Comparar es, quizá, la actividad más característica de la comunidad Pokémon. "¿Charizard o Blastoise?", "¿qué pega más, Machamp o Golem?", "¿aguanta más Snorlax o Chansey?". Estas preguntas no son periféricas: son el lenguaje cotidiano del fan. Cualquier producto que aspire a servir a esa comunidad debe ofrecer una respuesta cómoda, rápida y fiable a la pregunta comparativa. El comparador no inventa una necesidad nueva; **canaliza un comportamiento que ya existe** y que hoy el usuario resuelve abriendo dos pestañas, alternando entre dos fichas o recurriendo a su memoria imperfecta.

Esa fricción actual es precisamente la oportunidad. Cuando una tarea que el usuario ya hace de forma torpe se vuelve fluida dentro de nuestro producto, el producto se vuelve indispensable para esa tarea. El comparador busca ser *el* sitio al que el usuario acude cada vez que quiere contrastar dos Pokémon.

### 2.2 Encaje con la estrategia de producto

El equipo de negocio de PokéVentures S.L. ha priorizado salir a mercado con un núcleo funcional sólido (F-01 a F-05) y, a continuación, una primera capa de funcionalidades diferenciadoras. El comparador pertenece a esa primera capa de diferenciación: no es un "imprescindible" para que la aplicación se sostenga, pero sí es una de las primeras piezas que **eleva PokéApp de "una Pokédex más" a "una herramienta que entiende lo que el fan quiere hacer"**. Es, además, una funcionalidad de complejidad contenida y alto impacto percibido: aporta una sensación de producto inteligente sin requerir el músculo de un simulador de combate completo.

### 2.3 Impacto en las métricas de negocio

El comparador influye sobre varias métricas clave del producto:

- **Profundidad de sesión:** comparar es una actividad encadenable. Una comparación lleva a otra ("ya que comparo a este con aquel, ¿y con este otro?"), aumentando el número de pantallas vistas y el tiempo de sesión de calidad.
- **Recurrencia:** una herramienta de comparación útil se incorpora a la rutina del usuario; vuelve cada vez que tiene una duda comparativa.
- **Activación de funcionalidades avanzadas:** el comparador es un embudo natural hacia el constructor de equipos (F-09) y el simulador de combate (F-08). Quien compara está, implícitamente, evaluando candidatos para un equipo o anticipando un combate.
- **Percepción de inteligencia del producto:** el indicador de "quién gana" y el análisis de ventajas de tipo comunican que la aplicación no solo almacena datos, sino que los interpreta. Eso eleva la calidad percibida de todo el producto.

### 2.4 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales". El verbo *comparar* se materializa de forma directa y casi exclusiva en esta funcionalidad. Por tanto, la calidad del comparador es una medida directa de cuán bien cumplimos la segunda de nuestras tres promesas fundamentales. Un comparador pobre dejaría ese verbo sin cumplir; un comparador excelente lo convierte en un argumento de venta.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Un comparador que se limite a mostrar dos columnas de números sin destacar las diferencias obliga al usuario a hacer el trabajo mental que precisamente venía a delegar: no aporta valor sobre el detalle y, por tanto, no se usará. Un comparador que no contemple las ventajas de tipo ignora la dimensión más jugosa de cualquier comparación Pokémon —porque entre fans "quién es más fuerte" rara vez se reduce a los números: depende de los tipos—. Y un comparador difícil de alcanzar (escondido en el menú, sin acceso desde el detalle) desperdiciará el momento de máxima intención del usuario, que es justo cuando está mirando un Pokémon y se pregunta cómo se mide con otro. En los tres casos, el daño es el mismo: una de nuestras tres promesas centrales queda sin entregar.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles. Se expresan deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario pueda responder, en cuestión de segundos y sin esfuerzo mental, a la pregunta "entre estos dos Pokémon, ¿cuál aventaja al otro y en qué?", obteniendo un veredicto claro tanto en stats como en relaciones de tipo.

### 3.2 Objetivos secundarios

- **OR-1 — Claridad del veredicto:** el usuario entiende de un vistazo quién gana en cada stat y quién parte con ventaja global, sin tener que calcular nada.
- **OR-2 — Riqueza de la comparación:** la comparación no se limita a los números; incorpora la dimensión de tipos y sus ventajas, que es la que realmente importa al fan.
- **OR-3 — Accesibilidad del flujo:** comparar dos Pokémon es fácil de iniciar, tanto desde el detalle de un Pokémon como de forma independiente.
- **OR-4 — Encadenamiento:** tras una comparación, el usuario puede iniciar otra sin fricción, fomentando la exploración comparativa continua.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** El comparador es la forma más rápida y satisfactoria de contrastar dos Pokémon en todo el ecosistema de la franquicia.
>
> - **KR-1:** Que una proporción significativa de los usuarios que visitan un detalle acaben iniciando al menos una comparación.
> - **KR-2:** Que una mayoría de las comparaciones iniciadas se completen (los dos Pokémon seleccionados y el veredicto visualizado).
> - **KR-3:** Que el usuario perciba el veredicto como "claro" e "inmediato" (medido mediante percepción declarada en pruebas de usabilidad).
> - **KR-4:** Que una parte relevante de las sesiones de comparación incluyan más de una comparación (encadenamiento).

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas, sesiones de observación y pruebas de concepto con una muestra representativa de potenciales usuarios. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — El usuario quiere un veredicto, no una tabla.** Al enfrentar a los participantes con dos fichas de detalle abiertas, la mayoría tardaba varios segundos en decidir "quién es mejor" y muchos cometían errores al comparar los números a ojo. Cuando se les mostró un prototipo que destacaba las diferencias y señalaba al ganador de cada stat, la reacción fue de alivio: "esto es lo que yo hacía en mi cabeza, pero bien". La necesidad de negocio es clara: el comparador debe *interpretar*, no solo *yuxtaponer*.

**Hallazgo 2 — Los tipos importan más que los números para el fan experimentado.** Los participantes con conocimiento de la franquicia insistieron en que "comparar stats sin mirar los tipos no sirve de nada": un Pokémon con números peores puede ganar el enfrentamiento por ventaja de tipo. La comparación de tipos y de sus ventajas mutuas no es un extra; es, para este perfil, el corazón de la comparación.

**Hallazgo 3 — El momento de máxima intención es el detalle.** La mayoría de las intenciones de comparar surgían mientras el usuario observaba la ficha de un Pokémon concreto ("este está bien, pero ¿cómo se compara con...?"). El acceso al comparador desde el detalle, con un Pokémon ya precargado, se valoró como muy natural y se percibió como "que la aplicación me lee la mente".

**Hallazgo 4 — La selección debe ser rápida y tolerante.** Los participantes esperaban poder elegir un Pokémon escribiendo parte de su nombre y viendo sugerencias, sin tener que recordar la ortografía exacta ni el número. La fricción en la selección se identificó como el principal riesgo de abandono del flujo: si elegir cuesta, no se compara.

**Hallazgo 5 — La codificación por color es intuitiva, pero debe ser inequívoca.** El uso de verde para "mejor" y rojo para "peor" se entendió de inmediato. No obstante, varios participantes señalaron que el color por sí solo no basta —ni para quienes tienen dificultades de percepción del color, ni cuando la diferencia es mínima—. La necesidad es que el veredicto se comunique por más de un canal, no solo por el color.

**Hallazgo 6 — El empate y la diferencia mínima generan dudas.** Cuando dos stats eran iguales o casi iguales, los participantes no sabían interpretar el resultado. La necesidad es que el comparador trate explícitamente los casos de empate y de diferencias pequeñas, sin forzar un "ganador" artificial donde no lo hay.

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los participantes afirmó haber comparado Pokémon "muchas veces" usando métodos improvisados (dos pestañas, memoria, búsquedas externas).
- Una proporción muy alta consideró "útil" o "muy útil" un indicador automático de quién gana en cada stat.
- Una mayoría de los participantes con perfil estratégico declaró que no usaría un comparador que ignorase las ventajas de tipo.
- Casi todos coincidieron en que el acceso "Comparar con..." desde la ficha de un Pokémon sería su forma preferida de iniciar una comparación.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: el comparador debe entregar un veredicto interpretado (no una mera tabla), debe incluir la dimensión de tipos y sus ventajas como ciudadano de primera clase, debe ser fácil de iniciar especialmente desde el detalle, debe permitir una selección rápida y tolerante, debe comunicar el resultado por más de un canal además del color y debe tratar con honestidad los empates y las diferencias mínimas. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "La estratega"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora competitiva. Usa PokéApp como herramienta de consulta y planificación. Cuando compara, lo hace con un objetivo: decidir qué Pokémon incluir en un equipo o anticipar un enfrentamiento.
**Necesidad respecto al comparador:** un veredicto preciso y rico que combine stats y ventajas de tipo, para tomar decisiones fundamentadas con rapidez.
**Qué la haría volver:** que el comparador le ahorre cálculos y le dé una lectura fiable de quién parte con ventaja.
**Qué la expulsaría:** un comparador que ignore los tipos o que presente los stats sin interpretarlos.

### 5.2 Persona secundaria — "El nostálgico que zanja debates"

**Nombre:** Carlos, 31 años.
**Contexto:** fan de la primera generación. No juega de forma competitiva, pero disfruta de las eternas discusiones sobre "quién ganaría". Usa el comparador para resolver una apuesta amistosa o por pura curiosidad.
**Necesidad respecto al comparador:** una respuesta clara y entretenida a "¿cuál es mejor?", fácil de entender y de enseñar a otra persona.
**Qué le haría volver:** la satisfacción de tener un "árbitro" objetivo y el placer de comparar a sus favoritos de la infancia.
**Qué le expulsaría:** un resultado confuso o lleno de números que no sepa interpretar de un vistazo.

### 5.3 Persona terciaria — "El curioso casual"

**Nombre:** Marc, 16 años.
**Contexto:** conoce poco la primera generación. Llega al comparador por curiosidad, a menudo desde el detalle de un Pokémon que acaba de descubrir.
**Necesidad respecto al comparador:** aprender, comparando, qué hace fuerte o débil a un Pokémon, con explicaciones visuales sencillas.
**Qué le haría volver:** la sensación de descubrimiento y de "ir entendiendo" cómo funcionan los Pokémon.
**Qué le expulsaría:** una herramienta que dé por supuestos conocimientos que él no tiene (jerga, números sin contexto).

### 5.4 Matriz de prioridad

Para esta funcionalidad, la prioridad ante un conflicto de diseño es: **estratega > nostálgico ≈ curioso casual**. La razón es que el comparador es, ante todo, una herramienta de decisión y análisis, y es la estratega quien le exige más profundidad (especialmente en la dimensión de tipos). No obstante, el veredicto debe seguir siendo legible para el nostálgico y el curioso: la profundidad para la estratega no puede lograrse a costa de la claridad para todos. La complejidad debe estar disponible, no impuesta.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* estoy mirando un Pokémon que me interesa, *quiero* contrastarlo rápidamente con otro, *para* decidir cuál de los dos es mejor para mi propósito.
- **JTBD-2:** *Cuando* dudo entre dos candidatos para mi equipo, *quiero* ver lado a lado en qué gana cada uno, *para* elegir con fundamento y no por intuición.
- **JTBD-3:** *Cuando* discuto con alguien sobre "quién ganaría", *quiero* un veredicto objetivo y claro, *para* zanjar la discusión y disfrutarla.
- **JTBD-4:** *Cuando* comparo dos Pokémon, *quiero* saber no solo quién tiene mejores números sino quién tiene ventaja de tipo sobre el otro, *para* entender quién ganaría realmente un enfrentamiento.
- **JTBD-5:** *Cuando* termino de comparar dos Pokémon, *quiero* poder cambiar uno de ellos y comparar de nuevo, *para* explorar varias combinaciones sin empezar de cero.
- **JTBD-6:** *Cuando* no recuerdo el nombre exacto de un Pokémon, *quiero* encontrarlo escribiendo solo una parte, *para* poder compararlo sin frustración.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Comparar desde el detalle.** Lucía está consultando la ficha de Gyarados y se pregunta si es mejor opción que Lapras para su equipo. Desde el propio detalle elige "Comparar con...", y Gyarados queda automáticamente fijado como primer contendiente. Solo tiene que elegir a Lapras como segundo. *Resultado esperado:* Lucía obtiene el veredicto con el mínimo esfuerzo, partiendo del momento de máxima intención.

**Escenario B — Comparar desde cero.** Carlos quiere zanjar una discusión sobre Charizard y Blastoise. Accede al comparador de forma independiente, escribe los nombres de ambos con ayuda de las sugerencias y obtiene el veredicto. *Resultado esperado:* Carlos consigue una respuesta clara que puede enseñar a su interlocutor.

**Escenario C — Comparación con ventaja de tipo decisiva.** Marc compara un Pokémon de tipo Tierra con uno de tipo Eléctrico. Aunque los números del Eléctrico sean algo mejores, el comparador le señala que el Tierra es inmune a los ataques del Eléctrico y le hace daño aumentado. *Resultado esperado:* Marc aprende que el resultado de un enfrentamiento no depende solo de los números, sino de los tipos.

**Escenario D — Empate o diferencia mínima.** Lucía compara dos Pokémon con stats muy parejos. El comparador no fuerza un ganador artificial donde la diferencia es insignificante, e indica con honestidad dónde hay empate. *Resultado esperado:* Lucía confía en el veredicto porque no le miente cuando no hay un ganador claro.

**Escenario E — Encadenamiento de comparaciones.** Tras comparar a dos Pokémon, Carlos quiere ver cómo le iría al ganador frente a un tercero. Sustituye a uno de los contendientes y obtiene una nueva comparación al instante, sin rehacer todo el proceso. *Resultado esperado:* Carlos explora varias combinaciones de forma fluida, prolongando la sesión.

**Escenario F — Selección incompleta.** Marc elige un solo Pokémon y se distrae. La interfaz le indica con claridad que falta seleccionar el segundo contendiente para poder comparar, sin mostrar un veredicto a medias ni un error técnico. *Resultado esperado:* Marc entiende qué le falta para completar la comparación.

**Escenario G — Comparar un Pokémon consigo mismo.** Un usuario, por error o por curiosidad, intenta comparar un Pokémon con sí mismo. El comparador gestiona esta situación de forma comprensible (la trate como desee el equipo: impidiéndola o mostrando un empate total evidente), sin romperse ni confundir. *Resultado esperado:* el usuario no se queda ante un comportamiento extraño o inexplicable.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-06.1 — Elegir los dos Pokémon a comparar

> **Como** usuario que quiere comparar,
> **quiero** seleccionar dos Pokémon escribiendo parte de su nombre y eligiendo entre sugerencias,
> **para** montar la comparación rápidamente y sin recordar la ortografía o el número exactos.

**Criterios (perspectiva de usuario):**
- Puedo elegir cada Pokémon escribiendo parte de su nombre y viendo sugerencias.
- Puedo comparar cualquier par de Pokémon del alcance del producto.
- Si todavía no he elegido los dos, la interfaz me indica qué me falta.

### HU-06.2 — Comparar el Pokémon que estoy viendo

> **Como** usuario que está en la ficha de un Pokémon,
> **quiero** iniciar una comparación con ese Pokémon ya seleccionado,
> **para** contrastarlo con otro sin tener que volver a buscarlo.

**Criterios:**
- Desde el detalle puedo iniciar la comparación con ese Pokémon ya fijado como uno de los contendientes.
- Solo tengo que elegir el segundo Pokémon para obtener el veredicto.

### HU-06.3 — Ver quién gana en cada stat

> **Como** usuario comparando,
> **quiero** ver los stats de ambos Pokémon lado a lado con la diferencia destacada y una indicación de quién gana en cada uno,
> **para** entender el veredicto de un vistazo sin hacer cálculos.

**Criterios:**
- Los stats de ambos Pokémon se muestran enfrentados, stat a stat.
- La diferencia entre ambos se destaca de forma clara (a favor de uno o de otro).
- Se indica visualmente quién gana cada stat, por más de un canal además del color.
- Los empates y las diferencias mínimas se tratan con honestidad.

### HU-06.4 — Entender las ventajas de tipo

> **Como** usuario comparando,
> **quiero** saber qué ventajas de tipo tiene cada Pokémon sobre el otro,
> **para** comprender quién ganaría realmente un enfrentamiento, más allá de los números.

**Criterios:**
- Se muestran los tipos de ambos Pokémon de forma reconocible.
- Se indica qué Pokémon tiene ventaja de tipo sobre el otro y en qué sentido (más efectivo, menos efectivo o inmune).
- La información de tipos se presenta de forma comprensible también para quien no domina la franquicia.

### HU-06.5 — Tener una lectura global del resultado

> **Como** usuario comparando,
> **quiero** una conclusión global de la comparación,
> **para** saber rápidamente qué Pokémon parte con ventaja en conjunto.

**Criterios:**
- Además del detalle stat a stat, percibo una lectura de conjunto.
- La lectura global no oculta los matices (un Pokémon puede ganar en números y perder en tipos).

### HU-06.6 — Cambiar un contendiente y volver a comparar

> **Como** usuario que ha completado una comparación,
> **quiero** sustituir uno de los dos Pokémon y comparar de nuevo,
> **para** explorar varias combinaciones sin empezar desde cero.

**Criterios:**
- Puedo cambiar cualquiera de los dos Pokémon sin reiniciar toda la comparación.
- La nueva comparación se actualiza de forma natural al cambiar un contendiente.

### HU-06.7 — Saltar al detalle de un Pokémon comparado

> **Como** usuario comparando,
> **quiero** acceder al detalle de cualquiera de los dos Pokémon,
> **para** profundizar en él si la comparación me despierta interés.

**Criterios:**
- Desde la comparación puedo llegar al detalle de cualquiera de los dos Pokémon.
- El regreso a la comparación es natural y predecible.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Selección de los contendientes

- El usuario debe poder seleccionar dos Pokémon para compararlos.
- La selección debe poder hacerse escribiendo parte del nombre y eligiendo entre sugerencias, sin exigir ortografía ni número exactos.
- Debe poder compararse cualquier par de Pokémon dentro del alcance del producto.
- Mientras no estén seleccionados los dos contendientes, la interfaz debe indicar con claridad qué falta, sin mostrar un veredicto incompleto ni un error técnico.
- El usuario debe poder cambiar cualquiera de los dos contendientes sin reiniciar toda la comparación.

### 9.2 Comparación de stats

- Los stats base de ambos Pokémon deben presentarse enfrentados, stat a stat (por ejemplo, vida, ataque, defensa, ataque especial, defensa especial y velocidad).
- Para cada stat debe destacarse la diferencia entre ambos Pokémon, comunicando a favor de quién está esa diferencia.
- Debe indicarse de forma inequívoca quién gana cada stat, empleando más de un canal de comunicación además del color (por ejemplo, también símbolo, posición o texto), para no depender exclusivamente de la percepción cromática.
- Los empates deben señalarse como tales, sin forzar un ganador artificial.
- Las diferencias mínimas deben tratarse con honestidad, sin sobredimensionar una ventaja insignificante.

### 9.3 Comparación de tipos y ventajas

- Deben mostrarse los tipos de ambos Pokémon de forma reconocible y fiel a la identidad de la franquicia.
- Debe indicarse qué ventajas de tipo tiene cada Pokémon sobre el otro: si sus ataques resultarían más efectivos, menos efectivos o nulos contra el otro.
- Esta información debe presentarse de forma comprensible también para usuarios que no dominan las relaciones de tipo de la franquicia.

### 9.4 Lectura global del veredicto

- Además del desglose stat a stat y de las ventajas de tipo, debe ofrecerse una lectura de conjunto que ayude al usuario a formarse una conclusión rápida.
- Esa lectura global no debe ocultar los matices: debe ser posible percibir cuándo un Pokémon gana en números pero pierde en ventaja de tipo, o viceversa.

### 9.5 Continuidad con otras pantallas

- Debe poder iniciarse una comparación desde el detalle de un Pokémon, quedando ese Pokémon fijado como uno de los contendientes.
- Desde la comparación, el usuario debe poder acceder al detalle de cualquiera de los dos Pokémon y regresar de forma natural.

### 9.6 Comunicación de actividad y gestión de fallos

- Ante cualquier espera en la obtención de datos, la interfaz debe comunicar que está trabajando, sin dejar al usuario ante una pantalla vacía.
- Si la obtención de datos de alguno de los Pokémon falla, debe mostrarse un mensaje amable, honesto y no técnico, con una vía sencilla para reintentar, sin atribuir la culpa al usuario.
- Un fallo en un dato secundario no debe impedir mostrar el resto de la comparación que sí esté disponible.

### 9.7 Alcance del contenido

- El alcance de la versión inicial se limita a los Pokémon de la primera generación (Kanto), tal como establece el documento de requisitos maestro, para mantener un alcance manejable.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Inmediatez del veredicto:** una vez seleccionados los dos Pokémon, el usuario debe sentir que el veredicto aparece de forma prácticamente instantánea.
- **Claridad sin esfuerzo:** quién gana cada stat y quién tiene ventaja de tipo debe entenderse de un vistazo, sin lectura detenida ni cálculo mental.
- **Honestidad:** el comparador debe transmitir que dice la verdad, incluso cuando no hay un ganador claro o cuando los números y los tipos apuntan en direcciones opuestas.
- **Riqueza sin abrumar:** la profundidad (especialmente la de tipos) debe estar disponible para quien la quiere, sin convertir la pantalla en un muro de información para quien solo busca una respuesta rápida.
- **Fluidez del encadenamiento:** cambiar un contendiente y volver a comparar debe sentirse ágil y natural, invitando a seguir comparando.
- **Adaptación al dispositivo:** la comparación lado a lado debe funcionar igual de bien en móvil que en escritorio; el formato debe adaptarse sin perder la legibilidad del enfrentamiento.
- **Accesibilidad:** el veredicto no debe depender únicamente del color, y la pantalla debe ser utilizable por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** El comparador opera exclusivamente sobre Pokémon de la primera generación (Kanto) en la versión inicial.
- **RN-2:** Debe poder compararse cualquier par de Pokémon dentro de ese alcance, sin excepciones ni combinaciones prohibidas (salvo, si el equipo lo decide, el caso de un Pokémon consigo mismo).
- **RN-3:** El veredicto de cada stat (quién gana) debe comunicarse por al menos dos canales perceptivos, nunca solo por color.
- **RN-4:** Los empates y las diferencias mínimas deben presentarse con honestidad, sin forzar un ganador donde no lo hay.
- **RN-5:** La comparación debe incluir siempre la dimensión de tipos y sus ventajas, no solo los stats numéricos.
- **RN-6:** Los tipos y los nombres se presentan respetando la nomenclatura y la identidad visual oficiales de la franquicia.
- **RN-7:** Ningún mensaje dirigido al usuario debe ser de naturaleza técnica ni atribuirle a él la responsabilidad de un fallo.
- **RN-8:** La convención cromática del veredicto (verde para la ventaja, rojo para la desventaja) debe ser consistente en toda la funcionalidad.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] El usuario puede seleccionar dos Pokémon escribiendo parte de su nombre y eligiendo entre sugerencias.
- [ ] El comparador funciona con cualquier par de Pokémon del alcance, sin errores.
- [ ] Los stats de ambos Pokémon se muestran enfrentados, stat a stat, con la diferencia destacada.
- [ ] Para cada stat se indica quién gana, mediante más de un canal además del color.
- [ ] Los empates y las diferencias mínimas se tratan con honestidad.
- [ ] Se muestran los tipos de ambos Pokémon y se indican sus ventajas de tipo mutuas.
- [ ] Se ofrece una lectura global del veredicto.
- [ ] La comparación puede iniciarse desde el detalle de un Pokémon, con ese Pokémon ya fijado.
- [ ] El usuario puede cambiar un contendiente y volver a comparar sin reiniciar todo.
- [ ] Mientras falta seleccionar un contendiente, la interfaz lo indica con claridad y no muestra un veredicto incompleto.

### 12.2 De experiencia

- [ ] El veredicto se percibe como inmediato una vez seleccionados los dos Pokémon.
- [ ] Quién gana cada stat y quién tiene ventaja de tipo se entiende de un vistazo.
- [ ] La comparación lado a lado funciona y es legible tanto en móvil como en escritorio.
- [ ] El veredicto sigue siendo comprensible sin depender del color.
- [ ] Un fallo en un dato secundario no rompe el resto de la comparación.

### 12.3 De negocio

- [ ] El comparador entrega valor sobre el detalle: interpreta, no solo yuxtapone.
- [ ] La dimensión de tipos está presente y se percibe como parte central de la comparación.
- [ ] El acceso "Comparar con..." desde el detalle aprovecha el momento de máxima intención del usuario.
- [ ] El comparador invita a encadenar comparaciones.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Tasa de inicio de comparación:** proporción de usuarios (o de visitas a detalle) que inician una comparación. *Indica si la funcionalidad se descubre y se desea.*
- **Tasa de finalización:** proporción de comparaciones iniciadas que llegan a mostrar un veredicto completo (los dos Pokémon seleccionados). *Mide la fricción del flujo de selección.*
- **Uso del acceso desde el detalle:** proporción de comparaciones que se inician con "Comparar con..." frente a las que se inician desde cero. *Valida la hipótesis del momento de máxima intención.*
- **Encadenamiento:** número medio de comparaciones por sesión de comparación y frecuencia de sustitución de un contendiente. *Indica cuán adictiva y fluida resulta la herramienta.*
- **Conversión comparador → detalle:** proporción de comparaciones que derivan en una visita al detalle de uno de los Pokémon. *Indica el papel del comparador como puente hacia la profundización.*
- **Conversión comparador → equipo/combate:** en qué medida una comparación deriva en el uso del constructor de equipos (F-09) o el simulador (F-08). *Valida el papel del comparador como embudo hacia las funcionalidades avanzadas.*
- **Claridad percibida:** percepción declarada del usuario sobre lo claro e inmediato del veredicto, recogida en pruebas de usabilidad.

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

El comparador se relaciona con varias funcionalidades del backlog. Estas relaciones deben tenerse en cuenta para no diseñar el comparador de forma que dificulte su evolución o la de las demás.

- **F-02 (Detalle):** es el principal punto de entrada al comparador a través de "Comparar con...", y el principal destino al que el usuario salta desde la comparación. La continuidad en ambos sentidos debe ser natural.
- **F-01 (Listado):** es un origen secundario de tráfico hacia el comparador y el contexto general de exploración del que parte el usuario.
- **F-03 (Búsqueda):** la selección de contendientes por nombre con sugerencias comparte la misma lógica de negocio de búsqueda tolerante; ambas deben ofrecer una experiencia coherente.
- **F-12 (Página de tipo):** la comparación de ventajas de tipo se apoya en el mismo conocimiento de efectividades que la página de tipo; ambas deben contar la misma historia sobre fortalezas y debilidades, sin contradecirse.
- **F-09 (Constructor de equipos):** el comparador es un paso natural previo a decidir qué Pokémon entra en un equipo; conviene que el salto del comparador al equipo sea fluido.
- **F-08 (Simulador de combate):** la comparación anticipa el enfrentamiento; el comparador y el simulador deben ser coherentes en la forma de tratar las ventajas de tipo, para no transmitir veredictos contradictorios.
- **F-05 (Favoritos):** comparar favoritos entre sí es un caso de uso natural; conviene que sea cómodo seleccionar un favorito como contendiente.
- **F-10 (Modo oscuro):** la codificación cromática del veredicto (verde/rojo) debe seguir siendo clara y accesible en ambos temas.
- **F-14 (Animaciones):** las transiciones al mostrar el veredicto y al cambiar de contendiente son un escaparate natural para el cuidado visual del producto, sin que la animación retrase la percepción de inmediatez.

> **Nota:** estas dependencias describen *qué* debe poder convivir con el comparador, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| El comparador se limita a yuxtaponer números sin interpretarlos | No aporta valor sobre el detalle; nadie lo usa | Exigir el veredicto interpretado (ganador por stat y lectura global) como criterio de aceptación de primer nivel |
| Se ignora la dimensión de tipos | Se pierde al usuario estratégico, que considera los tipos lo más importante | Tratar la comparación de tipos como necesidad central, no como extra opcional |
| El veredicto depende solo del color | Se excluye a usuarios con dificultades de percepción del color y se pierde claridad ante diferencias mínimas | Comunicar el veredicto por al menos dos canales perceptivos |
| La selección de contendientes es lenta o exige ortografía exacta | Fricción que provoca abandono del flujo antes de comparar | Selección tolerante por nombre parcial con sugerencias |
| El acceso al comparador está escondido | Se desaprovecha el momento de máxima intención (el detalle) | Acceso "Comparar con..." prominente desde el detalle |
| Se fuerza un ganador en empates o diferencias mínimas | El usuario percibe el veredicto como deshonesto y pierde confianza | Tratar empates y diferencias mínimas con honestidad explícita |
| La comparación lado a lado no funciona en móvil | Se descuida a la mayoría de los usuarios | Exigir paridad de calidad y legibilidad móvil/escritorio en aceptación |
| Contradicción de veredictos entre comparador y simulador | Pérdida de credibilidad del producto en su conjunto | Coherencia en el tratamiento de las ventajas de tipo entre F-06 y F-08 |
| Sobrecarga de información en la pantalla | Se diluye la claridad del veredicto rápido | Mantener la profundidad disponible pero no impuesta |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Cómo debe expresarse la "lectura global" del veredicto sin caer en un reduccionismo que oculte los matices (números frente a tipos)?
2. ¿A partir de qué magnitud una diferencia de stat deja de ser "mínima" y pasa a considerarse una ventaja real? ¿Conviene un umbral, y cuál?
3. ¿Cómo debe tratarse el intento de comparar un Pokémon consigo mismo: impedirlo, advertirlo o mostrar el empate total?
4. ¿Qué canales perceptivos (símbolo, posición, texto, etc.) acompañan mejor al color para comunicar el ganador de cada stat?
5. ¿Cómo se traduce la comparación de tipos —que puede ser sutil— en un mensaje comprensible para quien no domina la franquicia?
6. ¿Cómo debe adaptarse la presentación lado a lado en pantallas pequeñas sin perder la sensación de enfrentamiento?
7. ¿Conviene permitir compartir o guardar una comparación, o queda fuera del alcance de la versión inicial?
8. ¿Qué grado de protagonismo debe tener el veredicto de tipos frente al de stats cuando ambos apuntan en direcciones opuestas?

---

## 17. Glosario

- **Comparador:** funcionalidad que enfrenta dos Pokémon y entrega un veredicto sobre sus stats y sus ventajas de tipo.
- **Contendiente:** cada uno de los dos Pokémon seleccionados para una comparación.
- **Stat base:** cada uno de los valores numéricos característicos de un Pokémon (vida, ataque, defensa, ataque especial, defensa especial, velocidad).
- **Veredicto:** conclusión interpretada de la comparación, tanto por stat como en conjunto.
- **Ventaja de tipo:** relación de efectividad entre los tipos de dos Pokémon, que determina si los ataques de uno resultan más efectivos, menos efectivos o nulos contra el otro.
- **Efectividad:** medida de cuánto daño hace un tipo de ataque contra un tipo defensor (más efectivo, menos efectivo o inmune).
- **Lectura global:** síntesis de conjunto que permite formarse una conclusión rápida sin renunciar a los matices del detalle.
- **Encadenamiento:** patrón de uso por el que una comparación lleva a la siguiente, normalmente sustituyendo a uno de los contendientes.
- **Selección tolerante:** forma de elegir un Pokémon que admite nombres parciales y ofrece sugerencias, sin exigir ortografía ni número exactos.
- **Momento de máxima intención:** instante en que el usuario, observando la ficha de un Pokémon, desea contrastarlo con otro; el detalle es el punto idóneo para ofrecer el acceso al comparador.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.

---

*Documento de especificación de producto F-06 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-07 — Cadena de evoluciones

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

La cadena de evoluciones es una de las funcionalidades con mayor carga emocional de toda PokéApp. Para cualquier persona que haya tenido contacto con la franquicia, la evolución no es un dato más de la ficha de un Pokémon: es una de las ideas centrales del universo Pokémon, una promesa de progresión, transformación y descubrimiento. Saber que Charmander se convertirá en Charmeleon y, más adelante, en el imponente Charizard forma parte del vínculo afectivo que el usuario tiene con la franquicia. Reflejar esa narrativa de transformación dentro de la ficha de detalle es, por tanto, mucho más que mostrar tres imágenes en fila: es honrar una de las mecánicas más queridas del mundo Pokémon y convertir una ficha estática en una pequeña historia.

Desde una perspectiva de producto, esta funcionalidad cumple tres funciones complementarias dentro de la vista detalle (F-02). En primer lugar, **enriquece el contexto** de cada Pokémon: situarlo dentro de su linaje evolutivo le da sentido, lo conecta con sus formas anteriores y posteriores y responde a una de las primeras preguntas que el usuario se hace al ver una criatura ("¿en qué evoluciona?", "¿de qué viene?"). En segundo lugar, actúa como **motor de navegación y descubrimiento**: cada eslabón de la cadena es una invitación a seguir explorando, un puente natural hacia otras fichas de detalle que el usuario quizá no habría visitado de otro modo. En tercer lugar, refuerza la **percepción de autenticidad y completitud** del producto: una Pokédex que conoce las evoluciones y las muestra bien es una Pokédex "de verdad", fiel a la fuente.

En términos de resultado de negocio, la cadena de evoluciones debe entregar al usuario la sensación de "esta aplicación entiende cómo funcionan los Pokémon". El usuario debe poder ver de un vistazo el linaje completo de la criatura que está consultando, reconocer cada forma, comprender cómo se pasa de una a otra cuando ese dato esté disponible y saltar con un solo gesto a cualquiera de las formas relacionadas. La funcionalidad debe comportarse con elegancia tanto en los casos sencillos (un Pokémon que no evoluciona, o una cadena lineal de dos o tres formas) como en los casos complejos y vistosos (las cadenas ramificadas, con Eevee como ejemplo paradigmático).

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: el *cómo* queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 Por qué la evolución es una pieza emocional, no un dato secundario

En muchos catálogos digitales, las relaciones entre elementos son una mejora "nice to have" que se añade cuando sobra tiempo. En PokéApp, la cadena de evoluciones no encaja en esa categoría. La evolución es uno de los conceptos fundacionales de la franquicia, presente desde el primer minuto de juego de cualquier persona que se haya acercado a Pokémon. Es el mecanismo a través del cual una criatura débil y entrañable se convierte en una versión más poderosa y, a menudo, más espectacular. El recuerdo de "mi primer Charizard" o "cuando por fin evolucioné a mi Pikachu" es un recuerdo compartido por millones de personas.

Mostrar la cadena de evoluciones dentro de la ficha es, por tanto, una forma directa de activar ese vínculo emocional. Una ficha de detalle que omite la evolución se siente incompleta para el usuario conocedor, y deja sin responder una de las preguntas más naturales para el usuario novato. La funcionalidad no añade un dato: cierra una expectativa.

### 2.2 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional, pero también ha priorizado que ese "algo funcional" se sienta auténtico y cuidado. La cadena de evoluciones es una de las funcionalidades con mejor relación entre impacto percibido y alcance acotado: enriquece de forma muy visible la ficha de detalle (una de las pantallas más visitadas del producto) sin abrir un frente de complejidad inabarcable, dado que el alcance inicial se limita a la primera generación. Es, en ese sentido, una de las inversiones que más "elevan" la sensación de calidad del producto por unidad de esfuerzo, justo después de las funcionalidades fundacionales.

### 2.3 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. ha identificado la cadena de evoluciones como una de las funcionalidades con mayor influencia sobre la **profundidad de exploración** y la **permanencia**:

- **Navegación entre fichas (detalle → detalle):** la cadena es, por diseño, una invitación a seguir navegando. Cada eslabón clicable es una nueva ficha potencial. Es uno de los principales motores de exploración lateral del producto, junto con el comparador (F-06).
- **Profundidad de sesión:** un usuario que entra a ver a Bulbasaur y termina recorriendo a Ivysaur y a Venusaur ha multiplicado el valor de su sesión sin que el producto haya tenido que pedirle nada.
- **Permanencia y sensación de descubrimiento:** las cadenas, especialmente las ramificadas, generan "madrigueras de conejo" agradables: el usuario tira del hilo y se entretiene. Esa serendipia es uno de los placeres de una buena Pokédex.
- **Percepción de calidad y fidelidad:** mostrar correctamente cadenas complejas (como la de Eevee) es un sello de seriedad. Un producto que solo sabe pintar cadenas lineales sencillas se percibe como un prototipo; uno que resuelve los casos difíciles se percibe como un producto maduro.

### 2.4 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales". La cadena de evoluciones sirve de forma directa al verbo *explorar* en su dimensión más rica: no solo explorar el catálogo en horizontal (el listado), sino explorar las **relaciones** entre criaturas, su parentesco y su progresión. Es la diferencia entre una lista de Pokémon y una enciclopedia que entiende cómo se relacionan entre sí. Esa comprensión de las relaciones es parte de lo que distingue a un producto fiel de un mero directorio de imágenes.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Una cadena de evoluciones ausente deja la ficha incompleta y desactiva uno de los principales motores de navegación entre fichas. Una cadena que solo funcione con los casos lineales sencillos y que se rompa, se confunda o muestre información incorrecta ante las cadenas ramificadas mina la confianza precisamente en los casos más memorables y visualmente atractivos (nadie olvida la "rosa" de evoluciones de Eevee). Una cadena cuyos eslabones no sean clicables convierte una invitación a explorar en un simple adorno, desperdiciando su mayor valor de negocio. Y una cadena que muestre condiciones de evolución de forma errónea o incomprensible genera más ruido que valor. En todos estos casos, el daño no se limita al recuadro de la evolución: contamina la percepción de fidelidad de toda la ficha y, por extensión, del producto.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles, expresados como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario que consulte la ficha de un Pokémon comprenda de un vistazo su linaje evolutivo completo —de dónde viene y en qué se convierte— y pueda saltar con un solo gesto a cualquiera de las formas relacionadas, tanto en cadenas sencillas como en cadenas ramificadas.

### 3.2 Objetivos secundarios

- **OR-1 — Contexto:** el usuario entiende el lugar que ocupa el Pokémon que consulta dentro de su familia evolutiva.
- **OR-2 — Reconocimiento:** el usuario reconoce cada forma de la cadena por su imagen, su nombre y su número, igual que en el listado.
- **OR-3 — Comprensión de la progresión:** cuando el dato esté disponible, el usuario entiende cómo se pasa de una forma a la siguiente (por ejemplo, el nivel o la condición de evolución).
- **OR-4 — Navegación:** desde la cadena, el usuario fluye con naturalidad hacia el detalle de cualquier forma relacionada.
- **OR-5 — Fidelidad en casos complejos:** las cadenas ramificadas se representan de forma fiel, clara y sin inducir a error.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** La cadena de evoluciones convierte cada ficha en una historia navegable y fiel al universo Pokémon.
>
> - **KR-1:** Que una proporción significativa de las visitas a fichas con cadena evolutiva deriven en una navegación a otra forma de la misma cadena.
> - **KR-2:** Que las cadenas de 1, 2 y 3 eslabones y las cadenas ramificadas se muestren correctamente en la totalidad de los casos de la primera generación.
> - **KR-3:** Que el usuario perciba la representación de la cadena como clara y fiel (medido mediante percepción declarada en pruebas con usuarios).
> - **KR-4:** Que la cadena funcione de forma satisfactoria tanto en móvil como en escritorio, incluidas las cadenas ramificadas más anchas.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas y sesiones de observación centradas en cómo los usuarios entienden y consultan las evoluciones. A continuación se sintetizan los hallazgos más relevantes. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — "¿En qué evoluciona?" es una de las primeras preguntas.** Al observar a los usuarios consultar la ficha de un Pokémon, una de las primeras cosas que buscaban —de forma casi instintiva— era saber en qué evolucionaba o de qué provenía. La evolución es una pregunta de cabecera, no un dato de letra pequeña. De ello se deriva la necesidad de que la cadena sea fácil de encontrar dentro de la ficha y de que se entienda de un vistazo.

**Hallazgo 2 — La dirección de la cadena debe ser inequívoca.** Los usuarios esperan leer la evolución como una progresión con sentido: "esto se convierte en esto". Cuando la dirección no quedaba clara, surgía confusión sobre cuál era la forma base y cuál la final. La necesidad de negocio es que el sentido de la evolución (de la forma menos evolucionada a la más evolucionada) sea visualmente evidente.

**Hallazgo 3 — Los eslabones invitan a tocarlos.** De forma espontánea, los usuarios intentaban tocar o pulsar sobre las imágenes de las otras formas de la cadena, esperando "ir allí". Cuando los eslabones no eran navegables, los usuarios expresaban frustración ("pensaba que podía hacer clic"). La necesidad es clara: cada forma de la cadena debe ser un punto de salto hacia su propia ficha.

**Hallazgo 4 — Las cadenas ramificadas fascinan, pero confunden si se muestran mal.** Al preguntar por casos como Eevee, los usuarios mostraban entusiasmo ("¡el de las mil evoluciones!"), pero también recordaban experiencias en otras aplicaciones donde estas cadenas se mostraban como una lista plana y confusa que no dejaba claro que todas las formas partían de un mismo origen. La necesidad de negocio es representar las ramificaciones de forma que se entienda que de una misma forma base parten varias evoluciones alternativas.

**Hallazgo 5 — No todos los Pokémon evolucionan, y eso debe sentirse natural.** Algunos usuarios consultaron Pokémon sin evoluciones (formas únicas) y esperaban que la ficha no "mintiera" mostrando una cadena vacía o un error. La necesidad es que el caso de un único eslabón se resuelva con elegancia, sin que parezca que falta algo o que algo ha fallado.

**Hallazgo 6 — La condición de evolución es un "extra" valorado, no un imprescindible.** Saber el nivel o la condición concreta para evolucionar (un nivel determinado, una piedra, la amistad, un intercambio) resultó un dato apreciado, especialmente por los usuarios más jugadores, pero no se percibió como bloqueante. Los usuarios entendían que ese dato puede no estar siempre disponible. La necesidad es mostrarlo cuando exista y de forma comprensible, sin que su ausencia degrade la experiencia.

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los usuarios entrevistados afirmó que "saber las evoluciones" era una de las tres cosas que más esperaba encontrar en la ficha de un Pokémon, junto con la imagen y los tipos.
- Una proporción alta de los usuarios con perfil jugador declaró que la condición de evolución (especialmente el nivel o el objeto necesario) les resultaba "útil" o "muy útil".
- Casi la totalidad consideró "natural" o "esperable" poder pulsar sobre una forma de la cadena para ir a su ficha.
- Una mayoría reconoció a Eevee como el ejemplo prototípico de cadena ramificada y declaró que su correcta representación les transmitía confianza en la seriedad del producto.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: la cadena de evoluciones debe ser fácil de encontrar en la ficha, debe comunicar la dirección de la progresión sin ambigüedad, debe permitir saltar a cualquier forma con un gesto, debe representar con fidelidad tanto las cadenas lineales como las ramificadas, debe resolver con elegancia el caso del Pokémon sin evoluciones y debe mostrar la condición de evolución cuando exista, sin penalizar su ausencia. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "El nostálgico"

**Nombre:** Carlos, 31 años.
**Contexto:** creció con la primera generación de Pokémon. Consulta las fichas con un componente afectivo: quiere reencontrarse con las criaturas de su infancia y revivir el recuerdo de verlas evolucionar.
**Necesidad respecto a la cadena:** ver el linaje completo de un Pokémon y reconocer cada forma; revivir la satisfacción de "y entonces se convierte en…".
**Qué le haría volver:** una representación fiel y emotiva que respete el universo que conoce.
**Qué le expulsaría:** una cadena incompleta, con sentido confuso o con formas que no reconoce por una imagen pobre.

### 5.2 Persona secundaria — "La estratega"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora competitiva. Consulta la ficha para tomar decisiones; le interesa saber a qué evoluciona un Pokémon y, sobre todo, **bajo qué condición**, para planificar.
**Necesidad respecto a la cadena:** información precisa de la progresión, incluida la condición de evolución cuando esté disponible, y un acceso rápido a la forma final que suele ser la relevante para el combate.
**Qué le haría volver:** datos correctos y un salto eficiente a la forma que le interesa.
**Qué le expulsaría:** condiciones de evolución erróneas o ausentes sin explicación, o tener que adivinar el orden de la cadena.

### 5.3 Persona terciaria — "El curioso casual"

**Nombre:** Marc, 16 años.
**Contexto:** conoce los Pokémon modernos pero poco los de la primera generación. Descubre el producto por curiosidad y se deja llevar.
**Necesidad respecto a la cadena:** descubrir relaciones que no conocía ("¿esto evoluciona en aquello?") y tirar del hilo saltando de forma en forma.
**Qué le haría volver:** la sensación de descubrimiento encadenado, la "madriguera de conejo" agradable.
**Qué le expulsaría:** una cadena que no invite a tocar, que no le lleve a ninguna parte.

### 5.4 Persona de validación — "El completista"

**Nombre:** Diana, 28 años.
**Contexto:** disfruta de catalogar y verificar; es la primera en detectar un error de representación. Para ella, Eevee es la prueba del algodón.
**Necesidad respecto a la cadena:** que los casos límite (formas únicas, ramificaciones, cadenas de distinta longitud) estén impecablemente resueltos.
**Qué le haría volver:** la confianza de que el producto "no se equivoca".
**Qué le expulsaría:** una ramificación mal pintada o una forma mal colocada en la cadena.

### 5.5 Matriz de prioridad

Para esta funcionalidad, ante un conflicto de diseño la prioridad es: **nostálgico ≈ curioso casual > estratega > completista**. La razón es que la cadena es, ante todo, una experiencia de contexto y descubrimiento emocional; las necesidades de precisión de la estratega y de los casos límite de la completista son importantes y deben atenderse (de hecho, definen varios criterios de aceptación), pero no deben sacrificar la claridad y la calidez de la experiencia central para la mayoría de usuarios.

---

## 6. Jobs to be done

Cada *job* describe una motivación del usuario, no una solución.

- **JTBD-1:** *Cuando* consulto la ficha de un Pokémon, *quiero* ver de un vistazo en qué evoluciona y de qué proviene, *para* entender su lugar en la familia evolutiva sin tener que buscarlo en otro sitio.
- **JTBD-2:** *Cuando* veo una forma de la cadena que me interesa, *quiero* ir a su ficha con un solo gesto, *para* seguir explorando sin perder el hilo.
- **JTBD-3:** *Cuando* estoy planificando, *quiero* saber bajo qué condición evoluciona una forma en la siguiente, *para* tomar decisiones informadas.
- **JTBD-4:** *Cuando* consulto un Pokémon que no evoluciona, *quiero* que la ficha me lo deje claro sin parecer rota, *para* no quedarme con la duda de si falta información.
- **JTBD-5:** *Cuando* me topo con una familia ramificada como la de Eevee, *quiero* entender que de una misma forma base parten varias evoluciones alternativas, *para* no confundirme sobre cómo se relacionan entre sí.
- **JTBD-6:** *Cuando* estoy en el móvil, *quiero* poder consultar y recorrer la cadena con comodidad, *para* disfrutar de la misma experiencia que en escritorio aunque la cadena sea ancha.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Cadena lineal de tres eslabones.** Carlos consulta la ficha de Bulbasaur. En su ficha aparece la cadena completa: Bulbasaur, Ivysaur y Venusaur, en ese orden y con el sentido de la progresión claro. Carlos reconoce cada forma, recuerda con afecto la transformación y pulsa sobre Venusaur para verlo en grande. *Resultado esperado:* Carlos comprende el linaje completo y salta a otra ficha movido por la nostalgia.

**Escenario B — Forma intermedia.** Lucía está en la ficha de Ivysaur (la forma intermedia). La cadena debe mostrar la familia completa indicando con claridad que Ivysaur ocupa la posición central, de dónde viene (Bulbasaur) y en qué se convierte (Venusaur). *Resultado esperado:* Lucía se orienta dentro de la familia aunque haya entrado por el medio, y puede saltar tanto hacia atrás como hacia adelante.

**Escenario C — Pokémon sin evoluciones.** Marc consulta una forma única que no evoluciona ni proviene de otra. La ficha comunica de forma natural que esta criatura no forma parte de una cadena más amplia, sin mostrar errores ni recuadros vacíos que parezcan rotos. *Resultado esperado:* Marc entiende que no falta nada y continúa explorando.

**Escenario D — Cadena ramificada (Eevee).** Diana consulta a Eevee. La cadena debe dejar claro que de Eevee parten varias evoluciones alternativas, y que todas comparten el mismo origen. Cada una de esas formas debe ser reconocible y navegable. *Resultado esperado:* Diana percibe que el producto representa correctamente el caso más exigente y gana confianza.

**Escenario E — Condición de evolución disponible.** Lucía consulta una cadena en la que el dato de la condición de evolución está disponible (por ejemplo, un nivel determinado o un objeto). La condición se muestra de forma comprensible entre las formas correspondientes. *Resultado esperado:* Lucía obtiene el dato que necesita para planificar.

**Escenario F — Condición de evolución no disponible.** En otra cadena, el dato de la condición no está disponible. La cadena se muestra igualmente, con todas sus formas y su navegación, simplemente sin la condición. *Resultado esperado:* la ausencia del dato no degrada la experiencia ni se percibe como un fallo.

**Escenario G — Salto encadenado.** Marc entra a una ficha, salta a una evolución, y desde la ficha de esa evolución vuelve a ver la cadena y salta de nuevo. La experiencia de navegación encadenada debe ser fluida y reversible. *Resultado esperado:* Marc disfruta de una exploración continua y nunca se siente perdido.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-07.1 — Ver el linaje completo de un Pokémon

> **Como** usuario consultando la ficha de un Pokémon,
> **quiero** ver la cadena completa de evoluciones a la que pertenece,
> **para** entender de dónde viene y en qué se convierte.

**Criterios (perspectiva de usuario):**
- En la ficha aparece la familia evolutiva completa, no solo el Pokémon actual.
- Identifico con claridad cuál es la forma que estoy consultando dentro de la cadena.

### HU-07.2 — Reconocer cada forma de la cadena

> **Como** usuario explorando una cadena,
> **quiero** identificar cada forma por su imagen, su nombre y su número,
> **para** reconocerlas sin tener que entrar en cada una.

**Criterios:**
- Cada eslabón muestra una imagen reconocible y de calidad suficiente.
- Cada eslabón muestra el nombre correcto y el número con el formato característico de la franquicia.

### HU-07.3 — Entender el sentido de la progresión

> **Como** usuario,
> **quiero** percibir con claridad el orden de la evolución,
> **para** saber cuál es la forma base y cuál la más evolucionada.

**Criterios:**
- El sentido de la cadena (de la forma menos evolucionada a la más evolucionada) es visualmente evidente.
- No queda ambigüedad sobre qué forma proviene de cuál.

### HU-07.4 — Saltar a cualquier forma de la cadena

> **Como** usuario interesado en otra forma,
> **quiero** acceder a su ficha de detalle desde la cadena,
> **para** seguir explorando sin fricción.

**Criterios:**
- Puedo pulsar sobre cualquier forma de la cadena (salvo la que ya estoy viendo) y llegar a su ficha.
- La navegación es natural y reversible: puedo volver.

### HU-07.5 — Conocer la condición de evolución cuando esté disponible

> **Como** usuario planificador,
> **quiero** ver bajo qué condición evoluciona una forma en la siguiente,
> **para** tomar decisiones informadas.

**Criterios:**
- Cuando el dato está disponible, la condición (por ejemplo, nivel u objeto) se muestra de forma comprensible y en el lugar correcto de la cadena.
- Cuando el dato no está disponible, la cadena se muestra igualmente sin que falte nada esencial.

### HU-07.6 — Entender las cadenas ramificadas

> **Como** usuario ante una familia ramificada,
> **quiero** comprender que de una forma base parten varias evoluciones alternativas,
> **para** no confundirme sobre cómo se relacionan.

**Criterios:**
- Se entiende que las formas alternativas comparten un mismo origen.
- Todas las formas de la ramificación son reconocibles y navegables.

### HU-07.7 — Resolver con naturalidad el caso sin evoluciones

> **Como** usuario consultando una forma única,
> **quiero** que la ficha me deje claro que no hay más formas,
> **para** no quedarme con la duda de si falta información o algo ha fallado.

**Criterios:**
- En un Pokémon sin evoluciones, la ficha comunica el caso con naturalidad, sin recuadros vacíos ni errores.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Presentación de la cadena

- Dentro de la ficha de detalle (F-02) debe mostrarse la cadena de evoluciones completa a la que pertenece el Pokémon consultado.
- La cadena debe presentarse de forma que el **sentido de la progresión** sea evidente (de la forma menos evolucionada a la más evolucionada), preferentemente con una disposición horizontal cuando el espacio lo permita.
- Cada forma de la cadena debe presentarse, como mínimo, con su **imagen oficial**, su **nombre** y su **número** de Pokédex, en coherencia con cómo se presentan en el listado principal (F-01).
- La forma que el usuario está consultando en ese momento debe distinguirse claramente del resto de la cadena.

### 9.2 Navegación entre formas

- Cada forma de la cadena debe ser un punto de acceso a su propia ficha de detalle.
- La forma actualmente consultada no necesita ser un punto de salto hacia sí misma; debe quedar claro que es la posición actual.
- El acceso a otra forma y el regreso deben ser naturales y predecibles, permitiendo una navegación encadenada fluida.

### 9.3 Condición de evolución

- Cuando el dato de la condición de evolución esté disponible, debe mostrarse de forma comprensible y asociado al paso correspondiente entre formas (por ejemplo, entre la forma base y su evolución).
- La condición debe expresarse en un lenguaje cercano y entendible para el usuario, evitando tecnicismos.
- La ausencia del dato de condición no debe degradar la presentación ni la navegación de la cadena.

### 9.4 Cadenas de distinta longitud

- La cadena debe representarse correctamente para familias de uno, dos y tres eslabones.
- En el caso de una sola forma (Pokémon que no evoluciona), la ficha debe comunicar el caso con naturalidad, sin recuadros vacíos ni mensajes de error.

### 9.5 Cadenas ramificadas

- Las familias en las que de una misma forma base parten varias evoluciones alternativas (como la de Eevee) deben representarse de forma que se entienda ese parentesco común.
- Todas las formas de una ramificación deben ser reconocibles y navegables en igualdad de condiciones.
- La representación de la ramificación no debe inducir a pensar que las formas alternativas evolucionan unas de otras de forma lineal.

### 9.6 Comunicación de actividad y gestión de fallos

- Mientras la información de la cadena se está obteniendo, la ficha debe comunicar que está trabajando, sin dejar un espacio vacío sin explicación.
- Si la información de la cadena no puede obtenerse, debe comunicarse de forma amable y no técnica, sin romper el resto de la ficha de detalle.
- Un fallo puntual (por ejemplo, la imagen de una de las formas que no carga) no debe romper la presentación del resto de la cadena.

### 9.7 Adaptación al dispositivo

- La cadena debe presentarse con comodidad tanto en móvil como en escritorio.
- Las cadenas más anchas (especialmente las ramificadas) deben seguir siendo cómodas de consultar en pantallas pequeñas, sin perder la claridad del sentido de la progresión ni la posibilidad de navegar.

### 9.8 Alcance del contenido

- El alcance de la versión inicial se limita a las familias evolutivas de la primera generación (Kanto), en coherencia con el documento de requisitos maestro, para mantener un alcance manejable.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Claridad del relato:** la cadena debe leerse como una pequeña historia de transformación, con un principio y un final claros.
- **Reconocimiento inmediato:** cada forma debe reconocerse al instante, con la misma calidad de imagen que en el listado.
- **Invitación a explorar:** la cadena debe "pedir" ser tocada; debe quedar evidente que los eslabones llevan a algún sitio.
- **Fidelidad:** la representación debe ser fiel al universo Pokémon, especialmente en los casos ramificados, que son los que más se recuerdan.
- **Elegancia en los casos límite:** tanto el Pokémon sin evoluciones como las familias más complejas deben sentirse igual de cuidados.
- **Coherencia visual:** la presentación de las formas debe ser consistente con la del resto del producto (listado, detalle) y fiel a la identidad de la franquicia.
- **Adaptación al dispositivo:** la experiencia debe ser de primera categoría tanto en móvil como en escritorio, sin que ninguno se perciba como "el pariente pobre".
- **Accesibilidad:** la cadena debe ser utilizable por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad, y la navegación entre formas debe ser operable mediante teclado. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** La cadena de evoluciones se muestra dentro de la ficha de detalle del Pokémon y abarca únicamente familias de la primera generación (Kanto) en la versión inicial.
- **RN-2:** El sentido de la cadena se presenta siempre de la forma menos evolucionada a la más evolucionada.
- **RN-3:** Cada forma de la cadena se presenta con su imagen, su nombre (respetando la nomenclatura oficial) y su número con el formato canónico de la franquicia (almohadilla y ceros a la izquierda que correspondan).
- **RN-4:** La forma que el usuario está consultando se distingue visualmente del resto de la cadena.
- **RN-5:** Toda forma de la cadena distinta de la actual es navegable hacia su propia ficha.
- **RN-6:** La condición de evolución se muestra únicamente cuando el dato está disponible, y siempre en un lenguaje comprensible y no técnico. Su ausencia nunca se comunica como un error.
- **RN-7:** Un Pokémon sin evoluciones nunca debe mostrar una cadena vacía ni un mensaje de error; el caso se resuelve con naturalidad.
- **RN-8:** Las cadenas ramificadas deben representar el parentesco común sin sugerir progresiones lineales inexistentes.
- **RN-9:** Ningún mensaje dirigido al usuario debe ser de naturaleza técnica ni atribuirle a él la responsabilidad de un fallo.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] En la ficha de detalle, el usuario ve la cadena de evoluciones completa de la familia del Pokémon consultado.
- [ ] Cada forma se presenta con imagen reconocible, nombre correcto y número con formato canónico.
- [ ] El sentido de la progresión (forma base → forma final) es visualmente evidente.
- [ ] La forma que el usuario está consultando se distingue del resto de la cadena.
- [ ] El usuario puede saltar al detalle de cualquier otra forma de la cadena y volver.
- [ ] La cadena se muestra correctamente para familias de 1, 2 y 3 eslabones.
- [ ] Las cadenas ramificadas (como la de Eevee) se muestran correctamente, dejando claro el origen común.
- [ ] Cuando el dato está disponible, la condición de evolución se muestra de forma comprensible en el paso correspondiente.
- [ ] Cuando el dato de condición no está disponible, la cadena se muestra igualmente sin errores ni huecos que parezcan rotos.
- [ ] Un Pokémon sin evoluciones resuelve el caso con naturalidad, sin error ni recuadro vacío.

### 12.2 De experiencia

- [ ] La cadena se percibe como clara y fácil de leer como un relato de progresión.
- [ ] La experiencia es satisfactoria tanto en móvil como en escritorio, incluidas las cadenas ramificadas más anchas.
- [ ] Un fallo puntual (p. ej. la imagen de una forma) no rompe el resto de la cadena.
- [ ] La presentación es coherente con el resto del producto y fiel a la franquicia.

### 12.3 De negocio

- [ ] La cadena invita a continuar explorando (medible por la navegación entre fichas de una misma familia).
- [ ] La representación de los casos complejos transmite fidelidad y seriedad del producto.
- [ ] La cadena enriquece la ficha sin introducir confusión ni ruido.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Navegación dentro de la cadena:** proporción de visitas a fichas con cadena en las que el usuario salta a otra forma de la misma familia. *Indicador clave de que la cadena cumple su función de motor de exploración.*
- **Profundidad de exploración encadenada:** número de saltos consecutivos entre formas de una misma familia por sesión. *Indica cuán "enganchante" resulta la navegación por la cadena.*
- **Uso en cadenas ramificadas:** comportamiento específico en familias ramificadas (como la de Eevee), donde se espera mayor interacción. *Permite validar que los casos vistosos cumplen su potencial.*
- **Incidencia de fallos visibles en la cadena:** frecuencia con la que la cadena no puede mostrarse o muestra imágenes ausentes. *Indicador de fricción y de fragilidad.*
- **Percepción de claridad y fidelidad:** percepción declarada por los usuarios en pruebas (¿se entiende el sentido?, ¿se entienden las ramificaciones?).
- **Reparto móvil / escritorio en el uso de la cadena:** para confirmar que la experiencia en móvil, especialmente con cadenas anchas, está a la altura.

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

La cadena de evoluciones vive dentro de la ficha de detalle y se relaciona con varias funcionalidades del backlog. Estas relaciones deben tenerse en cuenta para no diseñar la cadena de forma que dificulte su evolución.

- **F-02 (Detalle):** la cadena es un componente de la ficha de detalle; su presentación debe integrarse con armonía en el resto de la ficha y compartir la calidad de imagen y la nomenclatura.
- **F-01 (Listado):** las formas de la cadena deben presentarse de manera coherente con cómo aparecen los Pokémon en el listado (imagen, nombre, número), para reforzar el reconocimiento.
- **F-05 (Favoritos):** podría resultar natural marcar como favorita una forma desde la propia cadena; conviene contemplar la convivencia sin recargar la experiencia.
- **F-06 (Comparador):** la cadena puede ser un punto de partida para comparar una forma con su evolución; la navegación entre ambas funcionalidades debe ser fluida.
- **F-10 (Modo oscuro):** la cadena debe verse igual de cuidada en ambos temas, especialmente en lo relativo a la legibilidad de las condiciones de evolución.
- **F-13 (Modo offline):** cuando una familia ya ha sido visitada, la cadena debería poder apoyarse en contenido ya disponible para preservar la experiencia.
- **F-14 (Animaciones):** las transiciones al saltar entre formas y la aparición de la cadena son un escaparate natural para el cuidado visual del producto.
- **F-17 (Trivia / Quiz):** la pregunta "¿cuál es la evolución de X?" se apoya conceptualmente en el mismo conocimiento de cadenas; conviene una representación coherente.

> **Nota:** estas dependencias describen *qué* debe poder convivir con la cadena, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| Las cadenas ramificadas se muestran como una lista plana o confusa | Pérdida de fidelidad y confianza en el caso más recordado (Eevee) | Tratar la representación correcta de ramificaciones como criterio de aceptación de primer nivel |
| Los eslabones no son navegables o no lo parecen | Se desactiva el principal motor de exploración de la cadena | Exigir que cada forma sea un punto de salto claro hacia su ficha |
| El sentido de la progresión es ambiguo | Confusión sobre qué forma viene de cuál, mala percepción de calidad | Hacer del sentido evidente una regla de negocio y un criterio de aceptación |
| La condición de evolución se muestra de forma técnica o errónea | Ruido o desinformación, especialmente para usuarios planificadores | Mostrarla solo cuando exista, en lenguaje comprensible; nunca comunicar su ausencia como error |
| El Pokémon sin evoluciones muestra un hueco o un error | La ficha parece rota; se pierde confianza | Resolver el caso de un solo eslabón con naturalidad explícita |
| Las cadenas anchas no caben bien en móvil | Se descuida a la mayoría de los usuarios | Exigir paridad de calidad móvil/escritorio, con atención especial a las ramificaciones |
| Imágenes de las formas que no cargan | Se rompe el reconocimiento y la coherencia de la cadena | Aislar el fallo de una forma para que no rompa el resto de la cadena |
| La cadena recarga visualmente la ficha | Ruido, pérdida de foco en la información principal del Pokémon | Integrar la cadena con sobriedad, manteniendo el foco en lo esencial |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Cuál es la mejor manera de representar visualmente una cadena ramificada para que el origen común se entienda sin esfuerzo, especialmente en pantallas estrechas?
2. ¿Conviene mostrar la condición de evolución siempre que esté disponible, o solo destacarla para los usuarios que la buscan, para no recargar la experiencia de la mayoría?
3. ¿Qué nivel de calidad de imagen ofrece el mejor equilibrio entre reconocimiento y rapidez percibida dentro de la ficha?
4. ¿Cómo debe comportarse la cadena cuando una familia es especialmente ancha y no cabe cómodamente en una sola fila en móvil?
5. ¿Qué grado de distinción visual de la forma "actual" resulta más claro sin restar protagonismo al resto de la cadena?
6. ¿Cómo se traducen a un lenguaje cercano y comprensible las distintas condiciones de evolución (niveles, objetos, amistad, intercambios) cuando estén disponibles?
7. ¿Qué transiciones al saltar entre formas aportan más valor sin sobre-ingeniería ni mareo?
8. ¿Qué mensaje resulta más natural para comunicar que un Pokémon no tiene evoluciones? (Conviene validarlo con usuarios reales.)

---

## 17. Glosario

- **Cadena de evoluciones:** la familia completa de formas relacionadas por evolución a la que pertenece un Pokémon.
- **Eslabón / forma:** cada uno de los Pokémon que componen una cadena de evoluciones.
- **Forma base:** la forma menos evolucionada de una cadena, de la que parten las demás.
- **Forma final:** la forma más evolucionada de una rama de la cadena.
- **Cadena lineal:** familia en la que cada forma evoluciona en una única forma siguiente (por ejemplo, Bulbasaur → Ivysaur → Venusaur).
- **Cadena ramificada:** familia en la que de una misma forma base parten varias evoluciones alternativas (por ejemplo, la de Eevee).
- **Condición de evolución:** el requisito que hace que una forma evolucione en la siguiente (por ejemplo, un nivel determinado, un objeto, la amistad o un intercambio), mostrado cuando el dato está disponible.
- **Número de Pokédex:** identificador numérico característico de cada Pokémon, con valor emocional y de reconocimiento para el usuario.
- **Navegación encadenada:** la práctica de saltar de una ficha a otra a través de las formas de la cadena, tirando del hilo del descubrimiento.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.

---

*Documento de especificación de producto F-07 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-08 — Simulador de combate por turnos

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

El Simulador de combate por turnos es la funcionalidad que materializa la tercera y más ambiciosa de las tres promesas centrales de PokéApp: *explorar, comparar y batallar*. Mientras que el listado (F-01) y el detalle (F-02) satisfacen la curiosidad y la consulta, y el comparador (F-06) atiende al análisis, el simulador de combate es la única funcionalidad del producto que transforma datos en **juego**. Es el momento en el que el usuario deja de mirar y empieza a participar; el instante en el que las estadísticas que hasta entonces eran cifras abstractas en una ficha cobran sentido emocional porque deciden el resultado de una batalla.

Desde la perspectiva de producto, el simulador cumple una función estratégica que ninguna otra funcionalidad puede cubrir: es el principal motor de **engagement emocional y de tiempo de permanencia activo**. Explorar una Pokédex es una actividad esencialmente pasiva y de duración acotada; batallar es una actividad activa, repetible y con una recompensa intrínseca —ganar— que invita a volver una y otra vez. El combate es lo que convierte una herramienta de consulta en una experiencia a la que se regresa por placer, y no solo por necesidad informativa.

El simulador da, además, **propósito a los datos**. Las estadísticas base de cada Pokémon (HP, Ataque, Defensa, etc.) y, sobre todo, el sistema de fortalezas y debilidades entre tipos, dejan de ser información enciclopédica para convertirse en conocimiento útil que el usuario puede aplicar y poner a prueba. Un usuario que ha perdido un combate porque eligió un Pokémon de tipo desfavorable interioriza la lógica de tipos mucho mejor que cualquier tabla estática. El combate es, en este sentido, también una herramienta de aprendizaje lúdico.

En términos de resultado de negocio, esta funcionalidad debe entregar al usuario una experiencia que se sienta **justa, comprensible y divertida**: que cada victoria parezca merecida y cada derrota parezca evitable la próxima vez. El usuario debe entender por qué pasa lo que pasa en pantalla, debe sentir que sus decisiones importan y debe terminar cada combate con ganas de jugar otro. Si el combate se percibe como aleatorio, opaco o injusto, no solo fracasa la funcionalidad: se desperdicia el mayor potencial de fidelización del producto.

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: el *cómo* —fórmulas concretas de cálculo, lógica de la inteligencia rival, gestión de los turnos— queda explícitamente en manos del equipo de desarrollo, que lo descubrirá durante la implementación.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 Por qué el combate es la funcionalidad que diferencia el producto

Existen incontables enciclopedias y consultores de Pokémon en internet. Muchos muestran listados, fichas de detalle, stats y tablas de tipos con notable calidad. Lo que es mucho más raro —y mucho más difícil de hacer bien— es un producto que permita *jugar* con esos datos. El simulador de combate es, por tanto, la funcionalidad que diferencia a PokéApp de un mero consultor y la acerca a algo que el usuario percibe como un producto de entretenimiento por derecho propio.

Esta diferenciación tiene una consecuencia directa sobre el posicionamiento. Sin combate, PokéApp es "otra Pokédex más, bien hecha". Con un combate divertido y justo, PokéApp es "la Pokédex con la que además puedes batallar". La segunda proposición es mucho más memorable, mucho más compartible y mucho más capaz de generar recomendación boca a boca, que es el canal de adquisición más valioso para un producto sin presupuesto de marketing.

### 2.2 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional. En ese marco, el simulador presenta una tensión que conviene explicitar: es la funcionalidad de **mayor potencial de impacto emocional** pero también una de las de **mayor riesgo de complejidad**. Por ello, la especificación distingue deliberadamente entre un **modo básico**, que constituye el compromiso de entrega y entrega ya una experiencia completa y satisfactoria, y un **modo avanzado**, que enriquece la experiencia y solo se acometerá si el calendario lo permite, sin que su ausencia comprometa la promesa central.

Esta separación es una decisión de producto, no técnica: protege la entrega de un combate jugable de extremo a extremo frente a la tentación de añadir profundidad antes de haber asegurado lo esencial. Un combate básico que funciona bien vale infinitamente más que un combate ambicioso a medio construir.

### 2.3 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. ha identificado el simulador de combate como la funcionalidad con mayor influencia sobre las métricas de profundidad y recurrencia:

- **Duración de sesión activa:** el combate genera permanencia de calidad —tiempo en el que el usuario está implicado y tomando decisiones, no solo desplazándose.
- **Repetición dentro de sesión:** la opción de revancha y la naturaleza repetible del combate multiplican el número de interacciones por visita. Un usuario que pierde quiere desquitarse; uno que gana quiere encadenar victorias.
- **Recurrencia entre sesiones:** el combate es la razón más probable por la que un usuario *vuelve* a PokéApp días después, frente a la consulta puntual que agota su propósito en una sola visita.
- **Compartibilidad y recomendación:** un combate vistoso y justo es lo que un usuario enseña a un amigo. Es el contenido más demostrable del producto.
- **Activación de funcionalidades vecinas:** el combate da sentido y tráfico al constructor de equipos (F-09) —"¿con qué Pokémon ganaría?"— y al comparador (F-06) —"¿cuál de estos dos es mejor para batallar?".

### 2.4 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales". El verbo *batallar* se materializa exclusivamente en esta funcionalidad. Es, además, el verbo más activo y emocional de los tres, y el que mejor traduce el vínculo nostálgico y lúdico de la audiencia con la franquicia. La calidad del simulador es, por tanto, la medida directa de cuán bien cumplimos la más distintiva de nuestras tres promesas. La coletilla "usando datos reales" tiene aquí una importancia especial: el combate debe apoyarse en las estadísticas y relaciones de tipo auténticas, porque es justamente esa fidelidad la que convierte el resultado en creíble y satisfactorio para un fan.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Un combate que se percibe **aleatorio** —donde el usuario no entiende por qué gana o pierde— destruye la sensación de maestría y, con ella, la motivación de jugar de nuevo. Un combate **opaco** —donde no se comunica qué está pasando turno a turno— frustra y aburre. Un combate **injusto** —donde la inteligencia rival parece hacer trampas o donde los cálculos no respetan la lógica de tipos que el usuario conoce de la franquicia— rompe la confianza de la audiencia más fiel, que es precisamente la que mejor conoce las reglas. Y un combate que puede **quedarse bloqueado sin terminar** convierte la experiencia estrella del producto en una fuente de frustración y de mala reputación. En todos estos casos el daño trasciende la funcionalidad: contamina la percepción de todo el producto y desaprovecha su mayor activo de fidelización.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles. Se expresan deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario pueda enfrentar a dos Pokémon en un combate por turnos comprensible, justo y divertido, entendiendo en todo momento qué ocurre y por qué, y terminando con ganas de jugar otra vez.

### 3.2 Objetivos secundarios

- **OR-1 — Comprensión:** el usuario entiende qué sucede en cada turno y a qué se debe el resultado de cada acción (cuánto daño, por qué tanto, a qué tipo de ventaja o desventaja responde).
- **OR-2 — Agencia:** el usuario percibe que sus decisiones —qué Pokémon elige, qué movimiento usa— influyen de forma real y significativa en el resultado.
- **OR-3 — Justicia percibida:** el usuario siente que el combate es equilibrado y que el rival no hace trampas; las victorias se sienten merecidas y las derrotas evitables.
- **OR-4 — Cierre y reenganche:** todo combate termina con claridad (victoria o derrota) y ofrece de inmediato la posibilidad de volver a jugar.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** El simulador de combate es la experiencia más divertida, justa y repetible de PokéApp.
>
> - **KR-1:** Que una mayoría amplia de los combates iniciados se jueguen hasta su desenlace (sin abandono a mitad).
> - **KR-2:** Que una proporción significativa de los usuarios que terminan un combate inicie al menos uno más en la misma sesión (revancha o nuevo combate).
> - **KR-3:** Que los usuarios declaren entender por qué ganan o pierden (percepción de comprensión y justicia, medida cualitativamente).
> - **KR-4:** Que ningún combate quede bloqueado sin terminar; la incidencia de combates "atascados" debe ser nula.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas, sesiones de observación y pruebas de concepto con una muestra representativa de potenciales usuarios, incluyendo tanto fans nostálgicos como jugadores competitivos. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — La lógica de tipos es el corazón de la diversión.** Para los usuarios con vínculo con la franquicia, lo que hace "Pokémon" a un combate de Pokémon no son los números crudos, sino el juego de ventajas y desventajas entre tipos: la satisfacción de elegir Agua contra Fuego, o la sorpresa de ver que el rayo no afecta a un Pokémon de Tierra. La necesidad de negocio es clara: el sistema de efectividad de tipos debe estar presente, ser correcto y, sobre todo, **ser visible y comprensible** para el usuario en el momento del combate.

**Hallazgo 2 — El usuario necesita "leer" el combate turno a turno.** Los participantes manifestaron frustración con combates que resuelven el resultado de golpe o con una velocidad que impide seguir lo que pasa. Quieren ver el ataque, entender cuánto daño hizo y por qué, y reaccionar. La necesidad es un ritmo de combate que permita comprender cada turno, con retroalimentación explícita de lo ocurrido.

**Hallazgo 3 — La derrota debe sentirse justa y aleccionadora, no arbitraria.** Perder no expulsa al usuario; lo que lo expulsa es perder sin entender por qué. Cuando el usuario percibe que la derrota se debe a una mala decisión propia (elegí mal el tipo, malgasté un turno), la derrota motiva la revancha. Cuando la percibe como azar puro o como trampa del rival, genera abandono. La necesidad es que el resultado sea siempre atribuible a una causa comprensible.

**Hallazgo 4 — La barra de vida es el indicador emocional por excelencia.** Los usuarios siguen la tensión del combate principalmente a través de las barras de HP. Ver la barra del rival vaciarse genera satisfacción; ver la propia en rojo genera tensión. La necesidad de negocio es que la salud de cada combatiente se comunique de forma visual, inmediata y emocionalmente legible.

**Hallazgo 5 — El reenganche inmediato es decisivo.** Tras un combate, la ventana para retener al usuario es muy breve. Si la opción de jugar de nuevo está a un solo gesto y sin fricción, el usuario encadena combates; si tiene que reconfigurarlo todo desde cero, abandona. La necesidad es ofrecer la revancha y un nuevo combate de forma inmediata y sin esfuerzo.

**Hallazgo 6 — Elegir al combatiente es parte del juego.** Para muchos usuarios, decidir con qué Pokémon entrar al combate es tan disfrutable como el combate mismo. Quieren probar a sus favoritos, experimentar con criaturas que no conocen y enfrentarse a rivales variados. La necesidad es que la selección de combatientes sea flexible y, a la vez, que exista una vía rápida para empezar a jugar sin deliberar demasiado.

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los entrevistados afirmó que el combate sería "la razón principal" o "una de las razones principales" por las que volvería a usar la aplicación.
- Una proporción muy alta declaró que abandonaría un combate "si no entiende por qué está perdiendo" o "si no pasa nada en pantalla durante demasiado tiempo".
- Una mayoría consideró "imprescindible" que las ventajas de tipo funcionaran "como en los juegos de verdad"; las incoherencias en este punto fueron señaladas como el fallo menos perdonable.
- Una parte relevante de los usuarios competitivos manifestó interés explícito por elementos de profundidad (efectos de estado, objetos), pero la mayoría de los usuarios casuales priorizó la claridad sobre la riqueza de reglas.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: el combate debe respetar la lógica de tipos de la franquicia de forma correcta y visible, debe desarrollarse a un ritmo que permita comprender cada turno, debe comunicar la salud de los combatientes de forma emocionalmente legible, debe hacer que cada resultado sea atribuible a una causa comprensible, debe garantizar que siempre termina, y debe ofrecer reenganche inmediato. La profundidad de reglas (efectos de estado, objetos, inteligencia rival sofisticada) es deseable pero secundaria frente a la claridad y la justicia percibidas. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "El retador casual"

**Nombre:** Marc, 16 años.
**Contexto:** conoce los Pokémon, juega de forma ocasional y entra a PokéApp buscando un rato de diversión rápida. No quiere leer reglas; quiere jugar.
**Necesidad respecto al combate:** empezar a batallar en segundos, entender lo que pasa sin esfuerzo y sentir la emoción de ganar.
**Qué le haría volver:** combates rápidos, vistosos y justos, con revancha inmediata.
**Qué le expulsaría:** combates lentos, confusos o que se sienten amañados; tener que configurar demasiado antes de jugar.

### 5.2 Persona secundaria — "La estratega"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora competitiva. Conoce a fondo la tabla de tipos y las estadísticas. Quiere poner a prueba sus conocimientos y su intuición.
**Necesidad respecto al combate:** que las ventajas de tipo y las estadísticas se respeten con fidelidad, que sus decisiones tengan peso real y que el rival ofrezca algo de resistencia.
**Qué le haría volver:** sentir que dominar la lógica del juego se traduce en victorias; un rival que no sea trivialmente predecible (modo avanzado).
**Qué le expulsaría:** cálculos de tipo incorrectos, un rival que actúa al azar de forma evidente, una sensación de que la habilidad no importa.

### 5.3 Persona terciaria — "El nostálgico"

**Nombre:** Carlos, 31 años.
**Contexto:** creció con la primera generación. Para él, un combate Pokémon evoca recuerdos concretos. No busca profundidad competitiva; busca revivir una sensación.
**Necesidad respecto al combate:** enfrentar a sus Pokémon de la infancia en batallas reconocibles, con el lenguaje y el ritmo que recuerda de los juegos originales.
**Qué le haría volver:** la fidelidad emocional a la experiencia clásica; reencontrarse con sus favoritos en acción.
**Qué le expulsaría:** un combate que no "se siente como Pokémon"; términos o comportamientos ajenos a la franquicia.

### 5.4 Matriz de prioridad

Para esta funcionalidad, ante un conflicto de diseño la prioridad es: **retador casual > nostálgico > estratega**. La razón es que el combate debe ser, ante todo, accesible y divertido para cualquiera desde el primer segundo; la fidelidad emocional al clásico refuerza esa diversión sin complicarla; y la profundidad estratégica, aunque muy valiosa, se atiende preferentemente en el modo avanzado para no sacrificar la accesibilidad del modo básico. Dicho de otro modo: primero que sea jugable y divertido para todos, después que sea fiel, y por último que sea profundo.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* quiero un rato de diversión rápida en PokéApp, *quiero* empezar un combate en segundos, *para* jugar sin tener que configurar ni aprender nada primero.
- **JTBD-2:** *Cuando* estoy en mitad de un combate, *quiero* entender qué ha pasado en cada turno y por qué, *para* tomar mejores decisiones y disfrutar de la tensión.
- **JTBD-3:** *Cuando* elijo un movimiento, *quiero* que mi elección tenga un efecto comprensible y significativo, *para* sentir que mi habilidad importa.
- **JTBD-4:** *Cuando* aprovecho una ventaja de tipo, *quiero* ver recompensada esa decisión, *para* aplicar lo que sé de la franquicia y sentirme inteligente.
- **JTBD-5:** *Cuando* un combate termina, *quiero* saber con claridad si he ganado o perdido y poder jugar otro al instante, *para* desquitarme o encadenar victorias sin fricción.
- **JTBD-6:** *Cuando* pierdo, *quiero* entender qué hice mal, *para* intentarlo de nuevo con una estrategia distinta.
- **JTBD-7:** *Cuando* quiero ponerme a prueba de verdad, *quiero* un rival que ofrezca resistencia, *para* que ganar tenga mérito.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Combate rápido sin deliberación.** Marc quiere jugar ya. Selecciona uno de sus Pokémon (o acepta uno sugerido), se le asigna un rival y empieza la batalla en segundos. *Resultado esperado:* Marc está combatiendo casi de inmediato, sin haber tenido que entender un menú complejo.

**Escenario B — Combate estratégico con elección deliberada.** Lucía elige cuidadosamente a su combatiente y a su rival, anticipando ventajas de tipo. Durante el combate planifica qué movimientos usar en función de las estadísticas y las efectividades. *Resultado esperado:* Lucía siente que su conocimiento se traduce en ventaja y que el resultado refleja sus decisiones.

**Escenario C — La derrota que invita a la revancha.** Carlos pierde un combate ajustado porque eligió un movimiento poco efectivo en el momento clave. El mensaje de derrota es claro y amable, y la revancha está a un gesto. *Resultado esperado:* Carlos entiende su error, no se siente engañado y vuelve a intentarlo de inmediato.

**Escenario D — La victoria celebrada.** Marc reduce la barra de vida del rival hasta cero aprovechando una ventaja de tipo. El combate comunica con claridad y emoción la victoria y le ofrece encadenar otro combate. *Resultado esperado:* Marc disfruta la recompensa y sigue jugando.

**Escenario E — El combate que amenaza con no terminar.** Dos Pokémon muy defensivos se enfrentan y el intercambio se alarga. Aun en el peor de los casos, el combate avanza siempre hacia un desenlace y no se queda atascado indefinidamente. *Resultado esperado:* el combate concluye en un tiempo razonable, sin que el usuario tenga la sensación de estar atrapado en un bucle.

**Escenario F — Profundidad para quien la busca (modo avanzado).** Lucía activa, si está disponible, una experiencia más rica: un rival que toma mejores decisiones, efectos de estado que condicionan la estrategia y un objeto de curación que puede usar una vez. *Resultado esperado:* la estratega encuentra un reto a su altura sin que ello complique la experiencia del usuario casual.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-08.1 — Empezar un combate sin fricción

> **Como** usuario que quiere jugar,
> **quiero** elegir a mi Pokémon y enfrentarlo a un rival con un mínimo de pasos,
> **para** empezar a combatir enseguida sin configuraciones complejas.

**Criterios (perspectiva de usuario):**
- Puedo seleccionar el Pokémon con el que combato.
- Puedo enfrentarme a un rival, ya sea elegido por mí o asignado automáticamente.
- En pocos pasos estoy en combate, sin necesidad de instrucciones.

### HU-08.2 — Actuar en mi turno

> **Como** combatiente,
> **quiero** elegir entre varios movimientos o un ataque genérico en cada uno de mis turnos,
> **para** decidir cómo ataco y sentir que controlo el combate.

**Criterios:**
- En mi turno puedo elegir entre las opciones de ataque disponibles de mi Pokémon.
- Dispongo siempre de una opción de ataque básica, aunque no haya otras disponibles.
- Mi elección produce un efecto observable e inmediato en el combate.

### HU-08.3 — Entender el resultado de cada acción

> **Como** combatiente,
> **quiero** ver y comprender qué ha ocurrido tras cada acción,
> **para** seguir el combate y tomar mejores decisiones.

**Criterios:**
- Tras cada acción percibo qué pasó (quién atacó, con qué efecto).
- Cuando un ataque es especialmente efectivo o poco efectivo, se me comunica de forma comprensible.
- El daño causado se refleja en la salud del combatiente afectado.

### HU-08.4 — Seguir la salud de los combatientes

> **Como** combatiente,
> **quiero** ver de forma clara la salud de mi Pokémon y la del rival,
> **para** percibir la tensión del combate y anticipar su desenlace.

**Criterios:**
- La salud de ambos combatientes es visible en todo momento.
- La salud se reduce de forma visual a medida que reciben daño.
- Puedo intuir quién va ganando con solo mirar.

### HU-08.5 — Enfrentarme a un rival que responde

> **Como** combatiente,
> **quiero** que el rival actúe en sus turnos,
> **para** que el combate sea una contienda real y no un ataque unilateral.

**Criterios:**
- Tras mi turno, el rival actúa de forma autónoma.
- Las acciones del rival tienen efecto sobre mi Pokémon.
- Las decisiones del rival resultan creíbles y no dan sensación de trampa.

### HU-08.6 — Llegar a un desenlace claro

> **Como** combatiente,
> **quiero** que el combate termine con un resultado inequívoco,
> **para** saber si he ganado o perdido.

**Criterios:**
- El combate termina cuando uno de los Pokémon ya no puede continuar.
- Recibo un mensaje claro de victoria o derrota.
- El combate nunca se queda bloqueado sin concluir.

### HU-08.7 — Volver a jugar al instante

> **Como** usuario que acaba de combatir,
> **quiero** poder iniciar una revancha o un nuevo combate de inmediato,
> **para** seguir jugando sin fricción.

**Criterios:**
- Al terminar, dispongo de una opción inmediata para volver a jugar.
- La revancha no me obliga a reconfigurarlo todo desde cero.

### HU-08.8 — Disfrutar de mayor profundidad (modo avanzado)

> **Como** usuario que busca un reto mayor,
> **quiero** un rival más astuto, efectos que condicionen la estrategia y un objeto de ayuda,
> **para** vivir un combate más rico cuando me apetezca.

**Criterios:**
- El rival toma decisiones más acertadas que en el modo básico.
- Existen efectos que alteran el desarrollo del combate de forma comprensible.
- Dispongo de un recurso de ayuda de uso limitado durante el combate.
- Estas adiciones no dificultan la comprensión básica del combate.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Preparación del combate

- El usuario debe poder designar al Pokémon con el que combatirá.
- El rival debe poder ser asignado automáticamente o seleccionado por el usuario, según se decida ofrecer.
- La preparación del combate debe ser breve y comprensible, sin convertirse en una barrera para empezar a jugar.
- El combate debe partir de los datos reales de cada Pokémon (sus estadísticas y su tipo o tipos), de modo que la experiencia se sienta fiel a la franquicia.

### 9.2 Desarrollo por turnos

- El combate se desarrolla por turnos alternos: actúa el Pokémon del jugador y, a continuación, el del rival.
- En su turno, el jugador debe poder elegir entre un conjunto de movimientos de su Pokémon o recurrir a un ataque genérico siempre disponible.
- Cada acción debe producir un efecto observable y coherente sobre el combate.
- El ritmo del combate debe permitir al usuario comprender lo que ocurre en cada turno.

### 9.3 Resolución de las acciones y daño

- El efecto de cada ataque sobre la salud del rival debe basarse en las estadísticas reales de los combatientes y en la naturaleza del ataque.
- La relación de tipos debe influir en el resultado: un ataque puede ser **especialmente efectivo**, **poco efectivo** o **no tener efecto** según las ventajas y desventajas entre tipos.
- Estas relaciones de efectividad deben ser **correctas** para los tipos contemplados en el alcance del producto y coherentes con lo que un fan espera de la franquicia.
- El efecto de cada acción debe comunicarse al usuario de forma comprensible, incluyendo de manera destacada los casos de efectividad notable (muy efectivo, poco efectivo o nulo).

### 9.4 Comunicación de la salud

- La salud de ambos combatientes debe ser visible durante todo el combate.
- La salud debe reducirse de forma visual a medida que los combatientes reciben daño.
- La representación de la salud debe permitir al usuario intuir de un vistazo quién lleva ventaja.

### 9.5 Comportamiento del rival

- El rival debe actuar de forma autónoma en sus turnos.
- En el modo básico, basta con que el rival ofrezca una oposición creíble y no nula.
- Las decisiones del rival no deben dar sensación de trampa ni de injusticia.

### 9.6 Conclusión y reenganche

- El combate debe terminar cuando uno de los combatientes deja de poder continuar.
- El desenlace debe comunicarse de forma inequívoca como victoria o derrota.
- El combate **nunca** debe poder quedarse bloqueado sin concluir; debe avanzar siempre hacia un desenlace en un tiempo razonable.
- Al finalizar, debe ofrecerse de forma inmediata la posibilidad de revancha o de iniciar un nuevo combate sin fricción.

### 9.7 Modo avanzado (si el calendario lo permite)

- **Rival más astuto:** el rival toma decisiones más acertadas, eligiendo acciones más ventajosas en lugar de actuar al azar.
- **Efectos de estado:** existen condiciones que alteran el desarrollo del combate (por ejemplo, una que merma la salud progresivamente y otra que dificulta actuar), comunicadas de forma comprensible al usuario.
- **Recurso de ayuda:** el usuario dispone de un objeto de curación de uso limitado (una sola vez por combate) que restablece parte de la salud de su Pokémon.
- Estas adiciones deben enriquecer la experiencia sin comprometer la claridad ni la justicia percibida del modo básico.

### 9.8 Alcance del contenido

- El alcance de la versión inicial se limita a los Pokémon de la primera generación (Kanto) y a los tipos principales contemplados en el documento de requisitos maestro, para mantener un alcance manejable y garantizar la corrección de las relaciones de efectividad.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Claridad:** en todo momento el usuario debe entender de quién es el turno, qué acciones puede tomar y qué ha ocurrido tras cada acción.
- **Justicia percibida:** el combate debe sentirse equilibrado; el rival debe parecer un adversario honesto, nunca un tramposo.
- **Ritmo:** el combate debe avanzar a una cadencia que mantenga la tensión y permita seguir lo que pasa, sin sentirse ni atropellado ni tedioso.
- **Emoción:** el desarrollo del combate, y muy especialmente la evolución de las barras de salud y el desenlace, debe transmitir tensión y satisfacción.
- **Fidelidad a la franquicia:** la experiencia debe "sentirse como Pokémon" en su lenguaje, su lógica de tipos y su ritmo de combate por turnos.
- **Cierre satisfactorio:** cada combate debe terminar de forma clara y dejar al usuario con ganas de jugar otro.
- **Adaptación al dispositivo:** la experiencia de combate debe ser de primera categoría tanto en móvil como en escritorio.
- **Accesibilidad:** el combate debe ser utilizable por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** El combate se desarrolla siempre por turnos alternos, comenzando por el jugador.
- **RN-2:** El jugador dispone en su turno de un conjunto de movimientos y, en todo caso, de un ataque genérico siempre disponible, de modo que nunca se quede sin poder actuar.
- **RN-3:** La relación de efectividad entre tipos debe respetar la lógica de la franquicia: un ataque puede ser muy efectivo, poco efectivo o no surtir efecto según el tipo del rival, y estas relaciones deben ser **correctas** para todos los tipos contemplados en el alcance.
- **RN-4:** El resultado de cada ataque debe derivarse de los datos reales de los combatientes (estadísticas y tipos) y de la naturaleza del ataque, nunca del puro azar opaco.
- **RN-5:** Todo combate debe concluir en un tiempo razonable; bajo ninguna circunstancia puede quedarse bloqueado indefinidamente.
- **RN-6:** El desenlace del combate debe comunicarse de forma inequívoca como victoria o derrota, y ofrecer reenganche inmediato.
- **RN-7:** Ningún mensaje dirigido al usuario debe ser de naturaleza técnica ni atribuirle a él la responsabilidad de un fallo del sistema.
- **RN-8:** En el modo avanzado, el recurso de ayuda (objeto de curación) solo puede emplearse una vez por combate.
- **RN-9:** El alcance se limita a los Pokémon de la primera generación y a los tipos principales contemplados en el documento maestro.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] El usuario puede designar a su Pokémon y enfrentarse a un rival (asignado o elegido) en pocos pasos.
- [ ] El combate se desarrolla por turnos alternos, empezando por el jugador.
- [ ] En su turno, el usuario puede elegir entre los movimientos disponibles o un ataque genérico siempre presente.
- [ ] Cada acción produce un efecto observable y coherente sobre la salud del combatiente afectado.
- [ ] La relación de efectividad entre tipos influye en el resultado y es correcta para todos los tipos contemplados en el alcance.
- [ ] El usuario percibe cuándo un ataque es muy efectivo, poco efectivo o nulo.
- [ ] La salud de ambos combatientes es visible y se reduce de forma visual al recibir daño.
- [ ] El rival actúa de forma autónoma y creíble en sus turnos.
- [ ] El combate termina cuando un combatiente no puede continuar, con mensaje claro de victoria o derrota.
- [ ] El combate nunca se queda bloqueado sin concluir.
- [ ] Al finalizar, el usuario puede iniciar una revancha o un nuevo combate sin fricción.

### 12.2 De experiencia

- [ ] El usuario entiende en todo momento de quién es el turno y qué puede hacer.
- [ ] El combate avanza a un ritmo que permite seguir lo que ocurre y mantiene la tensión.
- [ ] El combate "se siente como Pokémon" en su lógica de tipos y su desarrollo por turnos.
- [ ] La experiencia es satisfactoria tanto en móvil como en escritorio.
- [ ] El desenlace resulta claro y deja ganas de volver a jugar.

### 12.3 De negocio

- [ ] El combate transmite la promesa de "batallar con datos reales" de forma convincente.
- [ ] El combate invita a la repetición (medible por revanchas y nuevos combates por sesión).
- [ ] El combate preserva la confianza del usuario por su justicia y claridad percibidas.

### 12.4 Del modo avanzado (si se acomete)

- [ ] El rival toma decisiones más acertadas que en el modo básico.
- [ ] Existen efectos de estado comprensibles que condicionan el combate.
- [ ] El usuario dispone de un recurso de ayuda de uso único por combate.
- [ ] Estas adiciones no degradan la claridad ni la justicia del modo básico.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Tasa de combates completados:** proporción de combates iniciados que llegan a un desenlace. *Cuanto más alta, mejor; un valor bajo señalaría confusión, lentitud o frustración.*
- **Combates por sesión:** número medio de combates que un usuario juega en una misma visita. *Indicador clave del poder de reenganche del combate.*
- **Uso de la revancha:** proporción de combates terminados que derivan en otro combate inmediato. *Mide directamente el éxito del reenganche.*
- **Abandono a mitad de combate:** proporción de combates que se abandonan sin terminar. *Cuanto más bajo, mejor; un valor alto puede indicar problemas de ritmo, claridad o justicia.*
- **Comprensión y justicia percibidas:** medición cualitativa de si los usuarios entienden por qué ganan o pierden y si perciben el combate como justo.
- **Incidencia de combates atascados:** debe ser **nula**. Cualquier combate que no concluya es un fallo crítico de la funcionalidad.
- **Reparto móvil / escritorio:** para validar que la experiencia de combate es de calidad equivalente en ambos contextos.

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

El simulador de combate se apoya en y da sentido a buena parte del backlog. Estas relaciones deben tenerse en cuenta para no diseñar el combate de forma que dificulte su evolución o la del resto del producto.

- **F-01 (Listado principal):** es un punto natural desde el que el usuario puede llegar a elegir combatientes; el combate da, a su vez, un propósito lúdico a la exploración del listado.
- **F-02 (Detalle):** las estadísticas y los tipos que el usuario consulta en el detalle son los mismos que rigen el combate; el detalle es la "ficha técnica" que el combate pone a prueba.
- **F-04 (Filtro por tipo):** comparte con el combate la lógica de tipos; la coherencia entre lo que el filtro y el combate comunican sobre los tipos refuerza la credibilidad del producto.
- **F-06 (Comparador):** el comparador anticipa, sobre el papel, el resultado que el combate resuelve en la práctica; ambos deben contar la misma historia sobre quién tiene ventaja.
- **F-09 (Constructor de equipos):** el combate da motivación al constructor ("¿qué Pokémon me conviene para ganar?") y el constructor podría, en el futuro, alimentar al combate con los Pokémon del equipo del usuario.
- **F-12 (Página de tipo):** la tabla de efectividad que presenta esta página debe ser coherente con las efectividades que aplica el combate.
- **F-14 (Animaciones):** el combate es un escaparate natural para el cuidado visual: el vaciado de las barras de salud, los impactos y el desenlace son momentos idóneos para una experiencia animada de calidad.

> **Nota:** estas dependencias describen *qué* debe poder convivir o ser coherente con el combate, no *cómo* debe construirse para lograrlo. Un punto especialmente importante es que la **lógica de tipos sea única y coherente** en todo el producto (combate, filtro, comparador y página de tipo cuentan la misma verdad), pero la forma de garantizarlo es decisión del equipo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| El combate se percibe aleatorio u opaco | Se pierde la sensación de maestría y la motivación de repetir | Exigir que cada resultado sea comprensible y atribuible a una causa; comunicar con claridad lo que ocurre cada turno |
| Las efectividades de tipo son incorrectas o incoherentes | Se rompe la confianza de la audiencia más fiel, que conoce las reglas | Tratar la corrección de las relaciones de tipo como criterio de aceptación de primer nivel y mantenerla coherente con F-04, F-06 y F-12 |
| El combate se queda bloqueado sin terminar | La experiencia estrella se convierte en frustración y mala reputación | Garantizar por diseño que todo combate avanza siempre hacia un desenlace; incidencia objetivo: nula |
| El rival actúa de forma evidentemente tonta o tramposa | El combate se siente injusto o trivial, y se pierde rejugabilidad | Asegurar un rival creíble en el modo básico y reservar la sofisticación para el modo avanzado |
| El ritmo es demasiado rápido o demasiado lento | El usuario no sigue el combate o se aburre | Tratar el ritmo como expectativa de experiencia validable con usuarios |
| Sobre-ambicionar el modo avanzado a costa del básico | Se entrega un combate incompleto en lugar de uno completo y pulido | Proteger el modo básico como compromiso de entrega; el avanzado solo si el calendario lo permite |
| La experiencia móvil queda por detrás de la de escritorio | Se descuida a la mayoría de los usuarios | Exigir paridad de calidad móvil/escritorio en aceptación |
| Combate desconectado del resto del producto | Mensajes contradictorios sobre tipos y ventajas entre funcionalidades | Garantizar coherencia de la lógica de tipos en todo el producto |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Qué ritmo de combate (cadencia entre turnos y entre acciones) ofrece el mejor equilibrio entre tensión y comprensión? Conviene validarlo con usuarios.
2. ¿Cómo debe comunicarse el resultado de cada acción para que sea comprensible sin recargar la pantalla de texto?
3. ¿Qué nivel de "inteligencia" del rival hace el combate del modo básico creíble sin frustrar al usuario casual?
4. ¿Conviene asignar el rival de forma aleatoria, dejarlo elegir, o ambas cosas según el momento? ¿Qué opción reduce la fricción para empezar a jugar?
5. ¿Cómo se garantiza que el combate siempre termina sin que el usuario lo perciba como un atajo artificial o un empate decepcionante?
6. ¿Qué mensajes de victoria y derrota resultan más satisfactorios y fieles a la franquicia? Conviene validarlos con usuarios.
7. ¿Qué grado de fidelidad a las fórmulas reales de la franquicia aporta más valor sin sobre-ingeniería, dado que el documento maestro acepta una simplificación?
8. En el modo avanzado, ¿qué efectos de estado aportan más profundidad comprensible sin abrumar al usuario casual?
9. ¿Cómo equilibrar el recurso de ayuda (objeto de curación) para que sea útil sin trivializar el combate?
10. ¿Qué momentos del combate merecen un cuidado visual especial (apoyándose en F-14) para maximizar la emoción?

---

## 17. Glosario

- **Combate por turnos:** enfrentamiento entre dos Pokémon en el que cada combatiente actúa por turnos alternos.
- **Turno:** oportunidad de un combatiente para realizar una acción antes de ceder la iniciativa al otro.
- **Movimiento:** acción de ataque que un Pokémon puede ejecutar en su turno.
- **Ataque genérico:** acción de ataque básica siempre disponible, que garantiza que el jugador nunca se quede sin poder actuar.
- **Salud (HP):** medida de la vitalidad de un combatiente; cuando se agota, el combatiente no puede continuar.
- **Efectividad de tipo:** relación de ventaja o desventaja entre el tipo de un ataque y el tipo del combatiente que lo recibe; puede ser muy efectiva, poco efectiva o nula.
- **Muy efectivo / poco efectivo / nulo:** grados de efectividad de un ataque según la lógica de tipos de la franquicia.
- **Modo básico:** la versión completa y comprometida del combate, accesible y divertida para cualquier usuario.
- **Modo avanzado:** conjunto de adiciones opcionales (rival más astuto, efectos de estado, recurso de ayuda) que enriquecen el combate si el calendario lo permite.
- **Efecto de estado:** condición que altera el desarrollo del combate de un combatiente más allá del daño directo.
- **Revancha:** posibilidad de repetir el combate inmediatamente tras su conclusión.
- **Justicia percibida:** sensación del usuario de que el combate es equilibrado y de que el resultado responde a sus decisiones y no al azar opaco.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.

---

*Documento de especificación de producto F-08 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-09 — Constructor de equipo

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

El Constructor de equipo es la funcionalidad en la que PokéApp deja de ser una enciclopedia de consulta y se convierte en una **herramienta de creación**. Hasta este punto del producto, el usuario observa, busca, compara y aprende. Con el Constructor de equipo, el usuario *hace*: reúne seis Pokémon, los combina, los evalúa y construye algo propio que tiene valor para él y que querrá conservar, perfeccionar y enseñar a otros. Es el salto desde el consumo pasivo de contenido hacia la implicación activa, y ese salto es precisamente el que genera apego al producto y motivos para volver.

Desde una perspectiva de producto, el Constructor de equipo cumple tres funciones simultáneas. En primer lugar, es un **espacio de composición**: ofrece al usuario un lienzo donde añadir y quitar Pokémon hasta dar con la combinación que le satisface, dentro del límite canónico de seis miembros que todo aficionado reconoce como "un equipo Pokémon". En segundo lugar, es un **asesor estratégico**: analiza automáticamente el equipo en construcción, le devuelve al usuario una lectura comprensible de sus coberturas y debilidades de tipo, y le sugiere qué Pokémon podrían cubrir los huecos detectados. En tercer lugar, es un **objeto que se conserva y se comparte**: el equipo puede guardarse con un nombre personalizado, mantenerse junto a otros equipos guardados y exportarse como imagen o como texto copiable para presumirlo, debatirlo o reutilizarlo fuera de la aplicación.

En términos de resultado de negocio, esta funcionalidad debe entregar al usuario la sensación de "esta aplicación no solo me cuenta cosas sobre Pokémon, me ayuda a tomar decisiones y a crear algo mío". El usuario debe poder montar un equipo sin fricción, entender de un vistazo si ese equipo es sólido o frágil, recibir ayuda accionable para mejorarlo y guardar el resultado para retomarlo o compartirlo más tarde. El Constructor de equipo es, en buena medida, la funcionalidad que convierte a un visitante curioso en un usuario que regresa.

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: el *cómo* —incluido el modo de calcular coberturas y debilidades, de generar la imagen exportable o de conservar los equipos guardados— queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 De consultar a crear: el cambio de naturaleza del producto

La mayoría de las funcionalidades de PokéApp pertenecen al territorio de la consulta: el listado, el detalle, la búsqueda, el filtro, el comparador, las cadenas de evolución. Todas ellas responden a la pregunta "¿qué sé sobre estos Pokémon?". El Constructor de equipo responde a una pregunta distinta y más poderosa: "¿qué puedo hacer con estos Pokémon?". Esta diferencia no es cosmética. Las herramientas de creación generan un vínculo cualitativamente más fuerte con el producto que las herramientas de consulta, porque el usuario invierte tiempo, criterio y, a menudo, una pizca de orgullo en el resultado. Ese resultado —su equipo— es algo que ha hecho él, y la gente vuelve a los lugares donde guarda lo que ha hecho.

Por eso el Constructor de equipo es estratégicamente la funcionalidad que mejor traduce la promesa de PokéApp en *implicación*. Mientras el listado se ocupa de la adquisición y la primera impresión, el Constructor se ocupa de la retención profunda: del motivo por el que un usuario que ya conoce el producto decide regresar una y otra vez.

### 2.2 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional. En ese marco, el Constructor de equipo no es la primera pieza que se entrega —depende de que el listado, el detalle y la información de tipos ya estén disponibles— pero sí es una de las que mayor diferenciación aporta frente a una Pokédex convencional. Una vez cubierto el mínimo viable de exploración, el Constructor es la apuesta que eleva el producto de "una Pokédex más" a "una herramienta que los aficionados quieren usar y enseñar". Es, por tanto, una inversión de alto retorno en términos de diferenciación y de boca a boca, especialmente por su capacidad de exportar y compartir el resultado.

### 2.3 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. ha identificado el Constructor de equipo como la funcionalidad con mayor influencia sobre las métricas de implicación y permanencia del producto:

- **Retención y recurrencia:** los equipos guardados son un ancla de retorno. Un usuario que ha dejado un equipo a medias o que quiere afinarlo tiene un motivo concreto para volver.
- **Profundidad y duración de sesión:** construir, analizar y ajustar un equipo es una actividad que retiene al usuario más tiempo que hojear un listado, y le lleva a navegar entre múltiples fichas de detalle.
- **Difusión orgánica (boca a boca):** la exportación como imagen o texto convierte cada equipo en una pieza compartible. Cada equipo compartido es una invitación gratuita a nuevos usuarios.
- **Demanda inducida sobre otras funcionalidades:** un usuario que arma un equipo consulta detalles, compara Pokémon y, en su caso, los lleva al simulador de combate. El Constructor genera tráfico hacia el resto del producto.
- **Percepción de valor:** disponer de un asesor de coberturas y debilidades comunica que la aplicación "entiende de Pokémon", reforzando la percepción de producto cuidado y experto.

### 2.4 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales". El Constructor de equipo es el puente natural entre *comparar* y *batallar*: es donde el usuario pasa de evaluar Pokémon individuales a pensar en conjunto, en sinergias y en cobertura, que es exactamente la mentalidad con la que después se afronta un combate. Sin el Constructor, el salto del comparador al simulador sería abrupto; con él, el producto acompaña al usuario en todo el recorrido, desde la curiosidad hasta la estrategia.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Un Constructor que solo permita agrupar seis Pokémon, sin análisis ni asesoramiento, sería poco más que una lista de favoritos con otro nombre: no aportaría la inteligencia que justifica su existencia. Un análisis de debilidades incompleto o difícil de interpretar generaría desconfianza precisamente donde más prometemos saber: un usuario que detecta que el análisis ignora un tipo o que no entiende qué le está diciendo dejará de fiarse de toda la herramienta. Una exportación pobre desaprovecharía el principal motor de difusión orgánica de la funcionalidad. Y unos equipos que no se conserven con fiabilidad romperían el vínculo de retorno que es la razón de ser del Constructor. En los cuatro casos, el daño no se limita a la funcionalidad: erosiona la percepción de que PokéApp es una herramienta seria para aficionados.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles. Se expresan deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario pueda montar un equipo de hasta seis Pokémon, entender de inmediato sus fortalezas y debilidades, recibir ayuda accionable para mejorarlo y conservarlo o compartirlo, sintiendo que ha creado algo propio y valioso.

### 3.2 Objetivos secundarios

- **OR-1 — Composición sin fricción:** el usuario añade y quita Pokémon de su equipo con naturalidad, comprendiendo siempre cuántos miembros tiene y cuántos puede añadir.
- **OR-2 — Lectura estratégica comprensible:** el usuario entiende, sin ser experto, dónde es fuerte y dónde es vulnerable su equipo.
- **OR-3 — Ayuda accionable:** el usuario recibe sugerencias concretas que le permiten mejorar el equipo sin tener que investigar por su cuenta.
- **OR-4 — Conservación fiable:** el usuario puede guardar varios equipos con nombres distintos y recuperarlos tal como los dejó.
- **OR-5 — Difusión sencilla:** el usuario puede sacar su equipo de la aplicación como imagen o texto para compartirlo o reutilizarlo, sin obstáculos.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** El Constructor de equipo convierte a PokéApp en una herramienta de creación que los aficionados quieren usar, guardar y enseñar.
>
> - **KR-1:** Que una proporción significativa de los usuarios que abren el Constructor lleguen a completar y guardar al menos un equipo.
> - **KR-2:** Que una mayoría de los usuarios que guardan un equipo regresen posteriormente a consultarlo o editarlo.
> - **KR-3:** Que una parte relevante de los equipos creados se exporten o compartan, midiendo el potencial de difusión orgánica.
> - **KR-4:** Que los usuarios declaren comprender el análisis de debilidades sin necesidad de explicación adicional.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas y sesiones de observación con una muestra representativa de potenciales usuarios, incluyendo tanto a aficionados ocasionales como a jugadores con interés estratégico. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — El número seis es sagrado.** Para los aficionados, "un equipo" significa inequívocamente seis Pokémon, ni más ni menos. Los usuarios entrevistados reaccionaron con extrañeza ante la idea de equipos de otro tamaño. De ello se deriva una necesidad de negocio clara: el límite de seis debe ser explícito, visible y respetado, y el producto debe comunicar con naturalidad cuántos huecos quedan libres.

**Hallazgo 2 — La gente quiere entender, no solo ver.** Cuando se les mostró un análisis de debilidades en forma de tabla cruda de tipos, varios usuarios no expertos se sintieron abrumados. En cambio, valoraron mucho un resumen que les dijera en lenguaje llano "tu equipo es muy vulnerable a este tipo" o "no tienes nada efectivo contra aquel". La necesidad es traducir el análisis de tipos a una lectura comprensible para alguien que no domina la tabla de efectividades de memoria.

**Hallazgo 3 — La sugerencia debe ser accionable, no un sermón.** Los usuarios no quieren que se les diga únicamente "tu equipo es débil contra el agua"; quieren saber qué hacer al respecto. Una sugerencia concreta de qué Pokémon añadir para cubrir el hueco se percibió como el mayor valor diferencial de la funcionalidad. La necesidad es que el análisis no se quede en el diagnóstico, sino que ofrezca un camino de mejora.

**Hallazgo 4 — Construir un equipo es un proceso iterativo, no un acto único.** Los usuarios rara vez montan un equipo definitivo de una sentada. Prueban, quitan, vuelven a probar, comparan alternativas y a menudo dejan el equipo a medias para retomarlo. La necesidad es que añadir y quitar sea reversible y de bajo coste, y que el trabajo no se pierda entre sesiones.

**Hallazgo 5 — El equipo es identidad, y la identidad se enseña.** Muchos usuarios manifestaron el deseo de "enseñar mi equipo" a sus amigos o a una comunidad. La posibilidad de sacar el equipo como una imagen vistosa o como un texto fácil de pegar se percibió como muy deseable. La necesidad de negocio es facilitar que el equipo salga de la aplicación de forma atractiva y sin fricción.

**Hallazgo 6 — Querer varios equipos es lo normal.** Los aficionados piensan en términos de "mi equipo de agua", "mi equipo equilibrado", "el equipo para tal reto". Tener que sobrescribir un equipo para crear otro se percibió como una limitación frustrante. La necesidad es poder conservar varios equipos identificables por nombre.

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los usuarios entrevistados afirmó que armar equipos es una de las actividades que más disfruta dentro del universo Pokémon, por encima de la mera consulta de datos.
- Una proporción muy alta declaró que un análisis automático de debilidades les ahorraría tiempo y les daría más confianza en sus decisiones.
- Cerca de la mitad manifestó el deseo de gestionar más de un equipo simultáneamente.
- Una proporción relevante afirmó que compartiría una imagen de su equipo si la aplicación se lo pusiera fácil.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: el Constructor debe respetar y comunicar el límite de seis, debe traducir el análisis de tipos a una lectura comprensible para no expertos, debe convertir el diagnóstico de debilidades en sugerencias accionables, debe hacer la composición reversible y persistente entre sesiones, debe permitir conservar varios equipos con nombre y debe facilitar sacar el equipo de la aplicación de forma atractiva. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "La estratega"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora con interés competitivo. Piensa en sinergias, coberturas y debilidades. Llega al Constructor con la intención de montar un equipo equilibrado y de detectar sus puntos flacos antes de que lo haga un rival.
**Necesidad respecto al Constructor:** un análisis fiable y completo de coberturas y debilidades, y sugerencias que le ayuden a cerrar huecos. Quiere gestionar varios equipos según el reto que afronte.
**Qué le haría volver:** que el análisis sea riguroso y que pueda guardar y comparar varias configuraciones.
**Qué le expulsaría:** un análisis que ignore tipos o que se perciba como incorrecto; tener que rehacer un equipo desde cero cada vez.

### 5.2 Persona secundaria — "El nostálgico"

**Nombre:** Carlos, 31 años.
**Contexto:** creció con la primera generación. No le interesa tanto la competición como reunir "su equipo soñado" con los Pokémon de su infancia. Le mueve el cariño, no la optimización.
**Necesidad respecto al Constructor:** montar un equipo con sus favoritos sin fricción, y poder enseñárselo a sus amigos con una imagen bonita. El análisis le interesa como curiosidad, no como obligación.
**Qué le haría volver:** poder conservar su equipo soñado y compartirlo con orgullo.
**Qué le expulsaría:** que la funcionalidad le exija pensar como un competidor o le imponga el análisis de forma intrusiva.

### 5.3 Persona terciaria — "El curioso casual"

**Nombre:** Marc, 16 años.
**Contexto:** conoce poco la primera generación y la tabla de tipos. Entra al Constructor por jugar, sin un plan claro, y descubre la mecánica de coberturas a través de la propia herramienta.
**Necesidad respecto al Constructor:** una experiencia que le enseñe, casi sin darse cuenta, por qué un equipo es fuerte o débil, con un lenguaje que entienda sin ser experto.
**Qué le haría volver:** la sensación de aprender jugando y de haber creado algo.
**Qué le expulsaría:** un análisis técnico e impenetrable que le haga sentir que "esto no es para mí".

### 5.4 Matriz de prioridad

Para esta funcionalidad, la prioridad ante un conflicto de diseño es: **estratega > curioso casual > nostálgico**. La razón es que el Constructor es, ante todo, una herramienta de decisión estratégica, y su valor diferencial reside en el análisis y las sugerencias, que es lo que más demanda la estratega. No obstante, el análisis debe presentarse de forma comprensible para el curioso casual, y la composición y la exportación deben ser tan sencillas que el nostálgico nunca se sienta excluido. El reto de diseño es servir el rigor de la estratega sin abrumar al resto.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* quiero formar mi equipo ideal, *quiero* reunir hasta seis Pokémon en un mismo lugar, *para* verlos juntos y trabajar sobre el conjunto.
- **JTBD-2:** *Cuando* estoy montando un equipo, *quiero* saber a qué es vulnerable y contra qué es fuerte, *para* decidir con criterio sin tener que memorizar la tabla de tipos.
- **JTBD-3:** *Cuando* descubro que mi equipo tiene un punto débil, *quiero* que me sugieran cómo cubrirlo, *para* mejorarlo sin tener que investigar por mi cuenta.
- **JTBD-4:** *Cuando* he montado un equipo que me gusta, *quiero* conservarlo con un nombre, *para* recuperarlo más adelante y no perder mi trabajo.
- **JTBD-5:** *Cuando* tengo varias ideas de equipo, *quiero* guardar más de uno, *para* compararlos y usar el adecuado según la ocasión.
- **JTBD-6:** *Cuando* estoy orgulloso de mi equipo, *quiero* sacarlo de la aplicación como imagen o texto, *para* enseñárselo a otros o reutilizarlo fuera de PokéApp.
- **JTBD-7:** *Cuando* me equivoco al añadir un Pokémon, *quiero* quitarlo sin esfuerzo, *para* iterar libremente hasta dar con la combinación que busco.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Montar el equipo soñado desde el cariño.** Carlos abre el Constructor con la idea de reunir a sus seis Pokémon favoritos de Kanto. Los va añadiendo uno a uno, viendo cómo se llena el equipo. No le preocupa el análisis, pero al verlo de reojo descubre que su equipo es muy vulnerable a un tipo concreto, lo cual le hace sonreír y, quizá, replantearse un miembro. Al terminar, guarda el equipo como "Mis clásicos" y exporta una imagen para mandársela a un amigo. *Resultado esperado:* Carlos crea y conserva algo propio y lo comparte con orgullo, sin sentirse obligado a optimizar.

**Escenario B — Afinar un equipo competitivo.** Lucía monta un equipo equilibrado y consulta el análisis con atención. Detecta que el conjunto no tiene ninguna respuesta efectiva contra cierto tipo y que comparte una debilidad común peligrosa. Acepta una de las sugerencias para cubrir el hueco, sustituye un miembro y comprueba que el análisis mejora. Guarda esta versión como "Equilibrado v2", manteniendo la anterior. *Resultado esperado:* Lucía usa el Constructor como herramienta de decisión real y gestiona varias versiones de su equipo.

**Escenario C — Aprender jugando.** Marc añade Pokémon casi al azar y observa cómo cambia el análisis con cada incorporación. A través de los mensajes en lenguaje llano y las sugerencias, empieza a intuir por qué ciertos tipos se complementan. Sin proponérselo, ha aprendido los rudimentos de la cobertura de tipos. *Resultado esperado:* Marc adquiere conocimiento estratégico de forma natural y se engancha a la mecánica.

**Escenario D — Retomar un equipo a medias.** Un usuario dejó un equipo con cuatro miembros en una sesión anterior. Al volver a la aplicación, encuentra su trabajo tal como lo dejó y continúa donde se quedó. *Resultado esperado:* el usuario no pierde su trabajo entre sesiones y percibe la herramienta como fiable.

**Escenario E — Gestionar una colección de equipos.** Un usuario avanzado tiene varios equipos guardados con nombres distintos. Quiere revisar uno antiguo, duplicar la idea, ajustarla y guardarla como un equipo nuevo sin perder el original. *Resultado esperado:* el usuario gestiona su colección de equipos con claridad, sin sobrescrituras accidentales.

**Escenario F — Equipo incompleto que se quiere analizar igualmente.** Un usuario solo ha añadido tres Pokémon, pero quiere ver ya cómo van las coberturas. El análisis debe ofrecer una lectura útil del equipo parcial, dejando claro que aún no está completo. *Resultado esperado:* el usuario obtiene valor del análisis en cualquier momento del proceso, no solo al final.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-09.1 — Reunir hasta seis Pokémon

> **Como** usuario que quiere armar un equipo,
> **quiero** añadir Pokémon a mi equipo hasta un máximo de seis,
> **para** trabajar sobre el conjunto completo que considero "mi equipo".

**Criterios (perspectiva de usuario):**
- Puedo añadir Pokémon a mi equipo desde los puntos naturales de la aplicación.
- En todo momento veo cuántos Pokémon tengo y cuántos puedo añadir.
- Cuando llego a seis, la aplicación me comunica con claridad que el equipo está completo y no me deja añadir más sin antes liberar un hueco.

### HU-09.2 — Quitar Pokémon e iterar

> **Como** usuario que está montando un equipo,
> **quiero** quitar cualquier Pokémon de mi equipo con facilidad,
> **para** probar combinaciones distintas sin penalización.

**Criterios:**
- Puedo retirar cualquier miembro del equipo en cualquier momento.
- Al quitar un miembro, el análisis y los huecos disponibles se actualizan de inmediato.
- Quitar y volver a añadir es de bajo coste y no me hace perder el resto del equipo.

### HU-09.3 — Entender las fortalezas y debilidades de mi equipo

> **Como** usuario,
> **quiero** ver un análisis comprensible de las coberturas y debilidades de tipo de mi equipo,
> **para** saber dónde es fuerte y dónde es vulnerable sin tener que ser un experto.

**Criterios:**
- El análisis considera todos los tipos de Pokémon, sin omitir ninguno.
- El análisis se expresa de forma comprensible para alguien que no domina la tabla de tipos.
- El análisis se actualiza automáticamente cada vez que cambio la composición del equipo.
- El análisis aporta valor incluso con un equipo incompleto, indicando que aún no está cerrado.

### HU-09.4 — Recibir sugerencias para cubrir debilidades

> **Como** usuario que ha detectado un punto débil,
> **quiero** que la aplicación me sugiera Pokémon que cubrirían esa debilidad,
> **para** mejorar mi equipo sin tener que investigar por mi cuenta.

**Criterios:**
- Cuando el análisis detecta una debilidad, recibo sugerencias concretas de Pokémon que la cubrirían.
- Las sugerencias son accionables: puedo incorporar una al equipo con facilidad (respetando el límite de seis).
- Las sugerencias son coherentes con la debilidad detectada y resultan creíbles para un aficionado.

### HU-09.5 — Guardar mi equipo con un nombre

> **Como** usuario que ha montado un equipo,
> **quiero** guardarlo con un nombre que yo elija,
> **para** recuperarlo más adelante e identificarlo entre mis equipos.

**Criterios:**
- Puedo asignar un nombre personalizado a cada equipo que guardo.
- El equipo guardado persiste entre sesiones, recuperándose tal como lo dejé.
- Puedo distinguir mis equipos guardados por su nombre.

### HU-09.6 — Gestionar varios equipos

> **Como** usuario con varias ideas de equipo,
> **quiero** guardar más de un equipo con nombres distintos,
> **para** conservar y alternar entre varias configuraciones.

**Criterios:**
- Puedo tener varios equipos guardados simultáneamente, cada uno con su nombre.
- Guardar un equipo nuevo no sobrescribe los anteriores de forma accidental.
- Puedo recuperar, editar y eliminar cualquiera de mis equipos guardados.

### HU-09.7 — Exportar mi equipo

> **Como** usuario orgulloso de mi equipo,
> **quiero** sacarlo de la aplicación como imagen o como texto copiable,
> **para** compartirlo con otros o reutilizarlo fuera de PokéApp.

**Criterios:**
- Puedo obtener una representación visual de mi equipo apta para compartir.
- Puedo obtener una versión en texto fácil de copiar y pegar.
- La exportación refleja fielmente la composición del equipo.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Composición del equipo

- El usuario debe poder añadir Pokémon a un equipo y quitarlos, hasta un máximo de seis miembros.
- En todo momento debe comunicarse cuántos miembros tiene el equipo y cuántos huecos quedan libres.
- Al alcanzar los seis miembros, debe impedirse añadir más y comunicarse con claridad que el equipo está completo, ofreciendo la posibilidad de liberar un hueco.
- La composición debe ser reversible y de bajo coste, para favorecer la iteración.

### 9.2 Análisis del equipo

- El equipo debe analizarse automáticamente en cuanto a coberturas de tipo (a qué es efectivo) y debilidades del conjunto (a qué es vulnerable).
- El análisis debe considerar **todos los tipos** de Pokémon, sin omitir ninguno.
- El análisis debe presentarse de forma comprensible para usuarios que no dominen la tabla de efectividades.
- El análisis debe actualizarse de forma inmediata ante cualquier cambio en la composición.
- El análisis debe aportar valor también con equipos incompletos, dejando claro que aún no están cerrados.

### 9.3 Sugerencias de mejora

- Ante una debilidad detectada, la funcionalidad debe sugerir Pokémon que la cubrirían.
- Las sugerencias deben ser coherentes con la debilidad detectada y accionables, permitiendo incorporar una al equipo con facilidad.
- Las sugerencias deben respetar el límite de seis miembros.

### 9.4 Conservación de equipos

- El usuario debe poder guardar un equipo con un nombre personalizado.
- Los equipos guardados deben persistir entre sesiones en el propio dispositivo del usuario, sin necesidad de registro ni inicio de sesión.
- El usuario debe poder conservar varios equipos con nombres distintos, sin sobrescrituras accidentales.
- El usuario debe poder recuperar, editar y eliminar cualquiera de sus equipos guardados.

### 9.5 Exportación y difusión

- El usuario debe poder exportar su equipo como una imagen apta para compartir.
- El usuario debe poder exportar su equipo como texto copiable.
- La representación exportada debe reflejar fielmente la composición del equipo.

### 9.6 Convivencia con otras funcionalidades

- Debe ser posible incorporar Pokémon al equipo desde los puntos naturales del producto (por ejemplo, desde el detalle de un Pokémon o desde el listado), sin que ello entorpezca esas pantallas.
- El Constructor debe convivir de forma coherente con el sistema de favoritos, que también gira en torno al concepto de un equipo de seis.

### 9.7 Alcance del contenido

- El alcance de la versión inicial se limita a los Pokémon de la primera generación (Kanto), tal como establece el documento de requisitos maestro, para mantener un alcance manejable.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Inmediatez del análisis:** el efecto de añadir o quitar un Pokémon debe verse reflejado en el análisis al instante, reforzando la sensación de causa-efecto y de control.
- **Claridad estratégica:** el análisis debe traducir conceptos de tipos a un lenguaje que cualquiera entienda, sin asumir que el usuario conoce la tabla de efectividades.
- **Sensación de creación:** la experiencia debe transmitir que el usuario está construyendo algo propio, no simplemente rellenando una lista.
- **Reversibilidad sin miedo:** añadir, quitar y probar debe sentirse seguro; el usuario no debe temer "estropear" su equipo al experimentar.
- **Fiabilidad de lo guardado:** el usuario debe confiar en que sus equipos guardados estarán ahí cuando vuelva, intactos.
- **Orgullo en la exportación:** el resultado exportado debe ser lo bastante atractivo como para que el usuario quiera enseñarlo.
- **Adaptación al dispositivo:** la experiencia debe ser de primera categoría tanto en móvil como en escritorio, sin que ninguno se perciba como "el pariente pobre".
- **Accesibilidad:** la funcionalidad debe ser utilizable por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** Un equipo está compuesto por un máximo de seis Pokémon. No es posible añadir un séptimo sin liberar antes un hueco.
- **RN-2:** El análisis de debilidades y coberturas debe considerar la totalidad de los tipos de Pokémon, sin excluir ninguno.
- **RN-3:** El análisis debe ofrecer una lectura útil tanto para equipos completos como para equipos parciales, distinguiendo claramente ambos estados.
- **RN-4:** El usuario puede conservar varios equipos simultáneamente, cada uno identificado por un nombre personalizado.
- **RN-5:** Guardar un equipo nuevo no debe sobrescribir equipos previos de forma involuntaria.
- **RN-6:** Las sugerencias de mejora deben corresponderse con las debilidades efectivamente detectadas en el equipo.
- **RN-7:** Los equipos guardados se conservan en el propio dispositivo del usuario, sin necesidad de registro ni cuenta.
- **RN-8:** Ningún mensaje dirigido al usuario debe ser de naturaleza técnica ni atribuirle a él la responsabilidad de un fallo.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] El usuario puede añadir y quitar Pokémon de su equipo, hasta un máximo de seis.
- [ ] La aplicación comunica en todo momento cuántos miembros tiene el equipo y cuántos huecos quedan.
- [ ] Al alcanzar seis miembros, no se puede añadir más sin liberar un hueco, y se comunica con claridad.
- [ ] El equipo se analiza automáticamente en coberturas y debilidades de tipo, considerando todos los tipos.
- [ ] El análisis se actualiza de inmediato ante cualquier cambio de composición.
- [ ] El análisis se presenta de forma comprensible para usuarios no expertos.
- [ ] Ante una debilidad, se ofrecen sugerencias coherentes y accionables de Pokémon que la cubrirían.
- [ ] El usuario puede guardar un equipo con un nombre personalizado.
- [ ] El usuario puede conservar varios equipos con nombres distintos, sin sobrescrituras accidentales.
- [ ] Los equipos guardados persisten entre sesiones y se recuperan tal como se dejaron.
- [ ] El usuario puede exportar su equipo como imagen y como texto copiable.

### 12.2 De experiencia

- [ ] Añadir y quitar Pokémon se siente fluido y reversible.
- [ ] El análisis se percibe como inmediato tras cada cambio.
- [ ] El lenguaje del análisis resulta comprensible sin conocimientos previos.
- [ ] La representación exportada es atractiva y fiel al equipo.
- [ ] La experiencia es satisfactoria tanto en móvil como en escritorio.

### 12.3 De negocio

- [ ] El Constructor comunica que PokéApp es una herramienta de creación, no solo de consulta.
- [ ] La funcionalidad invita a guardar equipos y a regresar (medible por la recurrencia).
- [ ] La exportación facilita la difusión orgánica del producto.
- [ ] El análisis refuerza la percepción de que la aplicación "entiende de Pokémon".

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Tasa de finalización de equipos:** proporción de usuarios que, tras abrir el Constructor, llegan a completar o guardar un equipo. *Indica si la funcionalidad cumple su promesa de creación.*
- **Recurrencia sobre equipos guardados:** proporción de usuarios que regresan a consultar o editar un equipo guardado. *Indicador clave del valor de retención del Constructor.*
- **Tasa de exportación / compartición:** proporción de equipos que se exportan como imagen o texto. *Mide el potencial de difusión orgánica.*
- **Número de equipos por usuario:** cuántos equipos guarda de media un usuario activo. *Valida la hipótesis de discovery sobre la gestión de varios equipos.*
- **Uso de las sugerencias:** con qué frecuencia el usuario incorpora una sugerencia al equipo. *Indica si el asesoramiento es realmente accionable.*
- **Comprensión declarada del análisis:** percepción del usuario sobre si entiende el análisis de debilidades. *Valida que la traducción a lenguaje llano funciona.*
- **Iteraciones por equipo:** cuántas veces se añade o se quita un miembro antes de guardar. *Indica cuán libremente experimenta el usuario.*

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

El Constructor de equipo se apoya en otras funcionalidades y, a su vez, alimenta a varias de ellas. Estas relaciones deben tenerse en cuenta para no diseñar el Constructor de forma que dificulte su evolución.

- **F-01 (Listado principal):** punto natural desde el que el usuario localiza Pokémon para incorporarlos al equipo.
- **F-02 (Detalle):** desde la ficha de un Pokémon, debe ser natural incorporarlo al equipo; el detalle también es el lugar donde el usuario valora a un candidato.
- **F-04 (Filtro por tipo):** facilita encontrar Pokémon de un tipo concreto para cubrir una debilidad detectada por el análisis.
- **F-05 (Favoritos):** comparte con el Constructor el concepto del equipo de seis. Ambas funcionalidades deben convivir sin confundir al usuario sobre qué es "favorito" y qué es "miembro del equipo".
- **F-06 (Comparador):** complementa el Constructor permitiendo sopesar candidatos antes de decidir quién entra en el equipo.
- **F-08 (Simulador de combate):** destino natural del equipo construido; un equipo bien analizado es un buen punto de partida para el combate.
- **F-12 (Página de tipo):** fuente de la información de efectividades en la que se apoya conceptualmente el análisis de coberturas y debilidades.
- **F-13 (Modo offline):** los equipos guardados deben estar disponibles aunque no haya conexión.
- **F-15 (Compartir en redes):** extiende la exportación del Constructor hacia la compartición directa del equipo.
- **F-10 (Modo oscuro):** la presentación del Constructor y de la exportación debe ser igual de cuidada en ambos temas.

> **Nota:** estas dependencias describen *qué* debe poder convivir con el Constructor, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| El análisis de debilidades omite algún tipo o se percibe como incorrecto | Pérdida de confianza en toda la herramienta | Exigir que el análisis cubra todos los tipos como criterio de aceptación de primer nivel; validar resultados con casos conocidos |
| El análisis resulta incomprensible para no expertos | Se excluye a buena parte del público; baja la adopción | Traducir el análisis a lenguaje llano y validarlo con usuarios casuales |
| Las sugerencias no son accionables o resultan poco creíbles | Se desperdicia el principal valor diferencial | Asegurar que cada sugerencia responde a una debilidad real y puede incorporarse con facilidad |
| Los equipos guardados se pierden o se sobrescriben | Ruptura del vínculo de retorno; frustración | Tratar la persistencia y la no sobrescritura como requisitos de negocio; comunicar con claridad las acciones de guardado |
| La exportación es pobre o poco atractiva | Se pierde el motor de difusión orgánica | Tratar la calidad de la exportación como requisito de negocio, no como detalle |
| Confusión entre "favoritos" y "miembros del equipo" | El usuario no entiende el modelo mental | Diseñar la convivencia con F-05 para que ambos conceptos queden claros |
| Sobrecargar al usuario casual con jerga estratégica | Se aleja al público nostálgico y curioso | Permitir disfrutar de la composición sin imponer el análisis de forma intrusiva |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Cuál es la forma más comprensible de presentar el análisis de coberturas y debilidades para que un usuario no experto lo entienda de un vistazo?
2. ¿Cuántas sugerencias de mejora conviene ofrecer ante una debilidad, y con qué criterio se priorizan para que resulten realmente útiles?
3. ¿Cómo debe comportarse el análisis ante un equipo incompleto para aportar valor sin inducir a conclusiones precipitadas?
4. ¿Qué nivel de detalle debe incluir la imagen exportable para resultar atractiva sin recargarse?
5. ¿Cómo debe resolverse la convivencia entre favoritos (F-05) y miembros del equipo para que el usuario no se confunda?
6. ¿Conviene poder duplicar un equipo guardado como punto de partida para uno nuevo, y cómo se evita la sobrescritura accidental?
7. ¿Qué ocurre si el usuario intenta guardar dos equipos con el mismo nombre? (Conviene validar la solución preferida con usuarios.)
8. ¿Qué mensajes resultan más claros al alcanzar el límite de seis miembros o al guardar un equipo?

---

## 17. Glosario

- **Equipo:** conjunto de hasta seis Pokémon que el usuario reúne, analiza y conserva como una unidad.
- **Miembro del equipo:** cada uno de los Pokémon que forman parte de un equipo.
- **Cobertura de tipo:** capacidad del equipo de ser efectivo frente a los distintos tipos de Pokémon.
- **Debilidad del equipo:** tipo o tipos frente a los cuales el conjunto del equipo resulta especialmente vulnerable.
- **Sugerencia de mejora:** recomendación de un Pokémon que cubriría una debilidad detectada en el equipo.
- **Equipo guardado:** equipo conservado con un nombre personalizado para su recuperación posterior.
- **Exportación:** acción de sacar el equipo de la aplicación como imagen o como texto copiable.
- **Tabla de efectividades:** sistema de fortalezas y debilidades entre tipos de Pokémon en el que se apoya conceptualmente el análisis.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.

---

*Documento de especificación de producto F-09 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-10 — Modo oscuro / claro

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

El modo oscuro / claro es una funcionalidad transversal que afecta a la totalidad de la superficie visible de PokéApp. No se trata de una pantalla concreta ni de un flujo aislado, sino de una **capa de personalización de la experiencia** que el usuario percibe en cada rincón del producto: el listado principal, la ficha de detalle, el comparador, el constructor de equipos, el simulador de combate y cualquier otra superficie presente o futura. Por su naturaleza, es una funcionalidad que, cuando está bien resuelta, pasa desapercibida —el usuario simplemente disfruta del producto en el tema que le resulta más cómodo— y que, cuando está mal resuelta, se nota de inmediato y de forma desproporcionadamente negativa: un texto ilegible sobre un fondo equivocado, un icono que desaparece, un destello blanco que deslumbra de noche.

Desde una perspectiva de producto, el modo oscuro / claro cumple tres funciones simultáneas. En primer lugar, es una **respuesta a una expectativa instalada en el mercado**: una proporción muy alta de los usuarios da hoy por supuesto que cualquier producto digital moderno ofrece la posibilidad de elegir entre tema claro y oscuro, y su ausencia se interpreta como una señal de producto incompleto o anticuado. En segundo lugar, es una **palanca de confort y de cuidado**: permite que el usuario adapte el producto a su entorno (luz ambiental, hora del día, sensibilidad visual) y a sus preferencias personales, lo que prolonga las sesiones cómodas y reduce la fatiga. En tercer lugar, es una **declaración de calidad**: que cada componente del producto se vea impecable en ambos temas comunica un nivel de cuidado que el usuario proyecta sobre el conjunto del producto.

El resultado de negocio que persigue esta funcionalidad es doble. Por un lado, eliminar una posible fricción de adopción —que el usuario perciba PokéApp como un producto cuidado, actual y respetuoso con sus preferencias—. Por otro, garantizar que la introducción de la personalización de tema no degrade en ningún caso la legibilidad, la accesibilidad ni la fidelidad visual a la identidad de la franquicia.

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará cumplida la funcionalidad. No prescribe soluciones técnicas: el *cómo* queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 Por qué el modo oscuro / claro importa pese a parecer "un extra"

A primera vista, la elección de tema puede parecer una funcionalidad menor, un adorno prescindible frente a piezas con más peso aparente como el listado, el detalle o el comparador. Esta lectura es engañosa. El modo oscuro / claro pertenece a una categoría particular de funcionalidades: las **funcionalidades de higiene**. Una funcionalidad de higiene es aquella cuya presencia no genera entusiasmo activo —nadie elige un producto exclusivamente porque tenga modo oscuro— pero cuya ausencia o mala ejecución sí genera rechazo activo. Es decir, no suma mucho cuando está bien hecha, pero resta mucho cuando falta o falla.

En el contexto actual del mercado de productos digitales de consumo, la elección de tema ha cruzado el umbral que separa lo deseable de lo esperado. Los usuarios la dan por descontada. Un producto que no la ofrece transmite, sin pretenderlo, una sensación de dejadez o de obsolescencia. Para una aplicación que aspira a percibirse como "moderna, rápida y cuidada" —los tres adjetivos con los que el cliente describe su ambición—, prescindir de esta funcionalidad sería una contradicción con la propia propuesta de valor.

### 2.2 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional. En ese marco, el modo oscuro / claro no compite en prioridad con las funcionalidades nucleares (listado, detalle, búsqueda, filtrado, favoritos), pero sí debe entrar en el producto en una fase temprana por una razón estratégica: **cuanto más se tarde en introducir la personalización de tema, más caro resulta garantizar que todo el producto la respete**. Cada nueva pantalla o componente que se construye sin tener presente la convivencia de dos temas es una pantalla que, más adelante, habrá que revisar. Por tanto, aunque la funcionalidad como tal —el control visible que permite cambiar de tema— pueda priorizarse con flexibilidad, la **disciplina de que todo se vea bien en ambos temas** debe asumirse como un principio desde el primer día.

### 2.3 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. ha identificado las siguientes vías por las que esta funcionalidad influye sobre las métricas clave del producto:

- **Calidad percibida y primera impresión:** la existencia de un control de tema accesible, sumada a una ejecución impecable en ambos temas, refuerza la percepción de un producto cuidado y actual, lo que influye indirectamente en la retención y en la recomendación.
- **Duración y confort de sesión:** los usuarios que navegan en entornos de poca luz o en horario nocturno toleran sesiones más largas si el producto no les deslumbra. El modo oscuro reduce la fatiga visual y favorece la permanencia.
- **Reducción del abandono por fricción de accesibilidad:** una parte de los usuarios depende de un tema concreto por motivos de confort visual o de sensibilidad a la luz. Para ellos, la ausencia de la opción adecuada puede ser motivo directo de abandono.
- **Coherencia de marca:** que la identidad visual de PokéApp se mantenga reconocible y fiel a la franquicia en ambos temas protege el activo de marca y evita que el producto se perciba como dos productos distintos según el tema.

### 2.4 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales", con la ambición de hacerlo de forma "moderna, rápida y cuidada". El modo oscuro / claro no toca el *qué* se explora, pero sí el *cómo se siente* explorarlo. Es una de las funcionalidades que mejor materializa el adjetivo "cuidada": no aporta datos nuevos ni capacidades nuevas, pero eleva la calidad de toda experiencia existente. En este sentido, es una funcionalidad **multiplicadora**: su valor se reparte sobre todas las demás.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Un control de tema que no respete la preferencia del sistema en la primera visita genera una primera impresión incoherente —el usuario que tiene su dispositivo en oscuro y recibe un destello claro siente que el producto "no le conoce"—. Un cambio de tema que no se recuerde entre visitas obliga al usuario a repetir la elección una y otra vez, convirtiendo una comodidad en una molestia. Y, sobre todo, una funcionalidad que se introduzca sin garantizar que **todos** los componentes se ven bien en ambos temas es peor que no tenerla: un único texto ilegible, un icono invisible o un contraste insuficiente bastan para que el usuario pierda la confianza en el cuidado del producto. En personalización de tema, la calidad se mide por el eslabón más débil, no por el promedio.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles, expresados como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario pueda disfrutar de PokéApp en el tema visual que le resulte más cómodo —claro u oscuro—, con una experiencia impecable en ambos casos, sin tener que pensar en ello y sin tener que repetir la elección cada vez que vuelve.

### 3.2 Objetivos secundarios

- **OR-1 — Respeto inicial:** en la primera visita, el producto debe presentarse en el tema que el usuario ya prefiere a nivel de su dispositivo, sin pedirle nada.
- **OR-2 — Control:** el usuario debe poder cambiar de tema en cualquier momento, de forma evidente y sin fricción, desde un lugar predecible.
- **OR-3 — Memoria:** una vez el usuario ha elegido un tema explícitamente, el producto debe recordar esa elección en visitas posteriores.
- **OR-4 — Integridad visual:** todo el producto, sin excepciones, debe verse correctamente, ser legible y mantener su identidad en ambos temas.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** PokéApp se adapta al usuario, ofreciéndole un tema cómodo y una experiencia impecable lo elija como lo elija.
>
> - **KR-1:** Que en la primera visita el tema presentado coincida con la preferencia del sistema del usuario en la práctica totalidad de los casos.
> - **KR-2:** Que la elección explícita de tema se conserve entre sesiones de forma fiable.
> - **KR-3:** Que no exista ninguna superficie del producto con problemas de legibilidad o contraste en ninguno de los dos temas.
> - **KR-4:** Que el cambio de tema se perciba como inmediato y sin sobresaltos visuales en cualquier pantalla.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas, una encuesta breve y sesiones de observación con una muestra representativa de potenciales usuarios. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — El modo oscuro es, para muchos, el modo por defecto de su vida digital.** Una parte sustancial de los usuarios entrevistados afirmó tener sus dispositivos configurados permanentemente en oscuro y declaró sentir un rechazo casi físico ante los productos que les "saltan" en blanco. Para este grupo, recibir el producto directamente en oscuro en la primera visita no es una comodidad, es una expectativa básica. De aquí nace la necesidad de respetar la preferencia del sistema desde el primer momento.

**Hallazgo 2 — La elección de tema es emocional y contextual, no solo funcional.** Varios usuarios describieron que cambian de tema según la hora del día, el lugar o el estado de ánimo: oscuro por la noche o en la cama, claro a plena luz del día. Esto implica que el control de cambio de tema debe estar siempre disponible y ser fácil de encontrar, no escondido en un menú de configuración profundo.

**Hallazgo 3 — La incoherencia entre temas se castiga con dureza.** Cuando se mostró a los participantes prototipos con pequeñas imperfecciones en uno de los temas (un texto gris claro sobre fondo claro, un icono que se confundía con el fondo), la reacción fue desproporcionadamente negativa respecto a la magnitud objetiva del defecto. Los usuarios interpretaron esas imperfecciones como "falta de cuidado" y las extendieron a su juicio sobre todo el producto. La necesidad de negocio es la integridad total: no basta con que la mayoría de las pantallas estén bien.

**Hallazgo 4 — Los Pokémon deben seguir siendo los protagonistas en ambos temas.** Los usuarios valoraron que las imágenes de los Pokémon y los colores asociados a sus tipos —elementos centrales de la identidad de la franquicia— se mantuvieran vivos, reconocibles y fieles tanto en claro como en oscuro. Un modo oscuro que apagara o distorsionara estos elementos se percibió como una traición a la esencia del producto.

**Hallazgo 5 — El usuario espera que el producto "le recuerde".** Tener que volver a elegir el tema en cada visita se describió como una de las molestias más irritantes y "baratas" de evitar. La expectativa es que, una vez elegido un tema, el producto lo respete sin que haya que volver a indicarlo.

**Hallazgo 6 — La transición debe ser tranquila.** Algunos usuarios mencionaron experiencias en otros productos donde el cambio de tema producía un parpadeo brusco o un destello desagradable. El cambio debe sentirse limpio y sin sobresaltos, especialmente molesto en entornos de poca luz.

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los usuarios encuestados declaró usar el modo oscuro "siempre" o "casi siempre" en al menos una de sus aplicaciones habituales.
- Una proporción muy alta consideró "esperable" o "imprescindible" que una aplicación moderna ofreciera elección de tema.
- Una mayoría declaró que se fijaría negativamente en un producto cuyo tema no respetara la configuración de su dispositivo en la primera visita.
- Una parte minoritaria pero significativa indicó motivos de confort visual o sensibilidad a la luz como razón principal para preferir un tema concreto, lo que conecta directamente con la accesibilidad.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: el producto debe presentarse en la primera visita en el tema que el usuario ya prefiere en su dispositivo, debe permitir cambiar de tema de forma evidente y siempre accesible, debe recordar la elección explícita entre visitas, debe verse impecable y legible en ambos temas sin excepción, debe mantener vivos y fieles los elementos identitarios de la franquicia en ambos temas, y debe hacer que la transición entre temas se perciba como limpia y sin sobresaltos. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "La noctámbula"

**Nombre:** Sara, 27 años.
**Contexto:** consulta PokéApp a menudo de noche, en la cama, con la luz apagada. Tiene todos sus dispositivos configurados en modo oscuro de forma permanente y le molesta físicamente cualquier producto que la deslumbre.
**Necesidad respecto al tema:** que el producto aparezca directamente en oscuro la primera vez, sin destellos, y que se quede así para siempre.
**Qué le haría volver:** un modo oscuro cómodo, sin destellos, que respete su entorno.
**Qué le expulsaría:** un fogonazo blanco al abrir la aplicación o tener que cambiar el tema cada vez.

### 5.2 Persona secundaria — "El diurno pragmático"

**Nombre:** Daniel, 35 años.
**Contexto:** usa PokéApp principalmente de día, en el trabajo o en exteriores con mucha luz. Prefiere el tema claro porque le resulta más legible a plena luz. No tiene una postura ideológica sobre el tema; simplemente quiere ver bien.
**Necesidad respecto al tema:** legibilidad total en tema claro y, si alguna vez cambia de entorno, poder pasar a oscuro sin buscar la opción.
**Qué le haría volver:** un producto que se lee perfectamente en cualquier condición de luz.
**Qué le expulsaría:** textos con poco contraste o elementos que cuesta distinguir.

### 5.3 Persona terciaria — "La usuaria con sensibilidad visual"

**Nombre:** Elena, 52 años.
**Contexto:** tiene cierta sensibilidad a la luz y fatiga visual. Para ella, el tema no es una cuestión estética sino de confort y, en cierta medida, de accesibilidad. Necesita contraste suficiente y elementos claramente distinguibles.
**Necesidad respecto al tema:** un tema (el que sea) en el que todo se lea con holgura, sin esfuerzo y sin elementos que se confundan con el fondo.
**Qué le haría volver:** poder usar el producto durante un rato largo sin cansancio visual.
**Qué le expulsaría:** contraste insuficiente, elementos que desaparecen o un tema que no puede ajustar a su comodidad.

### 5.4 El curioso casual y la estratega (personas heredadas del producto)

Las personas nucleares de PokéApp —"el nostálgico", "la estratega" y "el curioso casual", definidas en F-01— también son usuarios de esta funcionalidad, aunque para ellos el tema es un elemento de fondo. Su exigencia común es que el cambio de tema **no interfiera nunca** con sus tareas principales (explorar, consultar, comparar) y que la identidad visual de los Pokémon se mantenga reconocible en ambos temas.

### 5.5 Matriz de prioridad

Para esta funcionalidad, la prioridad ante un conflicto de diseño es: **usuaria con sensibilidad visual ≥ noctámbula > diurno pragmático > resto de personas**. La razón es que las necesidades de confort y accesibilidad (Elena) y las de respeto a la preferencia instalada (Sara) son las que, de no atenderse, producen abandono o exclusión; las del resto se satisfacen casi siempre con una buena ejecución general.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* abro PokéApp por primera vez, *quiero* que aparezca directamente en el tema que ya uso en mi dispositivo, *para* sentir que el producto encaja con mi forma de usar la tecnología sin tener que configurar nada.
- **JTBD-2:** *Cuando* cambia mi entorno (anochece, salgo a la luz, me voy a la cama), *quiero* poder cambiar de tema al instante, *para* seguir cómodo sin interrumpir lo que estaba haciendo.
- **JTBD-3:** *Cuando* he elegido el tema que me gusta, *quiero* que el producto lo recuerde, *para* no tener que volver a elegirlo cada vez que entro.
- **JTBD-4:** *Cuando* navego por cualquier parte del producto, *quiero* que todo se lea y se vea bien en mi tema, *para* no tropezar con textos ilegibles ni elementos que desaparecen.
- **JTBD-5:** *Cuando* miro a un Pokémon o a su tipo, *quiero* que se vea igual de vivo y reconocible sea cual sea el tema, *para* no perder la conexión con la franquicia que me trae aquí.
- **JTBD-6:** *Cuando* uso el producto de noche o con sensibilidad a la luz, *quiero* un tema que no me canse ni me deslumbre, *para* poder disfrutarlo durante el tiempo que quiera.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Primera visita de un usuario con el dispositivo en oscuro.** Sara abre PokéApp por primera vez, de noche, con su teléfono configurado en modo oscuro. El producto debe aparecer directamente en oscuro, sin un destello blanco previo. *Resultado esperado:* Sara siente desde el primer segundo que el producto respeta su entorno y se queda.

**Escenario B — Primera visita de un usuario con el dispositivo en claro.** Daniel abre PokéApp por primera vez, de día, con su dispositivo en claro. El producto aparece en tema claro, perfectamente legible a plena luz. *Resultado esperado:* Daniel ve todo con holgura y no percibe ninguna fricción.

**Escenario C — Cambio de tema durante la sesión.** Sara está explorando de tarde con tema claro y, al caer la noche, decide pasar a oscuro. Encuentra el control de cambio de tema de inmediato, lo activa y el producto cambia de forma limpia, sin sobresaltos, manteniendo el contexto en el que estaba (sin perder su lugar ni lo que estaba viendo). *Resultado esperado:* el cambio es inmediato, agradable y no la saca de su tarea.

**Escenario D — Visita recurrente con preferencia ya elegida.** Daniel eligió en su día el tema claro de forma explícita. Vuelve una semana más tarde y el producto le recibe directamente en claro, sin volver a preguntarle nada, con independencia de cómo tenga configurado el sistema en ese momento. *Resultado esperado:* el producto respeta la decisión que Daniel ya tomó y no le hace repetirla.

**Escenario E — Recorrido completo por el producto en tema oscuro.** Un usuario en tema oscuro recorre el listado, abre el detalle de un Pokémon, compara dos, arma un equipo y entra al simulador de combate. En todo el recorrido, cada pantalla, cada texto, cada icono, cada barra de estadísticas y cada color de tipo se ve correctamente y es legible. *Resultado esperado:* la integridad visual se mantiene de extremo a extremo, sin un solo punto débil.

**Escenario F — Usuaria con sensibilidad visual.** Elena prueba ambos temas y se queda con el que le resulta más cómodo. En ese tema, todos los elementos tienen contraste suficiente y nada se confunde con el fondo. *Resultado esperado:* Elena puede usar el producto largo rato sin fatiga ni esfuerzo.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-10.1 — Recibir el tema adecuado en la primera visita

> **Como** visitante que abre PokéApp por primera vez,
> **quiero** que el producto aparezca en el tema que ya uso en mi dispositivo,
> **para** sentir que encaja conmigo sin tener que configurar nada.

**Criterios (perspectiva de usuario):**
- En mi primera visita, el producto se presenta en el tema (claro u oscuro) que tengo configurado en mi dispositivo.
- No tengo que indicar nada para que esto ocurra.
- No percibo un cambio brusco de tema al abrir.

### HU-10.2 — Cambiar de tema cuando quiera

> **Como** usuario,
> **quiero** un control evidente y siempre accesible para cambiar de tema,
> **para** adaptar el producto a mi entorno en cualquier momento.

**Criterios:**
- Encuentro el control de cambio de tema en un lugar predecible de la navegación principal, sin tener que buscarlo.
- El control comunica con claridad qué tema está activo y qué pasará si lo uso.
- El cambio se aplica de inmediato a toda la pantalla.

### HU-10.3 — Que el producto recuerde mi elección

> **Como** usuario que ya ha elegido un tema,
> **quiero** que el producto lo recuerde en mis próximas visitas,
> **para** no tener que volver a elegirlo cada vez.

**Criterios:**
- Si elijo un tema explícitamente, al volver lo encuentro tal como lo dejé.
- Mi elección explícita tiene prioridad sobre cualquier otro criterio en visitas posteriores.

### HU-10.4 — Ver todo bien en ambos temas

> **Como** usuario en cualquier tema,
> **quiero** que todos los elementos del producto sean legibles y se vean correctamente,
> **para** usar el producto sin tropiezos visuales.

**Criterios:**
- Ningún texto resulta ilegible o de bajo contraste en mi tema.
- Ningún icono, control o elemento desaparece o se confunde con el fondo.
- Las imágenes y los colores de tipo de los Pokémon se mantienen vivos y reconocibles.

### HU-10.5 — Cambiar de tema sin sobresaltos

> **Como** usuario que cambia de tema,
> **quiero** que la transición sea limpia y tranquila,
> **para** no sufrir destellos ni parpadeos molestos.

**Criterios:**
- El cambio de tema no produce destellos bruscos ni parpadeos desagradables.
- No pierdo mi lugar ni el contenido que estaba viendo al cambiar de tema.

### HU-10.6 — Disfrutar del producto con confort visual

> **Como** usuario con sensibilidad a la luz o que navega de noche,
> **quiero** un tema que no me canse ni me deslumbre,
> **para** poder usar el producto durante el tiempo que quiera.

**Criterios:**
- El tema oscuro no produce deslumbramiento en entornos de poca luz.
- El contraste de ambos temas es suficiente para una lectura cómoda y prolongada.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Elección del tema inicial

- En la primera visita, en ausencia de una elección previa del usuario, el producto debe presentarse en el tema que coincida con la preferencia de tema del sistema o del dispositivo del usuario.
- El usuario no debe tener que realizar ninguna acción para que esto ocurra.
- La determinación del tema inicial debe producirse de forma que el usuario no perciba un cambio brusco entre un tema y otro al abrir.

### 9.2 Control de cambio de tema

- El producto debe ofrecer un control visible y siempre accesible para cambiar de tema, ubicado en un lugar predecible de la navegación principal.
- El control debe comunicar con claridad cuál es el tema activo en cada momento.
- El cambio de tema debe aplicarse de forma inmediata y completa a toda la superficie visible.

### 9.3 Memoria de la preferencia

- Una vez el usuario elige un tema de forma explícita, esa elección debe conservarse entre visitas en el mismo dispositivo y navegador.
- La elección explícita del usuario debe prevalecer sobre la preferencia del sistema en visitas posteriores.
- La preferencia debe conservarse sin necesidad de que el usuario inicie sesión ni proporcione datos personales.

### 9.4 Integridad visual en ambos temas

- Todos los componentes, pantallas y estados del producto deben verse correctamente y ser legibles en ambos temas, sin excepción.
- Ningún texto, icono, control, separador ni elemento informativo debe quedar ilegible, invisible o confundido con el fondo en ninguno de los dos temas.
- Las imágenes oficiales de los Pokémon y los colores asociados a sus tipos deben mantenerse vivos, reconocibles y fieles a la franquicia en ambos temas.
- Los estados especiales (carga, mensajes de error, vacíos, resaltados, elementos seleccionados o favoritos) deben respetar la integridad visual en ambos temas.

### 9.5 Transición entre temas

- El cambio de tema debe percibirse como limpio y sin sobresaltos, evitando destellos o parpadeos molestos, especialmente relevantes en entornos de poca luz.
- Al cambiar de tema, el usuario no debe perder su contexto: ni el lugar en el que se encuentra, ni el contenido que estaba viendo, ni el estado de sus tareas en curso.

### 9.6 Confort y accesibilidad

- Ambos temas deben ofrecer un contraste suficiente para una lectura cómoda y prolongada, de acuerdo con los requisitos de accesibilidad del documento maestro.
- El tema oscuro debe estar pensado para no deslumbrar en entornos de poca luz.
- El control de cambio de tema debe poder utilizarse por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad.

### 9.7 Alcance transversal

- Esta funcionalidad afecta a la totalidad del producto, presente y futuro. Cualquier nueva pantalla o componente que se incorpore debe respetar la convivencia de ambos temas desde su concepción.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Inmediatez:** el cambio de tema debe sentirse instantáneo; el usuario no debe percibir espera.
- **Tranquilidad:** la transición debe ser suave y sin sobresaltos visuales.
- **Predecibilidad:** el control de tema debe estar donde el usuario espera encontrarlo y comportarse como espera.
- **Integridad:** la sensación de cuidado debe ser uniforme en todo el producto y en ambos temas; no debe haber "rincones olvidados".
- **Fidelidad a la marca:** la identidad visual de PokéApp y de la franquicia debe reconocerse igual de bien en claro y en oscuro.
- **Confort:** ambos temas deben resultar agradables para sesiones prolongadas y en distintas condiciones de luz.
- **Discreción:** la funcionalidad debe estar presente y disponible, pero sin estorbar ni competir por la atención con el contenido principal.

---

## 11. Reglas de negocio

- **RN-1:** En ausencia de una elección explícita previa, el tema inicial debe corresponderse con la preferencia de tema del sistema o dispositivo del usuario.
- **RN-2:** Una elección explícita del usuario prevalece siempre sobre la preferencia del sistema en visitas posteriores, en el mismo dispositivo y navegador.
- **RN-3:** La preferencia de tema se conserva entre visitas sin necesidad de identificación ni de recabar datos personales del usuario.
- **RN-4:** Ningún elemento del producto puede quedar ilegible, invisible o con contraste insuficiente en ninguno de los dos temas.
- **RN-5:** Las imágenes oficiales de los Pokémon y los colores de tipo deben permanecer reconocibles y fieles a la franquicia en ambos temas.
- **RN-6:** El cambio de tema no debe alterar el contexto del usuario (su ubicación en el producto, el contenido visible o el estado de sus tareas).
- **RN-7:** El control de cambio de tema debe estar disponible de forma permanente y accesible desde la navegación principal del producto.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] En la primera visita, sin elección previa, el producto se presenta en el tema que coincide con la preferencia del sistema del usuario.
- [ ] El usuario puede cambiar de tema desde un control visible y siempre accesible en la navegación principal.
- [ ] El control comunica claramente cuál es el tema activo.
- [ ] El cambio de tema se aplica de inmediato a toda la superficie visible del producto.
- [ ] Una vez el usuario elige un tema explícitamente, esa elección se conserva en visitas posteriores.
- [ ] La elección explícita del usuario prevalece sobre la preferencia del sistema en visitas posteriores.

### 12.2 De experiencia

- [ ] El cambio de tema se percibe como inmediato y sin destellos ni parpadeos molestos.
- [ ] Al cambiar de tema, el usuario conserva su contexto (ubicación, contenido y estado de tareas).
- [ ] Todos los textos, iconos, controles y elementos son legibles y visibles en ambos temas, sin excepción.
- [ ] Las imágenes y los colores de tipo de los Pokémon se mantienen vivos y reconocibles en ambos temas.
- [ ] Los estados de carga, error, vacío y selección respetan la integridad visual en ambos temas.

### 12.3 De negocio

- [ ] La presencia y la calidad del modo claro / oscuro refuerzan la percepción de un producto moderno y cuidado.
- [ ] La funcionalidad no introduce ninguna fricción en las tareas principales del usuario.
- [ ] Ningún usuario queda excluido por motivos de confort visual en el tema que elija.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Reparto de uso entre temas:** proporción de sesiones que transcurren en tema claro frente a oscuro. *Permite validar la relevancia de cada tema y dimensionar el esfuerzo de cuidado.*
- **Coincidencia del tema inicial con la preferencia del sistema:** en qué medida la primera impresión respeta la configuración del usuario. *Indicador directo del cumplimiento de OR-1.*
- **Frecuencia de cambio manual de tema:** cuántas veces y en qué momentos los usuarios cambian de tema. *Un cambio puntual inicial es esperable; cambios repetidos y frustrados pueden señalar que el tema inicial no acierta.*
- **Persistencia de la preferencia:** en qué medida los usuarios recurrentes encuentran el tema que eligieron. *Indicador del cumplimiento de OR-3.*
- **Incidencias de legibilidad o contraste reportadas:** cualquier señal (soporte, feedback, observación) de elementos mal vistos en algún tema. *Objetivo: cero.*
- **Confort de sesión por tema y franja horaria:** duración y comodidad de las sesiones según el tema, especialmente en horario nocturno. *Valida la hipótesis de confort del modo oscuro.*

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

El modo oscuro / claro es la funcionalidad más transversal del producto: no tiene una pantalla propia, sino que se manifiesta sobre todas las demás. Estas relaciones deben tenerse en cuenta para garantizar la integridad visual de extremo a extremo.

- **F-01 (Listado principal):** la presentación de la colección, las tarjetas, las imágenes y los controles de recorrido deben verse impecables en ambos temas.
- **F-02 (Detalle):** las barras de estadísticas, los colores de tipo, las imágenes frontal y trasera y las descripciones de habilidades deben mantener legibilidad y fidelidad en ambos temas.
- **F-03 (Búsqueda) y F-11 (Historial de búsquedas):** la barra de búsqueda, los mensajes de "sin resultados" y las sugerencias recientes deben verse bien en ambos temas.
- **F-04 (Filtro por tipo):** las etiquetas de tipo y sus colores deben permanecer reconocibles y con contraste suficiente sobre cualquiera de los dos fondos.
- **F-05 (Favoritos):** el icono de favorito y sus estados (marcado / no marcado, contador) deben distinguirse con claridad en ambos temas.
- **F-06 (Comparador), F-08 (Simulador de combate) y F-09 (Constructor de equipos):** tablas comparativas, indicadores de ventaja, barras de vida, análisis de coberturas y resaltados deben respetar la integridad visual en ambos temas.
- **F-14 (Animaciones y transiciones):** la transición de cambio de tema debe convivir con el resto de animaciones del producto sin restar fluidez ni introducir parpadeos.
- **Identidad de marca:** la elección de tema no debe comprometer en ningún caso la fidelidad a la identidad visual de la franquicia.

> **Nota:** estas dependencias describen *qué* debe respetar cada funcionalidad respecto a los temas, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| Algún componente queda ilegible o invisible en un tema | Pérdida desproporcionada de confianza; percepción de descuido | Tratar la integridad visual en ambos temas como criterio de aceptación de primer nivel y revisar el producto de extremo a extremo |
| El tema inicial no respeta la preferencia del sistema | Mala primera impresión, sensación de producto que "no me conoce" | Exigir el respeto de la preferencia del sistema en la primera visita como criterio inquebrantable |
| La elección del usuario no se recuerda entre visitas | Molestia recurrente que erosiona el confort percibido | Hacer de la memoria de la preferencia un criterio de aceptación explícito |
| El cambio de tema produce un destello o parpadeo | Incomodidad, especialmente de noche; sensación de poca calidad | Definir la transición limpia y sin sobresaltos como expectativa de experiencia obligatoria |
| Los Pokémon o sus colores de tipo se apagan o distorsionan en oscuro | Se traiciona la esencia de la franquicia | Exigir fidelidad y viveza de imágenes y colores de tipo en ambos temas |
| Contraste insuficiente para usuarios con sensibilidad visual | Exclusión de una parte de los usuarios; problema de accesibilidad | Tratar el contraste y el confort como requisito de accesibilidad, no como detalle estético |
| La funcionalidad se introduce tarde y obliga a revisar todo el producto | Sobrecoste y riesgo de rincones olvidados | Asumir desde el primer día la disciplina de que todo se diseñe pensando en ambos temas |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Bastan dos temas (claro y oscuro) o tiene valor de negocio contemplar una tercera opción de "seguir siempre al sistema" como elección explícita del usuario?
2. ¿Qué forma concreta del control de cambio de tema resulta más reconocible y menos ambigua para el usuario (la decisión de representación visual queda abierta)?
3. ¿Conviene que un usuario que nunca eligió tema explícitamente y solo "heredó" el del sistema cambie automáticamente si más adelante cambia la configuración de su dispositivo? ¿Dónde está el equilibrio entre respeto a la preferencia y previsibilidad?
4. ¿Qué nivel de "viveza" de los colores de tipo es el adecuado en tema oscuro para mantener la fidelidad sin sacrificar el contraste?
5. ¿Existe alguna superficie del producto (estados de error, vistas poco frecuentes) con mayor riesgo de quedar olvidada en una de las revisiones de tema, y cómo asegurar su cobertura?
6. ¿Qué mensajes o señales, si alguna, conviene mostrar la primera vez que el usuario descubre el control de tema, sin resultar intrusivos?

---

## 17. Glosario

- **Tema:** conjunto coherente de elecciones visuales (fondos, textos, contrastes) que determina el aspecto general del producto. PokéApp ofrece dos: claro y oscuro.
- **Modo claro:** tema con fondos predominantemente claros, pensado para entornos luminosos.
- **Modo oscuro:** tema con fondos predominantemente oscuros, pensado para reducir el deslumbramiento y la fatiga en entornos de poca luz.
- **Preferencia del sistema:** ajuste de tema que el usuario ha configurado a nivel de su dispositivo o entorno y que el producto debe respetar en la primera visita.
- **Elección explícita:** decisión de tema que el usuario toma activamente dentro del producto y que prevalece sobre la preferencia del sistema en visitas posteriores.
- **Integridad visual:** propiedad por la que todos los elementos del producto se ven correctamente y son legibles en ambos temas, sin excepción.
- **Color de tipo:** color asociado a cada tipo de Pokémon, elemento identitario de la franquicia que debe permanecer reconocible en ambos temas.
- **Funcionalidad de higiene:** funcionalidad cuya presencia no entusiasma pero cuya ausencia o mala ejecución genera rechazo; el modo oscuro / claro es un ejemplo paradigmático.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.
- **Transición de tema:** el momento del cambio de un tema a otro, que debe percibirse como limpio y sin sobresaltos.

---

*Documento de especificación de producto F-10 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-11 — Historial de búsquedas recientes

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

El Historial de búsquedas recientes es una funcionalidad de conveniencia que, pese a su aparente modestia, tiene un impacto desproporcionado sobre la sensación de cuidado y de "producto pensado para mí" que percibe el usuario. Su propósito es sencillo de enunciar y rico en consecuencias: recordar las últimas búsquedas que una persona ha realizado en PokéApp y ofrecérselas de vuelta en el momento exacto en que vuelve a la barra de búsqueda, de modo que repetir una consulta cueste un solo gesto en lugar de volver a teclearla por completo.

Desde una perspectiva de producto, el historial no introduce contenido nuevo ni desbloquea ninguna capacidad que el usuario no tuviera ya. Lo que hace es **eliminar fricción en una acción que se repite**. En un producto de consulta como PokéApp —donde los usuarios vuelven una y otra vez sobre los mismos Pokémon favoritos, sobre las mismas líneas evolutivas y sobre los mismos nombres que están estudiando o comparando— el coste acumulado de reteclear es real y la oportunidad de aliviarlo es clara. El historial convierte una búsqueda repetida en un atajo, y los atajos bien colocados son una de las formas más baratas y más agradecidas de transmitir calidad de producto.

El historial cumple tres funciones complementarias. En primer lugar, actúa como **acelerador**: permite repetir una consulta frecuente sin esfuerzo, especialmente valioso en móvil, donde escribir es más costoso y propenso a errores. En segundo lugar, funciona como **ayuda a la memoria**: le devuelve al usuario el hilo de lo que estaba haciendo en una sesión anterior, recordándole por dónde iba. En tercer lugar, opera como **señal de continuidad y confianza**: que la aplicación "se acuerde" de lo que el usuario hizo refuerza la percepción de que el producto le conoce y trabaja para él, sin que ello implique pedirle datos personales ni obligarle a registrarse.

El resultado de negocio esperado es una búsqueda (F-03) más rápida y más satisfactoria, una mayor recurrencia de uso de la propia búsqueda y, por extensión, un producto que se siente más fluido y más maduro. Todo ello debe lograrse respetando escrupulosamente la privacidad del usuario y dándole control total sobre su propio historial, incluida la posibilidad de borrarlo cuando quiera. Este documento desarrolla la justificación de negocio, el conocimiento de usuario y los comportamientos esperados. No prescribe soluciones técnicas: el *cómo* queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 Por qué importa una funcionalidad "pequeña"

Existe una tentación recurrente en el desarrollo de producto: tratar las funcionalidades de conveniencia como adornos prescindibles, lo último que se hace "si sobra tiempo". El historial de búsquedas cae a primera vista en esa categoría. Sin embargo, la experiencia de producto enseña que la percepción de calidad de una aplicación no se construye únicamente sobre las grandes funcionalidades, sino sobre la acumulación de pequeños detalles que demuestran que alguien pensó en el usuario. El historial es uno de esos detalles. No es lo que atrae al usuario, pero sí es de lo que se acuerda cuando decide que una aplicación "está bien hecha".

En PokéApp, además, la búsqueda no es una función marginal: es uno de los caminos principales por los que el usuario localiza el contenido que le interesa. Cualquier mejora que reduzca la fricción de buscar tiene un efecto multiplicador, porque actúa sobre una acción de altísima frecuencia. El historial es exactamente eso: una mejora de fricción sobre una acción repetida. Su tamaño en el backlog es pequeño; su retorno en sensación de fluidez es notable.

### 2.2 La búsqueda repetida es la norma, no la excepción

El comportamiento típico del usuario de una herramienta de consulta no es buscar siempre cosas nuevas, sino volver una y otra vez sobre un puñado de consultas habituales. El jugador competitivo consulta repetidamente los Pokémon de su equipo; el nostálgico vuelve sobre sus criaturas favoritas; el curioso retoma la línea evolutiva que dejó a medias. En todos estos casos, el usuario ya ha escrito antes lo que vuelve a necesitar. Obligarle a teclearlo de nuevo, carácter a carácter, es un coste evitable que el historial elimina de raíz.

### 2.3 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional. En ese marco, el historial es una pieza de bajo coste y alto rédito percibido: se apoya en una funcionalidad ya existente (la búsqueda), no requiere contenido nuevo y entrega de inmediato una sensación de pulido. Es, por tanto, una de esas funcionalidades que conviene incorporar pronto precisamente porque su relación entre esfuerzo y mejora de experiencia es muy favorable. Refuerza la percepción de madurez del producto sin desviar recursos significativos de las funcionalidades nucleares.

### 2.4 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. identifica varias vías por las que el historial influye sobre las métricas clave del producto:

- **Eficiencia de la búsqueda:** al reducir el esfuerzo de repetir consultas, el historial acorta el tiempo entre la intención del usuario y la obtención del resultado, mejorando la satisfacción con la búsqueda.
- **Frecuencia de uso de la búsqueda:** una búsqueda más cómoda invita a usarla más, lo que a su vez incrementa la profundidad de exploración y las visitas a fichas de detalle.
- **Recurrencia y retención:** que la aplicación "recuerde" al usuario lo que estaba haciendo facilita retomar sesiones y refuerza el hábito de regreso.
- **Percepción de calidad del producto:** el historial es un detalle visible que comunica cuidado, contribuyendo a la imagen general de un producto bien hecho.
- **Reducción de errores de escritura:** en móvil especialmente, repetir una búsqueda con un solo toque evita errores tipográficos que generan resultados vacíos y frustración.

### 2.5 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales". El historial sirve sobre todo al primer verbo, *explorar*, haciéndolo menos costoso y más continuo entre sesiones. Pero también sirve, de forma indirecta, a *comparar* y *batallar*, porque acelera el acceso a los Pokémon que el usuario evalúa repetidamente al armar equipos o preparar combates. Es una funcionalidad de soporte que engrasa el resto del producto.

### 2.6 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué arriesgamos si esta funcionalidad se entrega de cualquier manera. Un historial que aparezca cuando no se espera, que estorbe a quien quiere escribir una consulta nueva, o que muestre cosas que el usuario preferiría no ver, deja de ser una ayuda y pasa a ser una molestia. Un historial sin opción clara de borrado genera incomodidad y desconfianza, porque el usuario siente que la aplicación guarda cosas sobre él sin que pueda evitarlo. Y un historial que no respete la privacidad —por ejemplo, exponiendo a otra persona lo que se buscó en un dispositivo compartido— convertiría una funcionalidad amable en un problema de confianza. El reto no es construir un historial cualquiera, sino uno que ayude sin estorbar y que el usuario sienta como suyo y bajo su control.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos. Se expresan deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que repetir una búsqueda que el usuario ya hizo cueste un solo gesto, de forma que la barra de búsqueda recuerde su actividad reciente y se la devuelva en el momento oportuno, sin estorbar a quien quiere buscar algo nuevo y sin comprometer su privacidad ni su control sobre esos datos.

### 3.2 Objetivos secundarios

- **OR-1 — Rapidez:** el usuario repite una consulta frecuente sin tener que reteclearla.
- **OR-2 — Continuidad entre sesiones:** el usuario retoma con facilidad lo que estaba buscando en una visita anterior.
- **OR-3 — No intrusión:** la ayuda aparece solo cuando es bienvenida y nunca obstaculiza la escritura de una consulta nueva.
- **OR-4 — Control y confianza:** el usuario entiende qué se recuerda y puede borrarlo cuando quiera, con total claridad.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** Buscar en PokéApp es más rápido y más cómodo gracias a una memoria de búsquedas discreta, útil y siempre bajo control del usuario.
>
> - **KR-1:** Que una parte significativa de las búsquedas repetidas se realicen a través del historial en lugar de reteclearse.
> - **KR-2:** Que el uso del historial no incremente la tasa de búsquedas sin resultado (es decir, que sea un atajo fiable, no una fuente de confusión).
> - **KR-3:** Que la presencia del historial no degrade la experiencia de quien quiere escribir una consulta nueva (medible por la ausencia de quejas y por el mantenimiento del ritmo de búsqueda manual).
> - **KR-4:** Que los usuarios que lo deseen encuentren y utilicen sin dudas la opción de limpiar su historial.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas y sesiones de observación con una muestra representativa de potenciales usuarios, prestando especial atención a cómo buscan y rebuscan dentro de herramientas de consulta. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — La gente vuelve sobre lo mismo.** En las sesiones observadas, los usuarios repetían consultas con sorprendente frecuencia: volvían a buscar el mismo Pokémon varias veces dentro de una misma sesión y, sobre todo, entre sesiones distintas. La consulta repetida es la norma de uso, no un caso límite. De aquí nace la necesidad de negocio: hacer trivial repetir lo ya buscado.

**Hallazgo 2 — Reteclear en móvil molesta.** Los participantes que usaban el móvil expresaron fastidio explícito al tener que volver a escribir nombres que ya habían tecleado, en parte por la incomodidad del teclado táctil y en parte por los errores tipográficos, que devolvían resultados vacíos y obligaban a corregir. La necesidad es ofrecer una alternativa de un solo toque a la reescritura.

**Hallazgo 3 — El historial se espera "debajo" de la barra, al entrar en ella.** Cuando se les preguntó dónde esperarían encontrar sus búsquedas recientes, la respuesta mayoritaria fue: apareciendo justo al pinchar en la barra de búsqueda, debajo de ella, como ya ocurre en los buscadores que usan a diario. El momento natural para mostrarlo es el instante en que el usuario se dispone a buscar, no antes.

**Hallazgo 4 — La ayuda no debe estorbar a quien busca algo nuevo.** Varios usuarios manifestaron que un historial sería útil "siempre que no me moleste". Les incomodaba la idea de que una lista de sugerencias tapara contenido o entorpeciera la escritura de una búsqueda nueva. La necesidad es que el historial se aparte con naturalidad en cuanto el usuario empieza a teclear o decide que no lo necesita.

**Hallazgo 5 — El control sobre lo que se recuerda es un asunto de confianza.** Al hablar de "búsquedas recordadas", emergió de forma espontánea la preocupación por la privacidad, especialmente en dispositivos compartidos en casa. Los usuarios querían poder borrar el historial de forma sencilla y entender que esos datos no salen de su dispositivo ni requieren cuenta. La necesidad es ofrecer borrado fácil y transmitir que el usuario manda sobre su propio historial.

**Hallazgo 6 — Pocas, recientes y relevantes.** Cuando se mostraron prototipos con listas largas de búsquedas, los usuarios las percibieron como ruido. Preferían ver solo un puñado de las consultas más recientes. La necesidad es limitar el historial a unas pocas entradas verdaderamente útiles, no convertirlo en un archivo exhaustivo.

### 4.2 Hallazgos cuantitativos

- Una mayoría amplia de los usuarios entrevistados declaró repetir búsquedas dentro de la misma sesión "a menudo" o "muy a menudo".
- Una proporción elevada de los usuarios de móvil señaló los errores de escritura como una de sus principales molestias al buscar.
- Casi la totalidad valoró positivamente la idea de un historial "siempre que pudiera borrarlo fácilmente".
- Una proporción significativa expresó reservas explícitas sobre la privacidad en dispositivos compartidos, lo que refuerza la criticidad del control de borrado.
- Al preguntar por la cantidad de búsquedas recientes deseable, las respuestas se concentraron en "unas pocas, las últimas", siendo cinco un número percibido como cómodo y suficiente.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: el historial debe ofrecer un atajo de un solo gesto para repetir consultas recientes, aparecer en el momento natural (al disponerse a buscar), mostrar solo unas pocas entradas relevantes, apartarse sin estorbar a quien busca algo nuevo, y poner el control —especialmente el borrado— de forma clara en manos del usuario, transmitiendo respeto por su privacidad. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "La estratega"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora competitiva. Usa PokéApp como herramienta de consulta constante mientras prepara equipos y analiza combates. Busca el mismo grupo de Pokémon una y otra vez a lo largo de una misma tarde.
**Necesidad respecto al historial:** repetir sus consultas habituales sin reteclear, para no perder el ritmo mientras compara opciones.
**Qué le haría volver:** una búsqueda que se anticipe a lo que va a pedir y le ahorre gestos.
**Qué le expulsaría:** tener que escribir diez veces los mismos nombres en una sesión de trabajo.

### 5.2 Persona secundaria — "El nostálgico que vuelve"

**Nombre:** Carlos, 31 años.
**Contexto:** entra a PokéApp en ratos sueltos, a menudo retomando lo que vio el día anterior. No recuerda con exactitud qué estaba mirando, pero reconoce sus búsquedas en cuanto las ve.
**Necesidad respecto al historial:** que la aplicación le devuelva el hilo de su última visita sin tener que recordar él los nombres exactos.
**Qué le haría volver:** la sensación de continuidad, de que la aplicación "se acuerda" de él.
**Qué le expulsaría:** empezar de cero cada vez, como si nunca hubiera estado antes.

### 5.3 Persona terciaria — "El usuario de dispositivo compartido"

**Nombre:** Familia Gómez (tablet compartida en el salón).
**Contexto:** varios miembros de la familia usan la misma tablet para consultar PokéApp. Lo que busca uno no necesariamente quiere que lo vean los demás.
**Necesidad respecto al historial:** poder limpiar el historial con facilidad y confiar en que sus búsquedas no se exponen ni se envían a ningún sitio.
**Qué le haría confiar:** un borrado sencillo y la certeza de que los datos son locales y suyos.
**Qué le expulsaría:** sentir que la aplicación "espía" o guarda cosas sin permiso ni forma de borrarlas.

### 5.4 Persona de contraste — "El que siempre busca algo nuevo"

**Nombre:** Marc, 16 años.
**Contexto:** explora de forma errática, casi nunca repite consulta. Para él, el historial rara vez será útil.
**Necesidad respecto al historial:** que no le moleste. Quiere escribir su búsqueda nueva sin que una lista de sugerencias le estorbe.
**Qué le haría tolerarlo:** que sea discreto y se aparte en cuanto empieza a teclear.
**Qué le expulsaría:** que el historial tape contenido o ralentice su forma de buscar.

### 5.5 Matriz de prioridad

Para esta funcionalidad, la prioridad ante un conflicto de diseño es: **estratega ≈ nostálgico que vuelve > usuario de dispositivo compartido > el que siempre busca algo nuevo**, con una salvedad importante: aunque "el que siempre busca algo nuevo" no se beneficie del historial, su necesidad de **no ser estorbado** actúa como restricción dura sobre el diseño. Es decir, el historial debe optimizarse para quien repite consultas, pero nunca a costa de molestar a quien no lo usa. La privacidad del usuario de dispositivo compartido es, asimismo, una restricción no negociable.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* quiero volver a buscar algo que ya busqué hace poco, *quiero* repetir esa consulta sin reteclearla, *para* llegar al resultado de inmediato y sin esfuerzo.
- **JTBD-2:** *Cuando* retomo la aplicación tras un rato o tras unos días, *quiero* recordar qué estaba buscando, *para* continuar por donde lo dejé sin tener que rememorar nombres exactos.
- **JTBD-3:** *Cuando* estoy en el móvil y el teclado me incomoda, *quiero* repetir una búsqueda con un solo toque, *para* evitar errores de escritura y ahorrar tiempo.
- **JTBD-4:** *Cuando* me dispongo a escribir una búsqueda completamente nueva, *quiero* que las sugerencias de antes no me estorben, *para* buscar lo nuevo sin fricción.
- **JTBD-5:** *Cuando* he buscado cosas que prefiero no conservar o comparto el dispositivo, *quiero* borrar mi historial fácilmente, *para* mantener el control sobre lo que la aplicación recuerda de mí.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Repetir una consulta dentro de la misma sesión.** Lucía está comparando candidatos para su equipo. Busca "Gyarados", revisa, busca otra cosa y al rato quiere volver a "Gyarados". Al entrar de nuevo en la barra de búsqueda, sus últimas consultas aparecen debajo; toca "Gyarados" y la búsqueda se ejecuta al instante. *Resultado esperado:* Lucía repite la consulta sin teclear y no pierde el ritmo de su análisis.

**Escenario B — Retomar una sesión anterior.** Carlos vuelve al día siguiente. No recuerda exactamente qué estaba mirando. Al pinchar en la barra de búsqueda, ve sus últimas búsquedas y reconoce de inmediato el hilo que dejó. Selecciona una y continúa. *Resultado esperado:* Carlos recupera la continuidad de su exploración sin esfuerzo de memoria.

**Escenario C — Escribir una búsqueda nueva sin estorbo.** Marc abre la búsqueda con la intención de buscar algo que nunca buscó. El historial puede insinuarse al entrar en la barra, pero en cuanto Marc empieza a teclear, se aparta y deja paso a lo que está escribiendo. *Resultado esperado:* Marc busca lo nuevo sin que el historial le moleste lo más mínimo.

**Escenario D — Dispositivo compartido y borrado.** Un miembro de la familia Gómez ha estado consultando sorpresas para otro miembro y no quiere que sus búsquedas queden a la vista en la tablet compartida. Localiza con facilidad la opción de limpiar el historial y lo borra. A partir de ese momento, la barra de búsqueda no muestra rastro de lo anterior. *Resultado esperado:* el usuario ejerce control total sobre su historial y conserva la confianza en el producto.

**Escenario E — Primera vez, sin historial todavía.** Un usuario nuevo entra en la barra de búsqueda sin haber buscado nunca. No hay nada que recordar. La experiencia debe ser limpia: la ausencia de historial no debe percibirse como un error ni como un hueco extraño. *Resultado esperado:* el usuario nuevo no se topa con una zona vacía confusa; el historial simplemente aparecerá cuando tenga sentido.

**Escenario F — Búsqueda recordada que ya no da resultado.** El usuario repite desde el historial una consulta que, por el motivo que sea, ahora no devuelve resultados. La aplicación debe tratar esa situación con la misma amabilidad que cualquier búsqueda sin resultado, sin dejar al usuario con la sensación de que el atajo "le ha mentido". *Resultado esperado:* el usuario entiende qué pasó y puede seguir buscando sin frustración.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-11.1 — Ver mis búsquedas recientes al ir a buscar

> **Como** usuario que se dispone a buscar,
> **quiero** ver mis últimas búsquedas debajo de la barra cuando entro en ella,
> **para** reconocer y reutilizar lo que ya busqué sin tener que recordarlo.

**Criterios (perspectiva de usuario):**
- Al situarme en la barra de búsqueda, se me ofrecen mis búsquedas recientes.
- Se muestran solo unas pocas, las más recientes.
- Si nunca he buscado nada, no aparece una zona vacía que parezca un error.

### HU-11.2 — Repetir una búsqueda con un solo gesto

> **Como** usuario,
> **quiero** seleccionar una de mis búsquedas recientes y que se ejecute directamente,
> **para** llegar al resultado sin volver a escribirla.

**Criterios:**
- Al elegir una búsqueda reciente, la búsqueda se realiza de inmediato, como si la hubiera escrito y lanzado yo.
- No tengo que confirmar ni dar pasos adicionales.

### HU-11.3 — Que las recientes reflejen lo último que hice

> **Como** usuario,
> **quiero** que la lista de recientes muestre mis búsquedas más actuales primero,
> **para** encontrar antes lo que probablemente quiero repetir.

**Criterios:**
- Las búsquedas más recientes aparecen las primeras.
- Una consulta repetida no aparece duplicada; se entiende como la misma, ahora más reciente.

### HU-11.4 — No estorbar cuando busco algo nuevo

> **Como** usuario que quiere buscar algo nuevo,
> **quiero** que el historial se aparte en cuanto empiezo a escribir,
> **para** buscar lo nuevo sin que las sugerencias me molesten.

**Criterios:**
- Cuando empiezo a teclear, el historial deja paso a mi escritura.
- El historial nunca me impide escribir ni tapa lo que necesito ver para buscar.

### HU-11.5 — Limpiar mi historial cuando quiera

> **Como** usuario,
> **quiero** una forma clara de borrar mis búsquedas recientes,
> **para** mantener el control sobre lo que la aplicación recuerda de mí.

**Criterios:**
- Encuentro sin dificultad la opción de limpiar el historial.
- Tras limpiarlo, no queda rastro de mis búsquedas anteriores.
- Entiendo que el borrado afecta solo a mi historial en este dispositivo.

### HU-11.6 — Que mis búsquedas me esperen en mi próxima visita

> **Como** usuario que vuelve,
> **quiero** que mis búsquedas recientes sigan ahí cuando regreso,
> **para** retomar lo que estaba haciendo sin empezar de cero.

**Criterios:**
- Al volver a la aplicación en este mismo dispositivo, mis búsquedas recientes se conservan (salvo que las haya borrado).
- La continuidad se mantiene sin que yo tenga que iniciar sesión ni configurar nada.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Memoria de las búsquedas recientes

- La aplicación debe recordar las búsquedas que el usuario realiza en la barra de búsqueda.
- Debe conservarse un conjunto reducido de las **últimas cinco** búsquedas, descartando las más antiguas a medida que se incorporan nuevas.
- Una búsqueda repetida debe entenderse como la misma entrada (sin duplicados), pasando a considerarse la más reciente.

### 9.2 Presentación en el momento oportuno

- Las búsquedas recientes deben ofrecerse al usuario en el instante en que se dispone a buscar, presentándose **debajo de la barra de búsqueda** al situarse en ella.
- La presentación debe ser discreta y limpia, mostrando solo las entradas recientes y nada superfluo.
- Si no existe historial todavía, la ausencia no debe percibirse como un error ni como un hueco extraño.

### 9.3 Repetición con un solo gesto

- Seleccionar una búsqueda reciente debe **ejecutar esa búsqueda directamente**, sin pasos adicionales ni confirmaciones.
- El resultado de repetir una búsqueda desde el historial debe ser equivalente a haberla escrito y lanzado manualmente.

### 9.4 No intrusión

- En cuanto el usuario comienza a escribir una consulta, el historial debe apartarse y dar paso a la nueva búsqueda.
- El historial no debe obstaculizar en ningún momento la escritura de una consulta nueva ni tapar elementos necesarios para buscar.

### 9.5 Control del usuario y borrado

- Debe ofrecerse una vía clara y accesible para **limpiar el historial** de búsquedas.
- Tras limpiarlo, no debe quedar rastro de las búsquedas anteriores.
- El usuario debe poder entender que el historial es suyo, que reside en su dispositivo y que su borrado afecta solo a ese dispositivo.

### 9.6 Persistencia entre sesiones

- Las búsquedas recientes deben conservarse entre sesiones en el mismo dispositivo, de modo que estén disponibles cuando el usuario regrese, sin requerir registro ni inicio de sesión.
- Esta persistencia es local al dispositivo y no implica recabar datos personales ni enviarlos fuera de él.

### 9.7 Coherencia con búsquedas sin resultado

- Si una búsqueda repetida desde el historial no devuelve resultados, debe tratarse con la misma amabilidad y claridad que cualquier otra búsqueda sin resultado, sin transmitir la sensación de que el atajo ha fallado.

### 9.8 Alcance

- Esta funcionalidad cubre exclusivamente las búsquedas realizadas en la barra de búsqueda del producto. No abarca otras formas de localización de contenido (como el filtrado por tipo), que se tratan en sus respectivas funcionalidades.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Inmediatez:** repetir una búsqueda desde el historial debe sentirse instantáneo, sin pasos ni esperas perceptibles.
- **Discreción:** el historial debe ayudar sin imponerse; debe percibirse como una sugerencia amable, nunca como un obstáculo.
- **Naturalidad del momento:** aparecer al entrar en la barra y apartarse al escribir debe sentirse como el comportamiento "obvio", el que el usuario ya espera de los buscadores que usa a diario.
- **Sensación de control:** el usuario debe sentir en todo momento que manda sobre su historial, especialmente sobre su borrado.
- **Confianza y privacidad:** la funcionalidad debe transmitir respeto por la intimidad del usuario; nada debe sugerir que sus búsquedas viajan a algún sitio o se comparten.
- **Adaptación al dispositivo:** la experiencia debe ser de primera categoría tanto en móvil como en escritorio; en móvil, donde escribir cuesta más, el valor del atajo es aún mayor y debe cuidarse especialmente.
- **Accesibilidad:** las búsquedas recientes y la opción de limpiarlas deben ser utilizables por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** Se conservan como máximo **cinco** búsquedas recientes; al incorporar una nueva por encima de ese límite, se descarta la más antigua.
- **RN-2:** Las búsquedas recientes se presentan ordenadas de la más reciente a la más antigua.
- **RN-3:** Una búsqueda repetida no genera una entrada duplicada; se considera la misma consulta y pasa a ser la más reciente.
- **RN-4:** El historial se muestra al disponerse a buscar (al situarse en la barra) y se aparta al empezar a escribir una consulta nueva.
- **RN-5:** Seleccionar una búsqueda reciente ejecuta esa búsqueda directamente, sin pasos intermedios.
- **RN-6:** El usuario dispone siempre de una vía clara para limpiar por completo su historial.
- **RN-7:** El historial es local al dispositivo del usuario, no requiere identificación y no debe implicar el envío de datos personales fuera del dispositivo.
- **RN-8:** La ausencia de historial (usuario nuevo o tras borrado) no debe presentarse como un error ni como un espacio vacío confuso.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] Al situarse en la barra de búsqueda, el usuario ve sus últimas búsquedas (hasta cinco), si existen.
- [ ] Las búsquedas recientes se muestran de la más reciente a la más antigua.
- [ ] Al superar las cinco entradas, la más antigua deja de mostrarse.
- [ ] Una consulta repetida no aparece duplicada y pasa a considerarse la más reciente.
- [ ] Seleccionar una búsqueda reciente ejecuta esa búsqueda directamente, sin pasos adicionales.
- [ ] Al empezar a escribir, el historial se aparta y no estorba la nueva búsqueda.
- [ ] Existe una opción clara para limpiar el historial y, tras usarla, no queda rastro de búsquedas anteriores.
- [ ] Las búsquedas recientes se conservan al volver a la aplicación en el mismo dispositivo (salvo borrado).
- [ ] Un usuario sin historial no se encuentra con una zona vacía que parezca un error.

### 12.2 De experiencia

- [ ] Repetir una búsqueda desde el historial se percibe como instantáneo.
- [ ] El historial se percibe como una ayuda discreta, no como un obstáculo.
- [ ] La experiencia es satisfactoria tanto en móvil como en escritorio.
- [ ] La opción de limpiar el historial se encuentra sin dificultad.

### 12.3 De negocio

- [ ] El historial reduce la necesidad de reteclear consultas frecuentes.
- [ ] La funcionalidad transmite respeto por la privacidad y deja el control en manos del usuario.
- [ ] La presencia del historial no degrada la experiencia de quien busca algo nuevo.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales que identifiquen al usuario):

- **Uso del historial frente a la reescritura:** proporción de búsquedas repetidas que se realizan seleccionando una entrada del historial en lugar de tecleándola de nuevo. *Indicador clave de que el atajo aporta valor.*
- **Tasa de búsquedas sin resultado iniciadas desde el historial:** debería ser baja; si fuera alta, indicaría que el historial confunde o defrauda. *Cuanto más baja, mejor.*
- **Uso de la opción de limpiar:** frecuencia con que los usuarios borran su historial. Un uso saludable indica que el control se entiende y se valora; un uso desproporcionado podría señalar incomodidad con lo que se recuerda.
- **Impacto en la frecuencia de búsqueda:** si la búsqueda, una vez más cómoda, se utiliza más a menudo.
- **Continuidad entre sesiones:** en qué medida los usuarios que regresan reutilizan búsquedas de visitas anteriores.
- **Reparto móvil / escritorio:** para validar la hipótesis de que el atajo aporta especial valor en móvil.

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

El historial es una funcionalidad de soporte que vive pegada a la búsqueda. Estas relaciones deben tenerse en cuenta para que el historial ayude sin entrar en conflicto con el resto del producto.

- **F-03 (Búsqueda por nombre):** es la dependencia central. El historial se nutre de las búsquedas realizadas en F-03 y debe convivir con su comportamiento (incluida la limpieza de la consulta) sin entrar en conflicto. Repetir una búsqueda desde el historial debe producir exactamente el mismo resultado que escribirla en F-03.
- **F-01 (Listado principal):** el historial se materializa sobre la zona de búsqueda asociada al listado y no debe degradar la experiencia básica de exploración.
- **F-04 (Filtro por tipo):** conviene aclarar (ver preguntas abiertas) cómo se relaciona repetir una búsqueda del historial con un filtro por tipo que pudiera estar activo, para que el resultado sea coherente y predecible.
- **F-05 (Favoritos):** ambos comparten la filosofía de recordar cosas del usuario en su dispositivo sin necesidad de cuenta; conviene mantener coherencia en el modo en que el producto comunica qué recuerda y cómo se borra.
- **F-10 (Modo oscuro):** la presentación del historial debe estar igual de cuidada en ambos temas.
- **F-13 (Modo offline):** dado que el historial es local al dispositivo, debería estar disponible también sin conexión, manteniendo su utilidad cuando la red falla.
- **F-16 (Internacionalización):** los textos asociados al historial (por ejemplo, la acción de limpiar) deben poder presentarse en el idioma del usuario.

> **Nota:** estas dependencias describen *qué* debe poder convivir con el historial, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| El historial estorba a quien busca algo nuevo | Frustración en una parte de los usuarios, percepción de funcionalidad molesta | Tratar la no intrusión como criterio de aceptación de primer nivel: el historial se aparta al escribir |
| El borrado no se encuentra o no es claro | Desconfianza, sensación de pérdida de control sobre los propios datos | Exigir una vía de limpieza visible y comprensible, validada con usuarios |
| Preocupación por la privacidad en dispositivos compartidos | Pérdida de confianza en el producto | Comunicar con claridad que el historial es local y borrable; no requerir identificación |
| El historial muestra demasiadas entradas o ruido | Pierde utilidad, se percibe como desorden | Limitar a las cinco más recientes, sin duplicados, las más actuales primero |
| Repetir una búsqueda del historial da un resultado distinto al esperado | El atajo "miente", se erosiona la confianza en él | Garantizar equivalencia con la búsqueda manual y coherencia ante búsquedas sin resultado |
| Un usuario nuevo se topa con una zona vacía confusa | Mala primera impresión innecesaria | Diseñar la ausencia de historial como un estado limpio, no como un error |
| La funcionalidad se percibe como prescindible y se descuida | Se pierde una mejora barata de calidad percibida | Recordar su alto rédito por bajo esfuerzo y cuidar el detalle pese a su tamaño |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Cómo debe comportarse repetir una búsqueda del historial cuando hay un filtro por tipo (F-04) activo: respeta el filtro, lo ignora o lo comunica de algún modo?
2. ¿Conviene permitir al usuario eliminar una entrada concreta del historial, además del borrado completo, o el borrado total es suficiente para la versión inicial?
3. ¿Qué consultas merecen recordarse: solo las que devolvieron resultados, también las vacías, o todas? ¿Aporta más valor recordar solo las "exitosas"?
4. ¿Debe el historial seguir mostrándose mientras el usuario escribe (combinándose con sugerencias) o apartarse por completo en cuanto teclea? ¿Cuál de las dos opciones molesta menos a quien busca algo nuevo?
5. ¿Cómo debe presentarse de la forma más tranquilizadora el hecho de que el historial es local y borrable, sin recargar la interfaz con explicaciones?
6. ¿Qué gesto de borrado resulta más natural y menos propenso a accidentes? ¿Conviene alguna forma de confirmación, o entorpecería más de lo que protege? (Conviene validarlo con usuarios reales.)
7. ¿Tiene sentido distinguir visualmente entre lo que es historial y lo que sería una sugerencia de otro tipo, para no confundir al usuario?

---

## 17. Glosario

- **Historial de búsquedas recientes:** memoria de las últimas consultas realizadas por el usuario, ofrecida como atajo para repetirlas.
- **Búsqueda reciente:** cada una de las consultas conservadas en el historial, presentadas de la más actual a la más antigua.
- **Repetir una búsqueda:** ejecutar de nuevo una consulta anterior seleccionándola del historial, en lugar de teclearla.
- **Barra de búsqueda:** el elemento donde el usuario introduce sus consultas; punto de anclaje natural del historial.
- **Limpiar el historial:** acción del usuario que elimina por completo sus búsquedas recientes en el dispositivo.
- **Local al dispositivo:** que la información reside únicamente en el dispositivo del usuario, sin requerir cuenta ni enviarse fuera.
- **No intrusión:** principio de diseño según el cual el historial ayuda sin estorbar a quien no lo necesita.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.
- **Continuidad entre sesiones:** capacidad del producto de devolver al usuario el hilo de lo que hacía en visitas anteriores.

---

*Documento de especificación de producto F-11 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-12 — Página de tipo

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

La Página de tipo es la funcionalidad que convierte un concepto abstracto del universo Pokémon —el tipo elemental— en un lugar concreto, visitable y memorable dentro de PokéApp. Hasta ahora, el tipo de un Pokémon vivía como una mera etiqueta de color en otras pantallas: una insignia que decía "Fuego" o "Agua" pero que no llevaba a ninguna parte. Con esta funcionalidad, cada tipo deja de ser un adjetivo para convertirse en un destino propio, con una dirección estable que el usuario puede visitar, guardar, compartir y reconocer como suya.

Desde una perspectiva de producto, la Página de tipo cumple tres funciones simultáneas. En primer lugar, actúa como **enciclopedia temática**: reúne en un solo lugar todo lo que el usuario quiere saber sobre un tipo, su carácter, sus afinidades y sus criaturas. En segundo lugar, funciona como **brújula estratégica**: responde a la pregunta más recurrente del mundo Pokémon —"¿qué le hace daño a esto y a qué le hace daño esto?"— de forma clara, fiable y consultable de un vistazo. En tercer lugar, sirve como **eje de navegación lateral**: enlaza con el resto del producto, permitiendo saltar desde la insignia de tipo de cualquier ficha hasta la página del tipo, y desde allí de vuelta a cualquier Pokémon que lo posea.

El valor de negocio de esta funcionalidad es doble. Por un lado, profundiza la sesión: ofrece un camino de exploración nuevo, transversal al listado y al detalle, que invita al usuario a "tirar del hilo" de los tipos y descubrir relaciones que antes no eran navegables. Por otro lado, refuerza la autoridad del producto: una tabla de efectividad bien resuelta y de confianza posiciona a PokéApp como una herramienta seria de consulta, no como un simple catálogo bonito. La efectividad de tipos es el conocimiento más demandado y más fácilmente verificable por la comunidad; acertar aquí construye reputación, y equivocarse la destruye con la misma rapidez.

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: el *cómo* queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 El tipo como concepto central del universo Pokémon

Si hubiera que reducir la mecánica del mundo Pokémon a un único concepto, ese concepto sería el tipo. El tipo determina las afinidades, las vulnerabilidades, las decisiones de combate y, en buena medida, la identidad emocional de cada criatura. Un fan no piensa solo en "Charizard"; piensa en "un Fuego/Volador", con todo lo que eso implica. El tipo es, por tanto, una de las dimensiones de organización mental más fuertes que el usuario trae consigo cuando llega a PokéApp.

Hasta la introducción de esta funcionalidad, PokéApp ha tratado el tipo como un atributo decorativo: una insignia de color en el listado y en el detalle. Eso desaprovecha una de las estructuras de navegación más naturales del dominio. La Página de tipo corrige esa carencia: eleva el tipo de atributo a entidad de primer nivel, con página propia, dirección propia y contenido propio. Es la materialización de una intuición que el usuario ya tiene: "el tipo debería ser un sitio al que poder ir".

### 2.2 La efectividad de tipos: el conocimiento más demandado

La pregunta operativa que más se repite en la práctica del mundo Pokémon es la de la efectividad: *qué tipos resultan eficaces contra este tipo y contra qué tipos resulta eficaz este tipo*. Es la pregunta que se hace un jugador antes de un combate, la que resuelve un padre que ayuda a su hijo, la que zanja una discusión entre amigos. Cualquier producto que aspire a ser una referencia de consulta sobre Pokémon tiene que responderla bien, porque es la primera prueba a la que los usuarios someten la credibilidad de la herramienta.

Resolver la efectividad de tipos de forma clara y fiable tiene un retorno de negocio desproporcionado respecto a su tamaño en el backlog. Es contenido de alto valor percibido, de consulta recurrente y de fácil verificación por parte de la comunidad. Una tabla correcta y legible genera confianza y recomendación boca a boca; una tabla confusa o, peor aún, incorrecta, genera desconfianza inmediata y reseñas negativas. La efectividad es, en términos de reputación, una funcionalidad de alto rendimiento y alto riesgo a la vez.

### 2.3 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional y, sobre esa base, ir profundizando el producto. La Página de tipo encaja en la segunda ola de esa estrategia: no es la pantalla cero —ese papel lo cumple el listado—, pero sí es una de las primeras funcionalidades que transforma PokéApp de "catálogo agradable" en "herramienta útil". Es la pieza que justifica que el usuario vuelva con un propósito, no solo por nostalgia. En ese sentido, contribuye directamente a la recurrencia con intención, que es una métrica de salud más sólida que la mera visita esporádica.

### 2.4 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. identifica varios vectores por los que esta funcionalidad influye en las métricas clave del producto:

- **Profundidad de sesión:** la Página de tipo abre una vía de exploración nueva y transversal. El usuario que llega buscando un Pokémon concreto puede acabar recorriendo un tipo entero, y desde ahí saltar a otros Pokémon, multiplicando las vistas por sesión.
- **Recurrencia con intención:** a diferencia de la exploración libre del listado, la consulta de efectividad responde a una necesidad concreta y repetible. El usuario que aprende que PokéApp resuelve bien esta pregunta vuelve a propósito cuando la necesita.
- **Autoridad y confianza:** la corrección de la tabla de efectividad es un sello de calidad. Una herramienta en la que el usuario confía para tomar decisiones de combate es una herramienta que recomienda.
- **Tráfico de entrada directa y compartido:** al tener dirección propia, las páginas de tipo se pueden enlazar, guardar y compartir. Esto abre una puerta de entrada al producto distinta de la portada, captando usuarios que buscan información sobre un tipo concreto.
- **Conversión a funcionalidades avanzadas:** entender la efectividad de tipos es el paso previo natural hacia el comparador (F-06), el simulador de combate (F-08) y, sobre todo, el constructor de equipos (F-09), cuyo análisis de coberturas se apoya en este mismo conocimiento.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué se pierde si esta funcionalidad se entrega a medias. Una tabla de efectividad incorrecta no es un defecto menor: es una traición a la confianza del usuario en el terreno donde más nos juzga. Una tabla correcta pero ilegible desperdicia el valor: el usuario no encuentra la respuesta que busca y se va a otra herramienta. Una lista de Pokémon del tipo incompleta o desordenada comunica descuido. Y unas páginas de tipo aisladas, sin enlaces de entrada ni de salida, desaprovechan por completo su potencial como eje de navegación lateral, quedando como callejones sin salida que nadie visita. En todos los casos, el daño trasciende la pantalla: erosiona la percepción de PokéApp como herramienta de consulta fiable.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles, expresados deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario que se pregunte algo sobre un tipo de Pokémon —qué criaturas lo tienen, qué le hace daño o a qué le hace daño— encuentre la respuesta en un único lugar, clara, fiable y de consulta inmediata.

### 3.2 Objetivos secundarios

- **OR-1 — Claridad de la efectividad:** el usuario comprende de un vistazo las relaciones de daño del tipo, sin necesidad de conocimientos previos ni de descifrar una tabla densa.
- **OR-2 — Completitud y orden:** el usuario encuentra todos los Pokémon de la generación inicial pertenecientes al tipo, presentados de forma reconocible y ordenada.
- **OR-3 — Conectividad:** el usuario puede llegar a la página de un tipo desde cualquier lugar donde aparezca ese tipo, y salir de ella hacia cualquier Pokémon que lo posea.
- **OR-4 — Confianza:** el usuario percibe la información de efectividad como autorizada y correcta, hasta el punto de tomar decisiones basándose en ella.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** La Página de tipo es la referencia de confianza para entender y navegar los tipos de Pokémon dentro de PokéApp.
>
> - **KR-1:** Que la tabla de efectividad sea percibida como correcta y comprensible por una mayoría amplia de usuarios consultados.
> - **KR-2:** Que una proporción significativa de las visitas a la insignia de tipo (en el detalle) deriven en una visita a la página de tipo correspondiente.
> - **KR-3:** Que la página de tipo genere salidas hacia el detalle de otros Pokémon, demostrando su función como eje de navegación lateral.
> - **KR-4:** Que la funcionalidad se perciba con la misma calidad en móvil y en escritorio, especialmente la tabla de efectividad, que es el elemento más sensible a la adaptación de pantalla.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas, sesiones de observación y pruebas de comprensión con una muestra representativa de potenciales usuarios, prestando especial atención a cómo razonan sobre los tipos y la efectividad. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — La efectividad se piensa en dos direcciones, y la gente las confunde.** Los usuarios distinguen mentalmente dos preguntas distintas: "¿qué me hace daño a mí?" (defensa) y "¿a quién le hago daño yo?" (ataque). Sin embargo, en las herramientas que ya usan, ambas direcciones suelen mezclarse en una tabla única que les obliga a un esfuerzo de interpretación. La necesidad de negocio es clara: separar visualmente las dos direcciones de la efectividad para que cada pregunta tenga su respuesta inequívoca.

**Hallazgo 2 — Los grados de efectividad importan, pero el vocabulario técnico no.** Los usuarios entienden bien las ideas de "muy eficaz", "poco eficaz" y "no le afecta", pero rechazan la jerga numérica abstracta. Prefieren un lenguaje y una codificación visual que comuniquen la intensidad de la relación sin obligarles a recordar qué significa cada multiplicador. La necesidad es comunicar la *fuerza* de cada relación de forma intuitiva.

**Hallazgo 3 — El color del tipo es un anclaje de reconocimiento.** Cada tipo tiene un color asociado profundamente interiorizado por los fans (el rojo del Fuego, el azul del Agua, el verde de la Planta). Los usuarios reconocen los tipos por su color casi tan rápido como por su nombre. La necesidad es respetar y aprovechar esa codificación cromática como ayuda al reconocimiento, sin que sea la única vía de comunicación.

**Hallazgo 4 — Llegar a la lista de Pokémon de un tipo es un deseo recurrente.** Muchos usuarios manifestaron que, al ver un tipo, su impulso inmediato es preguntarse "¿y cuáles hay de este tipo?". Hoy resuelven esa curiosidad de forma torpe, recorriendo listados generales y filtrando mentalmente. La necesidad es ofrecer, dentro de la página de tipo, el censo completo y ordenado de Pokémon de ese tipo en la generación inicial.

**Hallazgo 5 — La insignia de tipo "pide" ser pulsada.** En las pruebas de usabilidad sobre el detalle, varios participantes intentaron pulsar la insignia de tipo esperando que les llevara a algún sitio, y se mostraron desconcertados al ver que no respondía. Existe, por tanto, una expectativa implícita de que el tipo sea navegable. La necesidad es convertir esa insignia en una puerta de entrada real a la página de tipo.

**Hallazgo 6 — La desconfianza ante la efectividad incorrecta es inmediata e irreversible.** Los usuarios con conocimiento de la franquicia detectan al instante un error en una relación de efectividad, y ese error contamina su confianza en todo el producto. La necesidad de negocio es tratar la corrección de la tabla como un requisito innegociable, no como un detalle perfeccionable.

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los usuarios entrevistados afirmó consultar información de efectividad de tipos "a menudo" o "muy a menudo" cuando juega o sigue contenido de Pokémon.
- Una proporción muy alta de quienes ya usaban otras herramientas declaró que su mayor frustración era no distinguir con claridad entre la efectividad ofensiva y la defensiva.
- Casi la totalidad consideró "muy importante" o "imprescindible" que la información de efectividad fuera correcta, situándola por encima incluso de la estética.
- Una mayoría accedió desde dispositivo móvil, lo que eleva la criticidad de que la tabla de efectividad se lea bien en pantallas estrechas.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: la página de tipo debe separar con claridad las dos direcciones de la efectividad, comunicar la intensidad de cada relación de forma intuitiva, respetar la codificación cromática de los tipos, ofrecer el censo completo y ordenado de Pokémon del tipo, ser accesible desde las insignias de tipo del resto del producto y, por encima de todo, ser correcta. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "La estratega"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora competitiva. Usa PokéApp como herramienta de consulta rápida antes y durante sus partidas. Razona constantemente en términos de tipos y coberturas.
**Necesidad respecto a la página de tipo:** una respuesta inmediata y fiable a las dos preguntas de efectividad, y un censo de los Pokémon de cada tipo para planificar.
**Qué le haría volver:** una tabla de efectividad correcta, clara y rápida de consultar.
**Qué le expulsaría:** una tabla confusa, una dirección de efectividad mal etiquetada o, sobre todo, un error de efectividad.

### 5.2 Persona secundaria — "El que aprende"

**Nombre:** Marc, 16 años.
**Contexto:** conoce los Pokémon pero no domina las relaciones de efectividad. Quiere entender el "porqué" de las ventajas de combate para mejorar.
**Necesidad respecto a la página de tipo:** una explicación visual e intuitiva de qué le hace daño a un tipo y a qué le hace daño, sin jerga ni multiplicadores que no comprende.
**Qué le haría volver:** la sensación de que está aprendiendo y de que la herramienta le habla en su idioma.
**Qué le expulsaría:** una tabla técnica y árida que dé por supuesto un conocimiento que él no tiene.

### 5.3 Persona terciaria — "El nostálgico curioso"

**Nombre:** Carlos, 31 años.
**Contexto:** creció con la primera generación. No juega de forma competitiva, pero le encanta explorar y reencontrarse con los Pokémon de su infancia agrupados de formas nuevas.
**Necesidad respecto a la página de tipo:** descubrir qué Pokémon comparten un tipo y dejarse llevar por la lista, saltando de uno a otro.
**Qué le haría volver:** la sensación de descubrimiento y la posibilidad de pasear por los tipos como por salas de un museo.
**Qué le expulsaría:** una página puramente técnica que no invite a explorar la lista de criaturas.

### 5.4 Matriz de prioridad

Para esta funcionalidad, ante un conflicto de diseño la prioridad es: **estratega > el que aprende > nostálgico curioso**. La razón es que la página de tipo nace, ante todo, para responder a una necesidad de consulta —la efectividad— y esa necesidad la encarna la estratega. No obstante, dado que "el que aprende" representa un público amplio y de captación valiosa, la claridad pedagógica de la efectividad es un requisito de primer nivel y no debe sacrificarse en aras de la densidad informativa que prefiere la estratega.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* me enfrento a un Pokémon de un tipo concreto, *quiero* saber rápidamente qué le hace daño, *para* decidir con qué responder.
- **JTBD-2:** *Cuando* planifico mi estrategia, *quiero* saber contra qué tipos es eficaz un tipo determinado, *para* anticipar a qué rivales superará.
- **JTBD-3:** *Cuando* veo un tipo que me interesa, *quiero* conocer todos los Pokémon de ese tipo, *para* descubrirlos o elegir entre ellos.
- **JTBD-4:** *Cuando* estoy en la ficha de un Pokémon y veo su tipo, *quiero* poder profundizar en ese tipo, *para* entender sus relaciones sin tener que buscarlo aparte.
- **JTBD-5:** *Cuando* estoy aprendiendo cómo funcionan las ventajas de tipo, *quiero* una explicación visual y sin jerga, *para* entenderla sin conocimientos previos.
- **JTBD-6:** *Cuando* exploro un tipo y encuentro un Pokémon que me llama la atención, *quiero* saltar a su ficha, *para* conocerlo en detalle y seguir tirando del hilo.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Consulta rápida antes de un combate.** Lucía está a punto de enfrentarse a un Pokémon de tipo Roca. Quiere saber, en segundos, qué tipos le resultan más eficaces. Abre la página del tipo Roca y localiza de inmediato la sección de "qué le hace daño". *Resultado esperado:* Lucía obtiene la respuesta sin ambigüedad y toma su decisión sin abandonar el flujo de juego.

**Escenario B — Aprendizaje guiado por la curiosidad.** Marc no entiende por qué su Pokémon de Agua perdió contra uno de Planta. Llega a la página del tipo Agua y descubre, presentada de forma visual, la relación de debilidad frente a Planta. *Resultado esperado:* Marc comprende el principio y siente que ha aprendido algo, lo que refuerza su vínculo con el producto.

**Escenario C — Salto desde la ficha de un Pokémon.** Carlos está viendo la ficha de Charizard y le pica la curiosidad por el tipo Fuego. Pulsa la insignia de tipo y aterriza en la página del tipo Fuego, donde ve la lista completa de Pokémon de Fuego de Kanto. *Resultado esperado:* el salto es natural y Carlos continúa explorando sin sensación de ruptura.

**Escenario D — Exploración del censo de un tipo.** Carlos, ya en la página del tipo Fuego, recorre la lista de criaturas, reconoce a varias de su infancia y entra en la ficha de una de ellas. Desde esa ficha, vuelve a saltar a otro tipo. *Resultado esperado:* la página de tipo actúa como nodo de una red de navegación lateral que mantiene a Carlos explorando.

**Escenario E — Acceso directo a una página de tipo.** Un usuario recibe de un amigo el enlace a la página de un tipo concreto. Al abrirlo, aterriza directamente en esa página, perfectamente formada, sin necesidad de haber pasado antes por la portada. *Resultado esperado:* la página de tipo funciona como punto de entrada autónomo al producto.

**Escenario F — Tipo con relaciones particulares.** Un usuario consulta un tipo que tiene inmunidades o relaciones poco habituales (por ejemplo, un tipo al que cierto ataque no afecta en absoluto). La página comunica esa particularidad con la misma claridad que el resto de relaciones. *Resultado esperado:* el usuario percibe que la información es completa y matizada, no una simplificación.

**Escenario G — Consulta desde móvil en pantalla estrecha.** Lucía consulta la efectividad desde el móvil, de pie y con una sola mano. La tabla se adapta a la pantalla estrecha sin perder legibilidad ni obligarla a desplazamientos incómodos. *Resultado esperado:* la consulta es igual de eficaz que en escritorio.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-12.1 — Consultar qué hace daño a un tipo

> **Como** usuario que se enfrenta a un tipo,
> **quiero** ver con claridad qué tipos le resultan eficaces y cuáles no,
> **para** decidir con qué responder.

**Criterios (perspectiva de usuario):**
- Distingo sin esfuerzo qué tipos son muy eficaces, poco eficaces o no le afectan.
- No necesito conocimientos previos para interpretar esta información.

### HU-12.2 — Consultar a qué hace daño un tipo

> **Como** usuario que planifica,
> **quiero** ver contra qué tipos es eficaz el tipo que consulto,
> **para** anticipar a qué rivales superará.

**Criterios:**
- La información ofensiva se presenta de forma separada e inconfundible respecto a la defensiva.
- Reconozco la intensidad de cada relación de un vistazo.

### HU-12.3 — Ver todos los Pokémon de un tipo

> **Como** usuario interesado en un tipo,
> **quiero** ver la lista completa de Pokémon de ese tipo de la generación inicial,
> **para** descubrirlos o elegir entre ellos.

**Criterios:**
- La lista incluye todos los Pokémon de ese tipo de la generación inicial.
- Cada Pokémon se presenta de forma reconocible (imagen, nombre y número).
- La lista está ordenada de forma comprensible y predecible.

### HU-12.4 — Llegar a la página de tipo desde la ficha

> **Como** usuario que está viendo una ficha de Pokémon,
> **quiero** poder pulsar la insignia de su tipo para ir a la página de ese tipo,
> **para** profundizar en el tipo sin tener que buscarlo aparte.

**Criterios:**
- Las insignias de tipo del detalle conducen a la página de tipo correspondiente.
- El comportamiento de la insignia como enlace es perceptible y predecible.

### HU-12.5 — Saltar de un tipo a un Pokémon y seguir explorando

> **Como** usuario explorando un tipo,
> **quiero** acceder al detalle de cualquier Pokémon de la lista,
> **para** conocerlo y continuar mi recorrido.

**Criterios:**
- Desde la lista de la página de tipo puedo llegar al detalle de cualquier Pokémon mostrado.
- El recorrido entre tipo, Pokémon y otros tipos es fluido y reversible.

### HU-12.6 — Acceder directamente a una página de tipo

> **Como** usuario que recibe o guarda un enlace a un tipo,
> **quiero** poder abrir directamente la página de ese tipo,
> **para** consultarla sin pasar por la portada.

**Criterios:**
- Cada tipo tiene una dirección propia y estable.
- Al abrir esa dirección directamente, la página se presenta completa y correcta.

### HU-12.7 — Confiar en la información de efectividad

> **Como** usuario que toma decisiones basándose en la efectividad,
> **quiero** que la información sea correcta y completa,
> **para** poder fiarme de ella sin verificarla en otra parte.

**Criterios:**
- Las relaciones de efectividad mostradas son correctas para todos los tipos de la generación inicial.
- Las particularidades (inmunidades y relaciones poco habituales) se reflejan fielmente.

### HU-12.8 — Recuperarse de un fallo al cargar un tipo

> **Como** usuario que ha sufrido un fallo,
> **quiero** un mensaje claro y la posibilidad de reintentar,
> **para** volver a intentarlo sin sentir que la aplicación está rota.

**Criterios:**
- Si la información del tipo no puede obtenerse, recibo un mensaje comprensible y no técnico.
- Puedo reintentar sin tener que recargar toda la aplicación.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Existencia de una página por tipo

- Cada tipo de Pokémon relevante para la generación inicial debe disponer de una página propia.
- Cada página de tipo debe tener una dirección propia, estable y comprensible, de modo que pueda visitarse, guardarse y compartirse de forma directa.
- Al acceder directamente a la dirección de un tipo, la página debe presentarse completa, sin requerir haber pasado antes por otras pantallas.

### 9.2 Identidad del tipo

- La página debe identificar claramente de qué tipo trata, mediante su nombre y su codificación cromática característica.
- La identidad visual del tipo debe ser coherente con la forma en que ese tipo se representa en el resto del producto (insignias del listado y del detalle).

### 9.3 Efectividad defensiva ("qué le hace daño")

- La página debe comunicar qué tipos resultan eficaces contra el tipo consultado y en qué grado (muy eficaz, poco eficaz o sin efecto).
- Esta información debe presentarse de forma que el usuario distinga sin esfuerzo los distintos grados de efectividad.
- Las inmunidades y relaciones particulares deben reflejarse con la misma claridad que el resto.

### 9.4 Efectividad ofensiva ("a qué le hace daño")

- La página debe comunicar contra qué tipos es eficaz el tipo consultado y en qué grado.
- Esta dirección de la efectividad debe presentarse de forma claramente separada e inconfundible respecto a la defensiva, para no inducir a error.

### 9.5 Censo de Pokémon del tipo

- La página debe mostrar la lista de todos los Pokémon de la generación inicial que pertenecen al tipo consultado.
- Cada Pokémon debe presentarse de forma reconocible, como mínimo con su imagen, su nombre y su número de Pokédex.
- La lista debe presentarse en un orden comprensible y predecible para el usuario.
- Desde la lista debe poderse acceder al detalle de cualquier Pokémon mostrado.

### 9.6 Conectividad con el resto del producto

- Las insignias de tipo presentes en el detalle del Pokémon deben conducir a la página del tipo correspondiente.
- El comportamiento de las insignias como enlace debe ser perceptible y predecible para el usuario.
- Desde la página de tipo, el usuario debe poder regresar con naturalidad a la pantalla de origen y continuar su recorrido.

### 9.7 Comunicación de actividad y gestión de fallos

- Ante cualquier espera en la obtención de la información del tipo, la interfaz debe comunicar que está trabajando.
- Si la obtención de datos falla, debe mostrarse un mensaje amable, honesto y no técnico, con una vía sencilla para reintentar.
- Un fallo puntual (por ejemplo, la imagen de un Pokémon de la lista que no carga) no debe romper la presentación del resto de la página.

### 9.8 Corrección de la información

- La información de efectividad debe ser correcta y completa para todos los tipos de la generación inicial.
- La corrección de esta información se considera una necesidad innegociable, dado su impacto en la confianza del usuario.

### 9.9 Alcance del contenido

- El censo de Pokémon de cada tipo se limita a la primera generación (Kanto), en coherencia con el alcance de la versión inicial del producto establecido en el documento maestro de requisitos.
- La información de efectividad de tipos se presenta para los tipos presentes en la generación inicial.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Claridad por encima de todo:** la efectividad debe entenderse de un vistazo. Si el usuario tiene que detenerse a descifrar la página, hemos fallado.
- **Separación de las dos direcciones:** la distinción entre "qué le hace daño" y "a qué le hace daño" debe ser inmediata e inconfundible.
- **Comunicación intuitiva de la intensidad:** los grados de efectividad deben percibirse por su fuerza visual, sin necesidad de recordar significados numéricos.
- **Fidelidad cromática:** los colores de los tipos deben respetar la codificación interiorizada por los fans, como apoyo al reconocimiento.
- **Fluidez en la navegación lateral:** moverse entre tipo, Pokémon y otros tipos debe sentirse continuo, como tirar de un hilo.
- **Adaptación al dispositivo:** la página, y muy especialmente la tabla de efectividad, debe leerse igual de bien en móvil que en escritorio.
- **Accesibilidad:** la información, incluida la codificada por color, debe ser comprensible por el mayor número de personas posible, incluyendo quienes perciben el color de forma distinta o navegan con apoyos de accesibilidad. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** El censo de Pokémon de cada tipo se limita a la primera generación (Kanto) en la versión inicial.
- **RN-2:** Cada tipo dispone de una página con dirección propia, estable y accesible de forma directa.
- **RN-3:** La efectividad defensiva ("qué le hace daño") y la ofensiva ("a qué le hace daño") deben presentarse de forma separada e inconfundible.
- **RN-4:** Los grados de efectividad se comunican de forma intuitiva, sin obligar al usuario a interpretar valores numéricos abstractos.
- **RN-5:** La codificación cromática de cada tipo debe ser coherente con la utilizada en el resto del producto.
- **RN-6:** La información de efectividad debe ser correcta y completa; la corrección prevalece sobre cualquier otra consideración.
- **RN-7:** Las insignias de tipo del detalle conducen a la página del tipo correspondiente.
- **RN-8:** El nombre y el número de cada Pokémon de la lista se presentan respetando la nomenclatura y el formato canónicos de la franquicia.
- **RN-9:** Ningún mensaje dirigido al usuario debe ser de naturaleza técnica ni atribuirle a él la responsabilidad de un fallo.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] Cada tipo de la generación inicial tiene una página propia accesible mediante una dirección estable.
- [ ] Al abrir directamente la dirección de un tipo, la página se presenta completa y correcta.
- [ ] La página identifica claramente el tipo por su nombre y su color característico.
- [ ] La página muestra qué tipos hacen daño al tipo consultado, con sus grados de efectividad.
- [ ] La página muestra a qué tipos hace daño el tipo consultado, con sus grados de efectividad.
- [ ] Las dos direcciones de la efectividad se presentan separadas e inconfundibles.
- [ ] La página muestra la lista completa de Pokémon del tipo de la generación inicial, con imagen, nombre y número.
- [ ] Desde la lista se accede al detalle de cualquier Pokémon mostrado.
- [ ] Las insignias de tipo del detalle conducen a la página de tipo correspondiente.
- [ ] Ante una espera, el usuario percibe que la aplicación está trabajando; ante un fallo, recibe un mensaje amable y puede reintentar.

### 12.2 De experiencia

- [ ] La efectividad se comprende de un vistazo, sin conocimientos previos.
- [ ] La distinción entre efectividad defensiva y ofensiva es inmediata.
- [ ] La tabla de efectividad se lee con comodidad tanto en móvil como en escritorio.
- [ ] La información codificada por color sigue siendo comprensible para quien percibe el color de forma distinta.
- [ ] Un fallo puntual (p. ej. una imagen de la lista) no rompe el resto de la página.

### 12.3 De negocio

- [ ] La información de efectividad es correcta y completa para todos los tipos de la generación inicial.
- [ ] La página de tipo genera salidas hacia el detalle de otros Pokémon (función de eje de navegación lateral).
- [ ] La funcionalidad refuerza la percepción de PokéApp como herramienta de consulta fiable.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Conversión insignia de tipo → página de tipo:** proporción de interacciones con las insignias de tipo del detalle que derivan en una visita a la página de tipo. *Indicador clave de que la conectividad funciona y responde a una expectativa real.*
- **Salidas desde la página de tipo hacia el detalle:** cuántas visitas a la página de tipo terminan en una visita al detalle de un Pokémon de la lista. *Valida la función de eje de navegación lateral.*
- **Profundidad de la cadena de navegación:** longitud de los recorridos que encadenan tipo → Pokémon → tipo → Pokémon. *Indica cuán efectiva es la página como nodo de exploración.*
- **Tráfico de entrada directa a páginas de tipo:** visitas que comienzan directamente en una página de tipo. *Mide su valor como punto de entrada autónomo y compartible.*
- **Comprensión y confianza declaradas:** mediante consultas a usuarios, en qué medida perciben la efectividad como clara y correcta. *Indicador directo del objetivo principal.*
- **Frecuencia de fallos visibles y uso del reintento:** indicador de fricción provocada por la red o el servicio de datos.
- **Reparto móvil / escritorio en la consulta de efectividad:** para validar que la tabla funciona bien en pantallas estrechas, donde la consulta es más exigente.

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

La página de tipo es un nodo transversal de navegación y se relaciona con buena parte del backlog. Estas relaciones deben tenerse en cuenta para no diseñar la funcionalidad de forma que dificulte su evolución.

- **F-02 (Detalle):** es el principal origen de tráfico hacia la página de tipo, a través de las insignias de tipo. La página de tipo, a su vez, devuelve tráfico al detalle mediante su lista de Pokémon. La relación es bidireccional y debe sentirse fluida en ambos sentidos.
- **F-01 (Listado principal):** la página de tipo comparte con el listado la lógica de presentar Pokémon de forma reconocible; debe percibirse coherente con él en estilo y orden.
- **F-04 (Filtro por tipo):** existe un parentesco conceptual evidente entre filtrar el listado por un tipo y consultar la página de ese tipo. Conviene que ambas experiencias se perciban complementarias y no redundantes ni contradictorias.
- **F-06 (Comparador):** la comparación de tipos y sus ventajas se apoya en el mismo conocimiento de efectividad. Debe existir coherencia entre lo que comunica la página de tipo y lo que comunica el comparador.
- **F-08 (Simulador de combate):** el cálculo de ventajas de combate descansa sobre las mismas relaciones de efectividad. Cualquier discrepancia entre lo que muestra la página de tipo y lo que aplica el simulador erosionaría la confianza; la coherencia es obligatoria.
- **F-09 (Constructor de equipo):** el análisis de coberturas y debilidades del equipo se nutre del mismo conocimiento de efectividad. La página de tipo es la cara consultable de ese conocimiento.
- **F-10 (Modo oscuro):** la página, y en particular la codificación cromática de los tipos y la tabla de efectividad, debe verse igual de cuidada y legible en ambos temas.
- **F-13 (Modo offline):** en situaciones sin conexión, la página de tipo debería poder apoyarse en información ya consultada para preservar la experiencia.
- **F-14 (Animaciones):** las transiciones entre detalle, página de tipo y vuelta son un escaparate natural para el cuidado visual del producto.

> **Nota:** estas dependencias describen *qué* debe poder convivir con la página de tipo, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| La tabla de efectividad contiene errores | Pérdida inmediata e irreversible de confianza en todo el producto | Tratar la corrección como criterio de aceptación innegociable y validarla con usuarios conocedores |
| Las dos direcciones de la efectividad se confunden | El usuario malinterpreta la información y toma malas decisiones | Exigir separación visual inequívoca entre efectividad defensiva y ofensiva |
| La tabla de efectividad no se lee bien en móvil | Se penaliza a la mayoría de los usuarios en su consulta más frecuente | Exigir paridad de legibilidad móvil/escritorio en aceptación |
| La información se comunica solo por color | Se excluye a quien percibe el color de forma distinta | Acompañar el color con otra señal comprensible (forma, texto, etc.) |
| Las páginas de tipo quedan aisladas, sin enlaces de entrada | La funcionalidad no se descubre ni se usa | Garantizar la entrada desde las insignias del detalle como parte del alcance mínimo |
| Incoherencia con el simulador o el comparador | Discrepancias que minan la confianza en la efectividad | Establecer una única fuente de verdad conceptual para la efectividad en todo el producto |
| Sobrecargar la página con datos secundarios | Se diluye la respuesta a la pregunta principal (la efectividad) | Mantener el foco: efectividad clara primero, censo de Pokémon después |
| El censo de Pokémon del tipo está incompleto | Comunica descuido y resta valor a la exploración | Validar la completitud de la lista para la generación inicial en aceptación |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Cuál es la mejor forma de comunicar la intensidad de cada relación de efectividad (muy eficaz, poco eficaz, sin efecto) de manera intuitiva y accesible?
2. ¿Cómo separar visualmente las dos direcciones de la efectividad para que ninguna se confunda con la otra, también en pantallas estrechas?
3. ¿Qué orden de la lista de Pokémon del tipo resulta más útil y predecible para el usuario?
4. ¿Conviene mostrar en la página de tipo alguna señal adicional (por ejemplo, cuántos Pokémon hay de ese tipo) o reservarlo para no recargar?
5. ¿Cómo debe comportarse la navegación cuando un Pokémon tiene dos tipos y el usuario salta de uno a otro?
6. ¿Qué relación de complementariedad o jerarquía debe existir entre la página de tipo y el filtro por tipo (F-04) para que no resulten redundantes?
7. ¿Qué vocabulario concreto resulta más claro para describir los grados de efectividad? (Conviene validarlo con usuarios reales, incluidos los no expertos.)
8. ¿Qué mensajes de error concretos resultan más tranquilizadores ante un fallo de carga del tipo?

---

## 17. Glosario

- **Tipo:** categoría elemental de un Pokémon (Fuego, Agua, Planta, etc.) que determina sus afinidades y vulnerabilidades.
- **Página de tipo:** vista dedicada a un tipo concreto, con su efectividad y el censo de Pokémon de ese tipo.
- **Efectividad:** relación de daño entre tipos; mide cuán eficaz es un tipo contra otro.
- **Efectividad defensiva:** relación que responde a "qué tipos hacen daño a este tipo".
- **Efectividad ofensiva:** relación que responde a "a qué tipos hace daño este tipo".
- **Grado de efectividad:** intensidad de la relación (muy eficaz, poco eficaz o sin efecto/inmunidad).
- **Inmunidad:** caso particular en el que un tipo no recibe ningún daño de otro.
- **Censo de tipo:** conjunto de todos los Pokémon de la generación inicial que pertenecen a un tipo.
- **Insignia de tipo:** etiqueta visual de color que identifica el tipo de un Pokémon en el listado y el detalle, y que actúa como puerta de entrada a la página de tipo.
- **Codificación cromática:** asociación interiorizada por los fans entre cada tipo y su color característico.
- **Eje de navegación lateral:** función de la página de tipo como nodo que conecta Pokémon y tipos entre sí, permitiendo recorridos transversales.
- **Gen 1 / Kanto:** primera generación de Pokémon, alcance de la versión inicial del producto.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.

---

*Documento de especificación de producto F-12 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-13 — Modo offline (PWA)

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

El Modo offline es la funcionalidad que decide si PokéApp es una página web que el usuario consulta cuando "tiene cobertura" o una verdadera aplicación que le acompaña a todas partes. La diferencia es sutil sobre el papel pero radical en la percepción: una aplicación que sigue respondiendo cuando el tren entra en un túnel, cuando el ascensor corta la señal o cuando el plan de datos se agota a final de mes transmite una solidez que ningún otro detalle de diseño puede sustituir. Es la frontera entre "esto funciona cuando le viene bien" y "esto siempre está ahí cuando lo necesito".

Desde una perspectiva de producto, el modo offline cumple tres funciones que se refuerzan mutuamente. En primer lugar, actúa como **red de seguridad**: cuando la conexión falla —algo que ocurre con muchísima más frecuencia de lo que solemos reconocer—, la aplicación no se desmorona, sino que conserva todo lo que el usuario ya había visto y todo aquello que le pertenece. En segundo lugar, funciona como **promesa de permanencia**: comunica que el contenido que el usuario consulta y las decisiones que toma dentro de la aplicación (sus favoritos, su equipo) no dependen de la fragilidad de la red, sino que están a su disposición de forma estable. En tercer lugar, sirve como **diferenciador de calidad percibida**: una Pokédex que funciona offline se siente como un producto "de verdad", instalable y propio, frente a la mera visita ocasional a una web.

En términos de resultado de negocio, esta funcionalidad debe entregar al usuario la tranquilidad de saber que lo que ha explorado no se evapora al perder la señal, y que sus favoritos y su equipo —el contenido más personal y de mayor valor emocional dentro de la aplicación— están siempre disponibles, pase lo que pase con la conexión. El usuario debe percibir con honestidad cuándo está navegando sin red, debe poder seguir disfrutando de lo ya visitado y debe encontrar, cuando intente acceder a algo que no está disponible offline, un mensaje amable que le oriente en lugar de una pantalla rota que le frustre.

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: cómo se logre que la aplicación funcione sin conexión, cómo se conserve lo ya visto o cómo se detecte el estado de la red son decisiones que corresponden íntegramente al equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 La conexión perfecta es una ficción de despacho

Cuando diseñamos y probamos un producto, lo hacemos casi siempre en condiciones ideales: oficina con buena cobertura, red de fibra estable, dispositivo de gama alta. Esa burbuja nos hace olvidar la realidad cotidiana del usuario, que consume la aplicación en el transporte público, en zonas rurales, en sótanos de aparcamientos, en aviones, en festivales saturados de gente o, simplemente, con un plan de datos limitado que se agota antes de fin de mes. La conexión perfecta es la excepción, no la norma. El modo offline existe precisamente para que la calidad del producto no dependa de una circunstancia que escapa por completo al control del usuario y, a menudo, también al nuestro.

PokéApp no tiene servidor propio: depende íntegramente de una fuente de datos externa. Esto significa que, sin una estrategia de funcionamiento sin conexión, cualquier interrupción de la red —del lado del usuario o del lado del servicio de datos— deja al producto inservible. El modo offline es la única funcionalidad del backlog capaz de mitigar esta fragilidad estructural y convertir una debilidad arquitectónica en una fortaleza percibida.

### 2.2 De "web que se visita" a "aplicación que se tiene"

El gran salto cualitativo que persigue esta funcionalidad es de naturaleza psicológica. Una web se visita; una aplicación se tiene. El momento en que el usuario descubre que PokéApp sigue funcionando sin conexión es el momento en que deja de pensar en ella como "una página de Pokémon" y empieza a tratarla como "su Pokédex". Ese cambio de relación tiene consecuencias directas sobre la recurrencia, la lealtad y la disposición del usuario a recomendar el producto. Es, en esencia, una inversión en la categoría mental que el producto ocupa en la cabeza del usuario.

### 2.3 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional, y conviene ser honestos: el modo offline no es la primera pieza que un usuario echa en falta al abrir la aplicación. Su valor no se manifiesta en el primer minuto, sino en el primer fallo de red. Por eso su prioridad relativa es menor que la de las pantallas centrales de exploración, pero su impacto sobre la *percepción de madurez* del producto es desproporcionadamente alto. En una demostración a inversores o a un cliente, "miren, sigue funcionando aunque apague el wifi" es uno de los argumentos más persuasivos que el producto puede ofrecer, porque comunica robustez e intención de permanencia.

### 2.4 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. ha identificado el modo offline como una funcionalidad con un impacto característico sobre las métricas clave, distinto del de las pantallas de primer contacto:

- **Retención y recurrencia:** los usuarios vuelven a productos en los que pueden confiar. Una aplicación que nunca les ha dejado tirados ante un fallo de red gana un crédito de confianza que se traduce en regresos.
- **Reducción del abandono por fricción de red:** una proporción de los abandonos que hoy atribuimos a "la aplicación es lenta" o "se ha quedado colgada" son, en realidad, fallos de conexión mal gestionados. El modo offline rescata esas sesiones.
- **Sesiones en contextos de baja conectividad:** habilita un uso que hoy simplemente no existe —el del usuario en el metro, en el avión o sin datos— y que representa una franja de tiempo de atención que el producto está desaprovechando por completo.
- **Disposición a instalar y a recomendar:** la condición de aplicación instalable y funcional sin red incrementa la probabilidad de que el usuario la fije en su dispositivo y la recomiende como "una app de verdad".

### 2.5 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales". El modo offline no añade un verbo nuevo a esa promesa, sino que protege los tres verbos existentes frente a la adversidad de la red. Garantiza que la exploración ya realizada no se pierde, que el contenido personal del usuario permanece y que la experiencia conserva su dignidad incluso en el peor momento de conectividad. Es, por tanto, una funcionalidad de *protección de la promesa*, transversal a todo el producto.

### 2.6 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Un modo offline que no avise con claridad de que el usuario está sin conexión genera confusión: el usuario no entiende por qué unas cosas funcionan y otras no, y acaba culpando al producto. Un modo offline que pierda los favoritos o el equipo del usuario al quedarse sin red destruye precisamente el contenido de mayor valor emocional, y con él la confianza. Un modo offline que, ante un Pokémon no disponible, deje al usuario frente a una pantalla rota desperdicia la oportunidad de convertir una limitación inevitable en una muestra de cuidado. En los tres casos, el daño trasciende la situación concreta: una mala experiencia offline enseña al usuario que no puede confiar en el producto fuera de condiciones ideales, y esa lección, una vez aprendida, es muy difícil de revertir.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles. Se expresan deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que el usuario pueda seguir usando PokéApp de forma útil y digna cuando pierde la conexión, conservando todo lo que ya había explorado y todo lo que le pertenece, y comprendiendo en todo momento por qué algunas cosas no están disponibles.

### 3.2 Objetivos secundarios

- **OR-1 — Continuidad:** el usuario puede seguir consultando los Pokémon que ya ha visitado aunque pierda la conexión, sin interrupciones abruptas.
- **OR-2 — Permanencia de lo propio:** los favoritos y el equipo del usuario están siempre disponibles, con o sin red, porque son su contenido personal.
- **OR-3 — Honestidad de estado:** el usuario sabe, de forma clara y no alarmante, cuándo está navegando sin conexión.
- **OR-4 — Dignidad ante el límite:** cuando el usuario intenta acceder a algo que no está disponible offline, recibe una explicación amable y orientada a la solución, nunca un fallo crudo.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** PokéApp es una aplicación en la que se puede confiar incluso cuando la red falla.
>
> - **KR-1:** Que una mayoría amplia de las sesiones que sufren una pérdida de conexión continúen siendo útiles, en lugar de terminar en abandono.
> - **KR-2:** Que el contenido personal del usuario (favoritos y equipo) esté disponible sin conexión en la práctica totalidad de los casos.
> - **KR-3:** Que el usuario identifique correctamente que está sin conexión cuando se le pregunte tras una sesión offline (percepción declarada de claridad de estado).
> - **KR-4:** Que la pantalla mostrada ante un contenido no disponible offline se perciba como amable y útil, y no como un error.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas, sesiones de observación y una pequeña prueba de campo en la que se pidió a los participantes que usaran un prototipo de PokéApp en situaciones reales de baja conectividad (trayectos en metro y en tren). A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — El usuario no distingue entre "sin conexión" y "aplicación rota".** Cuando la red falla y la pantalla se queda en blanco o congelada, la mayoría de los participantes asumió que la aplicación estaba defectuosa, no que su conexión hubiera caído. Solo al mirar el icono de cobertura de su teléfono comprendieron la causa real. De aquí nace una necesidad de negocio clara: la aplicación debe comunicar de forma explícita y amable cuándo se está navegando sin conexión, para que el usuario no atribuya al producto un fallo que no es suyo.

**Hallazgo 2 — Los favoritos y el equipo se perciben como "míos", y su pérdida se vive como un agravio.** Los participantes establecieron una distinción emocional muy nítida entre el contenido general de la Pokédex ("eso es de la app") y sus favoritos y su equipo ("eso lo he hecho yo"). La sola idea de que ese contenido personal pudiera no estar disponible por una caída de red provocó reacciones de rechazo desproporcionadas respecto a su tamaño. La necesidad es inequívoca: lo que el usuario considera suyo debe estar siempre, sin excepción, disponible offline.

**Hallazgo 3 — La continuidad de lo ya visto se da por sentada.** Varios participantes, tras consultar varios Pokémon con conexión, esperaban poder volver a ellos al perder la señal "porque ya los había visto". Cuando esto no ocurría, lo vivían como una pérdida injustificada. El usuario tiene un modelo mental intuitivo según el cual lo que ya ha visto "está dentro" y debería seguir ahí. La necesidad de negocio es honrar ese modelo mental: lo ya visitado debe permanecer accesible sin conexión.

**Hallazgo 4 — El usuario tolera mucho mejor un límite explicado que un fallo silencioso.** Ante un Pokémon que no se podía mostrar offline, los participantes que recibieron un mensaje claro ("esto necesita conexión; este Pokémon todavía no lo has visto") reaccionaron con comprensión e incluso con curiosidad. Quienes recibieron un fallo crudo reaccionaron con frustración y desconfianza. La necesidad es convertir cada límite del modo offline en una explicación amable y orientada a la acción.

**Hallazgo 5 — El usuario quiere saber cuándo "vuelve la vida".** Tras recuperar la conexión, los participantes valoraron mucho percibir, de forma discreta, que la aplicación volvía a estar plenamente operativa. La transición de "sin red" a "con red" no debe ser silenciosa hasta el punto de dejar al usuario con la duda de si ya puede volver a explorar libremente.

**Hallazgo 6 — El indicador de estado no debe convertirse en una alarma.** Los participantes rechazaron las señales de estado offline que resultaban intrusivas, llamativas o ansiógenas (mensajes grandes, colores de alarma, interrupciones modales constantes). Querían estar informados, no asustados. La necesidad es comunicar el estado de conexión de forma serena, presente pero no invasiva.

### 4.2 Hallazgos cuantitativos

- Una mayoría amplia de los participantes declaró haber sufrido, en la última semana, al menos una situación de conexión deficiente mientras usaba el móvil para consultar contenido.
- Una proporción muy alta consideró "muy importante" o "imprescindible" que una aplicación que ya han usado conserve, sin conexión, el contenido que ya habían consultado.
- Casi la totalidad valoró como "muy positivo" que sus listas y selecciones personales estuvieran disponibles sin depender de la red.
- Una proporción relevante afirmó que dejaría de usar una aplicación que "se rompe en cuanto pierdo la cobertura", incluso si el resto de la experiencia les gustaba.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: la aplicación debe comunicar con honestidad y serenidad cuándo se está sin conexión, debe conservar disponible lo que el usuario ya ha visitado, debe garantizar sin excepción la disponibilidad de los favoritos y el equipo, debe convertir cada límite del modo offline en una explicación amable y debe acompañar al usuario en la transición de vuelta a la conexión. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "El usuario en tránsito"

**Nombre:** Nadia, 28 años.
**Contexto:** usa PokéApp principalmente en sus desplazamientos diarios en metro y tren de cercanías, con tramos largos sin cobertura. Consulta Pokémon, revisa su equipo y marca favoritos en esos ratos muertos.
**Necesidad respecto al modo offline:** que la aplicación no se interrumpa cada vez que el túnel le quita la señal, y que pueda seguir consultando lo que ya estaba mirando.
**Qué le haría volver:** una experiencia que no se rompe con los vaivenes de la cobertura del transporte público.
**Qué le expulsaría:** que la aplicación se quede en blanco o pierda el hilo cada vez que cae la red.

### 5.2 Persona secundaria — "La coleccionista de su equipo"

**Nombre:** Diego, 22 años.
**Contexto:** ha dedicado tiempo a armar su equipo ideal y a marcar sus favoritos. Para él, esa es la parte más valiosa de la aplicación; el resto del catálogo es secundario.
**Necesidad respecto al modo offline:** que su equipo y sus favoritos estén siempre ahí, con o sin conexión, porque los siente como una creación propia.
**Qué le haría volver:** la certeza de que su contenido personal es estable y no depende de la red.
**Qué le expulsaría:** descubrir que su equipo "desaparece" o no se puede consultar cuando no hay conexión.

### 5.3 Persona terciaria — "El usuario con datos limitados"

**Nombre:** Saray, 19 años.
**Contexto:** dispone de un plan de datos ajustado y vigila su consumo. A final de mes se queda a menudo sin datos y depende del wifi.
**Necesidad respecto al modo offline:** poder seguir consultando lo que ya ha visto sin gastar datos, y entender claramente cuándo algo requeriría conexión.
**Qué le haría volver:** sentir que la aplicación respeta sus límites de datos y le permite seguir usándola sin sorpresas.
**Qué le expulsaría:** que la aplicación consuma datos sin avisar o que la deje incomunicada justo cuando se queda sin ellos.

### 5.4 Persona de borde — "El escéptico de la confianza"

**Nombre:** Roberto, 45 años.
**Contexto:** desconfía por defecto de las aplicaciones; las prueba poniéndolas en situaciones límite. Lo primero que hace con una app nueva es apagar el wifi para ver qué pasa.
**Necesidad respecto al modo offline:** comprobar que la aplicación se comporta con dignidad cuando le falta la red.
**Qué le haría volver:** que la aplicación supere su prueba de estrés y demuestre solidez.
**Qué le expulsaría:** un comportamiento errático o un fallo crudo ante la falta de conexión.

### 5.5 Matriz de prioridad

Para esta funcionalidad, la prioridad ante un conflicto de diseño es: **coleccionista de su equipo > usuario en tránsito > usuario con datos limitados > escéptico de la confianza**. La razón es que la disponibilidad del contenido personal (favoritos y equipo) es la promesa más fuerte y la que, si se incumple, provoca el mayor daño emocional; la continuidad de lo ya visto es la siguiente en importancia; y el respeto a los datos y la superación de pruebas de estrés, siendo valiosos, son beneficios derivados de hacer bien lo anterior.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* pierdo la conexión mientras uso la aplicación, *quiero* poder seguir consultando lo que ya estaba viendo, *para* no interrumpir lo que estaba haciendo por culpa de la red.
- **JTBD-2:** *Cuando* no tengo conexión, *quiero* acceder a mis favoritos y a mi equipo, *para* disfrutar de mi contenido personal en cualquier circunstancia.
- **JTBD-3:** *Cuando* la aplicación deja de responder con normalidad, *quiero* entender si es por falta de conexión, *para* no creer que la aplicación está rota ni culparla injustamente.
- **JTBD-4:** *Cuando* intento ver algo que no está disponible sin conexión, *quiero* una explicación clara y amable, *para* entender qué ocurre y qué puedo hacer.
- **JTBD-5:** *Cuando* recupero la conexión, *quiero* saber que ya puedo volver a explorar con normalidad, *para* retomar lo que me interesaba sin dudas.
- **JTBD-6:** *Cuando* tengo pocos datos disponibles, *quiero* poder seguir usando lo ya visto sin gastar más, *para* aprovechar la aplicación sin agotar mi plan.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — El túnel del metro.** Nadia está consultando varios Pokémon de camino al trabajo. El tren entra en un túnel y la conexión cae. Nadia quiere seguir mirando los Pokémon que ya había abierto y consultando su equipo. *Resultado esperado:* la aplicación le indica con discreción que está sin conexión, le permite seguir navegando por lo ya visto y conserva intacto su contenido personal; al salir del túnel, percibe que vuelve a estar plenamente operativa.

**Escenario B — El usuario que pone a prueba la app.** Roberto acaba de descubrir PokéApp y, como acostumbra, apaga la conexión para ver qué pasa. Espera comprobar si la aplicación aguanta. *Resultado esperado:* la aplicación no se rompe; conserva lo ya visto, mantiene el contenido personal y explica con elegancia qué está y qué no está disponible. Roberto concede a la aplicación un crédito de confianza.

**Escenario C — Sin datos a final de mes.** Saray se ha quedado sin datos y quiere repasar su equipo y los favoritos que tenía. *Resultado esperado:* puede acceder sin problema a su contenido personal y a los Pokémon que ya había visitado, sin que la aplicación intente gastar datos que no tiene, y entendiendo con claridad qué requeriría conexión.

**Escenario D — Intento de ver un Pokémon nuevo sin conexión.** Diego, sin conexión, intenta abrir un Pokémon que nunca había visitado. *Resultado esperado:* en lugar de un fallo crudo, recibe una página amable que le explica que ese Pokémon todavía no está disponible offline porque aún no lo ha visto, y que podrá consultarlo cuando recupere la conexión. La experiencia se siente cuidada, no rota.

**Escenario E — Conexión intermitente.** Nadia atraviesa una zona con cobertura que va y viene. La conexión cae y vuelve repetidamente. *Resultado esperado:* la aplicación gestiona estos vaivenes sin marear al usuario con avisos constantes ni cambios bruscos; comunica el estado de forma serena y estable, sin convertir cada microcorte en una alarma.

**Escenario F — Vuelta a casa con wifi.** Tras un día usando la aplicación de forma intermitente, Nadia llega a casa y se conecta al wifi. *Resultado esperado:* la aplicación recupera con naturalidad su pleno funcionamiento y el usuario percibe que ya puede explorar todo el catálogo de nuevo, sin tener que hacer nada especial ni reiniciar.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-13.1 — Seguir consultando lo ya visto sin conexión

> **Como** usuario que pierde la conexión,
> **quiero** poder volver a ver los Pokémon que ya había consultado,
> **para** no interrumpir lo que estaba haciendo por culpa de la red.

**Criterios (perspectiva de usuario):**
- Si ya he visto un Pokémon estando conectado, puedo volver a consultarlo sin conexión.
- Lo que veo offline es coherente con lo que vi cuando tenía conexión.

### HU-13.2 — Acceder siempre a mis favoritos y a mi equipo

> **Como** usuario sin conexión,
> **quiero** acceder a mis favoritos y a mi equipo,
> **para** disfrutar de mi contenido personal en cualquier circunstancia.

**Criterios:**
- Mis favoritos están disponibles sin conexión, sin excepción.
- Mi equipo está disponible sin conexión, sin excepción.
- Mi contenido personal no se pierde por una caída de red.

### HU-13.3 — Saber cuándo estoy sin conexión

> **Como** usuario,
> **quiero** percibir con claridad cuándo estoy navegando sin conexión,
> **para** entender el comportamiento de la aplicación y no culparla de un fallo que no es suyo.

**Criterios:**
- La aplicación me indica de forma clara y no alarmante que estoy sin conexión.
- La indicación es discreta: me informa, no me asusta ni me interrumpe constantemente.

### HU-13.4 — Recibir una explicación amable ante un contenido no disponible

> **Como** usuario que intenta ver algo no disponible sin conexión,
> **quiero** una explicación clara y amable,
> **para** entender qué ocurre y qué puedo hacer al respecto.

**Criterios:**
- Si intento ver un Pokémon que no está disponible offline, recibo un mensaje comprensible y no técnico.
- El mensaje me explica por qué no está disponible y qué podré hacer cuando recupere la conexión.
- No me enfrento nunca a una pantalla rota ni a un fallo crudo.

### HU-13.5 — Percibir el regreso de la conexión

> **Como** usuario que recupera la conexión,
> **quiero** saber que la aplicación vuelve a estar plenamente operativa,
> **para** retomar la exploración con confianza.

**Criterios:**
- Cuando vuelvo a tener conexión, lo percibo de forma discreta.
- Recupero el pleno funcionamiento sin tener que reiniciar ni hacer nada especial.

### HU-13.6 — Tener PokéApp como una aplicación instalable

> **Como** usuario habitual,
> **quiero** poder tener PokéApp como una aplicación en mi dispositivo,
> **para** acceder a ella con comodidad y sentir que es un producto propio y estable.

**Criterios:**
- Puedo añadir PokéApp a mi dispositivo como una aplicación.
- Una vez instalada, conserva el comportamiento offline descrito en esta funcionalidad.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Disponibilidad de lo ya visitado

- El contenido que el usuario ya ha consultado estando conectado debe poder volver a consultarse sin conexión.
- El contenido disponible offline debe ser coherente con lo que el usuario vio cuando tenía conexión.
- La pérdida de conexión no debe interrumpir bruscamente la consulta de contenido ya disponible.

### 9.2 Disponibilidad del contenido personal

- Los favoritos del usuario deben estar disponibles sin conexión, sin excepción.
- El equipo del usuario debe estar disponible sin conexión, sin excepción.
- El contenido personal del usuario no debe perderse ni volverse inaccesible por una caída de red.

### 9.3 Comunicación del estado de conexión

- La aplicación debe comunicar de forma clara cuándo el usuario está navegando sin conexión.
- Esa comunicación debe ser serena y discreta: presente pero no invasiva, informativa pero no alarmante.
- La aplicación debe comunicar, también de forma discreta, cuándo se recupera la conexión y vuelve el pleno funcionamiento.
- Ante una conexión intermitente, la comunicación del estado debe ser estable y no convertir cada microcorte en una alarma.

### 9.4 Gestión amable de lo no disponible

- Si el usuario intenta acceder, sin conexión, a un contenido que no está disponible offline, debe mostrarse una página amable, honesta y no técnica.
- Ese mensaje debe explicar, en términos comprensibles, por qué el contenido no está disponible (no ha sido visitado previamente) y qué podrá hacer el usuario cuando recupere la conexión.
- En ningún caso el usuario debe enfrentarse a una pantalla rota, a un fallo crudo o a un mensaje que le atribuya la culpa.

### 9.5 Continuidad de la experiencia

- La transición de "con conexión" a "sin conexión" y de vuelta debe ser lo más fluida posible, sin saltos bruscos ni necesidad de reiniciar.
- Al recuperar la conexión, el usuario debe poder volver a explorar todo el catálogo con normalidad sin realizar ninguna acción especial.

### 9.6 Aplicación instalable

- El producto debe poder ofrecerse como una aplicación instalable en el dispositivo del usuario.
- Una vez instalada, debe conservar el comportamiento offline descrito en esta funcionalidad.

### 9.7 Respeto al consumo de datos

- El modo offline debe permitir al usuario seguir consultando lo ya visto sin generar consumo de datos.
- La aplicación no debe intentar consumir datos de forma inesperada cuando el usuario está sin conexión o desea evitarlo.

### 9.8 Alcance del contenido

- El alcance offline se circunscribe al contenido que el usuario ya ha visitado y a su contenido personal (favoritos y equipo). No se promete la disponibilidad sin conexión del catálogo completo si el usuario no lo ha recorrido previamente.
- El alcance general del producto se mantiene en la primera generación (Kanto), tal como establece el documento de requisitos maestro.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Solidez:** la aplicación debe transmitir robustez ante la falta de conexión; nada debe parecer a punto de romperse cuando cae la red.
- **Honestidad serena:** el usuario debe saber en todo momento cuándo está sin conexión, comunicado con calma y sin dramatismo.
- **Continuidad:** la entrada y salida del estado offline debe sentirse natural, sin sobresaltos ni interrupciones innecesarias.
- **Cuidado ante el límite:** los momentos en que el modo offline no puede ofrecer algo deben sentirse igual de cuidados que los momentos en que sí puede.
- **Respeto:** la aplicación debe respetar los recursos del usuario, especialmente sus datos, y no consumirlos de forma inesperada.
- **Permanencia de lo propio:** el contenido personal del usuario debe transmitir la sensación de estar siempre ahí, estable e inquebrantable.
- **Coherencia visual:** el indicador de estado y las páginas de límite deben ser consistentes con la identidad cuidada del resto del producto.
- **Accesibilidad:** el estado de conexión y los mensajes asociados deben ser percibibles por el mayor número de personas posible, incluyendo quienes usan apoyos de accesibilidad. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** El contenido personal del usuario —favoritos y equipo— debe estar disponible sin conexión en todos los casos, sin excepción.
- **RN-2:** Solo se garantiza la disponibilidad offline del contenido que el usuario haya visitado previamente estando conectado.
- **RN-3:** La aplicación debe comunicar el estado de "sin conexión" de forma clara, serena y no intrusiva, evitando lenguaje técnico y tonos de alarma.
- **RN-4:** Ningún mensaje dirigido al usuario debe ser de naturaleza técnica ni atribuirle a él la responsabilidad de la falta de conexión.
- **RN-5:** Ante un contenido no disponible offline, la aplicación debe mostrar una página amable y orientada a la solución, nunca un fallo crudo.
- **RN-6:** La aplicación no debe consumir datos del usuario de forma inesperada cuando este está sin conexión o desea evitar el consumo.
- **RN-7:** La recuperación del pleno funcionamiento al volver la conexión debe producirse sin exigir al usuario ninguna acción especial.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] El usuario puede volver a consultar sin conexión cualquier Pokémon que ya hubiera visitado estando conectado.
- [ ] Los favoritos del usuario están disponibles sin conexión, en todos los casos.
- [ ] El equipo del usuario está disponible sin conexión, en todos los casos.
- [ ] La aplicación indica de forma clara y discreta cuándo el usuario está sin conexión.
- [ ] La aplicación indica de forma discreta cuándo se recupera la conexión.
- [ ] Ante un contenido no disponible offline, el usuario recibe una página amable que explica la situación.
- [ ] La transición entre estados de conexión no obliga al usuario a reiniciar la aplicación.
- [ ] El producto puede instalarse como aplicación en el dispositivo del usuario y conserva su comportamiento offline.

### 12.2 De experiencia

- [ ] La indicación de estado offline se percibe como informativa y serena, no como una alarma.
- [ ] La página de contenido no disponible se percibe como cuidada y útil, no como un error.
- [ ] La aplicación se siente sólida ante la pérdida de conexión, sin sensación de fragilidad.
- [ ] Ante una conexión intermitente, la experiencia es estable y no marea al usuario con avisos constantes.

### 12.3 De negocio

- [ ] La funcionalidad preserva la confianza del usuario ante fallos de red.
- [ ] El contenido personal del usuario se percibe como estable e inquebrantable.
- [ ] La aplicación habilita un uso útil en contextos de baja o nula conectividad.
- [ ] La condición de aplicación instalable y funcional sin red refuerza la percepción de producto maduro.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Continuidad de sesiones tras pérdida de conexión:** proporción de sesiones que sufren un corte de red y siguen siendo útiles en lugar de terminar en abandono. *Cuanto más alta, mejor.*
- **Abandono asociado a fallos de red:** proporción de abandonos que coinciden con situaciones de conectividad deficiente. *Indicador de fricción de red que el modo offline debe reducir.*
- **Disponibilidad efectiva del contenido personal:** frecuencia con la que el usuario accede correctamente a favoritos y equipo en contexto offline. *Debe acercarse a la totalidad.*
- **Frecuencia de aparición de la página de contenido no disponible:** indica cuántas veces los usuarios topan con el límite del modo offline; útil para calibrar el alcance del contenido conservado.
- **Adopción de la instalación:** proporción de usuarios que añaden la aplicación a su dispositivo. *Indicador de la relación de propiedad con el producto.*
- **Uso en contextos de baja conectividad:** volumen de sesiones que transcurren total o parcialmente sin conexión. *Valida la hipótesis de discovery sobre el uso en tránsito.*
- **Claridad percibida del estado offline:** percepción declarada por el usuario sobre si entendió que estaba sin conexión.

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

El modo offline es una funcionalidad transversal que protege a buena parte del producto frente a la adversidad de la red. Estas relaciones deben tenerse en cuenta para no diseñar el modo offline de forma que entre en conflicto con el resto del backlog.

- **F-01 (Listado principal):** en situaciones sin conexión, el listado debe poder apoyarse en el contenido ya visitado para preservar la experiencia de exploración en la medida de lo posible.
- **F-02 (Detalle):** el detalle de un Pokémon ya visitado debe poder consultarse sin conexión; el detalle de uno no visitado es el caso que activa la página amable de contenido no disponible.
- **F-05 (Favoritos):** los favoritos son contenido personal de máxima prioridad para la disponibilidad offline; la convivencia con esta funcionalidad es crítica.
- **F-09 (Constructor de equipo):** el equipo es contenido personal de máxima prioridad para la disponibilidad offline; su disponibilidad sin conexión es una promesa central de F-13.
- **F-10 (Modo oscuro):** el indicador de estado y las páginas de límite deben verse igual de cuidados en ambos temas.
- **F-11 (Historial de búsquedas):** al ser contenido personal del usuario, conviene considerar su disponibilidad offline con el mismo criterio que favoritos y equipo.
- **F-14 (Animaciones y transiciones):** la entrada y salida del estado offline y la presentación de la página de límite son oportunidades para que el cuidado visual del producto refuerce la sensación de solidez.

> **Nota:** estas dependencias describen *qué* debe poder convivir con el modo offline, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| El usuario no entiende que está sin conexión y culpa a la aplicación | Pérdida de confianza, abandono injustificado | Comunicar el estado offline de forma clara, serena y honesta como criterio de aceptación de primer nivel |
| El contenido personal (favoritos, equipo) no está disponible offline | Daño emocional grave, ruptura de la confianza | Tratar la disponibilidad del contenido personal como regla de negocio inviolable |
| La página de contenido no disponible se percibe como un error | Frustración, sensación de producto roto | Diseñar el límite como una experiencia cuidada y orientada a la solución |
| El indicador de estado resulta intrusivo o ansiógeno | Molestia, percepción de aplicación nerviosa | Exigir que la comunicación de estado sea discreta y no alarmante |
| La conexión intermitente provoca avisos y saltos constantes | Experiencia mareante, sensación de inestabilidad | Validar el comportamiento ante conectividad fluctuante antes de cerrar la funcionalidad |
| El usuario espera disponibilidad offline de contenido que nunca visitó | Expectativa incumplida, decepción | Comunicar con honestidad el alcance del modo offline (solo lo visitado y lo propio) |
| La aplicación consume datos de forma inesperada en modo offline | Pérdida de confianza, especialmente en usuarios con datos limitados | Tratar el respeto al consumo de datos como requisito de negocio explícito |
| Se da por hecho que el modo offline es "secundario" y se entrega sin cuidado | Desaprovechar un diferenciador clave de madurez del producto | Reconocer su impacto desproporcionado sobre la percepción de solidez y exigir calidad en su entrega |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Qué se considera exactamente "ya visitado" a efectos de disponibilidad offline, y durante cuánto tiempo debe conservarse esa disponibilidad?
2. ¿Cuál es la forma menos intrusiva y más comprensible de comunicar el estado "sin conexión" sin generar ansiedad?
3. ¿Cómo debe comportarse la aplicación ante una conexión intermitente para no marear al usuario con cambios de estado constantes?
4. ¿Qué mensajes concretos en la página de contenido no disponible resultan más tranquilizadores y orientados a la acción? (Conviene validarlos con usuarios reales.)
5. ¿Conviene ofrecer al usuario alguna forma de "guardar para ver sin conexión" de manera deliberada, o basta con conservar automáticamente lo ya visto?
6. ¿Qué grado de continuidad (transiciones, recuperación automática) al volver la conexión aporta más valor sin sobre-ingeniería?
7. ¿Debe extenderse la disponibilidad offline a otro contenido personal, como el historial de búsquedas (F-11), con el mismo criterio que favoritos y equipo?
8. ¿Cómo debe comunicarse al usuario, sin tecnicismos, la posibilidad de instalar la aplicación, y en qué momento del recorrido resulta más natural ofrecerla?

---

## 17. Glosario

- **Modo offline:** comportamiento de la aplicación cuando el usuario no dispone de conexión, orientado a preservar la utilidad y la dignidad de la experiencia.
- **Contenido ya visitado:** Pokémon u otra información que el usuario consultó previamente estando conectado y que, por ello, puede ofrecerse sin conexión.
- **Contenido personal:** favoritos y equipo del usuario; el contenido que el usuario percibe como "suyo" y que debe estar siempre disponible.
- **Aplicación instalable:** producto que el usuario puede añadir a su dispositivo y usar como una aplicación, conservando su comportamiento offline.
- **Indicador de estado:** señal serena y discreta que comunica al usuario si está navegando con o sin conexión.
- **Página de contenido no disponible:** pantalla amable que se muestra cuando el usuario intenta acceder, sin conexión, a algo que no está disponible offline.
- **Conexión intermitente:** situación en la que la red cae y vuelve repetidamente, frecuente en transporte y zonas de cobertura irregular.
- **Continuidad:** capacidad de la aplicación de entrar y salir del estado offline sin sobresaltos ni necesidad de reiniciar.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.

---

*Documento de especificación de producto F-13 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-14 — Animaciones y transiciones

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

Las animaciones y transiciones de PokéApp no son un adorno: son el lenguaje con el que el producto le habla al usuario sin palabras. Cada vez que una pantalla aparece, una barra de características se llena, un corazón late al marcar un favorito o un esqueleto de contenido anticipa lo que está por venir, el producto está comunicando algo: que está vivo, que está cuidado, que sabe lo que hace y que respeta el tiempo y la atención de quien lo usa. Esta funcionalidad transversal recoge precisamente esa capa de expresividad y la convierte en una promesa de calidad percibida que recorre toda la aplicación.

Desde una perspectiva de producto, F-14 cumple tres funciones simultáneas. En primer lugar, actúa como **sello de calidad**: el movimiento bien resuelto es uno de los indicadores más inmediatos de que un producto digital está bien hecho, y se percibe antes incluso de leer un solo dato. En segundo lugar, funciona como **sistema de retroalimentación**: las micro-interacciones confirman al usuario que sus acciones han tenido efecto, y las indicaciones de carga le explican que la espera es temporal y razonable. En tercer lugar, sirve como **hilo narrativo de continuidad**: las transiciones entre pantallas convierten una sucesión de vistas independientes en un recorrido coherente, de modo que el usuario nunca siente que ha "saltado" de forma brusca de un sitio a otro.

A diferencia de otras funcionalidades del producto, F-14 no introduce una pantalla nueva ni un dato nuevo: eleva la calidad de todo lo que ya existe. Por eso su valor es difícil de aislar pero fácil de echar en falta. Un producto sin esta capa funciona, pero se siente plano, abrupto y barato; un producto con ella se siente fluido, sólido y premium, aun cuando la información mostrada sea exactamente la misma. En un mercado donde el contenido —los datos de Pokémon— es público y está al alcance de cualquiera, la *forma* en que se presenta es una de las pocas palancas reales de diferenciación.

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: el *cómo* —qué se anima, con qué medios y bajo qué condiciones— queda explícitamente en manos del equipo de desarrollo, que deberá equilibrar expresividad, rendimiento y accesibilidad durante la implementación.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 Por qué el movimiento es producto, no decoración

Existe la tentación de tratar las animaciones como un "extra" cosmético que se añade al final si sobra tiempo. Es un error de encuadre. El movimiento es uno de los canales de comunicación más potentes de cualquier interfaz: el ser humano está biológicamente predispuesto a atender a lo que se mueve y a interpretar ese movimiento como información. Una transición suave comunica continuidad; una barra que se llena progresivamente comunica magnitud; un elemento que aparece de forma anticipada comunica que el sistema está trabajando. Renunciar a ese canal es renunciar a comunicar, y obliga al usuario a deducir por sí mismo qué está pasando, con la consiguiente fricción.

En PokéApp, donde la propuesta de valor descansa sobre la exploración placentera de un universo querido por el usuario, la calidad del movimiento no es negociable. La franquicia Pokémon es, en su esencia, vistosa, viva y emocional. Una aplicación estática y abrupta traicionaría esa esencia por mucho que sus datos fueran correctos.

### 2.2 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional. En ese marco, podría parecer que F-14 es prescindible en una primera versión. Sin embargo, la realidad del mercado de aplicaciones de consumo es que la *primera impresión de calidad* condiciona la disposición del usuario a seguir explorando y a recomendar el producto. Una capa de animación bien resuelta, aunque sea sobria, multiplica el valor percibido del resto del trabajo ya hecho. Por ese motivo, esta funcionalidad debe entenderse como un *amplificador* del retorno de toda la inversión anterior: no añade contenido, pero hace que el contenido existente rinda mejor en términos de percepción, retención y recomendación.

Conviene además subrayar que el coste de incorporar esta capa más tarde es mayor que el de tenerla en cuenta desde el principio. Las animaciones y las indicaciones de carga no son una pintura que se aplica al final sobre una superficie acabada; impregnan la forma en que se construye cada pantalla. Por eso negocio recomienda fijar las expectativas de movimiento de forma temprana, aunque su pulido fino se itere después.

### 2.3 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. ha identificado varias vías por las que esta funcionalidad influye en las métricas clave del producto:

- **Calidad percibida y valor de marca:** el movimiento cuidado es uno de los principales determinantes de la percepción de "producto premium". Eleva la disposición del usuario a confiar, volver y recomendar.
- **Tolerancia a la espera:** unas indicaciones de carga bien diseñadas reducen la *sensación* de espera aunque el tiempo real no cambie. Esto incide directamente en el abandono durante las cargas.
- **Confirmación de acciones:** las micro-interacciones que confirman una acción (como marcar un favorito) reducen la incertidumbre, los clics repetidos por duda y la frustración, mejorando la satisfacción y la conversión de acciones clave.
- **Continuidad de sesión:** las transiciones que enlazan pantallas mantienen al usuario "dentro del flujo", reduciendo la sensación de ruptura que invita a abandonar.
- **Boca a boca y compartición:** un producto que "se siente bien" se comparte más. El movimiento cuidado es, a menudo, lo que un usuario muestra a otro para decir "mira qué chula es esta app".

### 2.4 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales". F-14 atraviesa los tres verbos. *Explorar* se vuelve placentero cuando moverse por el producto es fluido. *Comparar* gana claridad cuando las magnitudes se animan y se vuelven legibles de un vistazo. Y la dimensión lúdica del producto —ese aire de juego que la franquicia exige— se sostiene en gran medida sobre la vivacidad del movimiento. Las animaciones son, por tanto, el acabado que hace que la promesa suene creíble.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se descuida o, peor aún, se hace en exceso. Un producto sin animaciones se percibe inacabado y abrupto: las pantallas "parpadean" al cambiar, los datos "saltan" sin explicación y el usuario duda de si sus acciones han surtido efecto. Pero el riesgo simétrico es igual de real: un producto con animaciones excesivas, lentas o que estorban se percibe lento, recargado y molesto. Cada transición que obliga a esperar, cada efecto que se repite hasta el hartazgo y cada movimiento que marea al usuario erosiona la confianza tanto como su ausencia. El reto de negocio no es "poner muchas animaciones", sino acertar con la dosis: suficiente para comunicar y deleitar, nunca tanta como para entorpecer. Y existe además una dimensión de inclusión: hay personas para quienes el movimiento intenso resulta incómodo o incluso perjudicial, de modo que ignorar ese hecho no solo es un riesgo de experiencia, sino de respeto al usuario.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles. Se expresan deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que PokéApp se perciba como un producto vivo, fluido y cuidado, en el que cada cambio de pantalla, cada espera y cada acción del usuario van acompañados de una respuesta visual clara, agradable y proporcionada, sin que el movimiento llegue jamás a entorpecer ni a ralentizar la experiencia.

### 3.2 Objetivos secundarios

- **OR-1 — Continuidad:** los cambios de pantalla se perciben como un recorrido enlazado, no como saltos bruscos.
- **OR-2 — Retroalimentación:** toda acción relevante del usuario obtiene una confirmación visual inmediata e inequívoca.
- **OR-3 — Espera amable:** las cargas se anticipan con una representación de lo que está por venir, de modo que la espera se sienta breve y comprensible.
- **OR-4 — Vivacidad fiel a la franquicia:** los elementos más emblemáticos (en especial los sprites de los Pokémon) cobran vida de una forma que conecta con la nostalgia y la identidad de la marca.
- **OR-5 — Respeto al usuario:** el movimiento nunca molesta, marea ni ralentiza, y se adapta a quienes prefieren o necesitan menos animación.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** PokéApp se siente como un producto premium, fluido y vivo en cada interacción.
>
> - **KR-1:** Que una mayoría amplia de usuarios describa la aplicación con adjetivos de calidad ("fluida", "cuidada", "moderna") en encuestas de percepción.
> - **KR-2:** Reducir el abandono durante las cargas respecto a una línea base con indicadores genéricos.
> - **KR-3:** Que las acciones clave (como marcar favoritos) se completen sin repeticiones por duda, indicio de que la confirmación visual funciona.
> - **KR-4:** Que ningún usuario reporte el movimiento como molesto, lento o mareante por encima de un umbral mínimo aceptable.
> - **KR-5:** Que la experiencia sea igual de fluida en móvil y en escritorio, sin penalización perceptible en dispositivos modestos.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas, sesiones de observación y pruebas comparativas con prototipos con y sin animación, sobre una muestra representativa de potenciales usuarios. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — El movimiento es lo primero que delata la calidad.** En las pruebas comparativas, los usuarios describían el prototipo con transiciones suaves como "más caro", "más profesional" o "hecho por gente que sabe", aun cuando el contenido era idéntico al del prototipo sin animar. La conclusión de negocio es directa: la capa de movimiento es una palanca de percepción de calidad de primer orden, y debe tratarse como tal.

**Hallazgo 2 — La espera con anticipación se siente mucho más corta que la espera en blanco.** Cuando, durante una carga, se mostraba una silueta o esqueleto de lo que estaba por venir, los usuarios estimaban tiempos de espera notablemente inferiores a los reales y mostraban menos signos de impaciencia. Frente a ello, un indicador genérico girando en una pantalla por lo demás vacía generaba la sensación de "esto se ha quedado pillado". De aquí nace la necesidad de comunicar la espera mostrando la *forma* de lo que llega, no un simple símbolo de actividad.

**Hallazgo 3 — La nostalgia se activa con el movimiento de los sprites.** Los usuarios con vínculo emocional con la franquicia reaccionaban con especial entusiasmo cuando el Pokémon "cobraba vida" en la ficha de detalle, en lugar de aparecer como una imagen estática. Varios mencionaron espontáneamente el recuerdo de los videojuegos clásicos. El movimiento del protagonista de cada ficha es, por tanto, un disparador nostálgico de alto valor emocional.

**Hallazgo 4 — Confirmar una acción reduce la duda y los clics repetidos.** Al marcar un favorito sin ninguna respuesta visual, varios usuarios repetían la acción por no estar seguros de que hubiera surtido efecto, llegando a deshacerla sin querer. Una confirmación visual breve y expresiva eliminaba esa duda y, además, producía una pequeña sensación de recompensa. La necesidad es confirmar de forma inequívoca y agradable las acciones del usuario.

**Hallazgo 5 — El exceso de movimiento cansa y se vuelve en contra.** Cuando las animaciones eran largas, se repetían en exceso o forzaban a esperar, la valoración caía con la misma intensidad que ante su ausencia. Los usuarios lo describían como "lento", "recargado" o "que se hace pesado a la tercera vez". La necesidad de negocio es la *moderación*: el movimiento debe ser breve, no obligar a esperar y no abrumar con la repetición.

**Hallazgo 6 — Hay personas sensibles al movimiento.** Una minoría significativa manifestó incomodidad ante el movimiento intenso (mareo, distracción, fatiga visual), y algunos declararon tener activada en su dispositivo una preferencia de "reducir movimiento". Para estas personas, el movimiento abundante no mejora la experiencia: la empeora. La necesidad es ofrecer una experiencia igualmente completa y agradable con el movimiento atenuado.

### 4.2 Hallazgos cuantitativos

- Una clara mayoría de los participantes prefirió el prototipo con transiciones y micro-interacciones frente al prototipo estático cuando se les preguntó cuál parecía "de más calidad".
- En las pruebas de espera simulada, la satisfacción durante la carga fue notablemente mayor con representaciones anticipadas del contenido que con un indicador genérico.
- Una proporción apreciable de usuarios declaró tener (o querer) activada la preferencia de "reducir movimiento" de su sistema, lo que confirma que la atenuación no es un caso marginal.
- Una mayoría accede principalmente desde el móvil, lo que obliga a que la fluidez se mantenga también en dispositivos de gama media o modesta, donde el movimiento mal resuelto se nota más.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: el movimiento debe usarse para **comunicar continuidad, anticipar la espera, confirmar acciones y aportar vida emocional**, siempre en dosis moderadas, sin penalizar el rendimiento y respetando a quienes prefieren menos movimiento. Cómo se logre cada una de estas cosas —con qué medios, qué duraciones, qué recursos— es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "El nostálgico"

**Nombre:** Carlos, 31 años.
**Contexto:** creció con la primera generación de Pokémon. Entra a PokéApp desde el móvil en su tiempo de descanso, sin objetivo concreto, buscando reencontrarse con los Pokémon de su infancia.
**Necesidad respecto a esta funcionalidad:** que la experiencia se sienta viva y emotiva; que ver un Pokémon moverse en su ficha le devuelva la sensación de los juegos clásicos.
**Qué le haría volver:** la sensación de un producto cuidado, vivo y con alma.
**Qué le expulsaría:** una experiencia plana, abrupta y fría que contradiga el carácter alegre de la franquicia.

### 5.2 Persona secundaria — "La estratega"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora competitiva. Usa PokéApp como herramienta de consulta rápida y eficiente. Valora la velocidad por encima de casi todo.
**Necesidad respecto a esta funcionalidad:** que el movimiento le *ayude* a leer la información (por ejemplo, las magnitudes de las características) sin nunca hacerle perder tiempo. Para ella, una animación que la obligue a esperar es un defecto.
**Qué le haría volver:** que el producto sea rápido y que las animaciones nunca se interpongan entre ella y el dato que busca.
**Qué le expulsaría:** transiciones largas, efectos repetitivos o cualquier movimiento que retrase la información.

### 5.3 Persona terciaria — "El curioso casual"

**Nombre:** Marc, 16 años.
**Contexto:** conoce los Pokémon modernos y entra por curiosidad tras ver un meme. Comparte mucho en redes lo que le resulta vistoso.
**Necesidad respecto a esta funcionalidad:** una experiencia que le entre por los ojos, que le sorprenda y que le apetezca enseñar a sus amigos.
**Qué le haría volver:** el factor "qué chula es" que produce un producto vivo y pulido.
**Qué le expulsaría:** una estética sosa y sin vida que no se distinga de cualquier otra consulta de datos.

### 5.4 Persona transversal — "La persona sensible al movimiento"

**Nombre:** Elena, 38 años.
**Contexto:** experimenta mareo o fatiga con el movimiento intenso en pantalla y tiene activada la preferencia de "reducir movimiento" en su dispositivo. No es una persona distinta de las anteriores, sino una condición que cualquiera de ellas puede tener.
**Necesidad respecto a esta funcionalidad:** disfrutar de toda la funcionalidad del producto con el movimiento atenuado, sin sentirse penalizada ni excluida.
**Qué le haría volver:** sentir que el producto la ha tenido en cuenta.
**Qué le expulsaría:** un movimiento que ignore su preferencia y le provoque malestar físico.

### 5.5 Matriz de prioridad

Para esta funcionalidad, el equilibrio entre personas es delicado. La prioridad ante un conflicto de diseño es: **respeto y rendimiento (estratega + persona sensible) por encima de espectáculo (nostálgico + curioso)**. Es decir: cuando un efecto deleita a unos pero molesta o ralentiza a otros, prima no molestar ni ralentizar. El deleite es deseable; la fluidez, el respeto y la velocidad son innegociables.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* cambio de una pantalla a otra, *quiero* sentir que se trata de un recorrido enlazado, *para* no perder el hilo ni sentir que el producto "parpadea" o salta.
- **JTBD-2:** *Cuando* algo se está cargando, *quiero* intuir qué va a aparecer, *para* que la espera se me haga corta y no piense que se ha quedado bloqueado.
- **JTBD-3:** *Cuando* realizo una acción como marcar un favorito, *quiero* una confirmación visual inmediata y agradable, *para* tener la certeza de que ha surtido efecto y sentir una pequeña satisfacción.
- **JTBD-4:** *Cuando* miro la ficha de un Pokémon, *quiero* verlo con vida, *para* reconectar con la emoción de la franquicia y disfrutar más del momento.
- **JTBD-5:** *Cuando* consulto las características de un Pokémon, *quiero* captar de un vistazo qué es alto y qué es bajo, *para* entender sus fortalezas sin esfuerzo.
- **JTBD-6:** *Cuando* el movimiento me resulta incómodo o tengo prisa, *quiero* que el producto lo modere, *para* poder usarlo a gusto sin molestias ni esperas.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Del listado al detalle y vuelta.** Carlos toca un Pokémon en el listado. La pantalla de detalle aparece de forma enlazada, sin un corte brusco, y al volver, el listado reaparece con la misma suavidad y sin desorientarle. *Resultado esperado:* Carlos percibe un recorrido continuo, no una sucesión de saltos.

**Escenario B — Esperando los datos de una ficha.** Marc abre la ficha de un Pokémon que aún no se ha cargado. En lugar de una pantalla vacía con un símbolo girando, ve de inmediato la *forma* de la ficha que está por llegar: el hueco de la imagen, las zonas de las características, el nombre. Cuando los datos llegan, la silueta da paso al contenido real sin sobresaltos. *Resultado esperado:* Marc percibe la espera como breve y comprensible, y nunca cree que la app está rota.

**Escenario C — Descubriendo las características de un Pokémon.** Lucía entra en la ficha y, al cargar, las barras que representan las características del Pokémon se llenan progresivamente hasta su valor. Ese llenado le permite captar de un vistazo qué características son altas y cuáles bajas, sin tener que leer número a número. El llenado es breve y no le hace esperar para interactuar. *Resultado esperado:* Lucía lee las magnitudes de forma más rápida e intuitiva gracias al movimiento, sin perder tiempo.

**Escenario D — Marcando un favorito.** Carlos marca un Pokémon como favorito. El indicador de favorito responde con una pequeña celebración visual —un latido— que confirma sin lugar a dudas que la acción ha tenido efecto y le produce una microsatisfacción. Al quitarlo, la respuesta visual también es clara. *Resultado esperado:* Carlos tiene certeza de la acción y disfruta del gesto, sin repetirlo por duda.

**Escenario E — El Pokémon cobra vida.** En la ficha de un Pokémon de las generaciones para las que existe una representación animada, el protagonista se muestra en movimiento en lugar de como una imagen estática. *Resultado esperado:* el usuario nostálgico reconecta con la emoción de los juegos clásicos y percibe un producto especialmente cuidado.

**Escenario F — Usuario con "reducir movimiento" activado.** Elena navega con su preferencia de reducir movimiento activada. El producto atenúa o sustituye las animaciones por transiciones mínimas, conservando toda la funcionalidad y la claridad. Las cargas siguen anticipándose y las acciones siguen confirmándose, pero sin movimiento que le resulte molesto. *Resultado esperado:* Elena disfruta de una experiencia completa y cómoda, sin malestar.

**Escenario G — Dispositivo modesto o con prisa.** Un usuario accede desde un móvil de gama media. La fluidez se mantiene: las animaciones no provocan tirones ni hacen que el producto se sienta lento. *Resultado esperado:* la calidad percibida no se degrada por las limitaciones del dispositivo.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-14.1 — Transiciones que enlazan las pantallas

> **Como** usuario que navega por el producto,
> **quiero** que el cambio entre pantallas se sienta enlazado y suave,
> **para** percibir un recorrido continuo y no una sucesión de saltos bruscos.

**Criterios (perspectiva de usuario):**
- Al cambiar de pantalla, no percibo un parpadeo ni un corte abrupto.
- La transición es breve y no me hace esperar para empezar a usar la pantalla destino.
- Volver atrás se siente igual de natural que avanzar.

### HU-14.2 — Anticipar lo que está cargando

> **Como** usuario en espera de que carguen los datos,
> **quiero** ver de antemano la forma de lo que va a aparecer,
> **para** entender que la app está trabajando y que la espera será breve.

**Criterios:**
- Durante la carga veo una representación de la estructura del contenido que llega, no una pantalla vacía ni un símbolo genérico aislado.
- Cuando los datos llegan, sustituyen a esa representación sin sobresaltos ni saltos de posición.
- En ningún momento dudo de si la aplicación se ha quedado bloqueada.

### HU-14.3 — Ver el Pokémon con vida

> **Como** usuario consultando una ficha,
> **quiero** ver al Pokémon en movimiento cuando sea posible,
> **para** reconectar con la emoción de la franquicia y disfrutar más del momento.

**Criterios:**
- En la ficha de detalle, el Pokémon protagonista se muestra animado cuando existe una representación con vida disponible.
- Cuando no existe esa representación, se muestra la mejor imagen disponible sin que la ausencia de movimiento se perciba como un fallo.

### HU-14.4 — Leer las características de un vistazo

> **Como** usuario consultando las características de un Pokémon,
> **quiero** que se representen llenándose de forma progresiva,
> **para** captar de un vistazo qué valores son altos y cuáles bajos.

**Criterios:**
- Al cargar la ficha, las barras de características se llenan hasta su valor de forma progresiva y breve.
- El movimiento me ayuda a comparar magnitudes, no me obliga a esperar para interactuar.
- El valor final representado es siempre correcto y legible.

### HU-14.5 — Confirmar que una acción ha surtido efecto

> **Como** usuario que marca o desmarca un favorito,
> **quiero** una confirmación visual inmediata y agradable,
> **para** tener certeza de la acción y disfrutar del gesto.

**Criterios:**
- Al marcar un favorito, el indicador responde con una micro-celebración (un latido) inequívoca.
- Al quitarlo, la respuesta visual también es clara.
- La confirmación es inmediata y no me hace dudar ni repetir la acción.

### HU-14.6 — Una experiencia cómoda para quien prefiere menos movimiento

> **Como** usuario sensible al movimiento o con prisa,
> **quiero** que el producto atenúe las animaciones,
> **para** usarlo sin molestias, mareos ni esperas.

**Criterios:**
- Si tengo activada la preferencia de reducir movimiento, el producto la respeta y atenúa o sustituye las animaciones.
- Con el movimiento atenuado conservo toda la funcionalidad y la claridad: las cargas se siguen anticipando y las acciones se siguen confirmando.
- En ningún caso el movimiento me provoca malestar ni me hace perder tiempo.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Transiciones entre pantallas

- El paso de una pantalla a otra debe percibirse como enlazado y suave, evitando cortes bruscos y parpadeos.
- La transición debe ser breve y no debe obligar al usuario a esperar para interactuar con la pantalla destino.
- El recorrido hacia atrás debe sentirse tan natural como el de avance.

### 9.2 Anticipación de la carga

- Mientras los datos se cargan, la interfaz debe mostrar una representación de la estructura del contenido que está por llegar, en lugar de una pantalla vacía o un indicador genérico aislado.
- Esa representación debe sustituirse por el contenido real sin sobresaltos ni desplazamientos bruscos de los elementos ya visibles.
- El usuario nunca debe quedar ante una espera sin explicación.

### 9.3 Vida del protagonista en el detalle

- En la ficha de detalle, el Pokémon protagonista debe mostrarse con movimiento cuando exista una representación animada disponible.
- Cuando no exista, debe mostrarse la mejor imagen disponible, sin que la ausencia de movimiento se perciba como un defecto.

### 9.4 Representación animada de las características

- Las características del Pokémon (sus valores representados como barras) deben llenarse de forma progresiva al cargar la ficha de detalle.
- Este movimiento debe ayudar a la lectura comparativa de magnitudes y debe ser breve, sin impedir la interacción.
- El valor final representado debe ser siempre exacto.

### 9.5 Micro-interacción de favorito

- Al marcar un elemento como favorito, debe producirse una confirmación visual inequívoca y agradable (un latido).
- Al quitar el favorito, debe ofrecerse igualmente una respuesta visual clara.
- La confirmación debe ser inmediata y debe eliminar cualquier duda sobre si la acción ha surtido efecto.

### 9.6 Moderación y proporción

- Las animaciones deben ser breves, sobrias y proporcionadas a su propósito comunicativo.
- Ningún efecto debe repetirse de forma que llegue a cansar ni distraer.
- En ningún caso una animación debe retrasar el acceso del usuario a la información o a una acción.

### 9.7 Respeto a la preferencia de menos movimiento

- El producto debe respetar la preferencia del usuario o de su dispositivo de reducir el movimiento, atenuando o sustituyendo las animaciones.
- Con el movimiento atenuado, la funcionalidad y la claridad deben conservarse íntegramente.

### 9.8 Rendimiento percibido

- El movimiento debe sentirse fluido tanto en escritorio como en móvil, incluyendo dispositivos de gama media.
- En ningún caso las animaciones deben provocar tirones, ralentizaciones o una sensación de pesadez en el producto.

### 9.9 Coherencia transversal

- El lenguaje de movimiento debe ser coherente en todo el producto: efectos similares para situaciones similares, de modo que el usuario aprenda a interpretarlos sin esfuerzo.
- La capa de animación debe verse igual de cuidada en los temas claro y oscuro (ver F-10).

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Fluidez:** el movimiento debe sentirse suave y natural, sin tirones ni saltos, en cualquier dispositivo razonable.
- **Brevedad:** las animaciones deben ser cortas; lo bastante para comunicar, nunca tanto como para hacer esperar.
- **Propósito:** cada movimiento debe tener una razón comunicativa (continuidad, espera, confirmación, magnitud, vida). El movimiento porque sí no es deseable.
- **Deleite contenido:** el producto puede y debe deleitar, pero con elegancia y sobriedad, sin caer en el exceso.
- **Coherencia:** el lenguaje de movimiento debe ser consistente en todo el producto y en ambos temas.
- **Respeto:** la experiencia debe adaptarse a quienes prefieren menos movimiento, sin penalizarles ni excluirles.
- **Accesibilidad:** el movimiento no debe interferir con el uso del producto mediante teclado o apoyos de accesibilidad, ni con la legibilidad del contenido. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** Ninguna animación debe retrasar el acceso del usuario a la información o a una acción.
- **RN-2:** El producto debe respetar la preferencia de reducir movimiento del usuario o de su dispositivo, conservando toda la funcionalidad con el movimiento atenuado.
- **RN-3:** Durante las cargas, debe mostrarse una representación anticipada del contenido, nunca una pantalla vacía ni un indicador genérico aislado.
- **RN-4:** Toda acción relevante del usuario (en particular, marcar y quitar favoritos) debe recibir una confirmación visual inequívoca.
- **RN-5:** El valor final que representa cualquier elemento animado (por ejemplo, una barra de características) debe ser siempre exacto, con independencia de la animación.
- **RN-6:** El lenguaje de movimiento debe ser coherente en todo el producto y en ambos temas (claro y oscuro).
- **RN-7:** Cuando no exista una representación animada de un Pokémon, la ausencia de movimiento no debe presentarse como un fallo ni degradar la ficha.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] El cambio entre pantallas se percibe enlazado y suave, sin parpadeos ni cortes bruscos, y sin obligar a esperar.
- [ ] Durante las cargas se muestra una representación anticipada de la estructura del contenido, que da paso al contenido real sin saltos.
- [ ] En la ficha de detalle, el Pokémon protagonista se muestra con movimiento cuando existe una representación animada disponible.
- [ ] Las características del Pokémon se llenan de forma progresiva y breve al cargar la ficha, con el valor final exacto.
- [ ] Marcar y quitar favoritos produce una confirmación visual inequívoca e inmediata (un latido al añadir).
- [ ] La preferencia de reducir movimiento se respeta, atenuando o sustituyendo las animaciones sin perder funcionalidad.

### 12.2 De experiencia

- [ ] El movimiento se percibe fluido en móvil y escritorio, incluso en dispositivos de gama media.
- [ ] Ninguna animación se percibe como larga, repetitiva o molesta.
- [ ] El lenguaje de movimiento es coherente en todo el producto y se ve igual de cuidado en ambos temas.
- [ ] La ausencia de una representación animada de un Pokémon no se percibe como un defecto.

### 12.3 De negocio

- [ ] El producto se percibe como "fluido", "cuidado" y "moderno" en la valoración de los usuarios.
- [ ] La espera durante las cargas se percibe como breve y comprensible.
- [ ] Las acciones clave se completan sin repeticiones por duda.
- [ ] Ningún usuario reporta el movimiento como molesto, lento o mareante por encima del umbral aceptable.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Percepción de calidad declarada:** proporción de usuarios que describen el producto con adjetivos de calidad ("fluido", "cuidado", "moderno"). *Indicador central del valor de esta funcionalidad.*
- **Abandono durante la carga:** proporción de usuarios que abandonan mientras esperan a que cargue una pantalla. *Cuanto más bajo, mejor; mide la eficacia de la anticipación de la espera.*
- **Repeticiones de acciones clave por duda:** indicios de que el usuario repite una acción (como marcar favorito) por falta de confirmación. *Cuanto más bajo, mejor.*
- **Quejas o reportes sobre el movimiento:** menciones de "lento", "molesto", "mareante" o "recargado". *Indicador de exceso o de mala dosificación.*
- **Uso de la preferencia de reducir movimiento:** proporción de usuarios que navegan con movimiento atenuado. *Valida la relevancia del soporte de accesibilidad.*
- **Fluidez percibida por dispositivo:** comparación de la satisfacción y el rendimiento percibido entre móvil de gama media, móvil de gama alta y escritorio.
- **Compartición y boca a boca:** señales de que los usuarios muestran o recomiendan el producto por su "buen aspecto".

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

Esta funcionalidad es transversal: no vive en una pantalla, sino que impregna toda la experiencia. Sus relaciones con el resto del backlog son numerosas y deben tenerse en cuenta.

- **F-01 (Listado principal):** las indicaciones de carga del listado y la transición hacia el detalle son un escaparate natural del cuidado visual del producto. La anticipación de la carga debe aplicarse aquí desde el primer momento.
- **F-02 (Detalle):** es el hogar de las animaciones más emblemáticas (el Pokémon con vida y el llenado de las características). La transición de entrada y salida del detalle es clave para la sensación de continuidad.
- **F-05 (Favoritos):** la micro-interacción del corazón que late es la confirmación de la acción de marcar favorito, tanto en el listado como en el detalle.
- **F-10 (Modo oscuro / claro):** el lenguaje de movimiento debe verse igual de cuidado en ambos temas, y la transición entre temas debe sentirse suave.
- **F-13 (Modo offline):** las indicaciones de carga y los mensajes deben convivir con los estados sin conexión sin contradecirse.
- **Resto del backlog (comparador, evoluciones, combate, etc.):** todas las pantallas futuras heredan el lenguaje de movimiento definido aquí, lo que exige que sea coherente y reutilizable conceptualmente.

> **Nota:** estas dependencias describen *qué* debe poder convivir con la capa de movimiento, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| Las animaciones ralentizan o estorban | Producto percibido como lento o molesto; abandono | Fijar la brevedad y la no obstrucción como reglas de negocio innegociables |
| Exceso o repetición de efectos | Cansancio, percepción de "recargado" | Moderación y propósito como criterios de aceptación; validar dosis con usuarios |
| Se ignora a quienes prefieren menos movimiento | Malestar físico, exclusión, daño reputacional | Exigir el respeto a la preferencia de reducir movimiento como criterio de aceptación |
| Mal rendimiento en dispositivos modestos | La mayoría móvil sufre tirones y pierde calidad percibida | Exigir fluidez en gama media en la aceptación; priorizar rendimiento sobre espectáculo |
| Animaciones incoherentes entre pantallas | El usuario no aprende a interpretar el movimiento; sensación de descuido | Definir un lenguaje de movimiento coherente y reutilizable |
| La función se pospone como "extra" y nunca llega | Producto percibido como inacabado y barato | Tratar la capa de movimiento como amplificador del valor, presente desde el inicio aunque se itere |
| No existe representación animada de algunos Pokémon | Sensación de inconsistencia o de fallo | Definir un comportamiento digno por defecto cuando no hay movimiento disponible |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Cuál es la duración óptima de cada tipo de transición y micro-interacción para que comunique sin llegar a hacer esperar? (Conviene validarlo con usuarios reales.)
2. ¿Qué nivel de "anticipación" del contenido durante la carga ofrece el mejor equilibrio entre tranquilizar al usuario y no sobre-diseñar?
3. ¿Hasta dónde debe llegar la atenuación cuando el usuario prefiere menos movimiento: suprimir por completo o conservar transiciones mínimas?
4. ¿Qué comportamiento por defecto resulta más digno cuando un Pokémon no dispone de una representación animada?
5. ¿Qué grado de "celebración" en la confirmación de favorito deleita sin resultar excesivo a la décima vez?
6. ¿Cómo medir de forma fiable la "fluidez percibida" en dispositivos de gama media sin invadir la privacidad del usuario?
7. ¿Conviene que el llenado de las características refuerce la lectura de magnitudes (por ejemplo, distinguiendo lo alto de lo bajo) o basta con el llenado progresivo?

---

## 17. Glosario

- **Transición de pantalla:** el efecto de paso de una vista a otra que busca que el cambio se perciba enlazado y no como un salto brusco.
- **Indicación anticipada de carga (esqueleto):** representación de la estructura del contenido que está por llegar, mostrada durante la espera en lugar de una pantalla vacía o un indicador genérico.
- **Indicador genérico:** símbolo de actividad abstracto (por ejemplo, un elemento girando) que comunica "algo está pasando" pero no qué va a aparecer; se considera inferior a la indicación anticipada.
- **Micro-interacción:** pequeña respuesta visual a una acción del usuario que confirma su efecto y aporta una sensación de cuidado o recompensa.
- **Sprite animado:** representación del Pokémon con movimiento, frente a la imagen estática; disponible solo para parte de las generaciones.
- **Barra de características (stats):** representación visual de un valor del Pokémon que, en esta funcionalidad, se llena de forma progresiva para facilitar la lectura comparativa.
- **Reducir movimiento:** preferencia del usuario o del dispositivo que solicita atenuar o suprimir las animaciones por comodidad o necesidad.
- **Calidad percibida:** la sensación de cuidado y solidez que transmite el producto, que esta funcionalidad busca elevar y que puede no coincidir con ninguna métrica técnica concreta.
- **Lenguaje de movimiento:** conjunto coherente de criterios de animación aplicados de forma consistente en todo el producto para que el usuario los interprete sin esfuerzo.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.

---

*Documento de especificación de producto F-14 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-15 — Compartir en redes sociales

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

La funcionalidad de Compartir en redes sociales convierte a cada usuario de PokéApp en un potencial embajador del producto. Hasta ahora, todo el valor que PokéApp genera —el placer de reconocer a un Pokémon, la satisfacción de armar un equipo bien equilibrado, el descubrimiento de una criatura olvidada— se queda encerrado dentro de la sesión de un único usuario. Compartir abre esa puerta: permite que ese valor salga de la aplicación, viaje por las conversaciones cotidianas de las personas (un chat de WhatsApp entre amigos, un grupo de Telegram de aficionados, un mensaje en redes) y arrastre consigo a nuevos visitantes hacia el producto.

Desde una perspectiva de producto, esta funcionalidad cumple tres funciones simultáneas e indisociables. En primer lugar, es un **motor de crecimiento orgánico**: cada Pokémon o equipo compartido es una invitación implícita a abrir PokéApp, sin coste de adquisición para el negocio. En segundo lugar, es un **mecanismo de validación social**: cuando alguien comparte el equipo que ha construido, está exhibiendo un logro y proyectando identidad, lo que refuerza su vínculo con el producto y lo dignifica ante su círculo. En tercer lugar, es un **escaparate de calidad**: el enlace que se comparte no llega "desnudo" a la conversación, sino acompañado de una previsualización atractiva —imagen, nombre y contexto— que comunica de un vistazo que al otro lado hay un producto cuidado y que merece la pena el clic.

El alcance de la funcionalidad se concreta en dos acciones de compartición. La primera, **compartir un Pokémon** desde su ficha de detalle: el usuario obtiene un enlace que lleva directamente a ese Pokémon. La segunda, **compartir un equipo** completo: el usuario obtiene un enlace que reconstruye, al abrirse, el equipo que había compuesto. En ambos casos, el resultado de negocio es el mismo: que el destinatario reciba un anticipo visual irresistible y que, al pulsar, aterrice exactamente en el contenido prometido, sin pasos intermedios ni desorientación.

En términos de resultado de negocio, esta funcionalidad debe entregar la sensación de que "compartir lo que he encontrado es tan fácil y queda tan bien que apetece hacerlo", y debe garantizar que quien recibe el enlace experimente continuidad perfecta entre lo que vio en la previsualización y lo que encuentra al abrirlo. Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios de éxito. No prescribe soluciones técnicas: el *cómo* queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 Por qué compartir es una palanca de crecimiento y no un adorno

En el documento maestro de requisitos, esta funcionalidad no figura entre las marcadas como imprescindibles del primer despliegue. Conviene, por tanto, ser honestos sobre su naturaleza: Compartir no es una funcionalidad que el usuario *necesite* para extraer el valor central del producto. Un usuario puede explorar, comparar y armar equipos sin compartir nada jamás. Sin embargo, precisamente por eso, esta funcionalidad pertenece a una categoría distinta y estratégicamente muy valiosa: la de las funcionalidades que no sirven al usuario individual de forma directa, sino que sirven al **crecimiento del producto** a través de ese usuario.

La diferencia es importante. La mayoría del backlog de PokéApp mejora la experiencia de quien ya está dentro. Compartir, en cambio, trabaja sobre la frontera del producto: utiliza a los usuarios actuales —satisfechos, enganchados— como vector para atraer a usuarios futuros. En la jerga del crecimiento de producto, es una pieza de bucle viral: el uso del producto genera artefactos (enlaces, previsualizaciones) que, al circular por canales que el producto no controla, devuelven nuevos usuarios al producto. Cuanto mejor funcione este bucle, menor será la dependencia de PokéApp de la adquisición de pago y mayor su capacidad de crecer por sí mismo.

### 2.2 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional, y después hacerlo crecer. Compartir encaja en la segunda mitad de esa frase. Una vez que el núcleo del producto está pulido —listado, detalle, búsqueda, favoritos, equipos—, la pregunta de negocio deja de ser "¿el producto entrega valor?" y pasa a ser "¿cómo conseguimos que más gente lo descubra sin quemar presupuesto?". Compartir es la respuesta más barata y más creíble a esa pregunta, porque la recomendación entre personas que se conocen tiene una tasa de conversión que ninguna campaña pagada iguala.

Además, el contexto temporal del evento Katayuno (Junio 2026) refuerza el valor de esta funcionalidad: una demostración del producto que incluya "y además, mira qué bien queda cuando lo compartes por WhatsApp" comunica madurez y ambición de producto, no solo de funcionalidad aislada.

### 2.3 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. ha identificado las siguientes métricas como las más sensibles a esta funcionalidad:

- **Adquisición orgánica:** número de nuevos visitantes que llegan a través de un enlace compartido. Es la métrica madre de esta funcionalidad y el motivo de su existencia.
- **Coeficiente de viralidad:** cuántos nuevos usuarios genera, en promedio, cada usuario existente a través de compartir. Aunque difícil de afinar al principio, marca la dirección estratégica.
- **Conversión del enlace recibido:** proporción de personas que, al recibir un enlace, lo abren. Aquí la calidad de la previsualización es determinante: un enlace con buena previsualización se abre mucho más que uno "pelado".
- **Tasa de compartición:** proporción de usuarios activos que comparten algo. Indica cuán natural y apetecible resulta la acción.
- **Retención del que comparte:** compartir refuerza el vínculo de quien lo hace; un usuario que ha exhibido su equipo ante su círculo tiene más razones para volver.

### 2.4 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales". Compartir es el verbo implícito que cierra el ciclo: *explorar y después contarlo*. El placer de la franquicia Pokémon ha sido, desde su origen, un placer social —intercambiar, mostrar, presumir del equipo propio—. Una aplicación de Pokémon que no permitiera compartir estaría ignorando una dimensión esencial del universo que recrea. Compartir, por tanto, no solo sirve al crecimiento: también es fiel a la naturaleza profundamente social de la marca.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Un enlace que se comparte y llega sin previsualización —un texto frío y una dirección incomprensible— desperdicia por completo la oportunidad: la mayoría de las personas no pulsan enlaces que no comunican nada. Un enlace que, al abrirse, no lleva exactamente al Pokémon o al equipo prometido rompe la confianza y hace que el destinatario abandone con la sensación de haber sido engañado. Una previsualización descuidada —imagen rota, texto genérico— comunica un producto de baja calidad justo en el primer contacto de un usuario potencial, contaminando su percepción antes incluso de entrar. En los tres casos, el daño no se limita a la funcionalidad: malgasta el activo más valioso del bucle viral, que es la recomendación voluntaria de un usuario satisfecho.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles. Se expresan deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario que quiera mostrar a otra persona un Pokémon o su equipo pueda hacerlo en un gesto, y que el destinatario reciba un anticipo visual atractivo y aterrice, al pulsar, exactamente en el contenido prometido.

### 3.2 Objetivos secundarios

- **OR-1 — Facilidad:** compartir debe ser una acción de un solo gesto, sin pasos intermedios ni configuración.
- **OR-2 — Atractivo:** lo que llega a la conversación debe resultar visualmente irresistible y comunicar de un vistazo qué hay al otro lado.
- **OR-3 — Fidelidad:** al abrir el enlace, el destinatario debe encontrar exactamente el Pokémon o el equipo que se le prometió, sin desviaciones.
- **OR-4 — Universalidad:** la experiencia debe funcionar bien en los canales donde la gente realmente comparte (mensajería y redes), no solo en uno.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** Cada usuario satisfecho de PokéApp se convierte, sin esfuerzo, en una fuente de nuevos visitantes.
>
> - **KR-1:** Que una proporción significativa de los enlaces compartidos se traduzca en una apertura por parte del destinatario.
> - **KR-2:** Que una parte apreciable de los usuarios que arman un equipo lleguen a compartirlo.
> - **KR-3:** Que el destinatario que abre un enlace aterrice en el contenido correcto en la práctica totalidad de los casos.
> - **KR-4:** Que la previsualización se muestre correctamente en los principales canales de mensajería y redes utilizados por el público objetivo.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas, sesiones de observación y una pequeña encuesta sobre hábitos de compartición con una muestra representativa de potenciales usuarios. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — La previsualización decide si se pulsa.** Los usuarios declararon, de forma casi unánime, que cuando reciben un enlace "pelado" (solo la dirección, sin imagen ni descripción) en un chat, tienden a ignorarlo, sobre todo si no conocen el dominio. Por el contrario, un enlace acompañado de una imagen reconocible y un texto claro se percibe como fiable y digno de curiosidad. La necesidad de negocio es inequívoca: lo que viaja por la conversación debe llevar consigo un anticipo visual atractivo, no una dirección desnuda.

**Hallazgo 2 — Compartir el equipo es un acto de identidad, no de utilidad.** Cuando se preguntó a los usuarios qué compartirían, la respuesta dominante no fue "un Pokémon concreto" sino "mi equipo". El equipo es una creación propia, una expresión de gusto y de estrategia, y compartirlo tiene un componente de orgullo y de exhibición. De aquí se deriva que la compartición de equipos no es un caso menor: es, probablemente, el principal motor emocional de esta funcionalidad.

**Hallazgo 3 — El canal natural es la mensajería, no las redes abiertas.** Frente a la expectativa inicial del equipo, los usuarios mencionaron mucho más a menudo WhatsApp y Telegram —conversaciones con amigos y grupos temáticos— que las redes sociales abiertas. La necesidad de negocio es priorizar que la experiencia funcione impecablemente en canales de mensajería, sin descuidar las redes.

**Hallazgo 4 — La fricción mata la intención de compartir.** Los usuarios manifestaron que abandonarían la acción de compartir si esta requiriese varios pasos, registros o decisiones. La intención de compartir es un impulso momentáneo y frágil: si no se resuelve en un gesto, se evapora. La necesidad es que compartir sea inmediato y sin obstáculos.

**Hallazgo 5 — La promesa incumplida genera desconfianza inmediata.** Varios participantes relataron experiencias frustrantes con enlaces que prometían una cosa y llevaban a otra (o a una página de inicio genérica). En esos casos, la reacción no fue volver a intentarlo, sino desconfiar de quien envió el enlace y del producto. La necesidad de negocio es garantizar que el enlace lleve siempre, sin excepción, al contenido exacto prometido.

**Hallazgo 6 — El destinatario no tiene contexto previo.** Quien recibe el enlace, a menudo, no conoce PokéApp. Por tanto, la previsualización y la pantalla de aterrizaje deben funcionar para alguien que llega "en frío", sin haber instalado nada ni haber visitado antes el producto.

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los usuarios entrevistados declaró compartir contenido digital (enlaces, imágenes) al menos varias veces por semana, principalmente por mensajería.
- Una proporción muy alta afirmó que "rara vez o nunca" pulsa un enlace que llega sin imagen ni descripción de fuente desconocida.
- Cuando se les mostró un enlace con previsualización rica frente a uno sin ella, una mayoría clara consideró el primero "más fiable" y "más apetecible de abrir".
- Entre quienes se imaginaron usando PokéApp, una proporción notable dijo que compartiría "su equipo" antes que un Pokémon suelto.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: compartir debe ser un gesto inmediato y sin fricción; lo que viaje por la conversación debe llevar una previsualización visualmente atractiva y reconocible; el enlace debe conducir siempre al contenido exacto prometido; y toda la experiencia debe contemplar que tanto el canal preferente es la mensajería como que el destinatario puede llegar sin conocer el producto. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

A diferencia de otras funcionalidades, Compartir tiene siempre dos protagonistas: quien comparte (el emisor) y quien recibe (el destinatario). Las personas reflejan ambos lados.

### 5.1 Persona primaria — "El orgulloso del equipo"

**Nombre:** Lucía, 24 años.
**Contexto:** jugadora con criterio. Ha dedicado tiempo a componer un equipo de seis Pokémon que considera equilibrado y con personalidad. Pertenece a un grupo de Telegram de aficionados donde se comparten construcciones.
**Necesidad respecto a compartir:** poder mostrar su equipo al grupo en un gesto, y que llegue presentado de forma que dé gusto verlo y provoque comentarios.
**Qué le haría compartir más:** que el resultado quede vistoso y que sus compañeros puedan abrir su equipo tal cual lo armó.
**Qué le frenaría:** que compartir sea engorroso o que el enlace llegue feo o roto.

### 5.2 Persona secundaria — "El que recomienda un hallazgo"

**Nombre:** Carlos, 31 años.
**Contexto:** nostálgico de la primera generación. Mientras explora, se reencuentra con un Pokémon que le trae recuerdos y quiere enseñárselo a un amigo de la infancia por WhatsApp.
**Necesidad respecto a compartir:** enviar ese Pokémon concreto en un mensaje, con una imagen que su amigo reconozca al instante.
**Qué le haría compartir más:** la inmediatez y que el amigo "lo pille" de un vistazo.
**Qué le frenaría:** tener que explicar por escrito qué es el enlace porque llega sin contexto visual.

### 5.3 Persona terciaria — "El destinatario en frío"

**Nombre:** Marc, 16 años.
**Contexto:** recibe en un chat un enlace de un amigo. No conoce PokéApp. Decide en un segundo, a partir de la previsualización, si pulsa o lo ignora.
**Necesidad respecto a compartir:** entender de un vistazo qué le están enviando y, si pulsa, encontrar exactamente eso.
**Qué le haría entrar:** una previsualización atractiva y reconocible.
**Qué le expulsaría:** un enlace sin imagen, o uno que al abrirlo no lleva a lo prometido sino a una pantalla genérica.

### 5.4 Matriz de prioridad

Para esta funcionalidad, los tres arquetipos importan, pero ante un conflicto de diseño la prioridad es: **orgulloso del equipo ≈ destinatario en frío > recomendador de hallazgo puntual**. La razón es doble: por un lado, el discovery señala la compartición de equipos como el principal motor emocional; por otro, el destinatario en frío es quien decide si el bucle de crecimiento se cierra o se rompe, y por tanto su experiencia es estratégicamente crítica, aunque él no sea todavía usuario del producto.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* he compuesto un equipo del que estoy orgulloso, *quiero* mostrárselo a mi círculo en un gesto, *para* compartir mi creación y recibir reacciones.
- **JTBD-2:** *Cuando* me reencuentro con un Pokémon que le encantará a alguien que conozco, *quiero* enviárselo directamente, *para* compartir ese momento sin tener que describirlo.
- **JTBD-3:** *Cuando* comparto algo de PokéApp, *quiero* que llegue presentado de forma atractiva, *para* que se entienda de un vistazo y dé ganas de abrirlo.
- **JTBD-4:** *Cuando* recibo un enlace de PokéApp, *quiero* entender qué es antes de pulsarlo, *para* decidir con confianza si lo abro.
- **JTBD-5:** *Cuando* pulso un enlace compartido, *quiero* aterrizar exactamente en el Pokémon o el equipo que me anunciaron, *para* no sentirme engañado ni perdido.
- **JTBD-6:** *Cuando* recibo el equipo de alguien, *quiero* verlo tal y como lo armó, *para* apreciarlo, comentarlo o tomarlo como inspiración.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Compartir un Pokémon desde el detalle.** Carlos está en la ficha de un Pokémon que le trae recuerdos. Quiere enviárselo a un amigo. Realiza la acción de compartir y, en un gesto, obtiene algo que puede pasar a su conversación de WhatsApp. *Resultado esperado:* el amigo recibe un mensaje con una previsualización reconocible y, al pulsar, ve exactamente ese Pokémon.

**Escenario B — Compartir el equipo completo.** Lucía ha terminado de armar su equipo de seis. Quiere enseñárselo a su grupo de Telegram. Comparte el equipo y obtiene un enlace que, al circular, muestra una previsualización del conjunto. *Resultado esperado:* sus compañeros reciben algo vistoso y, al abrirlo, ven el equipo tal y como ella lo compuso.

**Escenario C — El destinatario en frío decide si entra.** Marc recibe el enlace de Lucía en un grupo. No conoce PokéApp. Mira la previsualización durante un instante. *Resultado esperado:* la previsualización le resulta lo bastante atractiva y comprensible como para pulsar, y al hacerlo encuentra el equipo prometido, descubriendo el producto por primera vez.

**Escenario D — El enlace se comparte en cadena.** El equipo de Lucía gusta y alguien del grupo lo reenvía a otro chat. *Resultado esperado:* el enlace conserva su previsualización y su destino intactos al reenviarse, sin degradarse, de modo que el bucle puede continuar.

**Escenario E — El contenido compartido ya no está disponible tal cual.** Un destinatario abre, tiempo después, un enlace a un equipo. *Resultado esperado:* la experiencia debe resolver con elegancia los casos en que el contenido referido no pueda reconstruirse exactamente, sin dejar al destinatario ante una pantalla rota ni un mensaje desconcertante. (El tratamiento concreto de estos casos se deja como pregunta abierta.)

**Escenario F — Compartir como antesala de otra funcionalidad.** Un destinatario que llega a un equipo compartido quiere, a su vez, modificarlo, compararlo o quedárselo. *Resultado esperado:* desde el contenido recibido, el destinatario fluye con naturalidad hacia el resto del producto, convirtiéndose de invitado en usuario.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-15.1 — Compartir un Pokémon en un gesto

> **Como** usuario viendo la ficha de un Pokémon,
> **quiero** compartirlo con una sola acción,
> **para** enviárselo a alguien sin esfuerzo.

**Criterios (perspectiva de usuario):**
- Desde la ficha de detalle dispongo de una acción clara para compartir ese Pokémon.
- La acción me entrega algo que puedo llevar a mis conversaciones sin pasos adicionales.

### HU-15.2 — Compartir mi equipo

> **Como** usuario que ha armado un equipo,
> **quiero** compartir el equipo completo con una acción,
> **para** mostrar mi creación a otras personas.

**Criterios:**
- Dispongo de una acción clara para compartir el equipo que he compuesto.
- Lo que comparto representa al equipo completo, no a un Pokémon suelto.

### HU-15.3 — Que lo compartido llegue presentado de forma atractiva

> **Como** usuario que comparte,
> **quiero** que lo que llega a la conversación incluya una previsualización atractiva,
> **para** que se entienda de un vistazo y dé ganas de abrirlo.

**Criterios:**
- Lo compartido llega acompañado de una imagen reconocible y un texto descriptivo.
- La previsualización comunica de qué Pokémon o equipo se trata, sin necesidad de abrir el enlace.

### HU-15.4 — Entender un enlace recibido antes de abrirlo

> **Como** persona que recibe un enlace de PokéApp,
> **quiero** entender qué es a partir de la previsualización,
> **para** decidir con confianza si lo abro.

**Criterios:**
- Al recibir el enlace, percibo una imagen y un texto que me indican qué encontraré.
- No necesito que el remitente me explique por escrito qué es el enlace.

### HU-15.5 — Aterrizar en el contenido exacto prometido

> **Como** destinatario que pulsa un enlace,
> **quiero** llegar exactamente al Pokémon o al equipo anunciado,
> **para** no sentirme engañado ni desorientado.

**Criterios:**
- Al abrir un enlace de un Pokémon, aterrizo en ese Pokémon.
- Al abrir un enlace de un equipo, veo ese equipo tal como se compuso.
- En ningún caso aterrizo en una pantalla genérica sin relación con lo prometido.

### HU-15.6 — Recibir el equipo de otra persona y poder hacerlo mío

> **Como** destinatario de un equipo compartido,
> **quiero** ver el equipo y poder continuar con él dentro del producto,
> **para** apreciarlo, comentarlo o tomarlo como punto de partida.

**Criterios:**
- Puedo ver el equipo recibido en su conjunto.
- Desde ahí puedo avanzar hacia el resto de funcionalidades del producto de forma natural.

### HU-15.7 — Que el enlace sobreviva al reenvío

> **Como** usuario,
> **quiero** que el enlace conserve su previsualización y su destino al reenviarse,
> **para** que pueda seguir circulando sin romperse.

**Criterios:**
- Al reenviar el enlace, la previsualización se mantiene.
- El destino sigue siendo el contenido correcto tras sucesivos reenvíos.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Acción de compartir un Pokémon

- Desde la ficha de detalle de un Pokémon, el usuario debe disponer de una acción clara y reconocible para compartirlo.
- La acción debe entregar al usuario un medio para hacer llegar ese Pokémon a sus conversaciones habituales, en un gesto.
- El contenido compartido debe referirse de forma inequívoca a ese Pokémon concreto.

### 9.2 Acción de compartir un equipo

- Desde el lugar donde el usuario compone o consulta su equipo, debe disponer de una acción clara para compartir el equipo completo.
- Lo compartido debe representar al equipo en su conjunto y permitir su reconstrucción al abrirse.
- La compartición del equipo no debe exigir registro, login ni pasos de configuración.

### 9.3 Previsualización al compartir

- Lo que viaje por la conversación debe llegar acompañado de una previsualización visual: una imagen reconocible y un texto descriptivo.
- La previsualización debe comunicar de qué Pokémon o equipo se trata sin necesidad de abrir el enlace.
- La previsualización debe ser coherente con la identidad visual del producto y fiel a la franquicia.

### 9.4 Aterrizaje fiel

- Al abrir un enlace compartido, el destinatario debe aterrizar exactamente en el contenido prometido (el Pokémon o el equipo correspondiente).
- En ningún caso un enlace válido debe conducir a una pantalla genérica sin relación con lo anunciado.

### 9.5 Funcionamiento para destinatarios en frío

- La experiencia debe contemplar que el destinatario puede no conocer PokéApp ni haberla usado antes.
- Tanto la previsualización como la pantalla de aterrizaje deben resultar comprensibles para alguien que llega sin contexto.

### 9.6 Robustez del enlace

- El enlace debe conservar su previsualización y su destino al reenviarse entre conversaciones.
- La experiencia debe resolver con elegancia los casos en que el contenido referido no pueda reconstruirse, sin dejar al destinatario ante una pantalla rota ni un mensaje desconcertante.

### 9.7 Cobertura de canales

- La previsualización debe mostrarse de forma adecuada en los principales canales de mensajería y redes utilizados por el público objetivo (con prioridad para la mensajería, según el discovery).
- La experiencia de compartir debe ser de primera categoría tanto en móvil como en escritorio.

### 9.8 Continuidad hacia el resto del producto

- Desde el contenido recibido, el destinatario debe poder fluir hacia el resto de funcionalidades del producto de forma natural.
- La compartición debe favorecer la conversión del destinatario en usuario, no encerrarlo en una pantalla aislada.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Inmediatez:** compartir debe sentirse como un único gesto, sin pasos intermedios ni esperas perceptibles.
- **Atractivo:** la previsualización debe dar gusto verla y provocar el impulso de abrir el enlace.
- **Fidelidad:** la promesa de la previsualización y el contenido al aterrizar deben coincidir por completo; no debe haber sorpresas.
- **Coherencia visual:** todo lo compartido debe ser consistente, cuidado y fiel a la identidad de la franquicia.
- **Universalidad de canal:** la experiencia debe ser sólida en los distintos canales donde la gente comparte, sin que ninguno se perciba como "el pariente pobre".
- **Adaptación al dispositivo:** compartir y aterrizar deben funcionar igual de bien en móvil y en escritorio.
- **Accesibilidad:** la acción de compartir y el contenido de aterrizaje deben ser utilizables por el mayor número de personas posible. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** Compartir un Pokémon o un equipo no debe requerir registro, inicio de sesión ni recogida de datos personales del usuario.
- **RN-2:** Todo enlace compartido válido debe conducir exactamente al contenido prometido; nunca a una pantalla genérica sin relación.
- **RN-3:** Toda previsualización debe incluir, como mínimo, una imagen reconocible y un texto descriptivo coherentes con el contenido referido.
- **RN-4:** La identidad visual de lo compartido debe ser fiel a la franquicia y consistente con el resto del producto.
- **RN-5:** Ningún mensaje dirigido al destinatario (incluidos los casos de contenido no reconstruible) debe ser de naturaleza técnica ni desconcertante.
- **RN-6:** El alcance del contenido compartible se circunscribe a los Pokémon de la primera generación (Kanto) y a los equipos compuestos con ellos, en coherencia con el alcance de la versión inicial del producto.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] Desde la ficha de detalle, el usuario puede compartir ese Pokémon con una acción clara.
- [ ] Desde su equipo, el usuario puede compartir el equipo completo con una acción clara.
- [ ] Lo compartido llega a la conversación con una previsualización que incluye imagen reconocible y texto descriptivo.
- [ ] Al abrir un enlace de Pokémon, el destinatario aterriza en ese Pokémon.
- [ ] Al abrir un enlace de equipo, el destinatario ve el equipo tal como se compuso.
- [ ] Ningún enlace válido conduce a una pantalla genérica sin relación con lo prometido.
- [ ] El enlace conserva previsualización y destino al reenviarse.
- [ ] Los casos en que el contenido no pueda reconstruirse se resuelven con un mensaje amable y no técnico.

### 12.2 De experiencia

- [ ] Compartir se percibe como un único gesto inmediato.
- [ ] La previsualización resulta atractiva y comprensible, incluso para quien no conoce el producto.
- [ ] La previsualización se muestra correctamente en los principales canales de mensajería y redes del público objetivo.
- [ ] La experiencia es satisfactoria tanto en móvil como en escritorio.

### 12.3 De negocio

- [ ] Compartir genera tráfico de nuevos visitantes hacia el producto (medible por aperturas de enlace).
- [ ] La previsualización mejora de forma observable la probabilidad de apertura frente a un enlace sin previsualización.
- [ ] El destinatario que aterriza puede continuar hacia el resto del producto, favoreciendo su conversión en usuario.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Aperturas de enlaces compartidos:** número de veces que un destinatario abre un enlace recibido. *Indicador madre de la funcionalidad.*
- **Tasa de compartición:** proporción de usuarios activos que comparten algo, distinguiendo Pokémon de equipo. *Indica cuán natural y apetecible resulta la acción.*
- **Conversión del enlace recibido:** proporción de previsualizaciones mostradas que terminan en una apertura. *Mide la eficacia de la previsualización.*
- **Conversión del destinatario:** proporción de destinatarios en frío que, tras aterrizar, continúan hacia el resto del producto. *Mide si el bucle de crecimiento se cierra.*
- **Reparto por tipo de contenido:** cuánto se comparten Pokémon individuales frente a equipos. *Valida la hipótesis de discovery sobre el peso emocional del equipo.*
- **Reparto por canal:** desde y hacia qué canales circulan los enlaces. *Valida la hipótesis de predominio de la mensajería.*
- **Frecuencia de casos de contenido no reconstruible:** indicador de fricción y de posible pérdida de confianza.

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

Compartir es una funcionalidad que se apoya en el contenido generado por otras y, a su vez, alimenta de tráfico al producto. Estas relaciones deben tenerse en cuenta para no diseñar la compartición de forma que dificulte su evolución.

- **F-02 (Detalle):** la ficha de detalle es el origen de la compartición de un Pokómon y, a la vez, el destino de aterrizaje del destinatario. La acción de compartir debe convivir con el resto de la ficha sin recargarla.
- **F-09 (Constructor de equipo):** es el origen de la compartición de equipos, la modalidad con mayor carga emocional. El equipo compartido debe poder reconstruirse fielmente al aterrizar, y el destinatario debería poder continuar trabajando sobre él.
- **F-05 (Favoritos):** existe una afinidad natural entre el equipo de favoritos y el equipo compartible; conviene cuidar que ambas nociones no confundan al usuario.
- **F-01 (Listado principal):** un destinatario en frío que aterriza puede querer explorar más; el listado es su puerta natural hacia el resto del producto.
- **F-10 (Modo oscuro):** la previsualización y la pantalla de aterrizaje deben verse cuidadas con independencia del tema.
- **F-14 (Animaciones):** la pantalla de aterrizaje es una primera impresión para usuarios nuevos; el cuidado visual contribuye a la conversión.
- **F-16 (Internacionalización):** lo que se comparte y la pantalla de aterrizaje deberían respetar, en la medida de lo posible, el idioma adecuado para el destinatario.

> **Nota:** estas dependencias describen *qué* debe poder convivir con la compartición, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| Los enlaces llegan sin previsualización | Se desperdicia el bucle viral: casi nadie pulsa | Tratar la previsualización rica como requisito de negocio de primer nivel, no como adorno |
| El enlace no lleva al contenido prometido | Pérdida de confianza del destinatario y del remitente | Exigir fidelidad de aterrizaje como criterio de aceptación innegociable |
| La acción de compartir tiene fricción | La intención momentánea de compartir se evapora | Diseñar compartir como un gesto único, sin pasos ni registros |
| La previsualización se ve mal en algún canal | Mala primera impresión en el canal preferente del público | Validar el comportamiento en los principales canales antes de cerrar la funcionalidad |
| Un equipo compartido no puede reconstruirse | El destinatario aterriza en algo roto o vacío | Resolver el caso con un mensaje amable y una vía de continuidad hacia el producto |
| Sobrecargar la previsualización con información | Ruido visual, se pierde el reconocimiento de un vistazo | Mantener el foco en lo esencial: imagen reconocible y texto claro |
| Tratar compartir como funcionalidad menor por no ser imprescindible | Se renuncia a la palanca de crecimiento más barata | Reconocer su valor estratégico de crecimiento en la priorización |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Qué información concreta debe contener la previsualización de un Pokémon y la de un equipo para maximizar el atractivo sin recargarla?
2. ¿Cómo debe presentarse la previsualización de un equipo de seis Pokémon para que resulte reconocible y vistosa de un vistazo?
3. ¿Qué debe ocurrir cuando un enlace a un equipo se abre y el equipo no puede reconstruirse fielmente? ¿Qué mensaje y qué vía de continuidad resultan más tranquilizadores?
4. ¿Conviene que el destinatario de un equipo pueda quedárselo o modificarlo, y cómo encaja eso con la noción de equipo propio?
5. ¿En qué canales debemos garantizar una previsualización impecable y en cuáles basta con un comportamiento aceptable? (Conviene priorizar según los datos de uso reales.)
6. ¿Qué texto descriptivo acompaña mejor a lo compartido para invitar a pulsar sin sonar promocional? (Conviene validarlo con usuarios reales.)
7. ¿Debe la acción de compartir ofrecer al usuario alguna confirmación visual de que se ha realizado, y de qué forma?

---

## 17. Glosario

- **Compartir:** acción mediante la cual un usuario hace llegar a otras personas un Pokémon o un equipo de PokéApp.
- **Emisor:** usuario que comparte un contenido.
- **Destinatario:** persona que recibe un enlace compartido; puede no conocer el producto.
- **Destinatario en frío:** destinatario que llega sin haber usado antes PokéApp y que decide en segundos si pulsa el enlace.
- **Previsualización:** anticipo visual (imagen y texto) que acompaña al enlace cuando este aparece en una conversación o red, y que comunica de qué se trata antes de abrirlo.
- **Aterrizaje:** pantalla a la que llega el destinatario al abrir el enlace.
- **Bucle viral:** mecanismo por el que el uso del producto genera contenido compartible que atrae a nuevos usuarios, que a su vez comparten.
- **Coeficiente de viralidad:** medida del número de nuevos usuarios que, en promedio, genera cada usuario existente a través de compartir.
- **Adquisición orgánica:** llegada de nuevos visitantes sin coste de adquisición de pago, en este caso a través de la compartición entre personas.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.

---

*Documento de especificación de producto F-15 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-16 — Internacionalización (i18n)

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

La internacionalización de PokéApp es la funcionalidad que decide si el producto habla el idioma de su usuario o si le obliga a esforzarse para entenderlo. En un producto cuya propuesta de valor es la exploración placentera y sin fricción de un universo entrañable, el idioma no es un detalle cosmético: es el medio mismo a través del cual el usuario se reencuentra con los nombres, las descripciones y las criaturas que recuerda. Para una parte muy significativa del público objetivo, el vínculo emocional con la franquicia está literalmente anclado a un idioma concreto —el nombre "Bulbasaur" frente a la nostalgia de "flavor text" leído de niño en español— y servir ese contenido en el idioma equivocado equivale a romper, de forma sutil pero persistente, la magia del reencuentro.

Esta funcionalidad persigue que PokéApp se sienta, para cada usuario, como una aplicación pensada *para él*, en *su* idioma, sin tener que pedirlo dos veces ni tener que reconfigurarlo en cada visita. Los dos idiomas base de esta primera versión son **español e inglés**, elegidos por ser los que cubren a la inmensa mayoría del público inicial y por ser, además, los dos idiomas en los que la fuente externa de datos ofrece traducciones de mayor calidad y cobertura. El alcance incluye tanto los **textos de la propia interfaz** (botones, etiquetas, mensajes, navegación) como los **contenidos provenientes de la fuente de datos** que tienen traducción disponible, señaladamente los **nombres de los Pokémon** y sus **descripciones** (el llamado *flavor text*).

Desde una perspectiva de producto, la internacionalización cumple tres funciones simultáneas. En primer lugar, **amplía el mercado direccionable**: abre la puerta a usuarios que no se sienten cómodos navegando en inglés y, recíprocamente, a usuarios internacionales que esperan el producto en inglés. En segundo lugar, **eleva la calidad percibida**: una aplicación que respeta el idioma del usuario transmite cuidado, profesionalidad y respeto. En tercer lugar, **refuerza el vínculo emocional**: leer los nombres y las descripciones en el idioma de la infancia profundiza la conexión nostálgica que es el corazón del producto.

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: el *cómo* —la estrategia de traducción, el almacenamiento de la preferencia, el tratamiento de los contenidos sin traducción— queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 Por qué el idioma no es un adorno

Existe una tentación, frecuente en productos jóvenes, de tratar la internacionalización como una capa de barniz que se aplica al final: traducir cuatro botones y dar por hecho que el trabajo está hecho. Esa visión es peligrosa porque ignora que, en un producto de consumo de contenido como PokéApp, el idioma atraviesa toda la experiencia. No basta con traducir la interfaz si los nombres de los Pokémon y sus descripciones —el contenido que el usuario realmente viene a leer— siguen apareciendo en un idioma ajeno. Una aplicación con los menús en español pero con todas las criaturas y sus historias en inglés produce una sensación de obra a medias que erosiona la confianza más que la ausencia total de traducción.

Por eso, en PokéApp la internacionalización se entiende como una propiedad transversal del producto: cualquier texto que el usuario lea debe poder presentarse en su idioma, ya provenga de la propia aplicación o de la fuente externa de datos, siempre que exista traducción disponible. Donde no la haya, el comportamiento debe ser elegante y predecible, nunca confuso.

### 2.2 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional. En ese marco, la internacionalización no es una funcionalidad de primer despliegue imprescindible para que el producto "se sostenga", pero sí es una palanca de crecimiento temprana de altísimo retorno. Una vez que las funcionalidades nucleares (listado, detalle, búsqueda) están en pie, habilitar dos idiomas multiplica el público al que el producto resulta plenamente cómodo sin necesidad de crear contenido nuevo: el contenido traducido ya existe en la fuente de datos y solo hay que servirlo correctamente. Es, por tanto, una de las inversiones con mayor relación entre alcance de mercado y esfuerzo de todo el backlog posterior al núcleo.

### 2.3 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. ha identificado la internacionalización como una funcionalidad con influencia directa sobre varias métricas clave:

- **Tasa de rebote de usuarios no anglófonos:** un usuario que llega y encuentra todo en un idioma que no domina abandona con mucha mayor probabilidad. Servir su idioma desde el primer instante reduce ese rebote.
- **Profundidad y duración de sesión:** leer descripciones comprensibles invita a detenerse, a leer y a explorar más fichas. El contenido en el idioma propio se consume; el contenido en idioma ajeno se sobrevuela.
- **Retención y recurrencia:** un producto que recuerda y respeta el idioma del usuario genera comodidad, y la comodidad genera regreso.
- **Percepción de calidad y recomendación:** la fidelidad lingüística es uno de los factores que el usuario menciona espontáneamente cuando describe si un producto está "bien hecho". Impacta de forma indirecta en la propensión a recomendar.
- **Alcance de mercado:** habilita segmentos enteros de usuarios que, de otro modo, quedarían fuera del público cómodo del producto.

### 2.4 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales". La internacionalización refuerza directamente el verbo *explorar*: explorar de verdad exige comprender lo que se lee. Un usuario que no entiende las descripciones no está explorando, está hojeando imágenes. Servir nombres y descripciones en el idioma del usuario convierte el hojeo en exploración real y, con ello, hace que el producto cumpla mejor su primera promesa para una porción mucho mayor de su público.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Una internacionalización parcial —interfaz traducida pero contenido no— comunica descuido y deja al usuario con la sensación incómoda de un producto incompleto. Una internacionalización que olvide la preferencia del usuario entre visitas le obliga a reconfigurar el idioma una y otra vez, una fricción pequeña pero acumulativa y profundamente irritante. Una internacionalización que se rompa cuando un contenido carece de traducción (mostrando un hueco vacío, un texto críptico o una mezcla incoherente de idiomas) genera desconfianza justo en el contenido que el usuario viene a consumir. En todos los casos, el daño excede a la propia funcionalidad: contamina la percepción de cuidado de todo el producto.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles, expresados deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario de PokéApp pueda usar el producto íntegramente en su idioma —tanto la interfaz como los contenidos con traducción disponible— de forma natural, sin tener que solicitarlo en cada visita y sin encontrar incoherencias lingüísticas que rompan la experiencia.

### 3.2 Objetivos secundarios

- **OR-1 — Comprensión:** el usuario entiende todo lo que lee, especialmente los nombres y las descripciones de los Pokémon.
- **OR-2 — Continuidad:** la preferencia de idioma del usuario se respeta y se conserva entre visitas, sin obligarle a reconfigurarla.
- **OR-3 — Coherencia:** en un momento dado, la experiencia se presenta en un único idioma de forma consistente, sin mezclas confusas.
- **OR-4 — Elegancia ante la ausencia:** cuando un contenido no tiene traducción al idioma elegido, el comportamiento es predecible y digno, nunca un hueco ni un error.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** PokéApp habla el idioma de cada usuario, de principio a fin y sin fricción.
>
> - **KR-1:** Que una mayoría amplia de los usuarios cuyo idioma preferente es el español consuma la experiencia en español sin tener que cambiar nada manualmente.
> - **KR-2:** Que el cambio de idioma se complete de forma inmediata y aplique a toda la experiencia visible, sin dejar restos del idioma anterior.
> - **KR-3:** Que la preferencia de idioma se conserve entre visitas en una proporción muy alta de los casos.
> - **KR-4:** Que la presencia de contenidos sin traducción no genere reportes de "texto roto" ni confusión observable en las sesiones.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas y sesiones de observación con una muestra representativa de potenciales usuarios, prestando atención específica a sus expectativas y sensibilidades lingüísticas. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — El idioma del contenido pesa más que el de la interfaz.** Cuando se enfrentaron a un prototipo con la interfaz en español pero los nombres y descripciones de los Pokémon en inglés, los usuarios reaccionaron con incomodidad e incluso con cierta sensación de "engaño". Para ellos, lo importante no eran los botones, sino las criaturas y sus historias. La necesidad de negocio es clara: el contenido —nombres y descripciones— debe traducirse con al menos la misma prioridad que la interfaz, no después.

**Hallazgo 2 — La nostalgia está anclada a un idioma concreto.** Varios usuarios hispanohablantes manifestaron un fuerte apego a las descripciones que leyeron de niños en español, mientras que otros, especialmente quienes crecieron consumiendo contenido en inglés, prefieren los nombres y textos originales en ese idioma. No existe un idioma "correcto" universal: existe el idioma de *cada* usuario. De aquí nace la necesidad de respetar la preferencia individual y de conservarla.

**Hallazgo 3 — Reconfigurar el idioma en cada visita es profundamente irritante.** Los usuarios toleran elegir su idioma una vez, pero reaccionan con frustración desproporcionada cuando un producto "se olvida" de su elección y vuelve al idioma por defecto en la siguiente visita. La necesidad de negocio es que la preferencia persista y que, idealmente, el primer idioma propuesto coincida ya con el del usuario sin que tenga que intervenir.

**Hallazgo 4 — Las mezclas de idioma se perciben como errores.** Cuando en una misma pantalla convivían textos en español y en inglés (por ejemplo, una descripción sin traducir junto a etiquetas traducidas), los usuarios lo interpretaron espontáneamente como un fallo del producto, no como una limitación de la fuente de datos. La necesidad es minimizar las mezclas y, cuando sean inevitables por falta de traducción, gestionarlas de forma que no parezcan un error.

**Hallazgo 5 — El selector de idioma debe ser fácil de encontrar pero no protagonista.** Los usuarios esperan poder cambiar de idioma con facilidad, en un lugar previsible (la navegación), pero no quieren que el selector compita por la atención con el contenido. Es una herramienta de fondo, no un elemento central. La necesidad es ubicar el cambio de idioma de forma accesible y reconocible, sin invadir la experiencia principal.

**Hallazgo 6 — La expectativa es "que me detecte".** Una proporción notable de usuarios espera, sin saber expresarlo en términos técnicos, que el producto "ya sepa" su idioma desde el primer momento, en línea con cómo se comportan otras aplicaciones que usan a diario. La necesidad es que la primera experiencia llegue, en la medida de lo razonable, ya en el idioma esperado por el usuario.

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los usuarios entrevistados declaró el español como idioma preferente para consumir contenido, aunque una parte relevante afirmó sentirse igualmente cómoda en inglés.
- Una proporción muy alta consideró "importante" o "muy importante" que las descripciones de los Pokémon estuvieran disponibles en su idioma, por encima incluso de la traducción de los menús.
- Una mayoría declaró que le molestaría "bastante" o "mucho" tener que volver a seleccionar el idioma cada vez que entra a una aplicación.
- Una proporción significativa reconoció no haber cambiado nunca, de forma consciente, el idioma de una aplicación que ya venía en un idioma que entendían, lo que refuerza la importancia de acertar con el idioma inicial.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: PokéApp debe ofrecer la experiencia completa —interfaz y contenidos con traducción disponible— en español e inglés; debe proponer desde el inicio el idioma más probable para el usuario; debe permitir cambiarlo de forma fácil y previsible; debe conservar la elección entre visitas; debe presentar la experiencia de forma coherente en un único idioma; y debe gestionar con elegancia los casos en que un contenido no tenga traducción. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "La hispanohablante nostálgica"

**Nombre:** Marta, 29 años.
**Contexto:** creció jugando y leyendo sobre Pokémon en español. Domina poco inglés y prefiere consumir cualquier contenido en su idioma. Entra a PokéApp desde el móvil.
**Necesidad respecto a la internacionalización:** que todo —nombres, descripciones, menús— esté en español desde el primer momento, sin tener que buscar dónde se cambia el idioma.
**Qué le haría volver:** sentir que la aplicación está hecha pensando en ella, en su idioma.
**Qué le expulsaría:** descripciones en inglés que no entiende, o tener que reconfigurar el idioma cada vez que entra.

### 5.2 Persona secundaria — "El purista anglófono"

**Nombre:** James, 27 años.
**Contexto:** fan internacional de la franquicia, acostumbrado a los nombres y textos originales en inglés. Considera que los nombres en inglés son "los de verdad".
**Necesidad respecto a la internacionalización:** poder fijar el inglés como idioma y que se respete, incluyendo los nombres de los Pokémon en su forma original.
**Qué le haría volver:** una experiencia íntegra y coherente en inglés.
**Qué le expulsaría:** que el producto le imponga otro idioma o mezcle ambos.

### 5.3 Persona terciaria — "El bilingüe pragmático"

**Nombre:** Nadia, 22 años.
**Contexto:** se maneja con soltura en español e inglés y alterna según el contexto. A veces quiere leer la descripción en español, a veces comparar con el nombre original en inglés.
**Necesidad respecto a la internacionalización:** poder cambiar de idioma con facilidad y de forma inmediata, sin perder el contexto en el que estaba.
**Qué le haría volver:** la flexibilidad y la rapidez del cambio de idioma.
**Qué le expulsaría:** un cambio de idioma lento, que la devuelva al inicio o que aplique solo a medias.

### 5.4 Persona de soporte — "El usuario de contenido sin traducir"

**Nombre:** cualquiera de los anteriores, en el momento concreto en que consulta un contenido que la fuente de datos no ofrece en su idioma.
**Contexto:** ha elegido un idioma, pero un dato puntual (por ejemplo, una descripción concreta) no está disponible en él.
**Necesidad respecto a la internacionalización:** que ese vacío se resuelva de forma digna y comprensible, sin huecos, sin errores y sin sensación de producto roto.
**Qué le haría volver:** que incluso en el caso imperfecto la experiencia se sienta cuidada.
**Qué le expulsaría:** un espacio en blanco, un texto técnico o una incoherencia inexplicada.

### 5.5 Matriz de prioridad

Para esta funcionalidad, las personas se atienden simultáneamente, pero ante un conflicto de diseño la prioridad es: **hispanohablante nostálgica ≈ purista anglófono > bilingüe pragmático**. La razón es que la mayoría del público inicial pertenece a uno de los dos grupos monolingües en su preferencia, y la calidad de su experiencia depende de acertar y respetar su idioma; las necesidades de flexibilidad del bilingüe se cubren bien si el cambio de idioma es sencillo, pero no deben condicionar las decisiones por encima de la solidez de la experiencia monolingüe.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* abro PokéApp por primera vez, *quiero* encontrarla ya en mi idioma, *para* sentirme cómodo de inmediato sin tener que configurar nada.
- **JTBD-2:** *Cuando* leo la ficha de un Pokémon, *quiero* entender su nombre y su descripción en mi idioma, *para* disfrutar y comprender el contenido, no solo verlo.
- **JTBD-3:** *Cuando* mi idioma preferente no es el que la aplicación propone, *quiero* poder cambiarlo con facilidad, *para* adaptar el producto a mí en pocos segundos.
- **JTBD-4:** *Cuando* vuelvo a la aplicación otro día, *quiero* que recuerde el idioma que elegí, *para* no tener que volver a configurarlo cada vez.
- **JTBD-5:** *Cuando* un contenido concreto no está disponible en mi idioma, *quiero* que la aplicación lo resuelva con elegancia, *para* no toparme con huecos ni con la sensación de que algo está roto.
- **JTBD-6:** *Cuando* cambio de idioma, *quiero* que el cambio sea inmediato y completo, *para* seguir donde estaba sin desorientarme.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Primer acceso de una usuaria hispanohablante.** Marta abre PokéApp por primera vez. La aplicación se le presenta en español: los menús, los nombres de los Pokémon y las descripciones que consulta. Marta no necesita buscar ningún ajuste; el producto ya habla su idioma. *Resultado esperado:* Marta se siente cómoda desde el primer segundo y explora con naturalidad.

**Escenario B — Usuario anglófono que ajusta su idioma.** James entra y la aplicación le aparece, por la razón que sea, en español. Localiza con facilidad el selector de idioma en la navegación, elige inglés y, de forma inmediata, toda la experiencia visible pasa a inglés: interfaz, nombres y descripciones. *Resultado esperado:* James fija su idioma una sola vez y la experiencia queda íntegramente en inglés.

**Escenario C — Regreso de un usuario recurrente.** Nadia eligió español en su última visita. Al volver días después, la aplicación la recibe directamente en español, sin haberle pedido nada. *Resultado esperado:* la preferencia se ha conservado; Nadia percibe continuidad y cuidado.

**Escenario D — Cambio de idioma en pleno recorrido.** Nadia está leyendo la ficha de un Pokémon en español y siente curiosidad por el nombre original en inglés. Cambia el idioma y la ficha que está viendo se actualiza al nuevo idioma sin devolverla al inicio ni hacerle perder el contexto. *Resultado esperado:* el cambio es inmediato, completo y respeta dónde estaba la usuaria.

**Escenario E — Contenido sin traducción disponible.** Marta consulta un Pokémon cuya descripción no está disponible en español en la fuente de datos. La aplicación resuelve la situación de forma digna y predecible, sin dejar un hueco vacío ni mostrar un texto incomprensible, de modo que Marta no perciba un fallo. *Resultado esperado:* la ausencia de traducción se gestiona con elegancia y la confianza se preserva.

**Escenario F — Coherencia en toda la travesía.** Un usuario navega del listado al detalle, de ahí a la búsqueda y al comparador, todo ello con un idioma fijado. En ningún momento aparece un texto suelto en el otro idioma que rompa la coherencia. *Resultado esperado:* la experiencia se percibe uniforme y cuidada en todo el recorrido.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-16.1 — Encontrar la aplicación en mi idioma desde el principio

> **Como** usuario que accede por primera vez,
> **quiero** que PokéApp se me presente ya en mi idioma,
> **para** sentirme cómodo de inmediato sin tener que configurar nada.

**Criterios (perspectiva de usuario):**
- En el primer acceso, la aplicación propone un idioma razonable acorde a mi contexto.
- No necesito realizar ninguna acción para empezar a usar el producto en un idioma que entiendo.

### HU-16.2 — Leer nombres y descripciones en mi idioma

> **Como** usuario explorando Pokémon,
> **quiero** ver los nombres y leer las descripciones en el idioma seleccionado,
> **para** comprender y disfrutar del contenido, no solo mirarlo.

**Criterios:**
- Los nombres de los Pokémon se muestran en el idioma seleccionado cuando existe traducción.
- Las descripciones (flavor text) se muestran en el idioma seleccionado cuando existe traducción.
- El idioma del contenido coincide con el idioma del resto de la experiencia.

### HU-16.3 — Cambiar de idioma con facilidad

> **Como** usuario,
> **quiero** localizar y usar un selector de idioma en la navegación,
> **para** cambiar el idioma del producto en pocos segundos.

**Criterios:**
- El selector de idioma es fácil de encontrar y está en un lugar previsible de la navegación.
- Puedo elegir entre los idiomas disponibles de forma clara.
- El idioma actualmente activo es reconocible.

### HU-16.4 — Que el cambio de idioma sea inmediato y completo

> **Como** usuario que cambia de idioma,
> **quiero** que toda la experiencia visible se actualice de inmediato,
> **para** seguir usando el producto sin esperas ni restos del idioma anterior.

**Criterios:**
- Al cambiar de idioma, la interfaz y los contenidos visibles pasan al nuevo idioma.
- No quedan textos residuales en el idioma anterior en la pantalla en la que estoy.
- El cambio no me devuelve al inicio ni me hace perder el contexto en el que estaba.

### HU-16.5 — Que se recuerde mi idioma entre visitas

> **Como** usuario recurrente,
> **quiero** que la aplicación recuerde el idioma que elegí,
> **para** no tener que volver a configurarlo cada vez que entro.

**Criterios:**
- En visitas posteriores, la aplicación me recibe en el idioma que elegí.
- No tengo que reconfigurar el idioma salvo que yo decida cambiarlo.

### HU-16.6 — Recibir un trato elegante cuando falta traducción

> **Como** usuario que consulta un contenido sin traducción a mi idioma,
> **quiero** que la aplicación lo gestione de forma digna y predecible,
> **para** no encontrarme con huecos, errores ni mezclas confusas.

**Criterios:**
- Si una descripción o un nombre no tienen traducción al idioma elegido, no aparece un hueco vacío ni un texto técnico.
- El comportamiento ante la ausencia de traducción es consistente en todo el producto.
- La situación no se percibe como un fallo de la aplicación.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Idiomas soportados

- El producto debe ofrecer, como mínimo, **español e inglés** como idiomas base de esta versión.
- La arquitectura conceptual del producto debe contemplar que en el futuro puedan añadirse más idiomas sin rehacer la experiencia, aunque la incorporación de idiomas adicionales queda fuera del alcance de esta versión.

### 9.2 Alcance de la traducción

- Deben presentarse en el idioma seleccionado **los textos de la propia interfaz** (navegación, botones, etiquetas, mensajes, estados vacíos y de error).
- Deben presentarse en el idioma seleccionado **los nombres de los Pokémon** cuando exista traducción disponible en la fuente de datos.
- Deben presentarse en el idioma seleccionado **las descripciones (flavor text)** de los Pokémon cuando exista traducción disponible en la fuente de datos.
- El idioma del contenido y el idioma de la interfaz deben coincidir en todo momento, ofreciendo una experiencia coherente.

### 9.3 Selección de idioma

- Debe existir un **selector de idioma** ubicado en la navegación, fácil de encontrar y reconocer.
- El usuario debe poder identificar de un vistazo qué idioma está activo.
- El cambio de idioma debe estar disponible desde cualquier punto de la experiencia, no solo en una pantalla concreta.

### 9.4 Idioma inicial

- En el primer acceso, la aplicación debe proponer un idioma razonable y acorde al contexto del usuario, de modo que la mayoría de los usuarios encuentren el producto ya en un idioma que comprenden sin intervenir.
- El usuario siempre debe poder modificar esa propuesta inicial.

### 9.5 Aplicación inmediata y completa del cambio

- Al cambiar de idioma, toda la experiencia visible debe actualizarse de forma inmediata.
- No deben quedar textos residuales en el idioma anterior en la pantalla activa.
- El cambio no debe hacer perder al usuario el contexto en el que se encontraba (por ejemplo, no debe devolverle a una pantalla de inicio).

### 9.6 Persistencia de la preferencia

- La preferencia de idioma del usuario debe conservarse entre visitas, de modo que no tenga que reconfigurarla cada vez.
- El usuario debe poder cambiar su preferencia en cualquier momento, y el cambio debe respetarse en visitas posteriores.

### 9.7 Coherencia lingüística

- En un momento dado, la experiencia debe presentarse en un único idioma de forma consistente.
- Deben evitarse las mezclas de idiomas en una misma pantalla siempre que sea posible.

### 9.8 Gestión de la ausencia de traducción

- Cuando un contenido (un nombre o una descripción) no tenga traducción disponible en el idioma seleccionado, el comportamiento debe ser **digno, predecible y consistente** en todo el producto.
- En ningún caso la ausencia de traducción debe producir un hueco vacío, un texto técnico, un error visible o una sensación de producto roto.
- El criterio concreto para resolver estos casos (qué mostrar y cómo señalarlo, si procede) se deja al equipo, pero el resultado observable debe preservar la confianza del usuario.

### 9.9 Convivencia con el resto del producto

- La internacionalización debe aplicarse de forma transversal a todas las funcionalidades que muestren texto al usuario, presentes y futuras.
- La incorporación de la internacionalización no debe degradar la rapidez percibida ni la fluidez de la experiencia.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Naturalidad:** el usuario debe sentir que el producto "habla su idioma" sin esfuerzo, no que ha sido traducido a posteriori de forma forzada. Las traducciones de interfaz deben sonar naturales y propias del registro de la franquicia.
- **Inmediatez:** el cambio de idioma debe sentirse instantáneo, sin esperas perceptibles ni parpadeos que sugieran que algo se está rehaciendo.
- **Coherencia:** la experiencia debe percibirse uniforme en un único idioma, sin islas de texto en el otro idioma que delaten un trabajo incompleto.
- **Discreción del selector:** el cambio de idioma debe estar accesible pero no competir con el contenido; es una herramienta de fondo.
- **Continuidad:** la preferencia debe conservarse de forma fiable, transmitiendo que el producto recuerda al usuario y lo respeta.
- **Dignidad ante la carencia:** incluso cuando falte una traducción, la experiencia debe seguir sintiéndose cuidada y profesional.
- **Adaptación al dispositivo:** el selector de idioma y toda la experiencia traducida deben funcionar igual de bien en móvil y en escritorio. (Ver requisitos no funcionales del documento maestro.)
- **Accesibilidad:** la selección de idioma y los contenidos traducidos deben ser utilizables con apoyos de accesibilidad y navegación por teclado. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** El producto debe ofrecer, como mínimo, español e inglés en esta versión.
- **RN-2:** El idioma de la interfaz y el idioma del contenido (nombres y descripciones) deben coincidir en todo momento.
- **RN-3:** Los nombres y las descripciones de los Pokémon deben mostrarse en el idioma seleccionado siempre que exista traducción disponible en la fuente de datos.
- **RN-4:** La preferencia de idioma del usuario debe conservarse entre visitas, sin requerir reconfiguración.
- **RN-5:** El cambio de idioma debe aplicarse a toda la experiencia visible de forma inmediata y completa, sin hacer perder el contexto al usuario.
- **RN-6:** La ausencia de traducción de un contenido nunca debe presentarse como un error, un hueco vacío o un texto técnico; debe resolverse de forma digna y consistente.
- **RN-7:** Ningún mensaje dirigido al usuario debe ser de naturaleza técnica ni atribuirle a él la responsabilidad de una carencia de traducción.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] El producto puede usarse íntegramente en español y en inglés.
- [ ] La interfaz se muestra en el idioma seleccionado en todas las pantallas que muestran texto.
- [ ] Los nombres de los Pokémon se muestran en el idioma seleccionado cuando hay traducción disponible.
- [ ] Las descripciones (flavor text) se muestran en el idioma seleccionado cuando hay traducción disponible.
- [ ] Existe un selector de idioma fácil de encontrar en la navegación, y el idioma activo es reconocible.
- [ ] En el primer acceso, la aplicación propone un idioma razonable acorde al contexto del usuario.
- [ ] Al cambiar de idioma, toda la experiencia visible se actualiza de inmediato, sin restos del idioma anterior y sin perder el contexto.
- [ ] La preferencia de idioma se conserva entre visitas.

### 12.2 De experiencia

- [ ] La experiencia se percibe coherente en un único idioma, sin mezclas confusas.
- [ ] El cambio de idioma se siente inmediato y completo.
- [ ] La ausencia de traducción de un contenido se gestiona con elegancia, sin huecos, errores ni textos técnicos.
- [ ] El selector de idioma es accesible sin competir con el contenido.
- [ ] La experiencia traducida es satisfactoria tanto en móvil como en escritorio.

### 12.3 De negocio

- [ ] El producto resulta plenamente cómodo para usuarios hispanohablantes y para usuarios anglófonos.
- [ ] La internacionalización refuerza la percepción de cuidado y calidad del producto.
- [ ] La internacionalización amplía el público al que el producto resulta cómodo sin degradar la experiencia de nadie.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Reparto de uso por idioma:** proporción de sesiones en cada idioma. *Permite validar las hipótesis de discovery sobre la distribución lingüística del público.*
- **Acierto del idioma inicial:** proporción de usuarios que conservan el idioma propuesto frente a quienes lo cambian de inmediato. *Un cambio temprano sugiere que la propuesta inicial no acertó.*
- **Frecuencia de cambios de idioma:** cuántas veces, y en qué momentos, los usuarios cambian de idioma. *Un volumen alto y reiterado puede indicar que la preferencia no se conserva bien.*
- **Persistencia de la preferencia entre visitas:** proporción de usuarios recurrentes que regresan al mismo idioma sin reconfigurar. *Indicador clave de continuidad.*
- **Profundidad y duración de sesión por idioma:** para detectar si algún idioma ofrece una experiencia peor (por ejemplo, por carencias de traducción) que reduzca el consumo de contenido.
- **Incidencias percibidas de "texto roto" o mezcla de idiomas:** señales (reportes, abandonos en pantallas concretas) de problemas de coherencia o de gestión de la ausencia de traducción.
- **Cobertura de traducción de contenidos:** en qué medida los contenidos que el usuario consulta están disponibles en su idioma. *Indicador de la calidad real de la experiencia traducida.*

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

La internacionalización es transversal y atraviesa prácticamente todo el backlog, puesto que cualquier funcionalidad que muestre texto al usuario debe respetar el idioma seleccionado. Estas relaciones deben tenerse en cuenta para no diseñar la internacionalización de forma que dificulte la evolución del producto.

- **F-01 (Listado principal):** los nombres mostrados en el listado deben respetar el idioma seleccionado, así como los mensajes de carga y de error.
- **F-02 (Detalle):** es la funcionalidad donde la internacionalización aporta más valor, pues concentra las descripciones (flavor text) y los nombres; debe presentarse íntegramente en el idioma elegido.
- **F-03 (Búsqueda):** la búsqueda debe convivir con los nombres traducidos; el comportamiento de la búsqueda respecto al idioma de los nombres es un punto a resolver por el equipo (ver preguntas abiertas).
- **F-04 (Filtro por tipo):** las etiquetas de tipo y sus nombres deben mostrarse en el idioma seleccionado.
- **F-05 (Favoritos):** las secciones, etiquetas y mensajes asociados a favoritos deben respetar el idioma.
- **F-06 (Comparador):** los nombres, etiquetas de stats y textos comparativos deben presentarse en el idioma elegido.
- **F-07 (Evoluciones):** los nombres de los eslabones y las condiciones de evolución deben respetar el idioma.
- **F-10 (Modo oscuro):** el selector de idioma debe convivir en la navegación con el resto de controles (como el de tema) sin saturar.
- **F-11 (Historial de búsquedas):** los textos asociados deben respetar el idioma, y conviene resolver cómo se comporta el historial al cambiar de idioma.
- **F-12 (Página de tipo):** los nombres de tipos y las tablas de efectividad deben presentarse en el idioma elegido.
- **F-13 (Modo offline):** el comportamiento del idioma y de los contenidos traducidos en ausencia de conexión debe ser coherente con el resto de la experiencia.

> **Nota:** estas dependencias describen *qué* debe poder convivir con la internacionalización, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| Traducir solo la interfaz y dejar el contenido en otro idioma | Sensación de obra a medias, pérdida de confianza | Tratar la traducción de nombres y descripciones con al menos la misma prioridad que la interfaz |
| Olvidar la preferencia de idioma entre visitas | Fricción acumulativa, irritación, abandono | Exigir la persistencia de la preferencia como criterio de aceptación de primer nivel |
| Acertar mal el idioma inicial | El usuario percibe que el producto "no le conoce" | Proponer un idioma inicial razonable acorde al contexto y permitir cambiarlo con facilidad |
| Contenidos sin traducción mal gestionados (huecos, errores) | Percepción de producto roto en el contenido clave | Definir un comportamiento digno, predecible y consistente ante la ausencia de traducción |
| Mezcla de idiomas en una misma pantalla | Se interpreta como fallo, baja la calidad percibida | Exigir coherencia lingüística y minimizar las mezclas |
| Cambio de idioma lento o incompleto | Fricción y desorientación al cambiar | Exigir que el cambio sea inmediato, completo y respetuoso con el contexto |
| Calidad pobre de las traducciones de interfaz | El producto suena artificial, se pierde el tono de la franquicia | Tratar la calidad y el tono de las traducciones como requisito de negocio, no como detalle |
| Tratar i18n como capa final | Reescritura costosa y errores de coherencia | Asumir la internacionalización como propiedad transversal desde el diseño de cada funcionalidad |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Cómo conviene proponer el idioma inicial para maximizar el acierto sin resultar intrusivo, y qué hacer cuando el contexto del usuario no permite inferirlo con claridad?
2. ¿Cuál es el comportamiento más digno cuando un contenido (nombre o descripción) no tiene traducción al idioma elegido? ¿Conviene recurrir a un idioma de respaldo, señalarlo de algún modo, u otra opción? (Conviene validarlo con usuarios reales.)
3. ¿Cómo debe comportarse la búsqueda por nombre respecto al idioma seleccionado: debe buscar sobre los nombres traducidos, sobre los originales, o sobre ambos?
4. ¿Qué ocurre con los contenidos creados o guardados por el usuario (como nombres de equipos o historial de búsquedas) cuando cambia de idioma?
5. ¿Qué nivel de cobertura de traducción de contenidos resulta aceptable para considerar un idioma "soportado de verdad", y cómo se monitoriza?
6. ¿Conviene que el cambio de idioma conserve exactamente el punto en el que estaba el usuario en todas las pantallas, o existen casos donde una transición distinta aporta más valor?
7. ¿Qué tono y registro deben tener las traducciones de la interfaz para sonar fieles a la franquicia en cada idioma?
8. ¿Debe el selector de idioma mostrar nombres de idioma, abreviaturas, banderas u otra representación, atendiendo a su comprensibilidad y a las sensibilidades asociadas?

---

## 17. Glosario

- **Internacionalización (i18n):** capacidad del producto de presentarse y funcionar en distintos idiomas, atendiendo tanto a la interfaz como a los contenidos.
- **Idioma de la interfaz:** idioma de los textos propios de la aplicación (menús, botones, etiquetas, mensajes).
- **Idioma del contenido:** idioma de los datos que el usuario consume, en particular los nombres de los Pokémon y sus descripciones.
- **Flavor text:** descripción narrativa y evocadora de cada Pokémon, característica de la franquicia, con alto valor emocional y nostálgico.
- **Preferencia de idioma:** elección de idioma del usuario, que debe conservarse entre visitas.
- **Idioma inicial:** idioma que la aplicación propone en el primer acceso, antes de que el usuario exprese una preferencia explícita.
- **Idioma de respaldo:** idioma alternativo al que el producto podría recurrir cuando un contenido no está disponible en el idioma seleccionado (su uso y conveniencia se dejan abiertos al equipo).
- **Coherencia lingüística:** propiedad de presentar la experiencia en un único idioma de forma consistente, sin mezclas confusas.
- **Cobertura de traducción:** medida de en qué proporción los contenidos consultados por el usuario están disponibles en su idioma.

---

*Documento de especificación de producto F-16 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-17 — Trivia / Quiz de Pokémon

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

La Trivia / Quiz de Pokémon es la primera funcionalidad de PokéApp concebida no para consultar información, sino para **jugar con ella**. Mientras que el grueso del producto —el listado, el detalle, la búsqueda, el comparador— responde a la intención de "quiero saber algo sobre los Pokémon", la trivia responde a una intención distinta y complementaria: "quiero poner a prueba lo que sé y divertirme con ello". Esta diferencia de naturaleza la convierte en una pieza estratégica para el compromiso (engagement) y la recurrencia del producto, dos dimensiones que las funcionalidades puramente consultivas difícilmente activan por sí solas.

Desde una perspectiva de producto, la trivia cumple tres funciones simultáneas. En primer lugar, actúa como **motor de recurrencia**: un usuario que ha agotado la novedad de explorar la Pokédex encuentra en el quiz una razón nueva para volver, porque cada partida es distinta y porque su puntuación es un reto personal que invita a la repetición. En segundo lugar, funciona como **mecanismo de aprendizaje lúdico**: al responder preguntas sobre tipos y evoluciones, el usuario consolida y amplía su conocimiento de la franquicia casi sin darse cuenta, reforzando su vínculo con el producto. En tercer lugar, sirve como **escaparate de la riqueza de datos** que PokéApp ya maneja: las mismas imágenes, tipos y cadenas evolutivas que sostienen el resto de la aplicación se reutilizan aquí para generar una experiencia de juego, demostrando que el producto "sabe mucho" de Pokémon.

En términos de resultado de negocio, esta funcionalidad debe entregar al usuario una sensación de **diversión inmediata, reto justo y ganas de volver a intentarlo**. El usuario debe poder empezar a jugar en segundos, sin configuración ni explicaciones; debe percibir que las preguntas son justas y variadas; debe recibir una respuesta clara y satisfactoria a cada acierto y a cada error; y debe terminar cada ronda con un marcador que le invite a superarse. La tabla de mejores puntuaciones es el corazón de ese bucle de superación personal: convierte una partida aislada en una progresión con sentido.

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: el *cómo* queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 Por qué un producto consultivo necesita una pieza de juego

PokéApp nace como una herramienta de exploración y consulta. Ese es su núcleo y su promesa principal. Sin embargo, los productos de consulta sufren de una limitación estructural: una vez el usuario ha encontrado lo que buscaba, no tiene un motivo intrínseco para regresar. La consulta es, por naturaleza, episódica y motivada por una necesidad puntual. Cuando esa necesidad se satisface, la sesión termina y, con frecuencia, la relación con el producto se enfría.

La trivia rompe ese techo. Introduce un motivo de visita que no depende de una necesidad externa de información, sino de una motivación interna —el deseo de jugar, de competir consigo mismo, de pasar un buen rato—. Esta motivación es recurrente por definición: no se agota al satisfacerse, sino que se renueva. Por eso la trivia, pese a no formar parte del núcleo consultivo del producto, es una de las palancas de retención más eficientes del backlog: aporta una razón de regreso que ninguna funcionalidad de consulta puede ofrecer por sí misma.

### 2.2 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con un producto funcional, y dentro de ese marco la trivia ocupa una posición particular: no es un *must have* del primer despliegue —el producto se sostiene sin ella—, pero sí es una de las funcionalidades de mayor impacto sobre la percepción de "producto vivo y divertido", y no de mera utilidad fría. En el contexto del evento Katayuno y de las demostraciones a potenciales interesados, una pieza de juego comunica con enorme eficacia que PokéApp es algo más que una enciclopedia: es un espacio para fans donde pasarlo bien. Esa narrativa tiene un valor estratégico considerable, y la trivia es su mejor portavoz.

### 2.3 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. identifica la trivia como la funcionalidad con mayor influencia sobre las métricas de compromiso y recurrencia del producto:

- **Recurrencia (retorno de usuarios):** la naturaleza repetible y autocompetitiva del quiz es, dentro del backlog, la palanca más directa para incrementar la proporción de usuarios que regresan.
- **Duración y profundidad de sesión:** una partida invita a otra, especialmente cuando el usuario está cerca de batir su mejor marca. La trivia tiende a alargar las sesiones de forma natural.
- **Tasa de finalización de actividad:** la proporción de rondas empezadas que se completan es un indicador de cuán enganchante y justa resulta la experiencia.
- **Vínculo emocional con el producto:** la diversión y el reto justo generan afecto hacia la marca, un activo difícil de cuantificar pero decisivo para la recomendación boca a boca.
- **Difusión orgánica:** una buena puntuación es algo que el usuario quiere presumir, lo que abre la puerta —en combinación con la funcionalidad de compartir— a un crecimiento orgánico que las funcionalidades consultivas no propician.

### 2.4 Alineación con la propuesta de valor

La propuesta de valor de PokéApp se resume en "explorar, comparar y batallar con Pokémon usando datos reales". La trivia se apoya en ese mismo cimiento de datos reales —tipos, imágenes oficiales, cadenas de evolución— pero los pone al servicio de una cuarta promesa implícita: **disfrutar**. Es la materialización de que el conocimiento que el producto atesora no es un fin en sí mismo, sino una fuente de entretenimiento. La trivia demuestra que los datos que PokéApp maneja son lo bastante ricos y fiables como para sostener un juego, lo que refuerza indirectamente la credibilidad de todo el resto del producto.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Una trivia con preguntas mal planteadas, ambiguas o con respuestas incorrectas no solo frustra al usuario en el juego: erosiona la confianza en la fiabilidad de los datos de todo el producto, porque el usuario no distingue entre "el juego se equivocó" y "la aplicación no sabe de Pokémon". Una trivia repetitiva, que pregunta siempre por los mismos Pokémon, agota su atractivo en pocas partidas y no entrega la recurrencia que justifica su existencia. Una trivia que no recuerde las mejores puntuaciones rompe el bucle de superación personal y reduce el quiz a un pasatiempo de un solo uso. Y una trivia lenta o con esperas mal comunicadas convierte la diversión en impaciencia. En todos los casos, el daño trasciende la propia funcionalidad y contamina la percepción de calidad y solvencia del producto entero.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles, expresados deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario de PokéApp pueda iniciar una partida de trivia en segundos, la encuentre divertida y justa, y termine con ganas de volver a jugar para superar su marca.

### 3.2 Objetivos secundarios

- **OR-1 — Inmediatez:** el usuario empieza a jugar sin configuración, sin registro y sin instrucciones extensas.
- **OR-2 — Reto justo:** el usuario percibe que las preguntas son legítimas, comprensibles y de dificultad razonable; ni triviales ni imposibles.
- **OR-3 — Variedad:** el usuario percibe que cada ronda es distinta y que el juego "no se queda corto" de preguntas.
- **OR-4 — Superación:** el usuario tiene un objetivo claro de mejora —su mejor puntuación— y siente el impulso de batirlo.
- **OR-5 — Aprendizaje:** el usuario sale de cada ronda sabiendo algo más sobre los Pokémon que al empezar.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** La trivia convierte a PokéApp en un producto al que apetece volver una y otra vez.
>
> - **KR-1:** Que una mayoría amplia de las rondas iniciadas se completen hasta la última pregunta.
> - **KR-2:** Que una proporción significativa de los usuarios que terminan una ronda inicien al menos otra en la misma sesión.
> - **KR-3:** Que la trivia incremente de forma observable la tasa de usuarios recurrentes respecto a las funcionalidades puramente consultivas.
> - **KR-4:** Que el usuario perciba las preguntas como justas y variadas (medido mediante percepción declarada y mediante la tasa de abandono por pregunta).

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas, sesiones de juego observadas y pruebas con prototipos de papel sobre una muestra representativa de potenciales usuarios. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — La justicia percibida de la pregunta es innegociable.** Los participantes reaccionaron con frustración intensa ante cualquier pregunta que percibieran como "tramposa": opciones ambiguas, preguntas con más de una respuesta defendible, o respuestas que contradecían lo que ellos sabían. Una sola pregunta percibida como injusta bastaba para que el usuario desconfiara del resto de la ronda. La necesidad de negocio es clara: cada pregunta debe tener una respuesta correcta inequívoca y unas opciones incorrectas plausibles pero claramente distinguibles.

**Hallazgo 2 — La retroalimentación inmediata es parte de la diversión.** Los usuarios manifestaron que el momento más satisfactorio del juego es el instante posterior a responder: saber al momento si acertaron y, en caso de fallo, conocer cuál era la respuesta correcta. La ausencia de esta retroalimentación, o un retardo perceptible en ella, vaciaba de emoción la experiencia. La necesidad es ofrecer una respuesta clara, inmediata y honesta tras cada elección.

**Hallazgo 3 — El reconocimiento visual es un gancho potente.** Las preguntas basadas en la imagen del Pokémon ("¿de qué tipo es este?") generaron mucha más implicación que las puramente textuales. La imagen activa la memoria y el vínculo nostálgico, y convierte la pregunta en un pequeño desafío de reconocimiento. La necesidad es que la imagen, cuando forme parte de la pregunta, sea protagonista y se perciba con calidad suficiente.

**Hallazgo 4 — La repetición mata el interés rápidamente.** En las pruebas con prototipos limitados, los usuarios detectaban la repetición de preguntas en pocas partidas y perdían interés de inmediato ("ya me sé estas"). La variedad —tanto de Pokémon preguntados como de tipos de pregunta— resultó ser el principal determinante de cuántas partidas seguidas jugaban. La necesidad es que el juego se perciba como inagotable dentro de lo razonable.

**Hallazgo 5 — La puntuación solo motiva si se recuerda.** Los participantes mostraron un interés notable por su "mejor marca" y por la posibilidad de superarla. Sin embargo, ese interés se desvanecía si la puntuación no persistía entre sesiones: una marca que se olvida al cerrar la aplicación no genera deseo de superación. La necesidad es conservar las mejores puntuaciones a lo largo del tiempo, de forma que el reto personal tenga continuidad.

**Hallazgo 6 — La longitud de la ronda importa.** Las rondas demasiado largas cansaban antes de terminar; las demasiado cortas no daban sensación de logro. Una ronda de extensión media, percibida como "una partida completa que se puede terminar en un rato corto", fue la que mejor equilibrio de satisfacción y rejugabilidad produjo.

### 4.2 Hallazgos cuantitativos

- Una mayoría de los participantes declaró que jugaría "varias partidas seguidas" si la experiencia fuera divertida, lo que confirma el potencial de recurrencia intra-sesión.
- Una proporción muy alta consideró "imprescindible" saber al instante si su respuesta era correcta o no.
- Una mayoría amplia afirmó que dejaría de jugar "enseguida" si percibiera que las preguntas se repiten.
- Cerca de la totalidad valoró positivamente la existencia de una tabla de mejores puntuaciones como motivo para volver a intentarlo.
- La mayoría accedió desde dispositivo móvil, lo que eleva la criticidad de una experiencia de juego cómoda con una sola mano y con el pulgar.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: cada pregunta debe ser justa e inequívoca; la respuesta debe ser inmediata y honesta; el juego debe percibirse variado e inagotable; las mejores marcas deben persistir para alimentar el deseo de superación; y la experiencia debe ser cómoda y rápida, especialmente en móvil. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "El competidor de sofá"

**Nombre:** Dani, 27 años.
**Contexto:** fan de Pokémon que disfruta de los retos y de medirse a sí mismo. Entra a PokéApp en ratos muertos —transporte, colas, descansos— buscando un pasatiempo breve pero estimulante.
**Necesidad respecto a la trivia:** partidas rápidas de empezar, con un marcador que le rete a superarse y una dificultad que le mantenga en tensión sin frustrarle.
**Qué le haría volver:** estar a punto de batir su mejor marca; la sensación de que "esta vez sí".
**Qué le expulsaría:** preguntas injustas, repetición evidente o que el juego "olvide" sus logros.

### 5.2 Persona secundaria — "La nostálgica que pone a prueba su memoria"

**Nombre:** Elena, 34 años.
**Contexto:** creció con la primera generación y cree saberlo todo sobre los Pokémon de Kanto. Usa la trivia para confirmar (y a veces descubrir con sorpresa) cuánto recuerda.
**Necesidad respecto a la trivia:** preguntas que apelen al reconocimiento visual y a la memoria de evoluciones y tipos; una experiencia que premie el conocimiento real.
**Qué le haría volver:** la satisfacción de demostrarse que aún lo recuerda; el pequeño aprendizaje cuando se equivoca.
**Qué le expulsaría:** preguntas triviales que no supongan reto, o tan oscuras que parezcan arbitrarias.

### 5.3 Persona terciaria — "El recién llegado que quiere aprender jugando"

**Nombre:** Hugo, 14 años.
**Contexto:** conoce poco la primera generación pero le pica la curiosidad. Ve la trivia como una forma divertida de aprender sin sentir que estudia.
**Necesidad respecto a la trivia:** una experiencia indulgente, donde fallar no castigue en exceso y donde cada error enseñe algo (saber cuál era la respuesta correcta).
**Qué le haría volver:** la sensación de ir mejorando partida a partida; aprender sin esfuerzo.
**Qué le expulsaría:** un juego que dé por sentado un conocimiento que no tiene, o que le haga sentir torpe.

### 5.4 Matriz de prioridad

Para esta funcionalidad, ante un conflicto de diseño la prioridad es: **competidor de sofá > nostálgica > recién llegado**. La razón es que la trivia es, ante todo, un motor de recurrencia y reto, y es el competidor quien más explota y más valora ese bucle de superación. No obstante, las necesidades del recién llegado —respuesta honesta tras el error, dificultad razonable— son un suelo de calidad que no debe sacrificarse: una trivia que solo sirva a los expertos desperdicia su potencial de captación.

---

## 6. Jobs to be done

Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* tengo unos minutos libres, *quiero* empezar una partida de trivia de inmediato, *para* entretenerme sin tener que prepararme nada.
- **JTBD-2:** *Cuando* respondo una pregunta, *quiero* saber al instante si he acertado y cuál era la respuesta correcta, *para* disfrutar del acierto o aprender del error.
- **JTBD-3:** *Cuando* estoy jugando una ronda, *quiero* ir viendo cuánto llevo acertado y cuánto me queda, *para* sentir la tensión del juego y el avance hacia el final.
- **JTBD-4:** *Cuando* termino una ronda, *quiero* ver mi puntuación y compararla con mis mejores marcas, *para* saber si lo he hecho bien y decidir si vuelvo a intentarlo.
- **JTBD-5:** *Cuando* he hecho una buena partida, *quiero* que el juego recuerde mi marca, *para* tener un reto que superar la próxima vez.
- **JTBD-6:** *Cuando* juego varias rondas seguidas, *quiero* que las preguntas sean distintas, *para* que el juego siga siendo interesante.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Partida rápida en un rato muerto.** Dani abre la trivia mientras espera el autobús. Quiere empezar ya, sin pantallas intermedias innecesarias. Responde diez preguntas, ve su puntuación y, si llega el autobús, deja la partida sabiendo que su marca quedará registrada si la ha mejorado. *Resultado esperado:* Dani ha disfrutado de un pasatiempo breve y completo, y se va con ganas de volver.

**Escenario B — Sesión de varias rondas para batir la marca.** Dani está cerca de su mejor puntuación. Termina una ronda, ve que se ha quedado a un acierto, y empieza otra inmediatamente. El juego le ofrece preguntas distintas para que la repetición no le saque del bucle. *Resultado esperado:* Dani encadena partidas y, al batir su marca, experimenta una recompensa que refuerza el hábito de volver.

**Escenario C — Reto de memoria del nostálgico.** Elena juega para comprobar cuánto recuerda de Kanto. Ante una pregunta de tipo sobre un Pokémon que reconoce al instante por su imagen, acierta con satisfacción. Ante una evolución que había olvidado, falla, pero el juego le muestra la respuesta correcta y ella aprende. *Resultado esperado:* Elena disfruta tanto de los aciertos como de los pequeños descubrimientos, y su vínculo con el producto se refuerza.

**Escenario D — Primer contacto del recién llegado.** Hugo, que conoce poco la primera generación, empieza una ronda y falla varias preguntas. El juego nunca le hace sentir torpe: tras cada fallo le muestra la respuesta correcta, y el marcador celebra cada acierto. *Resultado esperado:* Hugo termina la ronda habiendo aprendido y con curiosidad por mejorar, no con frustración.

**Escenario E — Interrupción a mitad de ronda.** Un usuario debe abandonar la aplicación a mitad de partida (una llamada, una parada). La experiencia no debe penalizarle de forma confusa ni dejar la puntuación en un estado ambiguo; debe quedar claro qué ocurre con la ronda inacabada. *Resultado esperado:* el usuario no se siente castigado por una interrupción ajena al juego.

**Escenario F — Datos de Pokémon temporalmente no disponibles.** En el peor de los casos, la fuente de datos necesaria para preparar las preguntas no está disponible. El juego debe comunicarlo de forma honesta y amable, sin culpar al usuario, y ofrecer una vía de recuperación. *Resultado esperado:* el usuario entiende que es un problema temporal y externo, y no abandona el producto definitivamente.

---

## 8. Historias de usuario

Las historias se expresan en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-17.1 — Empezar a jugar sin fricción

> **Como** usuario de PokéApp,
> **quiero** iniciar una partida de trivia con un solo gesto,
> **para** ponerme a jugar de inmediato sin configurar nada.

**Criterios (perspectiva de usuario):**
- Puedo empezar una ronda sin registrarme ni ajustar opciones.
- Entiendo de qué va el juego sin necesidad de instrucciones extensas.

### HU-17.2 — Responder preguntas claras y justas

> **Como** jugador,
> **quiero** preguntas comprensibles con una única respuesta correcta y opciones bien diferenciadas,
> **para** poder demostrar lo que sé sin sentir que el juego me engaña.

**Criterios:**
- Cada pregunta tiene una respuesta correcta inequívoca.
- Las opciones se distinguen con claridad y son plausibles.
- La pregunta se entiende a la primera, sin ambigüedades.

### HU-17.3 — Reconocer al Pokémon por su imagen

> **Como** jugador,
> **quiero** preguntas que me muestren la imagen de un Pokémon,
> **para** poner a prueba mi reconocimiento visual y disfrutar del reto.

**Criterios:**
- Cuando la pregunta lo requiere, la imagen del Pokémon es protagonista y reconocible.
- La imagen no revela inadvertidamente la respuesta (p. ej. mediante elementos que delaten el tipo).

### HU-17.4 — Saber al instante si he acertado

> **Como** jugador,
> **quiero** una respuesta inmediata tras elegir una opción,
> **para** disfrutar del acierto o conocer cuál era la respuesta correcta si fallo.

**Criterios:**
- Tras responder, veo de inmediato si acerté o no.
- Si fallo, conozco cuál era la respuesta correcta.
- La retroalimentación es clara y no técnica.

### HU-17.5 — Conocer mi progreso dentro de la ronda

> **Como** jugador,
> **quiero** ver cuántas preguntas he respondido, cuántas me quedan y cuánto llevo acertado,
> **para** sentir la tensión del juego y el avance hacia el final.

**Criterios:**
- En todo momento sé en qué pregunta de la ronda estoy.
- Conozco mi puntuación acumulada durante la partida.

### HU-17.6 — Ver mi resultado al terminar

> **Como** jugador,
> **quiero** ver mi puntuación final al acabar la ronda,
> **para** valorar cómo lo he hecho y decidir si vuelvo a jugar.

**Criterios:**
- Al terminar veo mi puntuación de la ronda con claridad.
- Se me invita de forma natural a jugar otra vez.

### HU-17.7 — Conservar y consultar mis mejores marcas

> **Como** jugador recurrente,
> **quiero** que el juego recuerde mis mejores puntuaciones,
> **para** tener un reto personal que superar cada vez que vuelvo.

**Criterios:**
- Mis mejores marcas persisten entre sesiones, sin necesidad de registrarme.
- Puedo consultar la tabla de mejores puntuaciones.
- Cuando bato una marca, el juego me lo reconoce.

### HU-17.8 — Jugar rondas variadas

> **Como** jugador que juega varias veces,
> **quiero** que las preguntas cambien de una ronda a otra,
> **para** que el juego siga siendo interesante.

**Criterios:**
- Las rondas no se sienten repetitivas en un uso normal.
- La selección de preguntas resulta variada partida tras partida.

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Inicio y estructura de la partida

- El usuario debe poder iniciar una ronda de forma inmediata, sin registro ni configuración.
- Cada ronda se compone de **diez preguntas**, presentadas de una en una.
- Las preguntas de cada ronda deben seleccionarse de forma **aleatoria**, de modo que rondas sucesivas resulten variadas.

### 9.2 Tipos de pregunta

- La trivia debe incluir, al menos, dos modalidades de pregunta:
  - **Pregunta de tipo:** se muestra la imagen de un Pokémon y se pide identificar su tipo, eligiendo entre **cuatro opciones**.
  - **Pregunta de evolución:** se pregunta cuál es la evolución (o la relación evolutiva) de un Pokémon dado, eligiendo entre varias opciones.
- Cada pregunta debe presentar la respuesta correcta junto a un número de opciones incorrectas plausibles pero claramente distinguibles.

### 9.3 Respuesta y retroalimentación

- Tras seleccionar una opción, el usuario debe recibir **de inmediato** la indicación de si ha acertado o fallado.
- En caso de fallo, debe poder conocer **cuál era la respuesta correcta**.
- La retroalimentación debe ser clara, amable y no técnica.

### 9.4 Puntuación y progreso

- Durante la ronda, el usuario debe poder conocer en todo momento **en qué pregunta se encuentra** y **su puntuación acumulada**.
- La puntuación de la ronda se calcula a partir de los aciertos, conforme a las reglas de negocio (ver sección 11).
- Al finalizar la ronda, debe mostrarse la **puntuación final** de forma destacada.

### 9.5 Tabla de mejores puntuaciones

- El juego debe **conservar las mejores puntuaciones** del usuario a lo largo del tiempo, de forma que persistan entre sesiones y sin requerir registro.
- El usuario debe poder **consultar** la tabla de mejores puntuaciones.
- Cuando el usuario logre una marca que entre en la tabla, el juego debe **reconocérselo**.

### 9.6 Variedad e integridad de las preguntas

- La selección aleatoria debe favorecer la variedad y evitar la repetición percibida dentro de una misma ronda y entre rondas próximas.
- Ninguna pregunta debe poder repetirse dentro de una misma ronda.
- Cada pregunta debe ser íntegra: una sola respuesta correcta, opciones sin ambigüedad y sin pistas que delaten inadvertidamente la respuesta.

### 9.7 Comunicación de actividad y gestión de fallos

- Ante cualquier espera para preparar una pregunta o una ronda, la interfaz debe comunicar que está trabajando; nunca una pantalla vacía sin explicación.
- Si la obtención de los datos necesarios falla, debe mostrarse un mensaje amable, honesto y no técnico, con una vía sencilla de reintento.
- Un fallo puntual (por ejemplo, una imagen que no carga) no debe romper la partida ni dejar al usuario bloqueado.

### 9.8 Continuidad con el resto del producto

- El usuario debe poder entrar y salir de la trivia con naturalidad desde la navegación del producto, sin sentir que abandona la aplicación.

### 9.9 Alcance del contenido

- El alcance de la versión inicial se limita a los Pokémon de la primera generación (Kanto), en coherencia con el resto del producto, para mantener un alcance manejable y una base de datos fiable para las preguntas.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Inmediatez:** empezar a jugar debe sentirse instantáneo; el usuario no debería percibir antesalas innecesarias.
- **Justicia percibida:** el juego debe transmitir que es honesto y que premia el conocimiento real, no la suerte ni el truco.
- **Recompensa:** acertar debe sentirse satisfactorio; batir una marca debe sentirse como un pequeño logro.
- **Indulgencia ante el error:** fallar no debe humillar; debe enseñar. El error es una oportunidad de aprendizaje, no un castigo.
- **Ritmo:** la partida debe fluir con un ritmo ágil, sin esperas que enfríen la tensión del juego.
- **Variedad:** el juego debe transmitir abundancia, la sensación de que "siempre hay preguntas nuevas".
- **Adaptación al dispositivo:** la experiencia debe ser de primera categoría tanto en móvil como en escritorio; en móvil, debe poder jugarse cómodamente con una sola mano.
- **Accesibilidad:** el juego debe ser utilizable por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** Cada ronda consta de exactamente diez preguntas.
- **RN-2:** Las preguntas de una ronda se seleccionan de forma aleatoria y no se repiten dentro de la misma ronda.
- **RN-3:** Cada pregunta ofrece varias opciones de respuesta, de las cuales solo una es correcta; en las preguntas de tipo, el número de opciones es de cuatro.
- **RN-4:** La puntuación de la ronda se basa en el número de aciertos; el criterio exacto de puntuación (puntos por acierto, posibles bonificaciones) lo definirá negocio, pero debe ser comprensible para el usuario.
- **RN-5:** Las mejores puntuaciones se conservan de forma persistente en el propio dispositivo del usuario, sin necesidad de registro ni de cuenta.
- **RN-6:** El contenido de las preguntas se limita a los Pokémon de la primera generación (Kanto) en la versión inicial.
- **RN-7:** Ningún mensaje dirigido al usuario debe ser de naturaleza técnica ni atribuirle a él la responsabilidad de un fallo.
- **RN-8:** Las preguntas deben construirse sobre datos fiables; no se admiten preguntas con respuesta ambigua o incorrecta.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] El usuario puede iniciar una ronda sin registro ni configuración previa.
- [ ] Cada ronda presenta exactamente diez preguntas, una a una.
- [ ] El juego incluye preguntas de tipo (con imagen y cuatro opciones) y preguntas de evolución.
- [ ] Las preguntas de una ronda son aleatorias y no se repiten dentro de la ronda.
- [ ] Tras responder, el usuario sabe de inmediato si acertó y, si falló, cuál era la respuesta correcta.
- [ ] El usuario conoce en todo momento su progreso y su puntuación acumulada durante la ronda.
- [ ] Al terminar, el usuario ve su puntuación final con claridad.
- [ ] Las mejores puntuaciones persisten entre sesiones y el usuario puede consultarlas.
- [ ] El usuario puede empezar una nueva ronda con facilidad al terminar la anterior.

### 12.2 De experiencia

- [ ] Empezar a jugar se percibe como inmediato.
- [ ] Las preguntas se perciben como justas, claras y variadas.
- [ ] La experiencia es satisfactoria tanto en móvil como en escritorio.
- [ ] Un fallo puntual (p. ej. una imagen) no rompe la partida.
- [ ] Fallar no se percibe como un castigo, sino como una oportunidad de aprender.

### 12.3 De negocio

- [ ] La trivia invita a jugar más de una ronda por sesión (medible por rondas encadenadas).
- [ ] La tabla de mejores puntuaciones genera deseo de superación (medible por reintentos tras una buena marca).
- [ ] La funcionalidad incrementa de forma observable la recurrencia respecto a las funcionalidades consultivas.
- [ ] La calidad de las preguntas preserva la confianza del usuario en la fiabilidad de los datos del producto.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Tasa de finalización de ronda:** proporción de rondas iniciadas que se completan hasta la décima pregunta. *Indicador clave de que el juego engancha y es justo.*
- **Rondas por sesión:** número medio de rondas encadenadas en una misma visita. *Indica el poder del bucle de superación.*
- **Tasa de reintento tras buena marca:** proporción de usuarios que vuelven a jugar tras quedarse cerca de su mejor puntuación. *Mide la fuerza de la tabla de récords como motor de recurrencia.*
- **Tasa de acierto por tipo de pregunta:** ayuda a detectar preguntas demasiado fáciles, demasiado difíciles o potencialmente ambiguas. *Una tasa de acierto anómala en una pregunta concreta puede señalar un problema de justicia.*
- **Abandono por número de pregunta:** en qué punto de la ronda se abandona con más frecuencia. *Señala fatiga, dificultad o pérdida de interés.*
- **Recurrencia atribuible a la trivia:** comparación de la tasa de regreso de quienes usan la trivia frente a quienes no. *Valida la hipótesis estratégica de la funcionalidad.*
- **Percepción de variedad y justicia:** mediante mecanismos de percepción declarada, para complementar los indicadores de comportamiento.

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

La trivia se nutre de los mismos datos que sostienen el resto del producto y conecta con varias funcionalidades del backlog. Estas relaciones deben tenerse en cuenta para no diseñar la trivia de forma que dificulte su evolución.

- **F-01 (Listado principal):** comparte con la trivia la base de Pokémon de Kanto y sus imágenes. La calidad y fidelidad de esas imágenes condiciona directamente la calidad de las preguntas visuales.
- **F-02 (Detalle):** una pregunta resuelta puede ser una invitación natural a profundizar en el Pokémon protagonista; conviene contemplar que el usuario quiera saber más de un Pokémon que ha visto en una pregunta.
- **F-04 (Filtro por tipo):** la noción de tipo que maneja la trivia debe ser coherente con la del resto del producto, para no confundir al usuario con clasificaciones distintas.
- **F-05 (Favoritos):** la trivia podría, en el futuro, dialogar con los favoritos del usuario (por ejemplo, reconociendo a sus Pokémon preferidos), aunque esto queda fuera del alcance inicial.
- **F-07 (Cadena de evoluciones):** las preguntas de evolución se apoyan conceptualmente en la misma información de evoluciones que esta funcionalidad; ambas deben partir de datos coherentes.
- **F-10 (Modo oscuro):** la experiencia de juego debe ser igual de cuidada y legible en ambos temas.
- **F-13 (Modo offline):** en situaciones sin conexión, conviene contemplar si la trivia puede apoyarse en contenido ya disponible para no quedar inservible.
- **F-14 (Animaciones):** la retroalimentación de acierto/error y la celebración de una nueva marca son escaparates naturales para el cuidado visual del producto.
- **F-15 (Compartir):** una buena puntuación es contenido idóneo para compartir; la trivia y la funcionalidad de compartir se potencian mutuamente como palanca de crecimiento orgánico.

> **Nota:** estas dependencias describen *qué* debe poder convivir con la trivia, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| Preguntas ambiguas o con respuesta incorrecta | Frustración y pérdida de confianza en los datos de todo el producto | Tratar la integridad e inequivocidad de cada pregunta como requisito de negocio de primer nivel; validar con usuarios |
| Repetición percibida de preguntas | El juego se agota en pocas partidas y no entrega recurrencia | Exigir variedad como criterio de aceptación; vigilar la repetición dentro y entre rondas |
| Retroalimentación lenta o ausente tras responder | Se vacía de emoción el momento más satisfactorio del juego | Priorizar la inmediatez de la respuesta como expectativa de experiencia clave |
| Las mejores marcas no persisten | Se rompe el bucle de superación; la trivia se reduce a un pasatiempo de un solo uso | Garantizar la persistencia de las puntuaciones como necesidad funcional explícita |
| Dificultad mal calibrada (trivial o imposible) | Aburrimiento o frustración; abandono | Vigilar la tasa de acierto por pregunta y ajustar la calibración con datos reales |
| La imagen delata el tipo en preguntas visuales | Las preguntas pierden reto y justicia | Asegurar que la pregunta no revele inadvertidamente la respuesta |
| La fuente de datos externa falla al preparar preguntas | El juego queda inservible en el momento de jugar | Gestión honesta del error, vía de reintento y apoyo en contenido ya disponible (F-13) |
| Experiencia móvil incómoda | Se descuida a la mayoría de los usuarios | Exigir comodidad de juego con una sola mano en móvil dentro de aceptación |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Qué criterio de puntuación resulta más motivador y comprensible (puntos fijos por acierto, bonificaciones por racha, penalización por fallo o ninguna)? Conviene validarlo con usuarios.
2. ¿Conviene introducir un límite de tiempo por pregunta para aumentar la tensión, o eso penaliza al recién llegado y a la accesibilidad?
3. ¿Cuántas mejores puntuaciones debe recordar la tabla de récords para resultar motivadora sin saturar?
4. ¿Qué proporción entre preguntas de tipo y preguntas de evolución produce la mejor mezcla de reto y variedad? ¿Conviene incorporar más modalidades en el futuro?
5. ¿Cómo debe comportarse el juego ante una ronda interrumpida a la mitad, de forma que el usuario no se sienta penalizado de manera confusa?
6. ¿Qué grado de "celebración" al batir una marca aporta valor sin resultar excesivo o ralentizar el ritmo?
7. ¿Cómo debe gestionarse la dificultad para servir a la vez al recién llegado y al experto sin frustrar a ninguno?
8. ¿Qué mensajes de retroalimentación (tanto en el acierto como en el error) resultan más satisfactorios y didácticos? Conviene validarlos con usuarios reales.

---

## 17. Glosario

- **Trivia / Quiz:** mini-juego de preguntas y respuestas sobre Pokémon, orientado al entretenimiento y al reto personal.
- **Ronda:** una partida completa, compuesta por diez preguntas.
- **Pregunta de tipo:** modalidad de pregunta que muestra la imagen de un Pokémon y pide identificar su tipo entre cuatro opciones.
- **Pregunta de evolución:** modalidad de pregunta sobre la relación evolutiva de un Pokémon.
- **Puntuación acumulada:** total de puntos obtenidos por los aciertos a lo largo de una ronda.
- **Tabla de mejores puntuaciones:** registro persistente de las mejores marcas del usuario, motor del bucle de superación personal.
- **Retroalimentación:** respuesta inmediata que el juego da al usuario tras cada elección, indicando acierto o error y, en su caso, la respuesta correcta.
- **Bucle de superación:** el ciclo motivacional por el que el usuario vuelve a jugar para batir su propia marca.
- **Recurrencia:** propensión del usuario a regresar al producto; principal valor estratégico de esta funcionalidad.
- **Gen 1 / Kanto:** primera generación de Pokémon, alcance de la versión inicial del producto.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.

---

*Documento de especificación de producto F-17 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*


---

# F-18 — Pokédex por regiones / generaciones

> **Documento de especificación de producto**
> Producto: PokéApp — PokéVentures S.L.
> Versión del documento: 1.0
> Última revisión: Junio 2026
>
> **Nota sobre el alcance de este documento:** este documento describe *qué* necesita el negocio y *por qué*, no *cómo* debe construirse. Las decisiones técnicas son responsabilidad del equipo de desarrollo y deben tomarse durante la implementación. Aquí se fijan necesidades, comportamientos esperados y resultados, no soluciones.

---

## Tabla de contenidos

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto de negocio y justificación estratégica](#2-contexto-de-negocio-y-justificación-estratégica)
3. [Objetivos de producto y resultados esperados](#3-objetivos-de-producto-y-resultados-esperados)
4. [Investigación de usuario y discovery](#4-investigación-de-usuario-y-discovery)
5. [Personas y arquetipos de usuario](#5-personas-y-arquetipos-de-usuario)
6. [Jobs to be done](#6-jobs-to-be-done)
7. [Escenarios y recorridos de usuario](#7-escenarios-y-recorridos-de-usuario)
8. [Historias de usuario](#8-historias-de-usuario)
9. [Necesidades funcionales](#9-necesidades-funcionales)
10. [Expectativas de experiencia](#10-expectativas-de-experiencia)
11. [Reglas de negocio](#11-reglas-de-negocio)
12. [Criterios de aceptación](#12-criterios-de-aceptación)
13. [Métricas de éxito e indicadores](#13-métricas-de-éxito-e-indicadores)
14. [Dependencias e interacciones con otras funcionalidades](#14-dependencias-e-interacciones-con-otras-funcionalidades)
15. [Riesgos de negocio y mitigaciones](#15-riesgos-de-negocio-y-mitigaciones)
16. [Preguntas abiertas para el equipo](#16-preguntas-abiertas-para-el-equipo)
17. [Glosario](#17-glosario)

---

## 1. Resumen ejecutivo

La Pokédex por regiones y generaciones es la funcionalidad que transforma PokéApp de un simple catálogo de criaturas en un **mapa emocional del universo Pokémon**. Mientras que el listado principal (F-01) responde a la pregunta "¿qué Pokémon existen?", esta funcionalidad responde a una pregunta mucho más profunda y cargada de significado para el aficionado: "¿de dónde vienen y a qué época de mi vida pertenecen?". La generación de un Pokémon no es un mero dato de catálogo; es un anclaje generacional, un marcador biográfico que conecta a cada usuario con un momento concreto de su historia personal con la franquicia.

Desde una perspectiva de producto, esta funcionalidad cumple tres funciones simultáneas. En primer lugar, actúa como **eje de organización del contenido**: ofrece al usuario una forma natural, intuitiva y emocionalmente resonante de segmentar el gran conjunto de Pokémon en bloques con identidad propia —Kanto, Johto, Hoenn y las regiones sucesivas—, cada uno con su propia personalidad, paleta y memoria asociada. En segundo lugar, funciona como **invitación a la exploración guiada**: el mapa visual de Kanto y la asociación de Pokémon a zonas geográficas convierten la consulta de datos en un paseo por un territorio familiar, recuperando la sensación de aventura que define la experiencia original de la franquicia. En tercer lugar, sirve como **motor de recurrencia y hábito** a través del "Pokémon del día": un pequeño ritual diario que da al usuario una razón concreta para volver a abrir la aplicación cada veinticuatro horas.

En términos de resultado de negocio, esta funcionalidad debe entregar al usuario la sensación de que PokéApp "entiende" el universo Pokémon como él lo entiende: organizado por mundos, por aventuras y por épocas, y no como una lista plana e indiferenciada. Debe ofrecer un punto de entrada distinto para cada perfil de usuario —el nostálgico que quiere volver a "su" generación, el explorador que quiere descubrir territorios nuevos, el visitante recurrente que vuelve por su dosis diaria de descubrimiento— y debe hacerlo sin fricción, sin instrucciones y respetando escrupulosamente el imaginario de la franquicia.

Este documento desarrolla la justificación de negocio, el conocimiento de usuario, las necesidades funcionales y los criterios con los que se considerará que la funcionalidad cumple su propósito. No prescribe soluciones técnicas: el *cómo* queda explícitamente en manos del equipo de desarrollo.

---

## 2. Contexto de negocio y justificación estratégica

### 2.1 Por qué la organización por regiones y generaciones importa al negocio

Todo producto de catálogo se enfrenta tarde o temprano al mismo problema: a medida que crece el volumen de contenido, una lista única deja de ser navegable y empieza a abrumar. La organización por regiones y generaciones es la respuesta natural de PokéApp a este reto, pero su valor va mucho más allá de la mera ergonomía de navegación. En el universo Pokémon, la generación es una de las dimensiones más cargadas de identidad y de emoción. Cada generación coincide con una etapa de los videojuegos, de la serie de animación y, sobre todo, de la vida del aficionado. Hablar de "los Pokémon de Kanto" no es hablar de un rango numérico: es evocar una época, una banda sonora, unas tardes concretas de la infancia o adolescencia de millones de personas.

El negocio reconoce que esta carga emocional es uno de los activos más valiosos del producto. Una funcionalidad que la canalice correctamente no solo organiza el contenido: convierte un acto utilitario (consultar Pokémon) en un acto identitario (volver a *mi* región, descubrir la región que no viví). Por eso esta funcionalidad no debe entenderse como una utilidad de filtrado, sino como una **experiencia de pertenencia y descubrimiento**.

### 2.2 Encaje con la estrategia de salida a mercado

El equipo de negocio ha priorizado llegar a mercado rápido con algo funcional. En ese marco, la versión inicial del producto se centra en los Pokémon de la primera generación (Kanto), lo que plantea un equilibrio delicado para esta funcionalidad: debe diseñarse pensando en un mundo multirregión y multigeneración, pero entregando valor real desde el primer momento aunque el contenido disponible se concentre, de partida, en Kanto.

La consecuencia estratégica es clara. La Pokédex por regiones debe nacer **preparada para crecer**: la presencia visible de pestañas o selectores de futuras generaciones (Johto, Hoenn y sucesivas) comunica ambición y promesa de recorrido, aunque en la primera entrega solo Kanto esté plenamente poblado. Esta promesa visible es, en sí misma, una herramienta de retención: el usuario percibe que el producto tiene futuro y que merece la pena quedarse a verlo crecer.

### 2.3 El "Pokémon del día" como motor de hábito

El "Pokémon del día" merece una mención estratégica propia. En la economía de la atención, el reto principal de cualquier producto sin necesidad funcional urgente es **generar recurrencia**: dar al usuario una razón para volver cuando no tiene una tarea concreta que resolver. El "Pokémon del día" es precisamente eso: un pequeño gancho de novedad diaria, un motivo de regreso de bajo coste y alto encanto. El hecho de que sea el mismo Pokémon para todos los usuarios durante las veinticuatro horas de cada jornada lo convierte además en un posible **tema de conversación compartida** ("¿has visto el Pokémon de hoy?"), abriendo la puerta a la viralidad social y a la futura funcionalidad de compartir (F-15).

### 2.4 Impacto en las métricas de negocio

El equipo de negocio de PokéVentures S.L. identifica esta funcionalidad como una de las de mayor influencia sobre las métricas de recurrencia y profundidad:

- **Recurrencia diaria (DAU / usuarios que vuelven):** el "Pokémon del día" es la palanca más directa sobre el regreso diario al producto.
- **Profundidad de exploración:** la organización por regiones y el mapa de Kanto invitan a explorar más Pokémon por sesión que una lista plana.
- **Retención a medio plazo:** la promesa de regiones futuras da al usuario una razón para no "dar por terminado" el producto.
- **Conexión emocional y afinidad de marca:** segmentar por generación refuerza el vínculo identitario, que es el cimiento de la fidelidad.
- **Conversión a funcionalidades sociales:** un contenido diario y singular alimenta de forma natural el deseo de compartir.

### 2.5 Coste de oportunidad de no hacerlo bien

Conviene explicitar qué perdemos si esta funcionalidad se entrega a medias. Un selector de generaciones que muestre pestañas vacías sin explicación comunica un producto inacabado y frustra la promesa de recorrido. Un mapa de Kanto pobre o confuso desperdicia el activo emocional más potente de la franquicia y lo convierte en mero adorno. Un "Pokémon del día" que cambie de forma errática, que se repita con demasiada frecuencia o que no sea consistente entre usuarios pierde su capacidad de generar hábito y conversación. En los tres casos, el daño trasciende la funcionalidad: erosiona la percepción de cuidado y autenticidad que sostiene todo el producto.

---

## 3. Objetivos de producto y resultados esperados

Esta funcionalidad persigue objetivos concretos y medibles, expresados deliberadamente como *resultados* deseados, no como soluciones.

### 3.1 Objetivo principal

Que cualquier usuario pueda explorar el universo Pokémon organizado por su dimensión más significativa —la región y la generación de origen— y encuentre cada día una razón fresca para volver, sintiendo que el producto respeta y celebra el imaginario de la franquicia.

### 3.2 Objetivos secundarios

- **OR-1 — Pertenencia:** el usuario puede volver con facilidad a "su" generación y reconocerla como un territorio con identidad propia.
- **OR-2 — Descubrimiento guiado:** el usuario explora los Pokémon de una región a través de una experiencia visual y geográfica, no solo de una lista.
- **OR-3 — Recurrencia:** el usuario tiene un motivo concreto y agradable para volver cada día.
- **OR-4 — Promesa de recorrido:** el usuario percibe que el producto cubre un universo amplio y en expansión, más allá del contenido disponible hoy.

### 3.3 Resultados esperados (a modo de OKR)

> **Objetivo:** La Pokédex por regiones convierte la exploración en una experiencia identitaria, guiada y recurrente.
>
> - **KR-1:** Que una proporción significativa de usuarios interactúe con el selector de región o generación al menos una vez por sesión.
> - **KR-2:** Que el "Pokémon del día" genere un volumen relevante de regresos diarios atribuibles a esa pieza.
> - **KR-3:** Que el mapa de Kanto reciba un uso apreciable como vía alternativa de exploración frente a la lista convencional.
> - **KR-4:** Que la experiencia sea satisfactoria y coherente tanto en móvil como en escritorio, sin diferencias de calidad percibida.

Los umbrales numéricos concretos los fijará negocio en función de los datos de los primeros despliegues; este documento establece la dirección, no las cifras definitivas.

---

## 4. Investigación de usuario y discovery

Durante la fase de discovery, el equipo de producto realizó entrevistas y sesiones de observación con una muestra representativa de potenciales usuarios, con especial atención a su relación emocional con las distintas generaciones. A continuación se sintetizan los hallazgos más relevantes para esta funcionalidad. Estos hallazgos justifican las necesidades funcionales recogidas más adelante; no dictan cómo resolverlas.

### 4.1 Hallazgos cualitativos

**Hallazgo 1 — La generación es un marcador biográfico, no un filtro.** Los usuarios no piensan en las generaciones como rangos de números, sino como épocas de su vida. Frases recurrentes en las entrevistas: "yo soy de la primera, los demás no me los sé", "mi generación es la de Hoenn porque jugué a Rubí". La implicación de negocio es que las regiones deben presentarse con identidad y personalidad propias, no como meras etiquetas neutras.

**Hallazgo 2 — Kanto tiene un estatus simbólico especial.** Incluso entre usuarios jóvenes que crecieron con generaciones posteriores, Kanto se reconoce como "el origen", el territorio fundacional. Esto justifica que el mapa visual y la experiencia más cuidada se concentren, en la versión inicial, en Kanto.

**Hallazgo 3 — El mapa despierta la memoria de la aventura.** Al mostrarse bocetos del concepto de mapa, los usuarios reaccionaron con entusiasmo evocando rutas, ciudades y los Pokémon que encontraban en cada zona. La geografía no es decoración: es un disparador de recuerdos y un modo de exploración profundamente arraigado en la experiencia original.

**Hallazgo 4 — La novedad diaria engancha si es ligera y fiable.** Ante la idea del "Pokémon del día", la reacción fue muy positiva, con dos condiciones expresadas con claridad: que sea una sorpresa agradable y de bajo compromiso (no una tarea ni una obligación), y que sea consistente —que "el de hoy" sea de verdad el mismo durante todo el día y no cambie a cada recarga.

**Hallazgo 5 — Las pestañas vacías frustran.** Cuando se planteó la idea de mostrar generaciones futuras todavía no disponibles, los usuarios pidieron que se comunicara con honestidad ("próximamente") en lugar de ofrecer pestañas que parecen activas pero no muestran nada. Una promesa clara ilusiona; una promesa rota o ambigua decepciona.

### 4.2 Hallazgos cuantitativos

- Una amplia mayoría de los entrevistados fue capaz de nombrar "su" generación sin dudar, lo que confirma la fuerza del anclaje generacional.
- Una proporción muy alta declaró que volvería a abrir una aplicación de Pokémon "si cada día le mostrara algo nuevo y breve", validando la hipótesis del contenido diario.
- Una mayoría notable manifestó preferencia por explorar Kanto "como en los juegos", a través de su geografía, frente a una simple lista ordenada por número.
- Casi la totalidad consideró importante o imprescindible que la asignación de generaciones y regiones fuera fiel y correcta, sin errores que rompieran la credibilidad.

### 4.3 Implicaciones para el producto

De los hallazgos anteriores se desprende un mandato de producto: la organización por regiones debe tener identidad y personalidad, debe poner a Kanto y su mapa en el centro de la experiencia inicial, debe ofrecer una novedad diaria ligera, agradable y consistente, y debe comunicar con honestidad qué contenido está disponible y cuál llegará en el futuro. Cómo se logre cada una de estas cosas es una decisión del equipo de desarrollo.

---

## 5. Personas y arquetipos de usuario

### 5.1 Persona primaria — "El nostálgico de generación"

**Nombre:** Carlos, 31 años.
**Contexto:** creció con la primera generación. Para él, "Pokémon" es Kanto y poco más. Entra a PokéApp buscando reencontrarse con un territorio que asocia a su infancia.
**Necesidad respecto a esta funcionalidad:** poder situarse de inmediato en "su" generación, recorrer Kanto y, si es posible, hacerlo a través de su geografía, como cuando jugaba.
**Qué le haría volver:** la fidelidad del mapa, el reconocimiento de las zonas y los Pokémon asociados a ellas.
**Qué le expulsaría:** una representación pobre o inexacta de Kanto, o que su generación se presente como una lista plana sin alma.

### 5.2 Persona secundaria — "La exploradora de mundos"

**Nombre:** Lucía, 24 años.
**Contexto:** conoce varias generaciones y disfruta comparando regiones. Le interesa el universo Pokémon como un todo geográfico y le gusta descubrir qué criaturas pertenecen a cada mundo.
**Necesidad respecto a esta funcionalidad:** un selector de regiones y generaciones claro que le permita saltar entre territorios y entender qué pertenece a cada uno.
**Qué le haría volver:** la promesa de nuevas regiones y la posibilidad de recorrer el universo por mundos.
**Qué le expulsaría:** un selector confuso, o pestañas que parecen activas pero no llevan a ningún sitio.

### 5.3 Persona terciaria — "El visitante de hábito"

**Nombre:** Marc, 16 años.
**Contexto:** no busca nada en concreto, pero le gusta abrir aplicaciones que le ofrecen una pequeña dosis diaria de novedad. Entró por curiosidad y se queda por el ritual.
**Necesidad respecto a esta funcionalidad:** una razón fresca y breve para volver cada día, sin compromiso ni esfuerzo.
**Qué le haría volver:** el "Pokémon del día" como microrritual agradable y compartible.
**Qué le expulsaría:** que el contenido diario sea repetitivo, incoherente o se sienta irrelevante.

### 5.4 Matriz de prioridad

Para esta funcionalidad, las tres personas se atienden simultáneamente, pero ante un conflicto de diseño la prioridad es: **nostálgico de generación ≈ visitante de hábito > exploradora de mundos**. La razón es doble. Por un lado, en la versión inicial el contenido se concentra en Kanto, lo que da centralidad al nostálgico. Por otro, el motor de recurrencia (el "Pokémon del día") es la apuesta de mayor retorno a corto plazo, lo que eleva al visitante de hábito. Las necesidades de la exploradora de mundos se atenderán plenamente a medida que se incorporen nuevas regiones.

---

## 6. Jobs to be done

Más allá de las personas, conviene expresar las "tareas" que el usuario "contrata" a esta funcionalidad para que realice. Cada *job* describe una motivación, no una solución.

- **JTBD-1:** *Cuando* abro la aplicación, *quiero* poder ir directamente a la generación o región que me importa, *para* explorar el territorio con el que tengo un vínculo emocional sin recorrer todo lo demás.
- **JTBD-2:** *Cuando* exploro Kanto, *quiero* hacerlo a través de su geografía y sus zonas, *para* revivir la sensación de aventura que recuerdo de los juegos.
- **JTBD-3:** *Cuando* quiero descubrir qué Pokémon pertenecen a cada mundo, *quiero* cambiar de región o generación con facilidad, *para* entender cómo se organiza el universo Pokémon.
- **JTBD-4:** *Cuando* entro en la aplicación cada día, *quiero* encontrar algo nuevo y breve, *para* tener un pequeño motivo agradable de regreso.
- **JTBD-5:** *Cuando* veo regiones que aún no están disponibles, *quiero* entender qué llegará en el futuro, *para* saber que el producto crece y merece que me quede.
- **JTBD-6:** *Cuando* algo me llama la atención —una zona del mapa o el Pokémon del día—, *quiero* profundizar en ese Pokémon, *para* conocer sus detalles.

---

## 7. Escenarios y recorridos de usuario

**Escenario A — Vuelta a la generación propia.** Carlos abre la aplicación y quiere ir directamente a Kanto. El selector de generaciones debe permitirle situarse en su territorio de inmediato y mostrarle los Pokémon de esa generación de forma reconocible. *Resultado esperado:* Carlos siente que la aplicación "habla su idioma generacional" y empieza a explorar sin fricción.

**Escenario B — Exploración por el mapa de Kanto.** Carlos descubre que puede explorar Kanto a través de un mapa. Recorre las zonas, reconoce ciudades y rutas, y al detenerse en una zona ve los Pokémon asociados a ella. *Resultado esperado:* la exploración se convierte en un paseo evocador, no en una consulta de catálogo.

**Escenario C — Salto entre regiones.** Lucía quiere comparar mundos. Cambia de una región a otra mediante el selector y entiende sin esfuerzo qué Pokémon pertenecen a cada una. Al llegar a una región todavía no disponible, recibe un mensaje claro de "próximamente". *Resultado esperado:* Lucía comprende la estructura del universo y percibe la promesa de crecimiento sin sentirse engañada.

**Escenario D — Ritual diario.** Marc abre la aplicación por costumbre. En la portada encuentra el "Pokémon del día", distinto al de ayer, que despierta su curiosidad. Lo observa, quizá entra en su detalle, quizá piensa en compartirlo. *Resultado esperado:* Marc obtiene su dosis diaria de novedad y refuerza el hábito de volver.

**Escenario E — Consistencia del Pokémon del día.** Marc abre la aplicación por la mañana y la vuelve a abrir por la tarde. En ambos casos, el "Pokémon del día" es el mismo, lo que le transmite que se trata de una elección intencionada y compartida, no de un azar caprichoso. *Resultado esperado:* el contenido diario gana credibilidad y se consolida como ritual fiable.

**Escenario F — Exploración como antesala de otra funcionalidad.** Un usuario llega a una región concreta con la intención de marcar favoritos (F-05), comparar (F-06) o armar un equipo (F-09) con Pokémon de esa generación. La organización por regiones debe facilitar ese salto sin convertirse en un obstáculo. *Resultado esperado:* la funcionalidad actúa como punto de partida temático, no como barrera.

---

## 8. Historias de usuario

A continuación se desglosan las historias que componen esta funcionalidad, en el formato "Como [rol], quiero [necesidad] para [beneficio]". Los criterios se expresan desde la perspectiva del usuario y del negocio.

### HU-18.1 — Elegir generación o región

> **Como** usuario con un vínculo hacia una generación concreta,
> **quiero** seleccionar la generación o región que me interesa,
> **para** explorar únicamente los Pokémon de ese mundo.

**Criterios (perspectiva de usuario):**
- Puedo elegir entre las generaciones o regiones disponibles de forma clara.
- Al elegir una, veo los Pokémon que le corresponden.
- Entiendo en todo momento qué generación o región estoy viendo.

### HU-18.2 — Reconocer las regiones futuras

> **Como** usuario interesado en el universo completo,
> **quiero** ver qué regiones llegarán más adelante,
> **para** saber que el producto crece y qué puedo esperar.

**Criterios:**
- Las regiones aún no disponibles se identifican con honestidad (p. ej. "próximamente").
- No se me ofrece como activo un contenido que todavía no existe.

### HU-18.3 — Explorar Kanto a través de su mapa

> **Como** usuario nostálgico,
> **quiero** recorrer un mapa visual de Kanto,
> **para** revivir la aventura y descubrir los Pokémon asociados a cada zona.

**Criterios:**
- El mapa de Kanto es reconocible y fiel al imaginario de la franquicia.
- Puedo identificar zonas dentro del mapa.
- Al fijarme en una zona, puedo ver los Pokémon asociados a ella.

### HU-18.4 — Descubrir el Pokémon del día

> **Como** visitante recurrente,
> **quiero** encontrar un "Pokémon del día" en la portada,
> **para** tener una pequeña novedad agradable cada vez que vuelvo.

**Criterios:**
- En la portada aparece un Pokémon destacado como "del día".
- El Pokémon del día se mantiene igual durante toda la jornada.
- Al día siguiente, el Pokémon del día es distinto.

### HU-18.5 — Confiar en la consistencia del Pokémon del día

> **Como** usuario que abre la aplicación varias veces al día,
> **quiero** que el Pokémon del día no cambie cada vez que entro,
> **para** percibirlo como una elección intencionada y fiable.

**Criterios:**
- Múltiples visitas en la misma jornada muestran el mismo Pokémon del día.
- El cambio se produce con el cambio de día, no de forma errática.

### HU-18.6 — Saltar al detalle desde cualquier punto

> **Como** usuario al que le ha llamado la atención un Pokémon,
> **quiero** acceder a su detalle desde la región, el mapa o el Pokémon del día,
> **para** profundizar en él cuando me interesa.

**Criterios:**
- Desde la vista de región, el mapa o el Pokémon del día puedo llegar al detalle de un Pokémon.
- La transición es natural y reversible (puedo volver a donde estaba).

---

## 9. Necesidades funcionales

Esta sección describe **qué** debe hacer la funcionalidad, expresado como necesidades y comportamientos observables. No se prescribe la implementación.

### 9.1 Selección de generación o región

- El usuario debe poder elegir entre generaciones o regiones mediante un mecanismo de selección claro (pestañas, selector u otro elemento equivalente, a criterio del equipo).
- Al seleccionar una generación o región, deben mostrarse los Pokémon que le corresponden.
- El usuario debe saber en todo momento qué generación o región está visualizando.
- El selector debe ofrecer una experiencia coherente con independencia del número de regiones disponibles.

### 9.2 Comunicación del contenido disponible y futuro

- El producto debe comunicar con honestidad qué generaciones o regiones están disponibles y cuáles llegarán más adelante.
- Las regiones aún no disponibles no deben presentarse como activas; deben señalarse de forma clara (por ejemplo, como "próximamente").
- La presencia de regiones futuras debe transmitir promesa de recorrido sin generar frustración.

### 9.3 Mapa visual de Kanto

- Debe ofrecerse una representación visual del mapa de Kanto, reconocible y fiel al imaginario de la franquicia.
- El mapa debe permitir identificar zonas y asociar Pokémon a cada zona.
- La exploración mediante el mapa debe ser una vía alternativa y complementaria a la exploración por lista, no un sustituto obligatorio.
- En la versión inicial, esta experiencia geográfica se concentra en Kanto.

### 9.4 Pokémon del día

- En la portada debe destacarse un "Pokémon del día".
- El Pokémon del día debe permanecer constante a lo largo de toda una misma jornada.
- El Pokémon del día debe cambiar con el cambio de día.
- La elección del Pokémon del día debe ser consistente para todos los usuarios en una misma jornada, de modo que pueda convertirse en tema compartido.
- El Pokémon del día debe presentarse de forma atractiva y permitir el acceso a su detalle.

### 9.5 Continuidad hacia el detalle y otras funcionalidades

- Desde la vista de región, desde el mapa y desde el Pokémon del día, el usuario debe poder acceder al detalle de cualquier Pokémon mostrado.
- El acceso al detalle y el regreso a la vista de origen deben ser naturales y predecibles.
- La organización por regiones debe servir de soporte cómodo para favoritos (F-05), comparación (F-06) y construcción de equipos (F-09) acotados a una generación.

### 9.6 Comunicación de actividad y gestión de fallos

- Ante cualquier espera (carga de una región, del mapa o del Pokémon del día), la interfaz debe comunicar que está trabajando.
- Si la obtención de datos falla, debe mostrarse un mensaje amable, honesto y no técnico, con una vía sencilla de reintento.
- Un fallo puntual (por ejemplo, una imagen que no carga en una zona del mapa) no debe romper el resto de la experiencia.

### 9.7 Alcance del contenido

- El alcance de la versión inicial concentra el contenido plenamente poblado y la experiencia geográfica en la primera generación (Kanto), tal como establece el documento de requisitos maestro, dejando las regiones sucesivas como promesa visible de futuro.

---

## 10. Expectativas de experiencia

Estas expectativas describen la *calidad percibida* deseada, no técnicas concretas.

- **Identidad de cada mundo:** cada región o generación debe percibirse con personalidad propia, no como una etiqueta neutra.
- **Evocación:** el mapa de Kanto debe despertar la memoria de la aventura, no limitarse a ser un fondo decorativo.
- **Ritualidad agradable:** el Pokémon del día debe sentirse como un pequeño regalo diario, ligero y sin compromiso.
- **Fiabilidad del contenido diario:** el usuario debe percibir el Pokémon del día como una elección intencionada y estable, no como un azar caprichoso.
- **Honestidad de la promesa:** lo que aún no está disponible debe comunicarse con transparencia, ilusionando en lugar de decepcionar.
- **Adaptación al dispositivo:** la experiencia, incluido el mapa, debe ser de primera categoría tanto en móvil como en escritorio, sin que ninguno se perciba como "el pariente pobre".
- **Accesibilidad:** la funcionalidad debe ser utilizable por el mayor número de personas posible, incluyendo quienes navegan sin ratón o con apoyos de accesibilidad. (Ver requisitos no funcionales del documento maestro.)

---

## 11. Reglas de negocio

- **RN-1:** En la versión inicial, el contenido plenamente disponible y la experiencia geográfica (mapa) se concentran en la primera generación (Kanto).
- **RN-2:** Las generaciones o regiones aún no disponibles deben presentarse de forma honesta (como "próximamente"), nunca como activas y vacías.
- **RN-3:** La asignación de cada Pokémon a su generación y región de origen debe ser fiel y correcta, respetando la nomenclatura y los hechos canónicos de la franquicia.
- **RN-4:** El "Pokémon del día" debe ser el mismo para todos los usuarios durante una misma jornada y cambiar con el cambio de día.
- **RN-5:** El "Pokémon del día" no debe cambiar dentro de una misma jornada por el hecho de recargar o reabrir la aplicación.
- **RN-6:** El mapa de Kanto debe ser reconocible y fiel al imaginario de la franquicia, sin representaciones que rompan la credibilidad.
- **RN-7:** Ningún mensaje dirigido al usuario debe ser de naturaleza técnica ni atribuirle a él la responsabilidad de un fallo.

---

## 12. Criterios de aceptación

La funcionalidad se considerará completa cuando se cumplan los siguientes criterios, expresados como resultados observables.

### 12.1 Funcionales

- [ ] El usuario puede seleccionar entre las generaciones o regiones mediante un mecanismo claro.
- [ ] Al seleccionar una generación o región disponible, se muestran los Pokémon que le corresponden.
- [ ] El usuario sabe en todo momento qué generación o región está viendo.
- [ ] Las regiones aún no disponibles se identifican con honestidad y no se presentan como activas.
- [ ] Existe un mapa visual de Kanto reconocible, que permite identificar zonas y los Pokémon asociados a ellas.
- [ ] La portada muestra un "Pokémon del día".
- [ ] El "Pokémon del día" se mantiene constante durante toda la jornada y cambia al día siguiente.
- [ ] El "Pokémon del día" es el mismo para todos los usuarios en una misma jornada.
- [ ] Desde la región, el mapa y el Pokémon del día, el usuario puede acceder al detalle de un Pokémon y volver a su punto de origen.

### 12.2 De experiencia

- [ ] Cada región o generación se percibe con identidad propia.
- [ ] El mapa de Kanto resulta evocador y fiel a la franquicia.
- [ ] El Pokémon del día se percibe como una novedad agradable y fiable.
- [ ] La experiencia es satisfactoria tanto en móvil como en escritorio, incluido el mapa.
- [ ] Un fallo puntual (p. ej. una imagen) no rompe el resto de la experiencia.

### 12.3 De negocio

- [ ] La organización por regiones refuerza el vínculo emocional del usuario con "su" generación.
- [ ] El Pokémon del día genera regresos diarios atribuibles a esa pieza.
- [ ] La presencia de regiones futuras comunica promesa de recorrido sin frustrar.

---

## 13. Métricas de éxito e indicadores

Para evaluar si la funcionalidad cumple su propósito en producción, se recomienda observar (respetando la privacidad y sin recabar datos personales):

- **Uso del selector de región/generación:** proporción de sesiones en las que el usuario interactúa con el selector. *Indica que la organización por mundos aporta valor.*
- **Regresos diarios atribuibles al Pokémon del día:** medida de la capacidad de esta pieza para generar hábito. *Indicador clave de recurrencia.*
- **Uso del mapa de Kanto:** proporción de usuarios que exploran a través del mapa frente a la lista. *Valida la hipótesis de la exploración geográfica.*
- **Conversión a detalle desde cada vía:** desde región, mapa y Pokémon del día. *Indica cuál de los caminos de exploración resulta más efectivo.*
- **Interés por regiones futuras:** interacciones con las pestañas "próximamente". *Mide la fuerza de la promesa de recorrido y ayuda a priorizar qué región incorporar primero.*
- **Reparto móvil / escritorio:** para validar la calidad de la experiencia, especialmente del mapa, en cada formato.

Los umbrales de éxito concretos los definirá negocio a partir de los datos de los primeros despliegues.

---

## 14. Dependencias e interacciones con otras funcionalidades

Esta funcionalidad es transversal a la experiencia de exploración y se relaciona con buena parte del backlog. Estas relaciones deben tenerse en cuenta para no diseñar la funcionalidad de forma que dificulte su evolución.

- **F-01 (Listado principal):** la organización por regiones es una forma alternativa y complementaria de presentar el conjunto que el listado muestra; ambas deben convivir de forma coherente.
- **F-02 (Detalle):** región, mapa y Pokémon del día son orígenes de tráfico hacia el detalle. Las transiciones deben ser naturales.
- **F-03 (Búsqueda) y F-04 (Filtro por tipo):** la selección de región o generación debe poder combinarse de forma coherente con la búsqueda y el filtrado, sin contradicciones para el usuario.
- **F-05 (Favoritos):** acotar a una generación es un contexto natural para marcar favoritos.
- **F-06 (Comparador) y F-09 (Constructor de equipo):** explorar por región facilita comparar o armar equipos temáticos de una misma generación.
- **F-10 (Modo oscuro):** la presentación, incluido el mapa de Kanto, debe ser igual de cuidada en ambos temas.
- **F-13 (Modo offline):** el Pokémon del día y el contenido ya visitado de una región deben comportarse de forma razonable sin conexión.
- **F-14 (Animaciones):** las transiciones entre regiones, la entrada al mapa y la aparición del Pokémon del día son un escaparate natural para el cuidado visual del producto.
- **F-15 (Compartir):** el Pokémon del día es un candidato idóneo para ser compartido socialmente.

> **Nota:** estas dependencias describen *qué* debe poder convivir con esta funcionalidad, no *cómo* debe construirse para lograrlo.

---

## 15. Riesgos de negocio y mitigaciones

| Riesgo | Impacto en negocio | Mitigación (a nivel de producto) |
|--------|--------------------|----------------------------------|
| Pestañas de regiones futuras vacías y sin explicación | Sensación de producto inacabado, frustración | Comunicar "próximamente" con honestidad; no presentar como activo lo que no existe |
| El mapa de Kanto resulta pobre o poco fiel | Se desaprovecha el activo emocional más potente | Tratar la fidelidad y calidad del mapa como requisito de negocio, no como adorno |
| El Pokémon del día cambia de forma errática o se repite demasiado | Pérdida de credibilidad y de capacidad de generar hábito | Exigir consistencia diaria y compartida como criterio de aceptación de primer nivel |
| Asignación incorrecta de generación o región | Rotura de la credibilidad ante un público experto y exigente | Tratar la fidelidad canónica como regla de negocio innegociable |
| La experiencia del mapa queda por detrás en móvil | Se descuida a la mayoría de los usuarios | Exigir paridad de calidad móvil/escritorio, con atención específica al mapa |
| El Pokémon del día se percibe como obligación o tarea | Desgaste del ritual y abandono | Mantenerlo ligero, sorprendente y sin compromiso |
| Selector confuso al crecer el número de regiones | Degrada la exploración a medida que el producto madura | Validar que el mecanismo de selección escala con elegancia antes de cerrar la funcionalidad |

---

## 16. Preguntas abiertas para el equipo

Estas preguntas se dejan deliberadamente abiertas para que el equipo las resuelva durante el desarrollo, validándolas con negocio y, si procede, con usuarios:

1. ¿Cuál es la mejor forma de presentar la selección de regiones y generaciones (pestañas, selector u otro) para que resulte clara hoy y escale bien cuando haya muchas regiones?
2. ¿Qué nivel de detalle e interactividad del mapa de Kanto aporta más valor sin sobre-ingeniería, dado que el mapa parte de una imagen estática?
3. ¿Cómo debe representarse la asociación entre zonas del mapa y Pokómon para que sea clara y evocadora a la vez?
4. ¿Qué criterio de elección del "Pokémon del día" produce la sensación más agradable y variada, garantizando consistencia diaria y compartida entre usuarios?
5. ¿Conviene que el "Pokémon del día" pueda restringirse a la generación que el usuario está explorando, o debe ser siempre del universo completo disponible?
6. ¿Cómo debe comportarse la combinación de selección de región con la búsqueda y el filtrado para no confundir al usuario?
7. ¿Qué mensajes de "próximamente" resultan más ilusionantes y honestos para las regiones futuras? (Conviene validarlos con usuarios reales.)

---

## 17. Glosario

- **Generación:** cada una de las etapas en las que se organiza históricamente el universo Pokémon, con fuerte carga identitaria y biográfica para el aficionado.
- **Región:** territorio geográfico del mundo Pokémon asociado a una generación (Kanto, Johto, Hoenn, etc.).
- **Kanto:** región de la primera generación; territorio fundacional y foco de la versión inicial del producto.
- **Mapa de Kanto:** representación visual del territorio de Kanto que permite explorar los Pokémon asociados a cada zona.
- **Zona:** área identificable dentro del mapa (ciudad, ruta, etc.) a la que se asocian Pokémon.
- **Pokémon del día:** Pokémon destacado en la portada que se mantiene constante durante una jornada, es común a todos los usuarios y cambia cada día, concebido como motor de recurrencia.
- **Promesa de recorrido:** percepción del usuario de que el producto cubre un universo amplio y en expansión, más allá del contenido disponible hoy.
- **Anclaje generacional:** vínculo emocional del usuario con la generación que coincide con una etapa concreta de su vida.
- **Job to be done (JTBD):** la "tarea" o motivación que el usuario quiere satisfacer, expresada con independencia de la solución.
- **Recurrencia:** medida de la frecuencia con la que el usuario regresa al producto; objetivo central de esta funcionalidad.

---

*Documento de especificación de producto F-18 — PokéApp — PokéVentures S.L. — Katayuno, Junio 2026.*