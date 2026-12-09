# Mapa del sitio · Quinta Los Almendros

Versión 1.2 · 9 dic 2026 · versión del cliente (rama `cliente-real`, tag `v1.1-cliente-real`) · Versión 1.1 · 8 dic 2026 · ✅ aprobado por Gabs · Fuente de verdad para Claude Code: `docs/mapa.md`
Skills usadas: web-desde-cero, estructuras-web-profesionales, rendimiento-animaciones.

## 0. Datos base
- **Negocio:** quinta de eventos en Gutiérrez Zamora, Veracruz. Bodas, XV años, bautizos y eventos de empresa.
- **Objetivo del sitio:** que el visitante consulte su fecha por WhatsApp. Para OBSI: mostrarlo a dueños reales de salones.
- **Acción principal:** botón "Consultar fecha por WhatsApp". Abre WhatsApp con un mensaje ya escrito:
  `Hola, quiero consultar disponibilidad. Fecha: ___ · Evento: ___ · Invitados: ___`
  Número: variable única `whatsapp` en `src/data/sitio.ts` (hoy tiene un número de prueba; cambiarlo ahí por el real del cliente). No se muestra como texto en la página.
- **Capacidad:** salón techado 250 personas, jardín 400. (La demo decía "Hasta 300": se cambia a "Hasta 400 invitados".)
- **Versión del cliente (v1.1):** sin avisos de demo ni etiquetas "de ejemplo" (precios, opiniones, respuestas, fiestas, dirección). El pie dice "Quinta Los Almendros · Gutiérrez Zamora, Veracruz".
- **Stack:** Astro, sitio estático. Una sola página (`index.astro`), cada sección es un componente.

## 1. Marca (sale de la demo aprobada del Lab)
| Variable | Color | Uso |
|---|---|---|
| `--cal` | #EEEBE4 | Fondo general |
| `--selva` | #1F3326 | Texto, tarjetas activas |
| `--hoja` | #2E5A40 | Banda verde con ola |
| `--foco` | #E3A93C | Acento, monograma, banda dorada, botón principal |
| `--noche` | #111914 | Cierre oscuro |

- **Fuentes (locales, no Google Fonts):** Instrument Serif (títulos) e Instrument Sans (texto).
- **Monograma:** "LA" en Instrument Serif color Foco.
- **Curva única:** `--ease: cubic-bezier(.22,1,.36,1)`. Duraciones de 200 a 800 ms (excepciones aprobadas en el Lab: cortina 1000 ms, renglones 900 ms).
- **Ritmo claro/oscuro:** Cal → Hoja → Cal → … → Noche al final.

## 2. Secciones en orden (con animación ya ubicada)
Pesos: 🟢 ligera · 🟡 media. El número "A#" es el orden de rama del traspaso.

