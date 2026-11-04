/* =========================================================
   STREETS — Marquesina infinita "Nueva Colección"
   =========================================================
   Sección #nueva-coleccion: un carrusel continuo (marquee) que
   se desplaza solo en bucle y que se puede navegar con las dos
   flechas laterales (una card por clic).

   - CONJUNTOS: fuente única de los 6 conjuntos (portada + 2 piezas).
     `ordenarConjuntos()` pone PRIMERO los que llevan "conjunto" en
     el nombre (hoy los 6; queda preparado por si se añaden sueltos).
     El campo opcional `posicion` ajusta el encuadre de la portada
     (object-position) cuando la foto es más estrecha que la card y
     se recorta por arriba (p. ej. "Conjunto Mujer Blanco").
   - render(): pinta las 6 cards en #marquesina-track y DUPLICA el
     set dos veces (3 sets en total) para que el bucle no deje huecos
     en pantallas anchas. Las copias van con aria-hidden + tabindex=-1.
   - Movimiento: se hace con scroll horizontal (viewport.scrollLeft)
     animado con requestAnimationFrame. No usa @keyframes CSS, así las
     flechas pueden saltar exactamente una card (ancho + margen) con
     easing y envolver el bucle sin saltos visibles.
   - Pausa al pasar el mouse (solo puntero fino) o al deslizar en táctil;
     se reanuda al salir. El auto-avance NO depende de prefers-reduced-motion
     (la sección siempre se mueve); esa preferencia solo quita el easing de
     las flechas (salto instantáneo).

   La portada de cada card es un <button class="marquesina__abrir">:
   al pulsarlo, modal-conjunto.js abre la ventana flotante con las
   2 piezas del conjunto. El botón "Agregar" lo gestiona carrito.js
   por delegación (sin tocarlo).

   Requiere servirse por http (Live Server); no uses file://.
*/

import { formatearCLP } from './carrito.js';

/* ---------- Datos de los 6 conjuntos ----------
   `portada`  = foto del conjunto completo (la que se ve en la card).
   `piezas`   = las 2 prendas que lo completan (foto + precio).
   `posicion` = (opcional) object-position de la portada; por defecto
                "50% 50%" (centrado). Úsalo para fotos muy verticales
                cuya cara quede recortada por arriba.
   Precios orientativos: ajústalos aquí. */
const CONJUNTOS = [
    {
        id: 'conjunto-mezclilla',
        nombre: 'Conjunto Mezclilla',
        precio: 69990,
        tag: 'Nuevo',
        portada: 'assets/image/carrusel/conjunto_mezclilla.png',
        piezas: [
            { id: 'chaqueta-mezclilla', nombre: 'Chaqueta Mezclilla', precio: 39990, talla: 'superior', foto: 'assets/image/carrusel/chaqueta_mezclilla_carr.png' },
            { id: 'pantalon-mezclilla', nombre: 'Pantalón Mezclilla', precio: 34990, talla: 'inferior', foto: 'assets/image/carrusel/pantalon_mezclilla_carr.jpg' },
        ],
    },
    {
        id: 'conjunto-reflex-cafe',
        nombre: 'Conjunto Reflex Café',
        precio: 59990,
        tag: 'Nuevo',
        portada: 'assets/image/carrusel/conjunto_reflex_cafe.png',
        piezas: [
            { id: 'poleron-reflex-cafe', nombre: 'Polerón Reflex Café', precio: 32990, talla: 'superior', foto: 'assets/image/carrusel/poleron_reflex_cafe.jpg' },
            { id: 'pantalon-reflex-cafe', nombre: 'Pantalón Reflex Café', precio: 29990, talla: 'inferior', foto: 'assets/image/carrusel/pantalon_reflex-cafe.jpg' },
        ],
    },
    {
        id: 'conjunto-reflex-rosado',
        nombre: 'Conjunto Reflex Rosado',
        precio: 59990,
        tag: 'Nuevo',
        portada: 'assets/image/carrusel/conjunto_reflex_rosado.png',
        piezas: [
            { id: 'poleron-reflex-rosado', nombre: 'Polerón Reflex Rosado', precio: 32990, talla: 'superior', foto: 'assets/image/carrusel/poleron-reflex-rosado.jpg' },
            { id: 'pantalon-reflex-rosado', nombre: 'Pantalón Reflex Rosado', precio: 29990, talla: 'inferior', foto: 'assets/image/carrusel/pantalon-rosado-reflex.jpg' },
        ],
    },
    {
        id: 'conjunto-reflex-verde',
        nombre: 'Conjunto Reflex Verde',
        precio: 59990,
        tag: 'Nuevo',
        portada: 'assets/image/carrusel/conjunto_reflex_verde.png',
        piezas: [
            { id: 'poleron-reflex-verde', nombre: 'Polerón Reflex Verde', precio: 32990, talla: 'superior', foto: 'assets/image/carrusel/poleron_reflex_verde.jpg' },
            { id: 'pantalon-reflex-verde', nombre: 'Pantalón Reflex Verde', precio: 29990, talla: 'inferior', foto: 'assets/image/carrusel/pantalon_reflex_verde.jpg' },
        ],
    },
    {
        id: 'conjunto-mujer-blanco',
        nombre: 'Conjunto Mujer Blanco',
        precio: 54990,
        tag: 'Nuevo',
        portada: 'assets/image/carrusel/mujer_conjunto_blanco.png',
        // La portada es más estrecha (539x1033) que la card 4:5; alineada arriba
        // para que se vea la cara de la modelo (centrada la recortaba por arriba).
        posicion: '50% 0%',
        piezas: [
            { id: 'poleron-mujer-blanco', nombre: 'Polerón Mujer Blanco', precio: 29990, talla: 'superior', foto: 'assets/image/carrusel/poleron_mujer_blanco.jpg' },
            { id: 'pantalon-mujer-blanco', nombre: 'Pantalón Mujer Blanco', precio: 27990, talla: 'inferior', foto: 'assets/image/carrusel/pantalon_mujer_blanco.jpg' },
        ],
    },
    {
        id: 'conjunto-mujer-negro',
        nombre: 'Conjunto Mujer Negro',
        precio: 54990,
        tag: 'Nuevo',
        portada: 'assets/image/carrusel/mujer_conjunto_negro.png',
        piezas: [
            { id: 'chaqueta-mujer-negra', nombre: 'Chaqueta Mujer Negra', precio: 34990, talla: 'superior', foto: 'assets/image/carrusel/chaqueta_mujer_negro.png' },
            { id: 'pantalon-mujer-negro', nombre: 'Pantalón Mujer Negro', precio: 27990, talla: 'inferior', foto: 'assets/image/carrusel/pantalon_mujer_negro.png' },
        ],
    },
];

