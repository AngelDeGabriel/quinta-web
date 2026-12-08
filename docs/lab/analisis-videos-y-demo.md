# Quinta de eventos: análisis de referencias y demo 🧪

Skills usadas: analisis-video-animacion + animation-vocabulary (análisis), animaciones-web (curva única y recetas), rendimiento-animaciones (semáforo), review-animations (revisión), frontend-design (diseño de la demo).

Demo: `eventos/salon-quinta-animaciones-demo.html` (también publicada como artifact).

## Nota sobre los archivos
Los dos .mov del 8-dic (`ScreenRecording_12-08-2026 02-07-54_1.mov` y `... 1 2.mov`) pesan exactamente 35,364,396 bytes y tienen la misma huella digital (md5 f0d79018…): son el mismo video del DJ. El video del estudio llegó después como `Grabación de pantalla 2026-12-08 a la(s) 2.10.27 a.m..mov` (40 s).

## Video A · sitio de DJ de bodas (cuadro por cuadro)

| # | Tiempo | Qué pasa | Técnica (nombre) | Propiedades | Duración y curva | Disparador |
|---|---|---|---|---|---|---|
| A1 | 0.0–0.5 s | Pantalla oscura con logo que late | Preloader | opacity | bucle | carga |
| A2 | 0.5–1.2 s | Un panel claro sube desde abajo con el borde de arriba ondulado y la onda se desplaza mientras sube | **Wave curtain reveal** (cortina ondulada) | translateY del panel + translateX de la onda | ~700 ms, ease-out fuerte | carga |
| A3 | 1.2–2.0 s | El titular entra renglón por renglón, desenfocado → enfocado | **Blur reveal + stagger por línea** | opacity, blur, translateY pequeño | ~600 ms por línea, ~120 ms entre líneas, ease-out | carga |
| A4 | 2.0–2.4 s | Foto sube detrás del texto | Reveal (fade + slide up) | opacity, translateY | ~500 ms | carga |
| A5 | 4.0–5.2 s | Banda verde con borde ondulado; la onda se mueve al hacer scroll | **Scroll-linked wave divider** | translateX de la onda | ligado al scroll | scroll |
| A6 | 6.2–7.0 s | Galería de paneles: uno ancho y los demás angostos; al pasar el mouse el panel crece y la foto cambia con un fundido desenfocado | **Expanding accordion gallery** | flex-grow (ancho), opacity/blur en foto | ~600 ms, ease-out | hover |
| A7 | 7.6–8.8 s | Fotos que van saliendo detrás del cursor y se deshacen en cuadritos | **Image trail** (rastro de imágenes) con salida pixelada | opacity, transform | ~600 ms cada foto | movimiento del mouse |
| A8 | 9.6–11.5 s | Cambio de página: el título del caso entra con blur; el video crece hasta casi toda la pantalla al bajar | **Page transition + scroll-driven scale (media expand)** | blur, scale | ligado al scroll | clic + scroll |
| A9 | 13.0 s | Testimonios como tarjetas apiladas y giradas | **Card stack** (mazo) | rotate, translate | — | clic |
| A10 | 13.5–15 s | Lista grande (Bodas, Empresas, Fiestas); al pasar el mouse sale una foto pequeña pegada al cursor y el renglón cambia a cursiva | **Hover image reveal / cursor follower** | transform (con retraso suave) | sigue al puntero | hover |
| A11 | 15.5 s | Cierre oscuro con llamado a reservar | Footer CTA | — | — | — |

