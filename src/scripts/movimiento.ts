/**
 * Caja de herramientas de movimiento · Quinta Los Almendros
 * La usan todas las animaciones (A1 a A12). Reglas:
 * - Solo transform, opacity y filter. will-change solo mientras anima.
 * - Con prefers-reduced-motion no hay desplazamiento ni blur.
 * - En equipos débiles (lite) no hay blur.
 */

const html = document.documentElement;

/** El usuario pidió menos movimiento en su sistema. */
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Hay mouse o trackpad (hover real y puntero preciso). */
export const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;

/**
 * Equipo débil: 4 GB de memoria o menos, o 4 núcleos o menos.
 * Los celulares buenos conservan el blur. Si el navegador no informa
 * el dato (Safari, Firefox), no se considera débil.
 */
export const lite =
  ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4 ||
  (navigator.hardwareConcurrency || 8) <= 4;

if (lite) html.classList.add('lite');
if (reduce) html.classList.add('reduce');

/** Limita v entre 0 y 1. */
export const limitar = (v: number) => Math.min(1, Math.max(0, v));

/** Espera ms milisegundos (0 o negativo: al siguiente turno). */
export const esperar = (ms: number) => new Promise<void>((r) => setTimeout(r, Math.max(0, ms)));

/* ───────── Entrada (A2): cuándo puede arrancar lo demás ───────── */

/** Evento que dispara la cortina al empezar su fundido. */
export const EVENTO_ENTRADA = 'entrada:lista';

/**
 * Avisa una sola vez que la entrada terminó (o que no hay).
 * La marca html.entrada-lista evita avisos dobles (cortina + seguro de <head>).
 */
export function avisarEntradaLista() {
  if (html.classList.contains('entrada-lista')) return;
  html.classList.add('entrada-lista');
  document.dispatchEvent(new Event(EVENTO_ENTRADA));
}

/**
 * Se resuelve cuando la página ya puede animarse: al empezar el fundido de la cortina,
 * o de inmediato si no hay cortina (sin JS al cargar, ya vista en esta pestaña, o ya avisó).
 * Uso en A3: `await entradaLista;`
 */
export const entradaLista: Promise<void> = new Promise((resolver) => {
  const hayCortina = html.classList.contains('intro') && document.getElementById('intro');
  if (!hayCortina || html.classList.contains('entrada-lista')) return resolver();
  document.addEventListener(EVENTO_ENTRADA, () => resolver(), { once: true });
});

/* ───────── repetirVisible: algo que se repite solo mientras se ve ───────── */

/** Evento del titular (A3) cuando entra una frase nueva. detail: { texto }. A5 lo usa. */
export const EVENTO_FRASE = 'frase:cambio';

/**
 * Avisa fn(true/false) cuando `el` pasa a verse o deja de verse:
 * visible = está en pantalla Y la pestaña está visible. Solo avisa cuando cambia.
 * Devuelve una función para dejar de observar.
 */
export function observarVisible(el: Element, fn: (visible: boolean) => void): () => void {
  let enPantalla = false;
  let ultimo: boolean | undefined;
  const avisar = () => {
    const visible = enPantalla && document.visibilityState === 'visible';
    if (visible === ultimo) return;
    ultimo = visible;
    fn(visible);
  };
  const io = new IntersectionObserver(([e]) => {
    enPantalla = e.isIntersecting;
    avisar();
  });
  io.observe(el);
  document.addEventListener('visibilitychange', avisar);
  return () => {
    io.disconnect();
    document.removeEventListener('visibilitychange', avisar);
  };
}

/**
 * Llama fn cada `ms` mientras `el` se ve (en pantalla y con la pestaña visible).
 * Nunca se amontonan: al pausar se cancela la espera, y al volver se cuentan `ms` completos.
 * Devuelve una función para detenerlo.
 */
