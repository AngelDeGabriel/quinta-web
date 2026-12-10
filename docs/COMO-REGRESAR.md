# Cómo ver las versiones y cómo regresar a una

Guía para Quinta Los Almendros. Todos los comandos se escriben en la terminal, dentro de la carpeta del proyecto (`quinta-web`).

> **Regla de oro:** aquí nunca se usa `git reset --hard` ni `git push --force`. Esos comandos borran historia. Para regresar se usa `git switch`, `git worktree` o `git revert`, que no borran nada.

---

## 1. Cómo está ordenado

| Qué | Nombre | Para qué sirve |
|---|---|---|
| Rama principal | `main` | La versión buena y actual del sitio. |
| Rama de la base | `base` | El sitio sin animaciones, tal como se construyó. |
| Ramas de animación | `anim/<nombre>` | Una por animación (por ejemplo `anim/cortina-entrada`). No se borran después de unirlas. |
| Etiquetas (tags) | `v0.N-<nombre>` | Una "foto" fija de `main` cada vez que se agrega una animación estable. |

Cada tag apunta al **merge** de esa animación en `main`, así que regresar a una versión o deshacer una animación siempre parte de un tag.

### Historial de versiones

| Tag | Qué agrega |
|---|---|
| `v0.1-base` | Sitio completo sin animaciones: 13 secciones, WhatsApp, celular y accesibilidad. |
| `v0.2-curva-y-revelado` | A1: caja de herramientas de movimiento (`src/scripts/movimiento.ts`) y títulos que aparecen con blur. Incluye también quitar Netlify y esta guía. |
| `v0.3-cortina-entrada` | A2: cortina ondulada de entrada (una vez por pestaña; `?intro` para verla de nuevo) y la promesa `entradaLista`. |
| `v0.4-hero-titular` | A3: renglones del titular que suben, frase que rota letra por letra (evento `frase:cambio`), textos laterales y botón que aparecen. |
| `v0.5-hero-cinta` | A4: cinta de fotos infinita (40 s) con pausa por mouse, teclado, fuera de vista y botón de pausa. |
| `v0.6-fotos-reales` | Fotos reales del cliente en todas las secciones (WebP con srcset, sin EXIF), video de 12 s en el marco con foto de respaldo y botón de pausa, e imagen para compartir. |
| `v0.7-hero-rastro` | A5: rastro de fotos tras el cursor en el inicio (solo con mouse) con una copia clara del titular dentro. También: el video del marco pasa a "Recorrido por el salón" (`recorrido-salon.mp4`). |
| `v0.8-banda-ola` | A6: la ola de la banda verde se desliza con el scroll y sus 2 fotos hacen parallax (160 y 60 px). |
| `v0.9-marco-galeria` | A7: con el scroll, el marco del video se cierra en el monograma "LA" y suben 16 fotos de la galería en 2 capas, con pies que describen cada foto. |
| `v0.10-nosotros-palabras` | A8: el párrafo de "Sobre la quinta" se ilumina palabra por palabra al bajar; el lector de pantalla lo lee completo una vez. |
| `v0.11-eventos-acordeon` | A9: en escritorio, el panel de Eventos con mouse, clic o foco se abre y su foto se enfoca; en celular sigue el carrusel. |
| `v0.12-paquetes-escalera` | A10: en escritorio, las 3 tarjetas de Paquetes entran en escalera (0, 70 y 140 px) y se alinean con el scroll; al pasar el mouse, Esencial y Todo incluido se pintan de Selva. |
| `v0.13-espacios-cursor` | A11: con mouse, la foto de cada espacio sigue al cursor con retraso suave y el nombre pasa a cursiva; con teclado, la foto queda fija junto a la fila; en celular, miniaturas. |
| `v1.0-sitio-completo` | A12: el cierre pasa a Noche al entrar, mazo de opiniones, "Los Almendros" letra por letra, banda dorada y sello que gira (con pausa). Sitio completo con las 12 animaciones. |
| `v1.1-cliente-real` | Versión para mostrar como web real del cliente: sin avisos de demo ni etiquetas "de ejemplo", banda sin número y mapa ilustrado en SVG en Ubicación. |
| `v1.2-netlify` | `site` en astro.config: https://quinta-losalmendros.netlify.app. Vuelven el canonical, og:url y og:image con URL absoluta. |
| `v1.3-celular` | En celular (< 820 px o táctil) todas las animaciones se ven: rastro con el dedo y pasada automática (A5), video del marco también en celular salvo lite o ahorro de datos (A7), carrusel que enfoca al deslizar (A9), escalera vertical (A10), cortina en miniaturas y fila activa (A11) y sello junto al botón (A12). |
| `v1.4-ux-celular` | Revisión de UX en celular: textos de 16 px (etiquetas en mayúsculas a 14 px), nada encimado ni bajo el WhatsApp, video ligero de 540p (1.45 MB) bajo 820 px, fotos más ligeras en pantallas de 3×, carrusel de Eventos con aviso y puntos, mazo de Opiniones que se desliza con contador, marco más corto (260vh), letrero del mapa legible y "Cómo llegar" en el menú. |
| `v1.4.1-sello` | El botón flotante de WhatsApp sube 76 px cuando Netlify pone su sello "Powered by Netlify" (plan gratuito), que lo tapaba. Sin sello (localhost, otro hosting) queda igual. |
| `v1.4.2-pie` | En celular, con el sello de Netlify, el pie deja 76 px más abajo para que el WhatsApp flotante no tape su texto al final de la página. |

*(Se agrega un renglón con cada animación nueva: `v0.2-curva-y-revelado`, `v0.3-cortina-entrada`, …)*

