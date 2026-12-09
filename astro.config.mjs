// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Dirección pública del sitio. Con ella el layout agrega el canonical, og:url y og:image
  // con URL absoluta. Si cambia el dominio, cambiarlo aquí.
  site: 'https://quinta-losalmendros.netlify.app',
  // Astro 7 cambió el valor por defecto a 'jsx' (quita espacios entre elementos en línea).
  // Lo dejamos en true para que el texto con <span> y <a> conserve sus espacios.
  compressHTML: true,
});
