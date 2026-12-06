/* =========================================================
   STREETS — Vista rápida (modal único de producto / conjunto)
   =========================================================
   Un solo panel para TODAS las cards del sitio:

   - Prenda individual (Destacados y API de TREINO): foto completa a la
     izquierda con miniaturas clicables si hay más ángulos; a la derecha
     título, precio, talla (si aplica) y "Agregar al carrito".
   - Conjunto (marquesina "Nueva Colección"): sus 2 piezas lado a lado,
     cada una con foto, precio, talla y "Agregar", más el botón inferior
     "Agregar el conjunto completo" que espera AMBAS tallas.

   Los datos llegan del DOM: cada <article> lleva `data-modal-producto`
   (JSON) o `data-modal-conjunto` (id). Un delegado sobre document abre el
   modal al pulsar la imagen o el título ([data-modal-abrir]); las flechas
   de foto, los botones "Agregar" y los selectores de talla NO abren nada.
   destacados.js ignora esos mismos gatillos para no "centrar" la card en
   vez de abrir la vista rápida; los "Agregar" siguen llegando a carrito.js
   por delegación. Tras un swipe, su filtro en fase de captura cancela el
   clic antes de que llegue aquí.

   Cierre: ✕, Escape, clic en el overlay o fuera del panel. Foco atrapado,
   devolución del foco y body.no-scroll (Lenis se detiene en scroll.js).

   Requiere servirse por http (Astro dev/preview); no file://.
*/

import { formatearCLP } from './carrito.js';
/* Import directo de la fuente de datos: así este módulo NO arranca la
   marquesina como efecto secundario (antes importaba de marquesina.js). */
import { CONJUNTOS } from '../data/conjuntos.js';
import { inicializarTallas, actualizarTallas } from './tallas.js';

/* ---------- Elementos ---------- */
const overlay    = document.getElementById('modal-overlay');
const modal      = document.getElementById('modal-producto');
const closeBtn   = document.getElementById('modal-close');
const eyebrowEl  = document.getElementById('modal-eyebrow');
const contenido  = document.getElementById('modal-contenido');
/* Estos dos nodos son fijos: JS los mueve al sitio que corresponda en cada
   modo (columna derecha o bloque superior), sin duplicar IDs. */
const titulo     = document.getElementById('modal-titulo');
const precio     = document.getElementById('modal-precio');

const drawer = document.getElementById('drawer');
const nav    = document.getElementById('nav');

let ultimoFoco = null;
let fotosActuales = [];
let nombreActual = '';

const escapar = (texto) => String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const modalAbierto = () => modal?.classList.contains('active');

/* ---------- Marco común ---------- */
const mostrar = ({ eyebrow, nombre, precioValor, html, destinoSelector }) => {
    eyebrowEl.textContent = eyebrow;
    titulo.textContent = nombre;
    precio.textContent = formatearCLP(precioValor);

    // `innerHTML` descarta los nodos, pero las referencias siguen vivas:
    // los volvemos a colgar dentro del contenedor que indique cada modo.
    contenido.innerHTML = html;
    const destino = contenido.querySelector(destinoSelector);
    if (destino) destino.prepend(titulo, precio);

    overlay.classList.add('active');
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    modal.removeAttribute('inert');

    document.body.classList.add('no-scroll');
    closeBtn.focus({ preventScroll: true });
};

/* ---------- Prenda individual ---------- */
const abrirProducto = (p) => {
    const fotos = Array.isArray(p.fotos) ? p.fotos.filter(Boolean) : [];
    const portada = fotos[0] || '';
    const conTalla = Boolean(p.talla || p.conTalla);
    const tipo = p.talla || 'superior';
    fotosActuales = fotos;
    nombreActual = p.nombre;

    const miniaturas = fotos.length > 1 ? `
        <div class="modal__miniaturas mt-3 flex flex-wrap gap-2" role="group" aria-label="Otras vistas de ${escapar(p.nombre)}">
            ${fotos.map((foto, i) => `
                <button class="modal__miniatura${i === 0 ? ' is-activa' : ''}" type="button"
                        data-miniatura="${i}" aria-label="Ver vista ${i + 1}"
                        aria-pressed="${i === 0}">
                    <img src="${escapar(foto)}" alt="" width="683" height="1024"
                         loading="lazy" decoding="async">
                </button>`).join('')}
        </div>` : '';

    mostrar({
        eyebrow: p.etiqueta || 'Producto',
        nombre: p.nombre,
        precioValor: Number(p.precio) || 0,
        destinoSelector: '.modal__info',
        html: `
            <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                    <div class="modal__foto flex aspect-[4/5] items-center justify-center rounded-xl border border-white/10 bg-[#161618] p-4">
                        <img id="modal-imagen" class="h-full w-full object-contain" src="${escapar(portada)}"
                             alt="${escapar(p.nombre)}" draggable="false" width="683" height="1024"
                             loading="lazy" decoding="async">
                    </div>
                    ${miniaturas}
                </div>
                <div class="modal__info">
                    ${conTalla ? `<div class="tallas" data-tallas data-talla-tipo="${escapar(tipo)}"></div>` : ''}
                    <button class="btn btn--primary btn--block mt-4" type="button"
                            data-id="${escapar(p.id)}"
                            data-nombre="${escapar(p.nombre)}"
                            data-precio="${Number(p.precio) || 0}"
                            data-img="${escapar(portada)}"
                            data-etiqueta-pendiente="Elegir talla"
                            data-etiqueta-listo="Agregar al carrito"
                            ${conTalla ? 'disabled' : ''}>${conTalla ? 'Elegir talla' : 'Agregar al carrito'}</button>
                </div>
            </div>`,
    });

    fotosActuales = fotos;
    if (conTalla) inicializarTallas(contenido);
};

