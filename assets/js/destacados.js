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
    // Se ignoran botones y enlaces (flechas, "Agregar", etc.).
    track.addEventListener('click', (e) => {
        if (e.target.closest('button, a, input')) return;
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
    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ahora = () => performance.now();

    const UMBRAL = 40;       // px de arrastre para cambiar de card
    const UMBRAL_FLICK = 18; // px mínimos si el gesto es rápido...
    const FLICK_MS = 260;    // ...y dura menos que esto
    const DECISION = 10;     // px para decidir si el gesto es horizontal

    let gesto = null;        // arrastre en curso
    let ultimoSwipe = 0;     // para anular el clic que el navegador dispara tras el gesto
    let tokenSoltar = 0;     // invalida limpiezas pendientes del track

    // Devuelve el track a su sitio. Con `animar = false` es instantáneo.
    const soltarTrack = (animar) => {
        const token = ++tokenSoltar;
        if (!animar || reducirMovimiento.matches) {
            track.style.transition = '';
            track.style.transform = '';
            return;
        }
        track.style.transition = 'transform .25s ease-out';
        track.style.transform = 'translateX(0)';
        const limpiar = () => {
            if (token !== tokenSoltar) return; // ya empezó otro arrastre
            track.style.transition = '';
            track.style.transform = '';
        };
        track.addEventListener('transitionend', limpiar, { once: true });
        setTimeout(limpiar, 400); // respaldo si transitionend no llega
    };

    track.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' || !e.isPrimary || gesto) return;
        tokenSoltar++; // anula una limpieza pendiente del gesto anterior
        track.style.transition = 'none';
        track.style.transform = '';
        gesto = {
            id: e.pointerId,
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
                soltarTrack(false);
                return;
            }
        }

        // En la primera/última card el arrastre se resiste (no hay más)
        let desplazamiento = dx;
        if ((indiceActual === 0 && dx > 0) ||
            (indiceActual === cards.length - 1 && dx < 0)) {
            desplazamiento *= .35;
        }

        gesto.dx = dx;
        track.style.transform = `translateX(${desplazamiento}px)`;
    }, { passive: true });

    const terminarGesto = (e, cancelado) => {
        if (!gesto || e.pointerId !== gesto.id) return;
        const { horizontal, dx, inicio } = gesto;
        gesto = null;

        if (!horizontal || cancelado) {
            soltarTrack(false);
            return;
        }

        const rapido = ahora() - inicio < FLICK_MS && Math.abs(dx) > UMBRAL_FLICK;
        const cambia = Math.abs(dx) >= UMBRAL || rapido;

        ultimoSwipe = ahora();
        soltarTrack(true);
        if (cambia) irA(indiceActual + (dx < 0 ? 1 : -1));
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
