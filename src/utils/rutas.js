/* Utilidades de rutas.
   `import.meta.env.BASE_URL` vale '/' en local y '/streets/' en GitHub Pages.
   Centralizarlo aquí evita repetir el prefijo en los 5 HTML y en los arrays de JS. */

/* Astro devuelve '/streets' (sin barra final) en build y '/' en local. */
const BASE = (import.meta.env.BASE_URL || '/').endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/** Ruta pública dentro del sitio (con el prefijo de Pages ya aplicado). */
export const ruta = (relativa) => `${BASE}${String(relativa).replace(/^\/+/, '')}`;

/** Ruta de una imagen de `public/assets/image/`. */
export const rutaImagen = (archivo) => ruta(`assets/image/${archivo}`);

/* `srcset` del hero y del <link rel="preload">. Deben ser idÉNTICOS para que
   el navegador no descargue dos veces la misma foto (AGENTS.md §6). */
export const srcsetHero = [960, 1280, 1920, 2560]
  .map((ancho) => `${rutaImagen(`hero/streets-${ancho}.avif`)} ${ancho}w`)
  .join(', ');

export const imagenHeroRespaldo = rutaImagen('hero/streets-1280.jpg');
