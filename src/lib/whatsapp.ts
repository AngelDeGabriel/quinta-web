import { whatsapp, mensajeBase } from '../data/sitio';

/**
 * Arma el enlace de WhatsApp con el mensaje ya escrito.
 * Si se indica un paquete, se agrega "· Paquete: <nombre>" al final.
 */
export function enlaceWhatsApp(paquete?: string): string {
  const mensaje = paquete ? `${mensajeBase} · Paquete: ${paquete}` : mensajeBase;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/** Formato de precio en pesos: 35000 → "$35,000". */
export function precio(n: number): string {
  return '$' + n.toLocaleString('en-US');
}
