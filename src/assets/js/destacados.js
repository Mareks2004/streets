/* =========================================================
   STREETS — Carrusel apilado (stacked) de DESTACADOS
   =========================================================
   La card activa queda al centro, a tamaño completo y al
   frente; las adyacentes (1 por lado) y las exteriores (2 por
   lado) quedan por detrás, más chicas y atenuadas.

   Navegación: flechas (< >), puntos, teclado (← →, Inicio, Fin)
   y clic en una card lateral (la trae al centro).

   Detalles clave:
   - Cada card recibe `data-pos` = su offset respecto a la activa
     (-2..2 son visibles; ±3 y ±4 quedan ocultas detrás). El CSS
     usa ese atributo para apilarlas en capas (z-index, scale,
     opacity, translateX).
   - Se arranca en la 3.ª card para que el abanico se vea completo
     (con la 1.ª el lado izquierdo quedaría vacío).
   - Sin JS el carrusel sigue siendo un scroller horizontal
     (scroll-snap): el CSS apilado solo se aplica con
     `data-listo="si"`.

   Requiere servirse por http (Live Server); no uses file://.
*/

const carrusel = document.querySelector('.destacados__carrusel');
const track = document.querySelector('#destacados-track');

if (carrusel && track) {
    const cards = Array.from(track.querySelectorAll('.card'));
    const prev = carrusel.querySelector('.destacados__flecha--prev');
    const next = carrusel.querySelector('.destacados__flecha--next');
    const puntosWrap = carrusel.querySelector('.destacados__puntos');

    const indiceInicial = Math.min(2, cards.length - 1);
    let indiceActual = indiceInicial;
    let puntos = [];

    // --- Puntos de paginación (uno por card) ---
    if (puntosWrap) {
        puntos = cards.map((card, i) => {
            const punto = document.createElement('button');
            punto.type = 'button';
            punto.className = 'destacados__punto';

            const titulo = card.querySelector('.card__title')?.textContent.trim();
            punto.setAttribute('aria-label', `Ir a ${titulo || `producto ${i + 1}`}`);
            punto.addEventListener('click', () => irA(i));

            puntosWrap.append(punto);
            return punto;
        });
    }

    // --- Cambiar la card activa ---
    const irA = (indice) => {
        const i = Math.max(0, Math.min(cards.length - 1, indice));
        indiceActual = i;
        actualizar();
    };

    // --- Sincroniza capas (data-pos), puntos y flechas ---
    const actualizar = () => {
        cards.forEach((card, i) => {
            const offset = i - indiceActual;
            card.dataset.pos = offset;
            // Solo la card activa es "visible" para lectores de pantalla
            card.setAttribute('aria-hidden', String(offset !== 0));
        });

        puntos.forEach((punto, i) => {
            punto.classList.toggle('is-activo', i === indiceActual);
            if (i === indiceActual) punto.setAttribute('aria-current', 'true');
            else punto.removeAttribute('aria-current');
        });

        if (prev) prev.disabled = indiceActual === 0;
        if (next) next.disabled = indiceActual === cards.length - 1;
    };

    // --- Flechas ---
    if (prev) prev.addEventListener('click', () => irA(indiceActual - 1));
    if (next) next.addEventListener('click', () => irA(indiceActual + 1));

    // --- Teclado ---
    carrusel.addEventListener('keydown', (e) => {
        if (e.target.closest('input, textarea, select')) return;
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            irA(indiceActual - 1);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            irA(indiceActual + 1);
        } else if (e.key === 'Home') {
            e.preventDefault();
            irA(0);
        } else if (e.key === 'End') {
            e.preventDefault();
            irA(cards.length - 1);
        }
    });

    // --- Clic en una card lateral: la trae al centro ---
    // Se ignoran botones y enlaces (flechas, "Agregar", etc.).
    track.addEventListener('click', (e) => {
        if (e.target.closest('button, a, input')) return;
        const card = e.target.closest('.card');
        if (card) {
            const i = cards.indexOf(card);
            if (i !== -1 && i !== indiceActual) irA(i);
        }
    });

    // --- Estado inicial ---
    actualizar();
    carrusel.dataset.listo = 'si';
}
