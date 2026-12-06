/* =========================================================
   STREETS — Carrusel de fotos de producto
   =========================================================
   Cada bloque con [data-carrusel] contiene varias .card__foto
   (solo una lleva .is-activa; el resto queda con opacity: 0 y
   el CSS hace el fundido).

   Comportamiento:
   - Las fotos quedan ESTÁTICAS: solo cambian al pulsar una de
     las flechas ‹ › (no hay auto-avance).
   - Índice circular (la última pasa a la primera y viceversa).
   - Con prefers-reduced-motion el CSS anula el fundido; las
     flechas siguen funcionando igual.

   No toca el transform ni la opacity de .card, así que no choca
   con cards-anim.js ni con el hover de elevación de la tarjeta.
   Requiere servirse por http (Live Server); no uses file://.

   Expone `inicializarCarruseles(raiz)` para que otros módulos
   (p. ej. tienda-api.js) puedan inicializar carruseles que se
   generen después de cargar la página.
*/

// `raiz` es el contenedor donde buscar los [data-carrusel] (por defecto, todo el documento).
export const inicializarCarruseles = (raiz = document) => {
    raiz.querySelectorAll('[data-carrusel]').forEach((carrusel) => {
        // Evita inicializar dos veces el mismo bloque (se reutiliza en el catálogo)
        if (carrusel.dataset.carruselInicializado) return;

        const fotos = Array.from(carrusel.querySelectorAll('.card__foto'));
        if (fotos.length < 2) return; // con una sola foto no hay nada que hacer

        const btnPrev = carrusel.querySelector('.card__flecha--prev');
        const btnNext = carrusel.querySelector('.card__flecha--next');

        // Índice inicial: la foto que ya viene marcada como activa en el HTML
        let indice = fotos.findIndex((foto) => foto.classList.contains('is-activa'));
        if (indice < 0) indice = 0;

        // Marca una sola foto como activa (índice circular)
        const mostrar = (nuevo) => {
            indice = (nuevo + fotos.length) % fotos.length;
            fotos.forEach((foto, i) => foto.classList.toggle('is-activa', i === indice));
        };

        // Solo cambio manual con las flechas
        btnPrev?.addEventListener('click', () => mostrar(indice - 1));
        btnNext?.addEventListener('click', () => mostrar(indice + 1));

        carrusel.dataset.carruselInicializado = 'si';
    });
};

// Inicializa los carruseles que ya están en el HTML (los 5 de Destacados)
inicializarCarruseles();