## Video B · estudio de diseño (40 s, cuadro por cuadro)
| # | Tiempo | Qué pasa | Técnica (nombre) | Propiedades | Duración y curva | Disparador |
|---|---|---|---|---|---|---|
| B1 | 0–2 s | Titular gigante; la última palabra cambia (EXPERIENCE → SYSTEM → STORY) saliendo y entrando desenfocada | **Text rotator con blur** | opacity, blur, translateY | ~400 ms salida + ~500 ms entrada, cada ~2.5 s | tiempo |
| B2 | 2–3 s | Al recargar, cada renglón sube desde una ranura invisible (se ven letras cortadas a la mitad) | **Line mask reveal** | translateY dentro de overflow hidden | ~800 ms, stagger ~100 ms, ease-out fuerte | carga |
| B3 | 3–7 s | Fotos que salen donde pasa el cursor, encima del titular | **Image trail** | opacity, scale, rotate pequeño | entra ~300 ms, se va ~350 ms | mouse |
| B4 | todo el héroe | Fila de fotos abajo que corre sola | **Infinite marquee** | translateX lineal | continuo | tiempo |
| B5 | 9–14 s | "A studio for building together" fijo; un video dentro de dos corchetes [ ]; al bajar los corchetes se cierran, el video se recorta y los corchetes quedan como el logo, que se pinta rojo | **Scroll-driven frame collapse** (marco que se vuelve logo) con sección fija (sticky pin) | translateX de corchetes + clip-path del video + color | ligado al scroll | scroll |
| B6 | 14–20 s | Con el logo fijo, fotos sueltas suben a distintas velocidades | **Parallax scatter gallery** | translateY a distintas velocidades | ligado al scroll | scroll |
| B7 | 22–23 s | Párrafo grande aparece | Reveal | opacity, translateY | ~600 ms | scroll |
| B8 | 23–28 s | Tarjetas de servicios suben en escalera (cada una más abajo) y se alinean; la que tocas se pinta de rojo | **Staggered scroll cards (escalera)** + hover fill | translateY ligado al scroll, color de fondo | ligado al scroll | scroll + hover |
| B9 | 29–30 s | Toda la página pasa de clara a negra | **Background color shift** | background-color | ~700 ms | scroll |
| B10 | 30–32 s | Nombre gigante del estudio sube letra por letra + banda roja con el correo que corre | **Letter stagger mask reveal** + marquee | translateY por letra | ~800 ms, ~45 ms entre letras | scroll |

## Lo mejor de cada uno y cómo lo combiné (versión 2)
1. **Entrada:** cortina ondulada (A2) → renglones que suben desde una ranura (B2) → la última línea llega desenfocada y luego **rota** entre "que recordarán / de su boda / de sus XV años / bajo las estrellas" (B1) → cinta de fotos (B4).
2. **Rastro de fotos** al mover el mouse sobre el titular (A7 + B3: los dos sitios lo usan). Solo con mouse.
3. **Onda como sello** (A5): banda verde que se mueve con el scroll.
4. **Marco que se cierra y se vuelve monograma** (B5) + fotos dispersas que suben (B6). Es la pieza estrella. En el sitio real, los corchetes serían la forma del logo de la quinta.
5. **Galería acordeón** (A6), ahora con un pequeño zoom de la foto.
6. **Paquetes en escalera** (B8) que se pintan al tocarlos.
7. **Lista de espacios con foto flotante** (A10).
8. **Final:** la página se oscurece (B9), mazo de testimonios (A9), nombre gigante letra por letra (B10) y banda con "Consultar fecha" (B10).
Quitado: el video que crece (A8), porque el marco ya hace ese papel.

Curva única: `cubic-bezier(.22,1,.36,1)`. Colores, fuentes y "Quinta Demo" son **provisionales**.

## Cambios v3 (ajustes de Gabs)
- Entrada más lenta (~3 s en total) y ya no se asoma una franja oscura abajo: era la cortina, que no cubría toda la pantalla.
- Fotos del cursor: el texto del titular sigue visible encima y cambia a color claro donde pasa una foto (truco: copia del titular recortada por cada foto). Entran abriéndose desde el centro.
- Banda verde: dos fotos a la derecha que se mueven a distinta velocidad (parallax).
- Marco: los corchetes ya no quedan solos: adentro aparece el monograma "QD", sale el título "Galería" y las fotos empiezan a pasar antes.
- Nuevos efectos: párrafo que se ilumina palabra por palabra con el scroll y sello giratorio junto al botón del final.