---

## 2. Ver las versiones

**Lista de versiones con su descripción:**

```bash
git tag -n
```

```
v0.1-base       v0.1-base: sitio completo sin animaciones
```

**El historial como árbol (ramas, merges y tags):**

```bash
git log --oneline --graph --decorate --all
```

**Qué cambió entre dos versiones:**

```bash
git diff --stat v0.1-base v0.2-curva-y-revelado   # lista de archivos
git diff v0.1-base v0.2-curva-y-revelado          # cambios completos
```

**En GitHub:**

- Tags: https://github.com/AngelDeGabriel/quinta-web/tags
- Ramas: https://github.com/AngelDeGabriel/quinta-web/branches
- En cualquier tag, el botón **Browse files** muestra el sitio tal como estaba.

---

## 3. Ver una versión vieja sin perder nada

### Opción A (recomendada): en una carpeta aparte

Así tu carpeta de trabajo no se toca. Puedes tener las dos versiones abiertas al mismo tiempo.

```bash
# 1. Crear una carpeta junto al proyecto con la versión v0.1-base
git worktree add ../quinta-v0.1 v0.1-base

# 2. Entrar, instalar y abrir
cd ../quinta-v0.1
nvm use 24
npm ci
npm run dev -- --port 4322     # se abre en http://localhost:4322
```

Cuando termines:

```bash
cd ../quinta-web
git worktree remove ../quinta-v0.1
```

Esto solo borra la carpeta de consulta. La versión sigue guardada en su tag.

### Opción B (rápida): cambiar la carpeta actual a la versión vieja

Primero revisa que no tengas cambios sin guardar:

```bash
git status            # debe decir "nothing to commit, working tree clean"
```

Si hay cambios, guárdalos un momento con `git stash`. Después los recuperas con `git stash pop`.

```bash
git switch --detach v0.1-base   # la carpeta ahora muestra v0.1-base
npm run dev                     # para verla en el navegador
```

Git va a decir "detached HEAD". Es normal: estás **viendo** una versión, no trabajando en una rama.

Para volver a la versión actual:

```bash
git switch main
```

### Empezar algo nuevo desde una versión vieja

Si quieres probar una idea a partir de una versión anterior, crea una rama:

```bash
git switch -c prueba/idea-nueva v0.1-base
```

`main` no se toca. La rama de prueba vive aparte.

---

## 4. Deshacer una animación (con `git revert`)

Supón que `v0.3-cortina-entrada` ya está en `main` y quieres quitarla. `git revert` crea un commit **nuevo** que deshace los cambios de esa animación. La historia no se borra, así que siempre se puede volver a poner.

```bash
# 1. Estar en main y al día
git switch main
git pull --ff-only

# 2. Deshacer el merge de esa animación (el tag apunta al merge)
git revert -m 1 v0.3-cortina-entrada
```

- `-m 1` le dice a Git que conserve el lado de `main` y quite lo que trajo la rama de la animación.
- Se abre un editor con el mensaje "Revert …". Guarda y cierra. Si prefieres no abrir el editor, agrega `--no-edit`.

```bash
# 3. Probar que todo sigue bien
npm run build

# 4. Subir el cambio (push normal, sin --force)
git push origin main
```

Si es una versión estable, ponle su tag:

```bash
git tag -a v0.4-sin-cortina -m "v0.4: se quita la cortina de entrada"
git push origin v0.4-sin-cortina
```

**Si aparece un conflicto.** Puede pasar si una animación posterior tocó los mismos archivos. Para cancelar sin que nada cambie:

```bash
git revert --abort
```

Luego se resuelve con calma, archivo por archivo.

**Para encontrar el merge sin usar el tag:**

```bash
git log --merges --oneline
```

```
5fd2783 Unir rama base: sitio completo sin animaciones
```

El código de la izquierda (`5fd2783`) se puede usar en lugar del nombre del tag.

---

## 5. Volver a poner una animación que se deshizo

No vuelvas a hacer merge de la rama `anim/…`. Git cree que ya está unida y no traería nada. Lo correcto es **deshacer el revert**:

```bash
git switch main
git log --oneline            # busca el commit "Revert ..." y copia su código
git revert <código-del-revert>
npm run build
git push origin main
```

---

## 6. Flujo de cada animación nueva

```bash
# 1. Rama nueva desde main al día
git switch main
git pull --ff-only
git switch -c anim/curva-y-revelado

# 2. Trabajo + un commit con resumen sencillo
git add -A
git commit -m "Curva y revelado de títulos"

# 3. Pruebas: npm run build, capturas en 1280×800 y 390 px

# 4. Unir a main sin perder la rama
git switch main
git merge --no-ff anim/curva-y-revelado

# 5. Etiqueta de versión estable
git tag -a v0.2-curva-y-revelado -m "v0.2: curva única y revelado de títulos"

# 6. Subir todo: main, la rama y el tag
git push origin main anim/curva-y-revelado v0.2-curva-y-revelado
```

Las ramas `anim/…` **no se borran** después del merge. Así cada animación se puede revisar por separado.

---

## 7. Qué no hacer

| No | Por qué | En su lugar |
|---|---|---|
| `git reset --hard` | Borra commits y cambios sin preguntar. | `git switch`, `git worktree` o `git revert` |
| `git push --force` | Reescribe la historia en GitHub y puede borrar versiones. | Push normal después de un `git revert` |
| Borrar tags o ramas `anim/` | Se pierde el punto exacto para regresar. | Dejarlos; no estorban. |
| Mover un tag a otro commit | Esa versión dejaría de ser la que era. | Crear un tag nuevo (`v0.N+1-…`). |