| # | Sección (id) | Objetivo | Contenido | Animación | Peso |
|---|---|---|---|---|---|
| 0 | Entrada | Primera impresión | Pantalla Noche con "LA" que late | A2 Cortina ondulada | 🟢 |
| 1 | Menú fijo (`nav`) | Ubicarse y cotizar desde cualquier punto | Monograma, Eventos · Paquetes · Espacios · Preguntas, botón "Consultar fecha" | Ninguna (solo sombra al bajar) | 🟢 |
| 2 | Inicio (`#inicio`) | Emoción + decir qué y dónde | Titular "Aquí empieza / la noche / [frase que rota]". Lado izq.: "Quinta para bodas y XV años en Gutiérrez Zamora, Veracruz." Botón WhatsApp. Cinta de 8 fotos | A3 Titular · A5 Rastro (solo mouse) · A4 Cinta | 🟡 |
| 3 | Banda verde (`#lugar`) | Lo práctico en 3 datos | "Un solo lugar para la ceremonia, la cena y la fiesta." Datos: Hasta 400 invitados · Jardín y salón techado · Estacionamiento propio. 2 fotos | A6 Ola + parallax | 🟢 |
| 4 | Marco → monograma (`#marco`) | Pieza estrella, presenta la galería | Video recorrido por el salón, se cierra en "LA". Fotos en 2 capas. "Galería" + enlace "Ver todas las fiestas" → `#eventos` | A7 ⭐ Marco + galería dispersa | 🟡 |
| 5 | Sobre la quinta (`#nosotros`) | Confianza | Párrafo "Una boda o unos XV años se esperan por años…". 3 columnas: foto · Qué cuidamos · Con quién trabajamos | A8 Palabra por palabra | 🟢 |
| 6 | Eventos (`#eventos`) | Ver que ya se hicieron fiestas así | "Fiestas que ya se vivieron aquí". 5 paneles: boda, XV, boda, bautizo, cena de empresa | A9 Acordeón (carrusel en celular) | 🟡 |
| 7 | Paquetes (`#paquetes`) | Comparar y elegir | **3 paquetes:** Esencial · Celebración (destacado) · Todo incluido. Cada uno: qué incluye, "desde $35,000 / $55,000 / $85,000", botón que manda el paquete en el mensaje de WhatsApp | A10 Escalera (grid de 3) | 🟢 |
| 8 | Espacios (`#espacios`) | Imaginar su fiesta ahí | Jardín principal (400) · Salón techado (250) · Pista y escenario · Terraza de cóctel | A11 Foto que sigue al cursor (miniatura fija en celular) | 🟢 |
| 9 | Preguntas (`#preguntas`) | Quitar dudas antes de escribir | 6 preguntas en acordeón nativo (`details`): horario, anticipo, qué incluye el montaje, si se puede traer banquete propio, lluvia, estacionamiento. | A1 Revelado de título | 🟢 |
| 10 | Ubicación (`#ubicacion`) | Saber cómo llegar | Dirección en Gutiérrez Zamora, horario de visitas, mapa | A1 Revelado. Mapa ilustrado en SVG hecho en código (calles, zona verde, pin dorado "LA", colores del sitio, 4:3) + botón "Abrir en Google Maps" (no iframe, para no cargar peso) | 🟢 |
| 11 | Cierre oscuro: opiniones (`#opiniones`) | Prueba social | "Lo que dicen las familias", mazo de 4 opiniones | A12 Fondo a Noche + mazo | 🟢 |
| 12 | Pie (`#fecha`) | Cerrar con la acción | "¿Ya tienen fecha?" + botón WhatsApp + sello giratorio. "Los Almendros" gigante. Banda dorada que corre: "Consultar fecha · Bodas · XV años" (sin número). Pie con nombre y ciudad | A12 Nombre letra por letra + banda + sello | 🟢 |

- **A1 (títulos con blur)** se aplica a todos los títulos h2 del sitio.
- **Paquetes, cambio respecto a la demo:** la demo tenía 4 tarjetas por tipo de evento (Boda, XV, Bautizo, Empresa). Ahora son 3 niveles. El tipo de evento se elige en el mensaje de WhatsApp. La escalera usa `70 px × número` con 3 tarjetas (0, 70, 140 px).
- **Paquetes, contenido propuesto:**
  - Esencial: renta del espacio 8 h, mobiliario, montaje básico, estacionamiento.
  - Celebración: lo anterior + iluminación decorativa, pista, sonido, coordinador del evento.
  - Todo incluido: lo anterior + banquete, mesa de postres, decoración floral, DJ.

## 3. Celular (390 px) y diseño propio bajo 820 px
- Menú: monograma + botón "Consultar fecha" visibles; enlaces en panel desplegable.
- Botón flotante de WhatsApp abajo a la derecha (44 px mínimo), visible después del inicio.
- Sin rastro de fotos ni foto que sigue al cursor (no hay mouse).
- Marco: foto en lugar de video. Acordeón: carrusel con scroll-snap.
- Modo lite: solo equipos débiles (deviceMemory <= 4 o hardwareConcurrency <= 4); los celulares buenos conservan el blur. En lite: sin blur.

## 4. Orden de construcción en Claude Code
1. Rama `base`: proyecto Astro, tokens, fuentes, todas las secciones con contenido y sin animación. Botón de WhatsApp funcionando.
2. Luego las 12 ramas `anim/…` en el orden del traspaso (de A1 a A12), una animación por rama y un commit por animación.

## 5. Fotos pendientes (Gemini, se hacen en el Lab)
Cinta 8 (16:9) · Banda 2 (4:5 y 4:3) · Video 8–12 s (16:9) + foto de respaldo · Galería 16 · Eventos 5 · Paquetes 3 (4:3) · Espacios 4 (4:5) · Sobre la quinta 1 (4:3) · Mapa (SVG en código, ya no es foto) · Imagen para compartir 1200×630.
Todas las fotos ya son reales (rama `fotos`); el mapa es SVG. Ya no queda ningún recuadro punteado en el sitio.

## 6. Dudas resueltas (8 dic)
1. WhatsApp de prueba: 521 000 000 0000, en una sola variable.
2. Precios de ejemplo con la etiqueta "precio de ejemplo". *(v1.1: se quitó la etiqueta; el número de prueba ya no se muestra, solo vive en `sitio.ts`.)*
