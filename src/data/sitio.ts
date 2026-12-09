/**
 * Datos únicos del sitio · Quinta Los Almendros (demo de portafolio OBSI).
 * Fuente de verdad del contenido: docs/mapa.md y la demo del Lab.
 *
 * Todo lo marcado "de ejemplo" es inventado para la demo.
 * Fotos reales: JPG de máx. 2000 px y sin EXIF en src/assets/fotos/<sección>/.
 * Se asignan con foto('<sección>/<archivo>', alt, posición): astro:assets genera los WebP.
 */
import type { ImageMetadata } from 'astro';

export type Aspecto = '16/9' | '4/5' | '4/3';

export interface FotoDato {
  /** Qué foto va (se muestra en el recuadro mientras no hay imagen). */
  texto: string;
  aspecto: Aspecto;
  /** Foto real optimizada (opcional). */
  imagen?: ImageMetadata;
  /** Texto alternativo de la foto real (describe lo que se ve). */
  alt?: string;
  /** Encuadre al recortar (object-position), p. ej. 'center 30%'. */
  posicion?: string;
}

/* Todas las fotos de src/assets/fotos, por ruta. */
const archivos = import.meta.glob<ImageMetadata>('../assets/fotos/*/*.jpg', { eager: true, import: 'default' });

/** Foto real: 'cinta/cinta-01' → { imagen, alt, posicion }. Si falta el archivo, el build falla. */
function foto(ruta: string, alt: string, posicion?: string): Pick<FotoDato, 'imagen' | 'alt' | 'posicion'> {
  const imagen = archivos[`../assets/fotos/${ruta}.jpg`];
  if (!imagen) throw new Error(`Falta la foto src/assets/fotos/${ruta}.jpg`);
  return posicion ? { imagen, alt, posicion } : { imagen, alt };
}

/* Fotos que se repiten en dos secciones (siempre lejos una de otra) */
const fotoPista = foto('espacios/espacios-pista', 'Pista de baile del salón iluminada con luces moradas y mesas alrededor');
const fotoCoctel = foto('espacios/espacios-coctel', 'Barra de coctelería con arreglos de flores colgantes frente a los ventanales');
const fotoBeso = foto('cinta/cinta-01', 'Novios se besan en el jardín al atardecer, bajo series de luces, mientras los invitados aplauden');
const fotoSalonFlores = foto('cinta/cinta-08', 'Salón montado con mesas redondas, flores rosas y ventanales en arco');
const fotoXvPastel = foto('galeria/galeria-11', 'Quinceañera junto a su pastel en una mesa de postres con focos colgantes');
const fotoEmpresa = foto('galeria/galeria-15', 'Salón con mesas de mantel rojo montado para una cena de empresa');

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

const fotosCinta = [
  fotoBeso,
  foto('cinta/cinta-02', 'Novia de espaldas camina hacia el novio entre invitados que aplauden'),
  foto('cinta/cinta-03', 'Novios brindan con sus invitados en un salón con candelabro'),
  foto('cinta/cinta-04', 'Novios salen de la ceremonia por una puerta de piedra entre aplausos'),
  foto('cinta/cinta-05', 'Invitados lanzan pétalos a los novios en un jardín a pleno sol'),
  foto('cinta/cinta-06', 'Novia llega a la recepción entre invitados vestidos de gala'),
  foto('cinta/cinta-07', 'Ceremonia a contraluz bajo una carpa transparente, con los novios frente a un arco de flores'),
  fotoSalonFlores,
];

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
  ].map((texto, i): FotoDato => ({ texto, aspecto: '16/9', ...fotosCinta[i] })),
};

/* ───────── 3 · Banda verde ───────── */

export const lugar = {
  titulo: 'Un solo lugar para la ceremonia, la cena y la fiesta.',
  datos: ['Hasta 400 invitados', 'Jardín y salón techado', 'Estacionamiento propio'],
  fotos: [
    { texto: 'Novios en el jardín', aspecto: '4/5', ...foto('banda/banda-jardin', 'Jardín de la quinta con pasto, árboles y la casa al pie de los cerros') },
    { texto: 'Mesa puesta de noche', aspecto: '4/3', ...foto('banda/banda-salon-fachada', 'Fachada del salón de eventos iluminada al atardecer, con su estacionamiento', 'center 62%') },
  ] satisfies FotoDato[],
};