/* ---------- Orden: primero los que incluyen "conjunto" en el nombre ---------- */
const ordenarConjuntos = (lista) => [...lista].sort((a, b) => {
    const aConjunto = a.nombre.toLowerCase().includes('conjunto') ? 1 : 0;
    const bConjunto = b.nombre.toLowerCase().includes('conjunto') ? 1 : 0;
    return bConjunto - aConjunto;
});

/* ---------- Utilidades ---------- */
const escapar = (texto) => String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/* Genera el HTML de una card de la marquesina.
   La portada es un <button> (abre el modal); "Agregar" añade el conjunto completo. */
const crearCard = (c) => `
    <article class="card marquesina__card" data-conjunto="${escapar(c.id)}">
        <button class="card__img marquesina__abrir" type="button"
                aria-label="Ver piezas del ${escapar(c.nombre)}">
            <img class="card__foto is-activa" draggable="false"
                 src="${escapar(c.portada)}" alt="${escapar(c.nombre)}"
                 style="object-position: ${escapar(c.posicion || '50% 50%')}"
                 loading="eager" decoding="async">
            <span class="marquesina__ver">Ver conjunto</span>
        </button>
        <div class="card__body">
            <span class="card__tag">${escapar(c.tag || 'Nuevo')}</span>
            <h3 class="card__title">${escapar(c.nombre)}</h3>
            <p class="card__price">${formatearCLP(c.precio)}</p>
            <button class="btn btn--small" data-id="${escapar(c.id)}"
                    data-nombre="${escapar(c.nombre)}"
                    data-precio="${c.precio}"
                    data-img="${escapar(c.portada)}">Agregar</button>
        </div>
    </article>`;

/* ---------- Render + bucle infinito + flechas ---------- */
const track = document.getElementById('marquesina-track');