/* ---------- Conjunto (2 piezas) ---------- */
const abrirConjunto = (c) => {
    fotosActuales = [];
    nombreActual = c.nombre;

    mostrar({
        eyebrow: 'Conjunto completo',
        nombre: c.nombre,
        precioValor: c.precio,
        destinoSelector: '.modal__cabecera',
        html: `
            <div class="modal__cabecera mb-6"></div>
            <div class="grid grid-cols-1 gap-6 md:grid-cols-2" id="modal-piezas">
                ${c.piezas.map((pieza) => `
                    <div class="modal__pieza overflow-hidden rounded-xl border border-white/10 bg-[#161618]">
                        <div class="modal__foto flex aspect-[4/5] items-center justify-center p-4">
                            <img class="h-full w-full object-contain" src="${escapar(pieza.foto)}"
                                 alt="${escapar(pieza.nombre)}" draggable="false" width="683" height="1024"
                                 loading="lazy" decoding="async">
                        </div>
                        <div class="modal__pieza-info p-4">
                            <h4 class="mb-1 font-semibold">${escapar(pieza.nombre)}</h4>
                            <p class="modal__pieza-precio mb-3 font-bold text-white/60">${formatearCLP(pieza.precio)}</p>
                            ${pieza.talla ? `<div class="tallas" data-tallas data-talla-tipo="${escapar(pieza.talla)}"></div>` : ''}
                            <button class="btn btn--small" type="button"
                                    data-id="${escapar(pieza.id)}"
                                    data-nombre="${escapar(pieza.nombre)}"
                                    data-precio="${pieza.precio}"
                                    data-img="${escapar(pieza.foto)}">Agregar</button>
                        </div>
                    </div>`).join('')}
            </div>
            <button class="btn btn--primary btn--block mt-6" id="modal-agregar" type="button"
                    data-id="${escapar(c.id)}"
                    data-nombre="${escapar(c.nombre)}"
                    data-precio="${c.precio}"
                    data-img="${escapar(c.portada)}"
                    data-tallas-todas
                    data-etiqueta-pendiente="Elegir tallas"
                    data-etiqueta-listo="Agregar el conjunto completo"
                    disabled>Elegir tallas</button>`,
    });

    inicializarTallas(contenido);
    actualizarTallas(document.getElementById('modal-agregar'));
};

/* ---------- Cerrar ---------- */
const cerrar = () => {
    if (!modal || !modal.classList.contains('active')) return;
    overlay.classList.remove('active');
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('inert', '');

    // No liberamos el scroll si el drawer o el menú siguen abiertos.
    const hayPanel = (drawer && drawer.classList.contains('active'))
                  || (nav && nav.classList.contains('active'));
    if (!hayPanel) document.body.classList.remove('no-scroll');

    if (ultimoFoco) {
        ultimoFoco.focus({ preventScroll: true });
        ultimoFoco = null;
    }
};

/* ---------- Eventos ---------- */
if (modal && overlay && closeBtn && contenido && titulo && precio) {
    closeBtn.addEventListener('click', cerrar);
    overlay.addEventListener('click', cerrar);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalAbierto()) cerrar();
    });

    // Clic fuera del panel (el overlay ya tiene su propio listener) y cierre
    // al agregar desde el modal. NO se detiene la propagación aquí: carrito.js
    // necesita ver el mismo clic en .btn[data-id].
    modal.addEventListener('click', (e) => {
        if (e.target === modal) { cerrar(); return; }
        if (e.target.closest('.btn[data-id]')) cerrar();
    });

    // Foco atrapado dentro del panel (Tab / Shift+Tab).
    modal.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;
        const focusables = Array.from(modal.querySelectorAll(
            'button:not([disabled]), a[href], input, select, textarea'
        ));
        if (!focusables.length) return;

        const primero = focusables[0];
        const ultimo = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === primero) {
            e.preventDefault();
            ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
            e.preventDefault();
            primero.focus();
        }
    });

    /* Miniaturas: cambian la foto principal SIN recortarla (object-contain). */
    contenido.addEventListener('click', (e) => {
        const mini = e.target.closest('[data-miniatura]');
        if (!mini) return;
        const principal = contenido.querySelector('#modal-imagen');
        const indice = Number(mini.dataset.miniatura);
        if (!principal || !fotosActuales[indice]) return;

        principal.src = fotosActuales[indice];
        principal.alt = `${nombreActual} — vista ${indice + 1}`;
        contenido.querySelectorAll('[data-miniatura]').forEach((boton) => {
            const activo = boton === mini;
            boton.classList.toggle('is-activa', activo);
            boton.setAttribute('aria-pressed', String(activo));
        });
    });

    /* Apertura global: imagen o título de CUALQUIER card. El delegado va en
       burbuja para que el filtro anti-swipe de destacados.js (captura) pueda
       cancelar el clic antes de llegar aquí. */
    document.addEventListener('click', (e) => {
        const control = e.target.closest('[data-modal-abrir]');
        if (!control) return;
        // Flechas de foto y otros controles dentro de la imagen no abren nada.
        if (e.target.closest('.card__flecha, .btn, a, input, .tallas')) return;

        const card = control.closest('[data-modal-producto], [data-modal-conjunto]');
        if (!card) return;

        e.preventDefault();
        ultimoFoco = control;

        if (card.dataset.modalConjunto) {
            const conjunto = CONJUNTOS.find((c) => c.id === card.dataset.modalConjunto);
            if (conjunto) abrirConjunto(conjunto);
        } else {
            try {
                abrirProducto(JSON.parse(card.dataset.modalProducto));
            } catch {
                // Datos malformados: no rompemos el resto de la página.
            }
        }
    });
}
