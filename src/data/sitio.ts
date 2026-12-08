/**
 * Datos únicos del sitio · Quinta Los Almendros (demo de portafolio OBSI).
 * Fuente de verdad del contenido: docs/mapa.md y la demo del Lab.
 *
 * Todo lo marcado "de ejemplo" es inventado para la demo.
 * Para poner una foto real: importe el WebP (máx. 1200 px) desde src/assets/
 * y póngalo en el campo `imagen` del dato que corresponda.
 */
import type { ImageMetadata } from 'astro';

export type Aspecto = '16/9' | '4/5' | '4/3';

export interface FotoDato {
  /** Qué foto va (se muestra en el recuadro mientras no hay imagen). */
  texto: string;
  aspecto: Aspecto;
  /** Foto real optimizada (opcional). */
  imagen?: ImageMetadata;
}

/* ───────── Negocio ───────── */

export const nombre = 'Quinta Los Almendros';
export const monograma = 'LA';
export const ciudad = 'Gutiérrez Zamora, Veracruz';

/** Número de WhatsApp con código de país, sin espacios ni signos. ÚNICO lugar donde vive. */
export const whatsapp = '5210000000000';

/** Mensaje base que se abre en WhatsApp. */
export const mensajeBase =
  'Hola, quiero consultar disponibilidad. Fecha: ___ · Evento: ___ · Invitados: ___';

export const seo = {
  titulo: 'Quinta Los Almendros · Bodas y XV años en Gutiérrez Zamora, Veracruz',
  descripcion:
    'Quinta para bodas, XV años, bautizos y eventos de empresa en Gutiérrez Zamora, Veracruz. Jardín para 400 invitados y salón techado. Consulte su fecha por WhatsApp.',
};

export const direccion = {
  linea1: 'Camino a Los Almendros s/n',
  linea2: 'Gutiérrez Zamora, Veracruz',
  nota: 'Dirección de ejemplo',
  /** Búsqueda para el botón "Abrir en Google Maps". */
  mapsConsulta: 'Gutiérrez Zamora, Veracruz',
  /** Imagen fija del mapa (sin iframe, para no cargar peso). */
  mapa: { texto: 'Mapa estilizado de la zona', aspecto: '4/3' } as FotoDato,
};

export const horarios = {
  visitas: 'Lunes a sábado, de 10:00 a 18:00, con cita.',
  eventos: 'Eventos de hasta 8 horas; la música termina a las 3:00 a. m.',
};

export const aviso = 'Sitio de demostración de OBSI. Negocio, fotos y opiniones de ejemplo.';

/* ───────── Menú ───────── */

export const menu = [
  { texto: 'Eventos', href: '#eventos' },
  { texto: 'Paquetes', href: '#paquetes' },
  { texto: 'Espacios', href: '#espacios' },
  { texto: 'Preguntas', href: '#preguntas' },
];

/* ───────── 2 · Inicio ───────── */

export const inicio = {
  renglones: ['Aquí empieza', 'la noche'],
  /** La primera es la fija; las demás rotan en la rama anim/hero-titular. */
  frases: ['que recordarán', 'de su boda', 'de sus XV años', 'bajo las estrellas'],
  ladoIzq: 'Quinta para bodas y XV años en Gutiérrez Zamora, Veracruz.',
  ladoDer: 'Jardín, salón y pista para que su fiesta dure hasta el último baile.',
  cinta: [
    'Mesa de novios con luces colgantes',
    'Pista de baile de noche',
    'Vals de XV años en el jardín',
    'Ceremonia bajo el árbol',
    'Centro de mesa con flores',
    'Fachada del salón iluminada',
    'Brindis de los invitados',
    'Novios al atardecer',
  ].map((texto): FotoDato => ({ texto, aspecto: '16/9' })),
};

/* ───────── 3 · Banda verde ───────── */

export const lugar = {
  titulo: 'Un solo lugar para la ceremonia, la cena y la fiesta.',
  datos: ['Hasta 400 invitados', 'Jardín y salón techado', 'Estacionamiento propio'],
  fotos: [
    { texto: 'Novios en el jardín', aspecto: '4/5' },
    { texto: 'Mesa puesta de noche', aspecto: '4/3' },
  ] satisfies FotoDato[],
};

/* ───────── 4 · Marco y galería ───────── */

export const marco = {
  titulo: 'Un lugar para celebrar juntos',
  video: {
    texto: 'Resumen de una boda, 8–12 s sin audio (en celular, foto de respaldo)',
    aspecto: '16/9',
  } satisfies FotoDato,
  lema: 'De la ceremonia en el jardín al último baile en la pista.',
};

/** 16 fotos de la galería (2 capas en la rama anim/marco-monograma). */
export const galeria = {
  frente: [
    'Boda · Ana y Luis', 'XV · Camila', 'Pista de noche', 'Ceremonia en el jardín',
    'Boda · Sofía y Diego', 'Vals de XV', 'Centro de mesa', 'Cena de fin de año',
    'Mesa imperial', 'Salida de los novios',
  ].map((texto, i): FotoDato => ({ texto, aspecto: i % 3 ? '4/3' : '4/5' })),
  atras: [
    'Mesa de novios', 'Brindis', 'Fachada iluminada',
    'Novios al atardecer', 'Detalle de flores', 'Primer baile',
  ].map((texto): FotoDato => ({ texto, aspecto: '4/3' })),
};

/* ───────── 5 · Sobre la quinta ───────── */

