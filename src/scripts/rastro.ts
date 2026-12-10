/**
 * A5 · Rastro de fotos detrás del cursor o del dedo (sin "menos movimiento").
 *
 * Igual que la demo: cada 140 px de movimiento sale una foto de 190×142 centrada en el cursor,
 * sin giro ni escala; se abre desde el centro en 320 ms y a los 750 ms se cierra en 300 ms.
 * Máximo 5 vivas: si sale la sexta, se recicla la más vieja.
 *
 * El truco (ficha 5): cada foto lleva una copia del titular en color claro, alineada píxel a píxel
 * con el original, así las letras cambian de color donde pasa la foto.
 *
 * Solo transform: la demo abre con clip-path inset(50%) → 0, que es lo mismo que una escala
 * desde el centro. La capa .rastro__abre escala de 0 a 1 y recorta; .rastro__dentro escala
 * al revés (1/s), así la foto y la copia del titular nunca cambian de tamaño ni de lugar.
 * Los 5 nodos se crean una sola vez y se reciclan. Las fotos se decodifican antes de usarse.
 *
 * Celular y táctil: las fotos miden 150×112 (< 820 px) y salen con el dedo sobre el titular: al tocarlo y
 * cada 110 px que recorre el dedo en la pantalla, también mientras desplaza (touchmove pasivo, sin leer el
 * diseño: las medidas se toman al tocar y se corrigen con scrollY). Nunca bajan del último renglón, así no
 * tapan el subtítulo. `pasada()` suelta 4 fotos sobre el titular, para que se vea aunque nadie toque.
 */
import { EVENTO_FRASE } from './movimiento';

const PASO = 140; // px de movimiento entre fotos (mouse)
const PASO_DEDO = 110; // px que recorre el dedo entre fotos
const grande = matchMedia('(min-width: 820px)');
/** Tamaño de la foto: 190×142 en escritorio, 150×112 en celular (lo mismo que .rastro en CSS). */
const medida = () => (grande.matches ? [190, 142] : [150, 112]);
const VIVAS = 5;
const ABRE = 320; // ms
const CIERRA_EN = 750; // ms desde que sale
const CIERRA = 300; // ms
const TOTAL = CIERRA_EN + CIERRA;

/* Curva del sitio, cubic-bezier(.22, 1, .36, 1), para muestrear los cuadros clave */
function curva(x1: number, y1: number, x2: number, y2: number) {
  const b = (t: number, a1: number, a2: number) => 3 * a1 * t * (1 - t) ** 2 + 3 * a2 * t ** 2 * (1 - t) + t ** 3;
  return (x: number) => {
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 30; i++) {
      const m = (lo + hi) / 2;
      if (b(m, x1, x2) < x) lo = m;
      else hi = m;
    }
    return b((lo + hi) / 2, y1, y2);
  };
}
const ease = curva(0.22, 1, 0.36, 1);

/** Inversa de la curva: en qué punto del tiempo (0–1) llega a v. */
const inversa = (v: number) => {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 40; i++) {
    const m = (lo + hi) / 2;
    if (ease(m) < v) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
};

/**
 * Cuadros clave de toda la vida de una foto (1050 ms): escala s de la capa que recorta
 * y 1/s de la de adentro. El navegador interpola en línea recta entre cuadros, así que el
 * producto s · 1/s solo es exacto en los cuadros: se ponen cada vez que s crece un 3 %
 * (error < 0.03 %, menos de un cuarto de píxel en todo el titular).
 */
const MIN = 0.1; // debajo de esto la foto mide menos de 19×14 px: el contraescalado ya no se nota (y el navegador no dibuja la capa a más de 10×)
function cuadros() {
  const abre: Keyframe[] = [];
  const dentro: Keyframe[] = [];
  const poner = (ms: number, s: number) => {
    const offset = Math.min(1, Math.max(0, ms / TOTAL));
    abre.push({ offset, transform: `scale(${s})` });
    dentro.push({ offset, transform: `scale(${1 / Math.max(s, MIN)})` });
  };
  const niveles: number[] = [];
  for (let v = MIN; v < 1; v *= 1.03) niveles.push(v);
  poner(0, 0);
  niveles.forEach((v) => poner(ABRE * inversa(v), v));
  poner(ABRE, 1);
  poner(CIERRA_EN, 1);
  [...niveles].reverse().forEach((v) => poner(CIERRA_EN + CIERRA * inversa(1 - v), v));
  poner(TOTAL, 0);
  return { abre, dentro };
}