if (track) {
    const lista = ordenarConjuntos(CONJUNTOS);
    const total = lista.length;

    // 1) Set original (interactivo)
    track.innerHTML = lista.map(crearCard).join('');

    // 2) Dos copias extra (3 sets en total) para que el bucle no deje huecos
    //    en pantallas anchas. Las copias quedan ocultas a lectores de pantalla
    //    y fuera del tab-order, pero siguen clicables y con hover (sin `inert`,
    //    que bloquearía el :hover y el zoom).
    const originales = Array.from(track.children);
    for (let i = 0; i < 2; i++) {
        originales.forEach((card) => {
            const copia = card.cloneNode(true);
            copia.setAttribute('aria-hidden', 'true');
            copia.querySelectorAll('button, a[href]').forEach((el) => {
                el.setAttribute('tabindex', '-1');
            });
            track.append(copia);
        });
    }

    const escena   = track.closest('.marquesina__escena');
    const viewport = track.closest('.marquesina__viewport');
    const prev     = escena?.querySelector('.marquesina__flecha--prev');
    const next     = escena?.querySelector('.marquesina__flecha--next');

    if (escena && viewport && prev && next) {
        const VELOCIDAD = 38; // px por segundo (velocidad constante del auto-avance)
        const DURACION = 450; // ms que dura el salto de una card con las flechas

        // El auto-avance NO depende de prefers-reduced-motion: la sección es "en
        // movimiento" y debe avanzar siempre. La preferencia solo quita el easing
        // de las flechas (salto instantáneo).
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

        // Pausa por hover solo con puntero fino (mouse/pen). En táctil el :hover se
        // "pega" tras un tap, así que ahí se usa la pausa táctil temporal.
        const punteroFino = window.matchMedia('(hover: hover) and (pointer: fine)');

        let paso = 0;       // ancho de una card + su margen
        let anchoSet = 0;   // ancho de un set completo (6 cards)
        let animando = false;
        let desde = 0, hasta = 0, inicio = 0;
        let ultimo = performance.now();
        let toquePausa = false; // pausa temporal por deslizamiento táctil
        let timerTouch = 0;

        // Posición propia en float. Asignamos viewport.scrollLeft desde aquí para
        // que la velocidad sea exacta y no se atasque con el redondeo de scrollLeft
        // (Chrome lo redondea a entero: un incremento sub-píxel podía no aplicarse).
        let pos = viewport.scrollLeft;
        let ultimoFijado = pos; // último valor que nosotros escribimos en scrollLeft

        /* Envuelve una posición dentro de [0, anchoSet) sin salto visual (el set se repite) */
        const envolver = (p) => {
            if (!anchoSet) return p;
            p %= anchoSet;
            return p < 0 ? p + anchoSet : p;
        };

        /* Mide "una card" y "un set" a partir del layout real (robusto ante resize) */
        const medir = () => {
            const c0 = track.children[0];
            const c1 = track.children[1];
            const cCopia = track.children[total];
            if (!c0 || !c1 || !cCopia) return;
            const r0 = c0.getBoundingClientRect();
            paso = c1.getBoundingClientRect().left - r0.left;
            anchoSet = cCopia.getBoundingClientRect().left - r0.left;
            // Re-encuadra la posición dentro del set y fija el scroll al nuevo layout.
            pos = envolver(pos);
            viewport.scrollLeft = pos;
            ultimoFijado = pos;
        };

        /* ¿Está pausado AHORA MISMO? Se evalúa en vivo cada frame, sin flags que
           puedan quedarse pegados: el hover de la escena se mira con matches(':hover'),
           que se repara solo en cuanto el cursor deja el carrusel (aunque la página se
           desplace por debajo o el puntero salga de la ventana). */
        const enPausa = () => {
            return (punteroFino.matches && escena.matches(':hover'))
                || toquePausa
                || document.body.classList.contains('no-scroll');
        };

        /* Salta una card: dir = +1 (siguiente) o -1 (anterior) */
        const mover = (dir) => {
            if (!anchoSet) return;
            const base = animando ? hasta : pos;
            let destino = base + dir * paso;

            // Si el destino se sale por la izquierda, saltamos un set (visualmente
            // idéntico) y animamos desde ahí, para poder ir hacia atrás en bucle.
            if (destino < 0) {
                pos += anchoSet;
                destino += anchoSet;
            }

            if (reduced.matches) {
                pos = envolver(destino);
                viewport.scrollLeft = pos;
                ultimoFijado = pos;
                return;
            }

            desde = pos;
            hasta = destino;
            inicio = performance.now();
            animando = true;
        };

        const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

        /* Bucle principal: auto-avance o salto de una card */
        const animar = (ahora) => {
            const dt = Math.min(ahora - ultimo, 50); // limita el salto al volver a la pestaña
            ultimo = ahora;

            if (animando) {
                const t = Math.min((ahora - inicio) / DURACION, 1);
                pos = desde + (hasta - desde) * ease(t);
                if (t >= 1) {
                    animando = false;
                    pos = envolver(pos);
                }
            } else {
                // Adopta el scroll manual del usuario (rueda/táctil/arrastre) para no
                // pelear con él. La diferencia > 2px descarta el redondeo de nuestra
                // propia asignación (comparamos con lo que escribimos la última vez).
                const real = viewport.scrollLeft;
                if (Math.abs(real - ultimoFijado) > 2) pos = real;
                if (!enPausa()) pos = envolver(pos + VELOCIDAD * dt / 1000);
            }

            viewport.scrollLeft = pos;
            ultimoFijado = pos;
            requestAnimationFrame(animar);
        };

        /* En táctil: pausa al deslizar y reanuda un instante después.
           touchcancel/pointercancel también liberan la pausa, para que no se quede
           pegada si el navegador se queda con el gesto (p. ej. para scrollear la página). */
        const pausarToque = () => {
            toquePausa = true;
            clearTimeout(timerTouch);
        };
        const soltarToque = () => {
            clearTimeout(timerTouch);
            timerTouch = setTimeout(() => { toquePausa = false; }, 1500);
        };

        escena.addEventListener('touchstart', pausarToque, { passive: true });
        escena.addEventListener('touchend', soltarToque, { passive: true });
        escena.addEventListener('touchcancel', soltarToque, { passive: true });
        escena.addEventListener('pointercancel', soltarToque, { passive: true });

        prev.addEventListener('click', () => mover(-1));
        next.addEventListener('click', () => mover(1));

        window.addEventListener('resize', medir);
        medir();
        requestAnimationFrame(animar);
    }
}

/* La exporta modal-conjunto.js para rellenar la ventana flotante */
export { CONJUNTOS, ordenarConjuntos };
