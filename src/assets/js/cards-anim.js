/* =========================================================
   STREETS — Entrada del carrusel de DESTACADOS
   =========================================================
   El abanico de cards apiladas aparece (fade) al entrar la
   sección en pantalla, y se repite al volver a entrar.

   Nota: se anima la OPACIDAD del track completo (no cada card),
   porque el carrusel apilado (destacados.js) fija la opacidad de
   cada card según su `data-pos`; animar las cards una a una
   chocaría con esas opacidades.

   Requiere servirse por http (Live Server); no uses file://.
*/

import { animate, utils } from './vendor/anime.esm.min.js';

const zona = document.querySelector('#destacados .destacados__track')
    || document.querySelector('#destacados');

// Respeta la preferencia de "reducir movimiento" del sistema
const prefiereQuieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (zona && !prefiereQuieto) {
    let animacion = null;

    const reproducir = () => {
        if (animacion) animacion.pause();
        utils.set(zona, { opacity: 0 });

        animacion = animate(zona, {
            opacity: [0, 1],
            duration: 700,
            ease: 'outExpo',
            onComplete: () => {
                zona.style.opacity = ''; // deja el estado final del CSS
            },
        });
    };

    // Dispara al entrar en pantalla (carga si ya está visible y cada reentrada).
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) reproducir();
        });
    }, { threshold: 0.2 });

    // El viewport (caja fija) es el que se observa; NO el track.
    observador.observe(document.querySelector('#destacados .destacados__viewport') || zona);
}
