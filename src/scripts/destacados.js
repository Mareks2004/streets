/* =========================================================
   STREETS — Carrusel apilado (stacked) de DESTACADOS
   =========================================================
   La card activa queda al centro, a tamaño completo y al
   frente; las adyacentes (1 por lado) y las exteriores (2 por
   lado) quedan por detrás, más chicas y atenuadas.

   Navegación: flechas (< >), puntos, teclado (← →, Inicio, Fin),
   clic en una card lateral (la trae al centro) y swipe táctil
   (deslizar el dedo a los lados en el celular).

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
    // Se ignoran botones, enlaces y los gatillos de la vista rápida (foto y
    // título): esos clic los abre modal-producto.js, incluso en cards laterales.
    track.addEventListener('click', (e) => {
        if (e.target.closest('button, a, input, [data-modal-abrir]')) return;
        const card = e.target.closest('.card');
        if (card) {
            const i = cards.indexOf(card);
            if (i !== -1 && i !== indiceActual) irA(i);
        }
    });

    // --- Swipe táctil (celular y tablet) ---
    // En el carrusel apilado no hay scroll horizontal nativo, así que el dedo
    // no hacía nada y en el celular solo quedaban los puntos. Aquí se detecta
    // el gesto de deslizar y se cambia de card igual que con las flechas.
    // Solo responde a dedo/lápiz: con mouse (desktop) no cambia nada.
    //
    // Importante: se mueve SOLO la card activa (la que está bajo el dedo), no
    // el track completo. Antes se desplazaba el track y, al soltar, el rebote
    // del track y la recolocación del abanico ocurrían a la vez: las cards
    // laterales parecían "seguir" al dedo mientras la arrastrada se frenaba.
    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ahora = () => performance.now();

    const UMBRAL = 40;       // px de arrastre para cambiar de card
    const UMBRAL_FLICK = 18; // px mínimos si el gesto es rápido...
    const FLICK_MS = 260;    // ...y dura menos que esto
    const DECISION = 10;     // px para decidir si el gesto es horizontal
    const TOPE = .32;        // fracción del ancho de card que puede arrastrarse

    let gesto = null;        // arrastre en curso
    let ultimoSwipe = -1000; // para anular el clic que el navegador dispara tras el gesto
    let tokenVolver = 0;     // invalida limpiezas pendientes de la card

    // Devuelve la card a su sitio. Con `animar = false` es instantáneo; con
    // `animar = true` usa un rebote corto (al cambiar de card NO se usa: ahí
    // manda la transición CSS de 500 ms para acompañar al resto del abanico).
    const volverCard = (card, animar) => {
        const token = ++tokenVolver;
        if (!animar || reducirMovimiento.matches) {
            card.style.transition = '';
            card.style.transform = '';
            return;
        }
        card.style.transition = 'transform .25s ease-out';
        card.style.transform = '';
        const limpiar = () => {
            if (token !== tokenVolver) return; // ya empezó otro arrastre
            card.style.transition = '';
        };
        card.addEventListener('transitionend', limpiar, { once: true });
        setTimeout(limpiar, 400); // respaldo si transitionend no llega
    };

    track.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' || !e.isPrimary || gesto) return;
        const card = cards[indiceActual];
        tokenVolver++; // anula una limpieza pendiente del gesto anterior
        card.style.transition = 'none';
        card.style.transform = '';
        gesto = {
            id: e.pointerId,
            card,
            x0: e.clientX,
            y0: e.clientY,
            dx: 0,
            horizontal: false,
            cancelado: false,
            inicio: ahora()
        };
    });

    window.addEventListener('pointermove', (e) => {
        if (!gesto || e.pointerId !== gesto.id || gesto.cancelado) return;
        const dx = e.clientX - gesto.x0;
        const dy = e.clientY - gesto.y0;

        if (!gesto.horizontal) {
            if (Math.abs(dx) < DECISION && Math.abs(dy) < DECISION) return;
            if (Math.abs(dx) > Math.abs(dy) * 1.2) {
                gesto.horizontal = true; // gesto horizontal: lo maneja el carrusel
            } else {
                gesto.cancelado = true;  // gesto vertical: que scrollee la página
                volverCard(gesto.card, false);
                return;
            }
        }

        // La card nunca se pasa de la distancia de un puesto (32 % de su ancho):
        // así al soltar no tiene que "retroceder" hasta su nueva posición.
        const tope = gesto.card.offsetWidth * TOPE;
        let desplazamiento = Math.max(-tope, Math.min(tope, dx));

        // En la primera/última card el arrastre se resiste (no hay más)
        if ((indiceActual === 0 && dx > 0) ||
            (indiceActual === cards.length - 1 && dx < 0)) {
            desplazamiento *= .35;
        }

        gesto.dx = dx;
        gesto.card.style.transform = `translateX(${desplazamiento}px)`;
    }, { passive: true });

    const terminarGesto = (e, cancelado) => {
        if (!gesto || e.pointerId !== gesto.id) return;
        const { card, horizontal, dx, inicio } = gesto;
        gesto = null;

        if (!horizontal || cancelado) {
            volverCard(card, false);
            return;
        }

        // Solo se anula el clic si de verdad hubo arrastre (un toque con algo
        // de temblor no debe dejar el botón "muerto").
        if (Math.abs(dx) >= UMBRAL_FLICK) ultimoSwipe = ahora();

        const destino = Math.max(0, Math.min(cards.length - 1,
            indiceActual + (dx < 0 ? 1 : -1)));
        const rapido = ahora() - inicio < FLICK_MS && Math.abs(dx) > UMBRAL_FLICK;
        const cambia = destino !== indiceActual && (Math.abs(dx) >= UMBRAL || rapido);

        if (cambia) {
            // Se deja la transición CSS (500 ms) para que la card llegue a su
            // nuevo puesto a la vez que el resto del abanico.
            tokenVolver++;
            card.style.transition = '';
            card.style.transform = '';
            irA(destino);
        } else {
            volverCard(card, true);
        }
    };

    window.addEventListener('pointerup', (e) => terminarGesto(e, false));
    window.addEventListener('pointercancel', (e) => terminarGesto(e, true));

    // Un swipe no debe terminar en clic ("Agregar", tallas, flechas de foto...).
    // Se anula el clic que el navegador dispara justo después del gesto.
    carrusel.addEventListener('click', (e) => {
        if (ahora() - ultimoSwipe < 350 && track.contains(e.target)) {
            e.preventDefault();
            e.stopPropagation();
        }
    }, true);

    // --- Estado inicial ---
    actualizar();
    carrusel.dataset.listo = 'si';
}