/* ───────── 4 · Marco y galería ───────── */

export const marco = {
  titulo: 'Un lugar para celebrar juntos',
  video: {
    texto: 'Recorrido por el salón, 8–12 s sin audio (en celular, foto de respaldo)',
    aspecto: '16/9',
    ...foto('marco/video-respaldo', 'Recorrido por el salón: techo de flores blancas y cientos de focos colgantes'),
  } satisfies FotoDato,
  /** Video de 12 s sin audio, en public/. Solo en escritorio y sin "menos movimiento". */
  videoSrc: '/video/recorrido-salon.mp4',
  lema: 'De la ceremonia en el jardín al último baile en la pista.',
};

/* Proporciones de la demo: las verticales se recortan en los huecos 4:3 */
const fotosFrente = [
  foto('galeria/galeria-02', 'Invitados graban con sus celulares a los novios', 'center 35%'),
  fotoXvPastel,
  foto('galeria/galeria-07', 'Novios bailan bajo luces en movimiento', 'center 60%'),
  foto('galeria/galeria-04', 'Invitados sentados en el jardín durante la ceremonia'),
  foto('galeria/galeria-01', 'Novios intercambian anillos'),
  foto('galeria/galeria-10', 'Quinceañera posa bajo un candelabro en la pista iluminada', 'center 45%'),
  foto('galeria/galeria-18', 'Mesa puesta con flores blancas bajo luces de escenario'),
  foto('galeria/galeria-13', 'Centro de mesa con flores y velas bajo luces de fiesta', 'center 55%'),
  foto('galeria/galeria-12', 'Mesa imperial con centros de flores blancas en el jardín', 'center 60%'),
  foto('galeria/galeria-08', 'Novios parten su pastel entre luces de fiesta'),
];
const fotosAtras = [
  foto('galeria/galeria-06', 'Salón con mesa principal, flores y candelabros', 'center 55%'),
  foto('galeria/galeria-19', 'Invitadas brindan con las copas en alto', 'center 35%'),
  foto('galeria/galeria-05', 'Novios muestran un recuerdo con sus nombres'),
  foto('galeria/galeria-14', 'Quinceañera con su pastel y globos del número 15', 'center 35%'),
  fotoCoctel,
  fotoPista,
];

/** 16 fotos de la galería en 2 capas (A7). El texto de las 10 de enfrente es su pie: describe la foto. */
export const galeria = {
  frente: [
    'Fotos con los novios', 'XV años · Pastel', 'Primer baile', 'Ceremonia en el jardín',
    'Anillos', 'XV años · Vals', 'Centro de mesa', 'Mesa de noche',
    'Mesa imperial', 'Pastel de los novios',
  ].map((texto, i): FotoDato => ({ texto, aspecto: i % 3 ? '4/3' : '4/5', ...fotosFrente[i] })),
  atras: [
    'Mesa de novios', 'Brindis', 'Fachada iluminada',
    'Novios al atardecer', 'Detalle de flores', 'Primer baile',
  ].map((texto, i): FotoDato => ({ texto, aspecto: '4/3', ...fotosAtras[i] })),
};

/* ───────── 5 · Sobre la quinta ───────── */

