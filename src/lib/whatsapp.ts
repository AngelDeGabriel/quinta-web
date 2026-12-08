import { whatsapp, mensajeBase } from '../data/sitio';

/**
 * Arma el enlace de WhatsApp con el mensaje ya escrito.
 * Si se indica un paquete, se agrega "· Paquete: <nombre>" al final.
 */
export function enlaceWhatsApp(paquete?: string): string {
  const mensaje = paquete ? `${mensajeBase} · Paquete: ${paquete}` : mensajeBase;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/** Número para mostrar: los últimos 10 dígitos como "000 000 0000". */
export function telefonoVisible(): string {
  const d = whatsapp.slice(-10);
  return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;
}

/** Formato de precio en pesos: 35000 → "$35,000". */
export function precio(n: number): string {
  return '$' + n.toLocaleString('en-US');
}
