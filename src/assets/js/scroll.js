/* =========================================================
   STREETS — Scroll suave (Lenis)
   =========================================================
   Añade un scroll suave con inercia (Lenis) a toda la página.

   - Bajo `prefers-reduced-motion` NO se inicializa (queda el scroll nativo;
     la CSS ya pone `scroll-behavior: auto` en ese caso).
   - Los enlaces de ancla (`a[href^="#"]`) usan `lenis.scrollTo()`.
   - Al abrir el menú móvil o el drawer del carrito (body.no-scroll), Lenis se
     detiene para no pelear con el scroll del panel; al cerrarlos se reanuda.
   ========================================================= */
import Lenis from './vendor/lenis.mjs';

const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

let lenis = null;

if (!reducirMovimiento.matches) {
    // Desactiva el `scroll-behavior: smooth` nativo para que no compita con Lenis.
    document.documentElement.style.scrollBehavior = 'auto';

    lenis = new Lenis({
        lerp: 0.1,               // suavidad (menor = más inercia / más "buttery")
        allowNestedScroll: true, // deja que el drawer y el carrusel se desplacen por su cuenta
    });

    // Bucle de animación de Lenis
    const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // Enlaces de ancla → scroll suave con Lenis
    document.querySelectorAll('a[href^="#"]').forEach((enlace) => {
        enlace.addEventListener('click', (e) => {
            const hash = enlace.getAttribute('href');
            if (!hash || hash.length <= 1) return; // href="#" (logo, redes, placeholders)
            const objetivo = document.querySelector(hash);
            if (!objetivo) return;

            e.preventDefault();
            // Si el menú móvil se acaba de cerrar, Lenis puede seguir "detenido"
            // (el observer de abajo aún no lo reactiva): lo arrancamos antes de desplazar.
            if (!document.body.classList.contains('no-scroll')) lenis.start();
            lenis.scrollTo(objetivo);
        });
    });

    // Al abrir/cerrar el menú móvil o el drawer (body.no-scroll), Lenis se detiene/reanuda.
    const observador = new MutationObserver(() => {
        if (document.body.classList.contains('no-scroll')) lenis.stop();
        else lenis.start();
    });
    observador.observe(document.body, { attributes: true, attributeFilter: ['class'] });
}

// Se expone para que otros módulos (p. ej. carrito.js) puedan desplazar con Lenis.
window.lenis = lenis;

export default lenis;