export const nosotros = {
  parrafo:
    'Una boda o unos XV años se esperan por años. Aquí cuidamos el lugar, la luz y los tiempos para que ustedes solo se dediquen a disfrutar con su gente.',
  foto: {
    texto: 'Detalle de montaje',
    aspecto: '4/3',
    ...foto('nosotros/nosotros-personal', 'Chef de la quinta acomoda frutas y flores en la mesa del banquete', 'center 42%'),
  } satisfies FotoDato,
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

const fotosEventos = [
  foto('galeria/galeria-03', 'Novios salen entre invitados que los celebran con los brazos en alto'),
  foto('galeria/galeria-09', 'Quinceañera con vestido verde esmeralda y corona'),
  foto('galeria/galeria-16', 'Novios brindan con copas de champaña', 'center 30%'),
  foto('galeria/galeria-17', 'Mesa con pan, uvas y un arreglo de flores azules y blancas'),
  fotoEmpresa,
];

export const eventos = [
  { nombre: 'Boda de Ana y Luis', detalle: 'Boda · 220 invitados' },
  { nombre: 'XV de Camila', detalle: 'XV años · 180 invitados' },
  { nombre: 'Boda de Sofía y Diego', detalle: 'Boda · 260 invitados' },
  { nombre: 'Bautizo de Mateo', detalle: 'Bautizo · 90 invitados' },
  { nombre: 'Cena de fin de año', detalle: 'Empresa · 150 invitados' },
].map((e, i) => ({ ...e, foto: { texto: e.nombre, aspecto: '4/5', ...fotosEventos[i] } as FotoDato }));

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
    foto: {
      texto: 'Jardín con mobiliario montado',
      aspecto: '4/3',
      ...foto('paquetes/paquetes-mesa-sencilla', 'Mesa redonda con mantel claro, un centro de plantas y una vela, en un salón con luces cálidas', 'center 72%'),
    },
  },
  {
    nombre: 'Celebración',
    resumen: 'Todo lo de Esencial, con ambiente de fiesta.',
    incluye: ['Todo lo de Esencial', 'Iluminación decorativa', 'Pista', 'Sonido', 'Coordinador del evento'],
    desde: 55000,
    destacado: true,
    foto: {
      texto: 'Pista iluminada con invitados',
      aspecto: '4/3',
      ...foto('paquetes/paquetes-mesa-arreglada', 'Mesa redonda puesta con copas y platos bajo un árbol decorativo en el salón', 'center 62%'),
    },
  },
  {
    nombre: 'Todo incluido',
    resumen: 'Ustedes llegan y nosotros nos encargamos.',
    incluye: ['Todo lo de Celebración', 'Banquete', 'Mesa de postres', 'Decoración floral', 'DJ'],
    desde: 85000,
    foto: {
      texto: 'Mesa con banquete y flores',
      aspecto: '4/3',
      ...foto('paquetes/paquetes-mesa-lujosa', 'Mesa de gala con mantel negro, cristalería y un centro alto de flores blancas en el jardín', 'center 66%'),
    },
  },
];

/* ───────── 8 · Espacios ───────── */

/* Horizontales en tarjeta 4:5: se fija el encuadre */
const fotosEspacios = [
  foto('espacios/espacios-jardin', 'Jardín con sillas blancas y árboles de flores blancas listo para una ceremonia', '40% center'),
  foto('espacios/espacios-salon', 'Salón techado con mesas redondas, sillas de madera y un árbol al centro', '45% center'),
  fotoPista,
  fotoCoctel,
];

export const espacios = [
  { nombre: 'Jardín principal', detalle: 'Ceremonias y cenas al aire libre', capacidad: 'Hasta 400 invitados' },
  { nombre: 'Salón techado', detalle: 'Para temporada de lluvias', capacidad: 'Hasta 250 invitados' },
  { nombre: 'Pista y escenario', detalle: 'Para grupo musical o DJ', capacidad: '' },
  { nombre: 'Terraza de cóctel', detalle: 'Recepción antes de la cena', capacidad: '' },
].map((e, i) => ({ ...e, foto: { texto: e.nombre, aspecto: '4/5', ...fotosEspacios[i] } as FotoDato }));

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

/* Repetidas de la cinta, la galería y Eventos: quedan lejos de su original */
const fotosOpiniones = [fotoBeso, fotoXvPastel, fotoSalonFlores, fotoEmpresa];

export const opiniones = [
  { texto: 'Nuestros invitados siguen hablando de la cena en el jardín.', autor: 'Familia de una boda' },
  { texto: 'Mi hija bailó su vals sin preocuparse por nada.', autor: 'Mamá de una quinceañera' },
  { texto: 'Llovió y todo se pasó al salón en minutos.', autor: 'Novios de temporada de lluvias' },
  { texto: 'La cena de fin de año salió a tiempo y hubo lugar para estacionar todos.', autor: 'Equipo de una empresa local' },
].map((o, i) => ({ ...o, foto: { texto: 'Foto del evento', aspecto: '16/9', ...fotosOpiniones[i] } as FotoDato }));

/* ───────── 12 · Pie ───────── */

export const pie = {
  titulo: '¿Ya tienen fecha?',
  texto: 'Escríbannos la fecha, el tipo de evento y cuántos invitados esperan. Les respondemos con disponibilidad.',
  gigante: 'Los Almendros',
  sello: 'Consultar fecha · Bodas · XV años · ',
};