## Comparación fina v4 (original vs. demo)
| Animación | En el video | En la demo v3 | Cambio v4 |
|---|---|---|---|
| Palabra que rota (B1) | Sale la palabra entera con blur (~250 ms) y la nueva entra **letra por letra** de izquierda a derecha con blur, sin moverse (~30 ms entre letras) | Entraba la palabra completa subiendo | Letra por letra con blur, 32 ms entre letras, sin desplazamiento |
| Rastro de fotos (B3) | Fotos más separadas, 2–3 visibles | Muy juntas, hasta 7 | Cada 140 px, máximo 5 |
| Marco → logo (B5) | Al cerrarse, el color entra **como cortina de arriba abajo** (~400 ms) y el título se queda gris | Color con fundido, título desaparecía | Cortina de color de arriba abajo (450 ms); título baja a gris y luego se va; sin la rayita del video al centro |
| Galería acordeón (A6) | La foto que se abre aparece desenfocada y se enfoca (~200–400 ms) | Solo zoom | Se agrega el enfoque (450 ms); sin blur en modo lite |
| Lista de espacios (A10) | El renglón cambia a cursiva | Solo se movía | Se mueve y cambia a cursiva |
| Cortina (A2) | ~450 ms | 1000 ms | Se queda en 1000 ms porque pediste una entrada más lenta |
| Renglones (B2) | ~400 ms, casi juntos | 900 ms, 160 ms entre renglones | Igual (más elegante para bodas) |
| Fondo oscuro y nombre gigante (B9, B10) | Coinciden | — | Sin cambios |
| Corrección técnica | — | Al saltar directo a una sección, a veces no se actualizaba | Ahora se actualiza en cuanto la sección entra en pantalla |

## Semáforo de rendimiento
| Animación | Peso | ¿Se traba? ¿dónde? | Optimización (se ve igual) |
|---|---|---|---|
| Cortina ondulada | 🟢 ligera | No | Solo transform; se borra al terminar |
| Renglones + palabra que rota | 🟡 media | Celulares de gama baja (blur en letras enormes) | Blur solo en una línea y se quita al terminar; modo lite sin blur |
| Rastro de fotos | 🟢 ligera | No | Máx. 6 fotos vivas, solo con mouse, fotos chicas (WebP ~30 KB) |
| Cinta infinita / banda | 🟢 ligera | No | Una animación CSS de transform |
| Onda con scroll | 🟢 ligera | No | Un solo rAF para todo lo ligado al scroll, solo si se ve |
| Marco que se cierra | 🟡 media | Tabletas viejas (clip-path sobre video) | Video corto 720p sin audio; en celular usar foto en vez de video |
| Fotos dispersas | 🟡 media | Celulares si las fotos son pesadas | 8 fotos máx., WebP chicas, translate3d |
| Galería acordeón | 🟡 media | Tabletas viejas (anima el ancho) | Máx. 5 paneles, contain; en celular es carrusel |
| Paquetes en escalera | 🟢 ligera | No | translateY por scroll |
| Foto flotante | 🟢 ligera | No | rAF que se apaga solo |
| Página que se oscurece | 🟢 ligera | No | Un solo cambio de color al entrar |
| Nombre letra por letra | 🟢 ligera | No | transform por letra, una sola vez |
| Texto que cambia de color sobre las fotos (v3) | 🟢 ligera | No | Cada foto lleva una copia clara del titular, alineada y recortada por la foto (máx. 7 vivas) |
| Fotos de la banda verde (v3) | 🟢 ligera | No | Parallax con translate3d, dos fotos a distinta velocidad |
| Párrafo que se ilumina palabra por palabra (v3) | 🟢 ligera | No | Solo opacity por palabra, ligado al scroll |
| Sello giratorio del pie (v3) | 🟢 ligera | No | Una animación CSS de rotate |

Revisión review-animations: sin `transition: all`, sin `scale(0)`, hover solo con mouse, movimiento reducido respetado (sin movimiento, el marco se queda quieto), entradas en ease-out. **Veredicto: Aprobar como demo**, pendiente de tus ajustes.

## Flujo con "Eventos Web"
1. Aquí ajustamos la demo hasta que la apruebes.
2. Te entrego **un paquete de traspaso** (.md): ficha de cada animación, el truco, peso y optimizaciones, en qué sección del mapa propongo ponerla, más la demo y la lista de recursos.
3. Lo llevas a "Eventos Web": ese proyecto lo encaja en su mapa y arma el prompt para Claude Code, **una animación por rama** (`anim/<nombre>`), probada sola antes de unirla.
