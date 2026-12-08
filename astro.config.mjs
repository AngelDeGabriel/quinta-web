// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://quinta-almendros-obsi.netlify.app',
  // Astro 7 cambió el valor por defecto a 'jsx' (quita espacios entre elementos en línea).
  // Lo dejamos en true para que el texto con <span> y <a> conserve sus espacios.
  compressHTML: true,
});
