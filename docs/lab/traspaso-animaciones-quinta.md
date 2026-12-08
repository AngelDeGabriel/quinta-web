# Traspaso a Eventos Web: animaciones de Quinta Los Almendros ✅ aprobadas

**Del Lab de Animaciones al proyecto Eventos Web.** Gabs las aprobó el 8 de diciembre de 2026 (versión 6 de la demo). Salen de dos sitios de referencia: un DJ de bodas y un estudio de diseño. De esos sitios solo se tomaron las técnicas, no su marca, textos ni imágenes.

Este archivo explica qué es cada animación, dónde se propone ponerla y cuánto pesa. **Eventos Web decide la ubicación final con su mapa y arma el prompt de cada rama.**

- **Demo aprobada (fuente de verdad):** `eventos/salon-quinta-animaciones-demo.html`. Ábrela con un servidor local, nunca con file://. Tiene un botón "Repetir entrada".
- **Análisis cuadro por cuadro de los videos:** `eventos/analisis-videos-y-demo.md`.
- **Nombre:** Quinta Los Almendros (lo propuso Eventos Web) y monograma "LA".
- **Propuesta visual (Eventos Web puede ajustarla):**
  - Fuentes: Instrument Serif (títulos) e Instrument Sans (texto).
  - Colores: Cal #EEEBE4 (fondo), Selva #1F3326 (texto), Hoja #2E5A40 (banda), Foco #E3A93C (acento y monograma), Noche #111914 (cierre).
  - Si Eventos Web define otros colores, se usan sus tokens y no los hex de la demo. Las fuentes van locales en Astro, no desde Google Fonts.
- **Curva única de todo el sitio:** `cubic-bezier(.22,1,.36,1)`.
- **Fotos:** en la demo son degradados con luces. En el sitio van fotos de Gemini en WebP, de máximo 1200 px. Cada recuadro de la demo dice qué foto va y en qué formato.

---

## 1. Orden sugerido (una rama y un commit por animación)

Primero van las ligeras, que no dependen de nada; al final, las que necesitan fotos o una sección fija.

| Orden | Rama | Animación | Sección propuesta | Peso |
|---|---|---|---|---|
| 1 | `anim/curva-y-revelado` | Tokens de movimiento + títulos que aparecen con blur | Todo el sitio | 🟢 |
| 2 | `anim/cortina-entrada` | Cortina ondulada | Carga de la página | 🟢 |
| 3 | `anim/hero-titular` | Renglones con máscara + frase que rota letra por letra | Inicio (hero) | 🟡 |
| 4 | `anim/hero-cinta` | Cinta de fotos infinita | Inicio, abajo | 🟢 |
| 5 | `anim/hero-rastro` | Fotos tras el cursor con el texto que cambia de color | Inicio (solo con mouse) | 🟢 |
| 6 | `anim/banda-ola` | Ola ligada al scroll + 2 fotos con parallax | "Un solo lugar…" | 🟢 |
| 7 | `anim/marco-monograma` | ⭐ Marco que se cierra en el monograma + galería en 2 capas | Antes de la galería | 🟡 |
| 8 | `anim/parrafo-palabras` | Párrafo que se ilumina palabra por palabra + 3 columnas | Sobre la quinta | 🟢 |
| 9 | `anim/galeria-acordeon` | Galería acordeón con enfoque | Eventos / Galería | 🟡 |
| 10 | `anim/paquetes-escalera` | Paquetes que suben en escalera | Paquetes (3 según el mapa) | 🟢 |
| 11 | `anim/espacios-foto` | Lista con foto que sigue al cursor | Espacios | 🟢 |
| 12 | `anim/cierre-oscuro` | Página que se oscurece + mazo de testimonios + nombre gigante + banda + sello giratorio | Testimonios y pie | 🟢 |

---

## 2. Fichas (qué hace y cuál es el truco)

### 1. Títulos que aparecen · 🟢
Cada título pasa de opacity 0, translateY(24px) y blur(6px) a su estado normal en 700 ms. Se dispara con IntersectionObserver una sola vez. Al terminar, la clase `done` quita el blur.

### 2. Cortina ondulada · 🟢
Pantalla oscura con el nombre que late. Un panel color Cal sube desde abajo (translateY de 100% a 0 en 1000 ms). Su borde de arriba es un SVG con onda que se desliza de lado mientras sube. Después, fundido de 250 ms y el elemento se borra del DOM.
- **Truco:** el panel mide 120% de alto, así nunca se ve una franja abajo. El original dura ~450 ms; aquí es más lento porque Gabs lo pidió así.

### 3. Titular del hero · 🟡
- **Renglones:** cada renglón está dentro de un `overflow:hidden` y sube desde abajo (translateY 108% → 0) en 900 ms, con 160 ms entre renglones. El último llega además desenfocado (blur 14px → 0).
- **Frase que rota:** cada 2.6 s, la frase sale completa con blur (250 ms). La nueva entra letra por letra, cada letra pasa de blur(10px) a nítida en 480 ms, con 32 ms entre letras y sin moverse. Frases: "que recordarán", "de su boda", "de sus XV años", "bajo las estrellas".

### 4. Cinta infinita · 🟢
Fila de fotos duplicada que se mueve con translateX de 0 a -50% en 40 s, lineal. Se pausa con el mouse encima.