export function repetirVisible(el: Element, ms: number, fn: () => void): () => void {
  let espera = 0;
  const ciclo = () => {
    espera = window.setTimeout(() => {
      fn();
      ciclo();
    }, ms);
  };
  const dejar = observarVisible(el, (visible) => {
    clearTimeout(espera);
    espera = 0;
    if (visible) ciclo();
  });
  return () => {
    dejar();
    clearTimeout(espera);
  };
}

/* ───────── revelar: aparece una sola vez al entrar en pantalla ───────── */

/**
 * Agrega .in cuando el elemento entra en pantalla (una sola vez).
 * Al terminar su transición agrega .done, que quita el filter y el will-change.
 * El estado oculto vive en CSS y solo aplica con html.js.
 */
export function revelar(selector: string, raiz: ParentNode = document) {
  const elementos = [...raiz.querySelectorAll<HTMLElement>(selector)];
  if (!elementos.length) return;

  const terminar = (el: HTMLElement) => el.classList.add('done');

  const io = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        el.classList.add('in');

        // .done al terminar la opacidad; respaldo por tiempo por si no llega transitionend
        const fin = (ev: TransitionEvent) => {
          if (ev.target !== el || ev.propertyName !== 'opacity') return;
          el.removeEventListener('transitionend', fin);
          terminar(el);
        };
        el.addEventListener('transitionend', fin);
        const s = getComputedStyle(el);
        const ms = (parseFloat(s.transitionDuration) + parseFloat(s.transitionDelay)) * 1000;
        setTimeout(() => terminar(el), ms + 100);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );

  elementos.forEach((el) => io.observe(el));

  // Señal para el respaldo de <head>: el revelado ya está vigilando.
  // Sin esta marca en 2.5 s, <head> quita html.js y todo se ve.
  html.classList.add('mov');
}

/* ───────── alScroll: un solo requestAnimationFrame para todo el scroll ───────── */

export interface Paso {
  /** Avance de la sección por la pantalla: 0 cuando su borde de arriba toca el de abajo, 1 cuando sale por arriba. */
  p: number;
  /** Rectángulo de la sección en este cuadro. */
  rect: DOMRect;
  /** Alto de la ventana. */
  alto: number;
}

type Calculo = (paso: Paso) => void;

const registro = new Map<Element, Set<Calculo>>();
const visibles = new Set<Element>();
let pendiente = false;
let escuchando = false;

const pintar = () => {
  pendiente = false;
  const alto = innerHeight;
  for (const seccion of visibles) {
    const fns = registro.get(seccion);
    if (!fns) continue;
    const rect = seccion.getBoundingClientRect();
    const p = limitar((alto - rect.top) / (alto + rect.height));
    fns.forEach((fn) => fn({ p, rect, alto }));
  }
};

const pedirCuadro = () => {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(pintar);
};

let ioScroll: IntersectionObserver | undefined;

/**
 * Registra un cálculo ligado al scroll para una sección.
 * Solo se ejecuta mientras la sección está visible, todos en el mismo cuadro.
 * Con prefers-reduced-motion no hace nada (la sección queda quieta).
 * Devuelve una función para darse de baja.
 */
export function alScroll(seccion: Element, fn: Calculo): () => void {
  if (reduce) return () => {};

  if (!escuchando) {
    escuchando = true;
    ioScroll = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) visibles.add(e.target);
        else visibles.delete(e.target);
      }
      pedirCuadro();
    });
    addEventListener('scroll', pedirCuadro, { passive: true });
    addEventListener('resize', pedirCuadro);
  }

  let fns = registro.get(seccion);
  if (!fns) {
    fns = new Set();
    registro.set(seccion, fns);
    ioScroll!.observe(seccion);
  }
  fns.add(fn);

  return () => {
    fns.delete(fn);
    if (!fns.size) {
      registro.delete(seccion);
      visibles.delete(seccion);
      ioScroll!.unobserve(seccion);
    }
  };
}