export const nosotros = {
  parrafo:
    'Una boda o unos XV años se esperan por años. Aquí cuidamos el lugar, la luz y los tiempos para que ustedes solo se dediquen a disfrutar con su gente.',
  foto: { texto: 'Detalle de montaje', aspecto: '4/3' } satisfies FotoDato,
  columnas: [
    {
      titulo: 'Qué cuidamos',
      texto: 'Montaje, iluminación, sonido y los tiempos de la noche, para que nada se atore.',
    },
    {
      titulo: 'Con quién trabajamos',
      texto: 'Novios, familias y empresas de Gutiérrez Zamora y la costa.',
    },
  ],
};

/* ───────── 6 · Eventos (de ejemplo) ───────── */

export const eventos = [
  { nombre: 'Boda de Ana y Luis', detalle: 'Boda · 220 invitados' },
  { nombre: 'XV de Camila', detalle: 'XV años · 180 invitados' },
  { nombre: 'Boda de Sofía y Diego', detalle: 'Boda · 260 invitados' },
  { nombre: 'Bautizo de Mateo', detalle: 'Bautizo · 90 invitados' },
  { nombre: 'Cena de fin de año', detalle: 'Empresa · 150 invitados' },
].map((e) => ({ ...e, foto: { texto: e.nombre, aspecto: '4/5' } as FotoDato }));

/* ───────── 7 · Paquetes (precios de ejemplo) ───────── */

export interface Paquete {
  nombre: string;
  resumen: string;
  incluye: string[];
  desde: number;
  destacado?: boolean;
  foto: FotoDato;
}

export const paquetes: Paquete[] = [
  {
    nombre: 'Esencial',
    resumen: 'El espacio listo para su fiesta.',
    incluye: ['Renta del espacio por 8 horas', 'Mobiliario', 'Montaje básico', 'Estacionamiento'],
    desde: 35000,
    foto: { texto: 'Jardín con mobiliario montado', aspecto: '4/3' },
  },
  {
    nombre: 'Celebración',
    resumen: 'Todo lo de Esencial, con ambiente de fiesta.',
    incluye: ['Todo lo de Esencial', 'Iluminación decorativa', 'Pista', 'Sonido', 'Coordinador del evento'],
    desde: 55000,
    destacado: true,
    foto: { texto: 'Pista iluminada con invitados', aspecto: '4/3' },
  },
  {
    nombre: 'Todo incluido',
    resumen: 'Ustedes llegan y nosotros nos encargamos.',
    incluye: ['Todo lo de Celebración', 'Banquete', 'Mesa de postres', 'Decoración floral', 'DJ'],
    desde: 85000,
    foto: { texto: 'Mesa con banquete y flores', aspecto: '4/3' },
  },
];

/* ───────── 8 · Espacios ───────── */

export const espacios = [
  { nombre: 'Jardín principal', detalle: 'Ceremonias y cenas al aire libre', capacidad: 'Hasta 400 invitados' },
  { nombre: 'Salón techado', detalle: 'Para temporada de lluvias', capacidad: 'Hasta 250 invitados' },
  { nombre: 'Pista y escenario', detalle: 'Para grupo musical o DJ', capacidad: '' },
  { nombre: 'Terraza de cóctel', detalle: 'Recepción antes de la cena', capacidad: '' },
].map((e) => ({ ...e, foto: { texto: e.nombre, aspecto: '4/5' } as FotoDato }));

/* ───────── 9 · Preguntas (respuestas de ejemplo) ───────── */

export const preguntas = [
  {
    pregunta: '¿Cuál es el horario de los eventos?',
    respuesta:
      'La renta es por 8 horas. Los eventos de noche pueden terminar a las 3:00 a. m.; si necesitan más tiempo, se cotiza por hora.',
  },
  {
    pregunta: '¿Cuánto anticipo se deja para apartar la fecha?',
    respuesta:
      'Se aparta con el 30 % del paquete. El resto se liquida a más tardar 15 días antes del evento.',
  },
  {
    pregunta: '¿Qué incluye el montaje?',
    respuesta:
      'Mesas, sillas, mantelería básica y el acomodo según el número de invitados. En los paquetes Celebración y Todo incluido se suma iluminación y pista.',
  },
  {
    pregunta: '¿Podemos traer nuestro propio banquete?',
    respuesta:
      'Sí, en los paquetes Esencial y Celebración. Solo pedimos que el proveedor nos comparta su horario de montaje.',
  },
  {
    pregunta: '¿Qué pasa si llueve?',
    respuesta:
      'El salón techado tiene lugar para 250 personas. Si hay pronóstico de lluvia, el montaje se pasa al salón el mismo día.',
  },
  {
    pregunta: '¿Hay estacionamiento?',
    respuesta: 'Sí, estacionamiento propio dentro de la quinta, sin costo para los invitados.',
  },
];

/* ───────── 11 · Opiniones (de ejemplo) ───────── */

export const opiniones = [
  { texto: 'Nuestros invitados siguen hablando de la cena en el jardín.', autor: 'Familia de una boda' },
  { texto: 'Mi hija bailó su vals sin preocuparse por nada.', autor: 'Mamá de una quinceañera' },
  { texto: 'Llovió y todo se pasó al salón en minutos.', autor: 'Novios de temporada de lluvias' },
  { texto: 'La cena de fin de año salió a tiempo y hubo lugar para estacionar todos.', autor: 'Equipo de una empresa local' },
].map((o) => ({ ...o, foto: { texto: 'Foto del evento', aspecto: '16/9' } as FotoDato }));

/* ───────── 12 · Pie ───────── */

export const pie = {
  titulo: '¿Ya tienen fecha?',
  texto: 'Escríbannos la fecha, el tipo de evento y cuántos invitados esperan. Les respondemos con disponibilidad.',
  gigante: 'Los Almendros',
  sello: 'Consultar fecha · Bodas · XV años · ',
};