### 5. Rastro de fotos con texto que cambia de color · 🟢
Cada 140 px de movimiento del mouse sobre el hero sale una foto (máximo 5 vivas). Se abre desde el centro con clip-path en 320 ms y se cierra igual a los 750 ms.
- **Truco:** cada foto lleva dentro una **copia del titular en color claro**, alineada píxel a píxel con el original y recortada por la foto. Así las letras siguen visibles y cambian de color donde pasa la foto. Las fotos no se escalan ni giran, para que la copia no se desalinee. La frase que rota se actualiza también en las copias.
- **Solo con mouse.** En táctil no existe.

### 6. Banda verde con ola · 🟢
El borde ondulado de arriba se desliza de lado según el avance del scroll. A la derecha, dos fotos se mueven a distinta velocidad (parallax de 160 px y 60 px).

### 7. ⭐ Marco que se vuelve monograma · 🟡
Sección de 360vh con contenido fijo (sticky). Va en tres fases según el avance del scroll (p de 0 a 1):
1. **p 0–0.42:** dos corchetes enmarcan un video corto. Los corchetes se acercan (translateX) y el video se recorta desde los lados con clip-path inset al mismo tiempo.
2. **Al cerrarse:** el color dorado entra como cortina de arriba abajo en 450 ms (una copia dorada de los corchetes con clip-path). Aparece "LA" con "Quinta Los Almendros" sobre una placa color fondo. El logo se encoge a ~52% del alto de la pantalla y queda centrado. El título se va a gris.
3. **p 0.32–1:** pasan fotos en dos capas. Atrás van 6 fotos chicas y lentas que se esconden tras el logo; enfrente, 10 grandes y rápidas por los lados, cada una con su pie. Aparece "Galería" con el enlace "Ver todas las fiestas".
- **Al integrar:** si la quinta tiene logo propio, el marco puede tomar su forma (por ejemplo, un arco).

### 8. Párrafo palabra por palabra · 🟢
Cada palabra pasa de opacidad .15 a 1 según el scroll. Abajo van 3 columnas: foto, "Qué cuidamos" y "Con quién trabajamos", que aparecen con 90 ms entre ellas.

### 9. Galería acordeón · 🟡
5 paneles. El activo crece con flex-grow 5 en 650 ms, y su foto se enfoca (blur 10px → 0 en 450 ms). Los inactivos tienen un zoom de 1.15. Se activa con mouse, clic o foco de teclado. En celular es un carrusel con scroll-snap, sin animar el ancho.

### 10. Paquetes en escalera · 🟢
Al entrar en pantalla, cada tarjeta empieza más abajo que la anterior (70 px × su número) y se alinean según el scroll. Al pasar el mouse o tocar, se pintan de Selva. **El mapa tiene 3 paquetes:** ajustar el grid a 3.

### 11. Espacios con foto flotante · 🟢
La foto (4:5, 200 px) sigue al cursor con retraso suave: un requestAnimationFrame que se apaga solo. El nombre se mueve 16 px y pasa a cursiva. En celular, una miniatura fija va junto a cada renglón.

### 12. Cierre · 🟢
- Cuando el bloque final entra en pantalla, el fondo pasa a Noche en 700 ms.
- Mazo de testimonios: la tarjeta de arriba sale girando y pasa al fondo.
- "Los Almendros" gigante sube letra por letra (45 ms entre letras).
- Banda dorada que corre con "Consultar fecha · Bodas · XV años…" y sello circular que gira.
- **Testimonios:** los de la demo son de ejemplo. En un sitio real no se inventan; en la demo de portafolio se marcan como ejemplo.

---

## 3. Semáforo de peso (skill rendimiento-animaciones)

| Animación | Peso | ¿Se traba? ¿Dónde? | Optimización (se ve igual) |
|---|---|---|---|
| Titular con blur | 🟡 | Celulares de gama baja | Blur solo en una línea y se quita al terminar. Modo lite sin blur (táctil, <820 px, ≤4 GB, ≤4 núcleos) |
| Marco + galería | 🟡 | Tabletas viejas (clip-path sobre video) | Video de 8–12 s a 720p, sin audio, con póster y `preload="none"`. En celular, foto en vez de video. Fotos WebP chicas con translate3d |
| Acordeón | 🟡 | Tabletas viejas (anima el ancho) | Máx. 5 paneles, `contain: layout paint`. En celular, carrusel |
| Todo lo demás | 🟢 | No | Solo transform y opacity |

**Reglas para todo:**
- Un solo `requestAnimationFrame` para todo lo ligado al scroll, que solo calcula las secciones visibles (IntersectionObserver).
- `prefers-reduced-motion`: sin movimiento. El marco se queda quieto y la galería dispersa se oculta.
- Hover solo con `@media (hover:hover) and (pointer:fine)`.
- **Prueba de fluidez:** Chrome DevTools → Performance → CPU 4× slowdown. La meta es 60 fps, sin cuadros de más de 50 ms. Probar en 1280×800, 768×1024 y 390 px.

---

## 4. Recursos que faltan (Gemini)
Todas las fotos de la demo son marcadores. Cada recuadro dice qué foto va:
- **Cinta del hero (16:9, 8 fotos):** mesa de novios con luces colgantes, pista de noche, vals de XV en el jardín, ceremonia bajo el árbol, centro de mesa, fachada iluminada, brindis, novios al atardecer.
- **Banda verde:** novios en el jardín (4:5) y mesa puesta de noche (4:3).
- **Marco:** un video de 8–12 s con un resumen de boda (16:9), sin cortes.
- **Galería:** 16 fotos (4:3 y 4:5) con los pies de la demo.
- **Espacios:** jardín, salón techado, pista y escenario, terraza (4:5).
- **Paquetes:** 3 fotos 4:3.

Los prompts de Gemini se hacen en el Lab cuando se confirmen los colores y el estilo de las fotos.