interface Nodo {
  raiz: HTMLElement;
  abre: HTMLElement;
  dentro: HTMLElement;
  img: HTMLImageElement;
  copia: HTMLElement;
  /** Las dos animaciones de la foto: se crean una vez y se reinician en cada salida. */
  animaciones: Animation[];
}

/**
 * Arranca el rastro. `capa` es el contenedor vacío del hero (aria-hidden, pointer-events: none),
 * `titular` el bloque visual del h1 que se copia y `fotos` las URL (WebP chicos) de la cinta.
 */
export function iniciarRastro(hero: HTMLElement, capa: HTMLElement, titular: HTMLElement, fotos: string[]) {
  let tocado = false; // alguien ya tocó el inicio: la pasada automática sobra
  const { abre: kAbre, dentro: kDentro } = cuadros();

  // Fotos: se piden y decodifican ya; solo se usan las que estén listas
  const listas: boolean[] = fotos.map(() => false);
  const decodificadas = fotos.map((src, k) => {
    const im = new Image();
    im.src = src;
    return im.decode().then(() => (listas[k] = true), () => {});
  });

  // Los 5 nodos, una sola vez
  const nodos: Nodo[] = Array.from({ length: VIVAS }, () => {
    const raiz = document.createElement('div');
    raiz.className = 'rastro__f';
    const abre = document.createElement('div');
    abre.className = 'rastro__abre';
    const dentro = document.createElement('div');
    dentro.className = 'rastro__dentro';
    const img = document.createElement('img');
    img.alt = '';
    img.decoding = 'async';
    const copia = document.createElement('div');
    copia.className = 'rastro__h1';
    const clon = titular.cloneNode(true) as HTMLElement;
    clon.querySelector('#rot')?.removeAttribute('id');
    copia.append(clon);
    dentro.append(img, copia);
    abre.append(dentro);
    raiz.append(abre);
    capa.append(raiz);
    const animaciones = [
      abre.animate(kAbre, { duration: TOTAL, fill: 'both' }),
      dentro.animate(kDentro, { duration: TOTAL, fill: 'both' }),
    ];
    animaciones.forEach((a) => a.finish()); // quietas y cerradas hasta que se usen
    return { raiz, abre, dentro, img, copia, animaciones };
  });

  // La frase que rota (A3) también cambia en las copias, ya sin animar letra por letra
  document.addEventListener(EVENTO_FRASE, (e) => {
    const texto = (e as CustomEvent<{ texto: string }>).detail.texto;
    nodos.forEach((n) => {
      const r = n.copia.querySelector('.rot');
      if (r) r.textContent = texto;
    });
  });

  // Ancho y tamaño de letra de las copias: se ponen cuando el navegador está libre (y al cambiar
  // el tamaño de la ventana), así la primera foto no tiene que acomodar el texto
  let hecho = '';
  const preparar = () => {
    const ancho = `${titular.getBoundingClientRect().width}px`;
    const letra = getComputedStyle(titular).fontSize;
    if (hecho === ancho + letra) return;
    hecho = ancho + letra;
    nodos.forEach((n, i) => {
      n.copia.style.width = ancho;
      n.copia.style.fontSize = letra;
      if (!n.img.src) n.img.src = fotos[i % fotos.length];
    });
  };
  const libre = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 300));
  setTimeout(() => libre(preparar), 1400); // después de la entrada del titular (A3)
  addEventListener('resize', () => libre(preparar), { passive: true });

  let lx = -1e4;
  let ly = -1e4;
  let turno = 0; // qué nodo se recicla
  let foto = 0; // qué foto sigue

  const soltar = (x: number, y: number) => {
    // Siguiente foto ya decodificada (si ninguna está lista, no sale nada)
    let k = -1;
    for (let i = 0; i < fotos.length; i++) {
      const c = (foto + i) % fotos.length;
      if (listas[c]) {
        k = c;
        break;
      }
    }
    if (k < 0) return;
    foto = k + 1;

    const n = nodos[turno];
    turno = (turno + 1) % VIVAS;

    const [ancho, alto] = medida();
    const izq = Math.round(x - ancho / 2);
    const arr = Math.round(y - alto / 2);
    const hb = hero.getBoundingClientRect();
    const tb = titular.getBoundingClientRect();
    preparar(); // no hace nada si ya está listo
    n.raiz.style.transform = `translate3d(${izq}px, ${arr}px, 0)`;
    n.copia.style.transform = `translate3d(${tb.left - hb.left - izq}px, ${tb.top - hb.top - arr}px, 0)`;
    if (n.img.getAttribute('src') !== fotos[k]) n.img.src = fotos[k];

    n.animaciones.forEach((a) => {
      a.currentTime = 0;
      a.play();
    });
  };

  hero.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || !hero.classList.contains('on')) return;
      const b = hero.getBoundingClientRect();
      const x = e.clientX - b.left;
      const y = e.clientY - b.top;
      if (Math.hypot(x - lx, y - ly) < PASO) return;
      lx = x;
      ly = y;
      soltar(x, y);
    },
    { passive: true },
  );

  /* ── Dedo: al tocar y cada 110 px de recorrido en la pantalla, solo sobre el titular ──
     Al tocar se miden el inicio y el titular (una vez por toque); en touchmove solo se leen el dedo y
     scrollY. La foto nunca baja del último renglón: así no tapa el subtítulo ni el botón. */
  let arriba = 0; // inicio, en coordenadas de la página
  let izquierda = 0;
  let anchoInicio = 0;
  let tArriba = 0; // titular, dentro del inicio
  let tAbajo = 0;
  const medirInicio = () => {
    const b = hero.getBoundingClientRect();
    const t = titular.getBoundingClientRect();
    arriba = b.top + scrollY;
    izquierda = b.left + scrollX;
    anchoInicio = b.width;
    tArriba = t.top - b.top;
    tAbajo = t.bottom - b.top;
  };

  let dx = -1e4; // última foto, en coordenadas de la pantalla
  let dy = -1e4;
  const enTitular = (cx: number, cy: number) => {
    const x = cx + scrollX - izquierda;
    const y = cy + scrollY - arriba;
    if (x < 0 || x > anchoInicio || y < tArriba - 12 || y > tAbajo + 12) return null;
    return [x, Math.min(y, tAbajo - medida()[1] / 2)];
  };

  hero.addEventListener(
    'touchstart',
    (e) => {
      if (!hero.classList.contains('on') || e.touches.length > 1) return;
      tocado = true;
      medirInicio();
      const t = e.touches[0];
      dx = t.clientX;
      dy = t.clientY;
      if ((e.target as Element).closest('a, button')) return; // tocar un botón no suelta foto
      const p = enTitular(t.clientX, t.clientY);
      if (p) soltar(p[0], p[1]);
    },
    { passive: true },
  );
  hero.addEventListener(
    'touchmove',
    (e) => {
      if (!hero.classList.contains('on') || e.touches.length > 1) return;
      const t = e.touches[0];
      if (Math.hypot(t.clientX - dx, t.clientY - dy) < PASO_DEDO) return;
      dx = t.clientX;
      dy = t.clientY;
      const p = enTitular(t.clientX, t.clientY);
      if (p) soltar(p[0], p[1]);
    },
    { passive: true },
  );

  /** Pasada automática: 4 fotos cruzan el titular de izquierda a derecha, una cada 170 ms. */
  const pasada = async () => {
    await Promise.race([Promise.all(decodificadas), new Promise((r) => setTimeout(r, 1500))]);
    if (tocado || document.visibilityState !== 'visible') return;
    const hb = hero.getBoundingClientRect();
    const tb = titular.getBoundingClientRect();
    if (hb.bottom < innerHeight * 0.5) return; // ya bajaron: no se vería
    // Coordenadas dentro del inicio (no cambian al desplazar)
    const x0 = tb.left - hb.left;
    const y0 = tb.top - hb.top;
    [0.14, 0.38, 0.62, 0.86].forEach((f, i) => {
      setTimeout(() => {
        if (!tocado) soltar(x0 + tb.width * f, y0 + tb.height * (i % 2 ? 0.62 : 0.38));
      }, i * 170);
    });
  };

  return { pasada };
}
