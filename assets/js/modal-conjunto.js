/* =========================================================
   STREETS — Modal de producto / conjunto
   =========================================================
   Una única ventana flotante (overlay + panel centrado) que se
   usa SOLO para los CONJUNTOS de la marquesina (#nueva-coleccion):

   - Al pulsar la portada de una card se muestran las 2 piezas que
     lo completan, cada una con su foto, nombre y precio, más
     "Agregar el conjunto completo". Ese botón pide la talla de las
     DOS piezas antes de habilitarse ("Elegir tallas" → "Agregar el
     conjunto completo"); la talla se guarda combinada ("M · 32").

   (Las cards de Destacados, Catálogo y Accesorios NO abren este
   modal: solo muestran sus carruseles de fotos y el botón "Agregar".)

   - Cierre: botón ✕, clic en el overlay, clic fuera del panel o
     tecla Escape.
   - Accesibilidad: foco inicial en "Cerrar", foco atrapado dentro
     del panel (Tab/Shift+Tab) y devolución del foco al control que
     lo abrió.
   - Bloquea el scroll del fondo con body.no-scroll (que ya detiene
     Lenis en scroll.js). Al cerrar, NO libera el scroll si el drawer
     del carrito o el menú móvil están abiertos.
   - Los botones "Agregar" llevan data-* y los gestiona carrito.js
     por delegación (sin tocar ese archivo). Al agregar se cierra el
     modal y el drawer del carrito se abre por encima (z-index 1200).

   Requiere servirse por http (Live Server); no uses file://.
*/

import { formatearCLP } from './carrito.js';
import { CONJUNTOS } from './marquesina.js';
import { inicializarTallas, actualizarTallas } from './tallas.js';

/* ---------- Elementos ---------- */
const overlay    = document.getElementById('modal-overlay');
const modal      = document.getElementById('modal-conjunto');
const closeBtn   = document.getElementById('modal-close');
const eyebrowEl  = document.getElementById('modal-eyebrow');
const titulo     = document.getElementById('modal-titulo');
const precio     = document.getElementById('modal-precio');
const piezasWrap = document.getElementById('modal-piezas');
const agregarBtn = document.getElementById('modal-agregar');
const track      = document.getElementById('marquesina-track');

const drawer = document.getElementById('drawer');
const nav    = document.getElementById('nav');

let ultimoFoco = null;

const escapar = (texto) => String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const modalAbierto = () => modal.classList.contains('active');

/* ---------- Abrir (genérico) ---------- */
const abrir = ({ eyebrow, nombre, precioValor, piezas, accion }) => {
    eyebrowEl.textContent = eyebrow;
    titulo.textContent = nombre;
    precio.textContent = formatearCLP(precioValor);

    // Conjunto: grilla con las piezas (foto + nombre + precio + "Agregar").
    piezasWrap.className = 'modal__grid';
    piezasWrap.innerHTML = piezas.map((p) => `
        <div class="modal__pieza">
            <img draggable="false" src="${escapar(p.foto)}" alt="${escapar(p.nombre)}"
                 loading="lazy" decoding="async">
            <div class="modal__pieza-info">
                <h4>${escapar(p.nombre)}</h4>
                <p class="modal__pieza-precio">${formatearCLP(p.precio)}</p>
                ${p.talla ? `<div class="tallas" data-tallas data-talla-tipo="${escapar(p.talla)}"></div>` : ''}
                <button class="btn btn--small" type="button"
                        data-id="${escapar(p.id)}"
                        data-nombre="${escapar(p.nombre)}"
                        data-precio="${p.precio}"
                        data-img="${escapar(p.foto)}">Agregar</button>
            </div>
        </div>`).join('');

    // Botón de acción inferior ("Agregar el conjunto completo"): primero los
    // datos y la etiqueta, y al final el estado (depende de las 2 tallas).
    agregarBtn.dataset.id = accion.id;
    agregarBtn.dataset.nombre = accion.nombre;
    agregarBtn.dataset.precio = String(accion.precio);
    agregarBtn.dataset.img = accion.img;
    agregarBtn.dataset.etiquetaListo = accion.texto;
    delete agregarBtn.dataset.talla;

    // Activa los selectores de talla de las piezas recién generadas. El botón
    // del conjunto completo queda bloqueado ("Elegir tallas") hasta que se
    // elija la talla de TODAS las piezas (data-tallas-todas, ver tallas.js).
    inicializarTallas(piezasWrap);
    actualizarTallas(agregarBtn);

    overlay.classList.add('active');
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    modal.removeAttribute('inert');

    document.body.classList.add('no-scroll');
    closeBtn.focus({ preventScroll: true });
};

/* Abre el modal para un CONJUNTO (marquesina) con sus 2 piezas */
const abrirConjunto = (c) => {
    abrir({
        eyebrow: 'Conjunto completo',
        nombre: c.nombre,
        precioValor: c.precio,
        piezas: c.piezas,
        accion: {
            id: c.id,
            nombre: c.nombre,
            precio: c.precio,
            img: c.portada,
            texto: 'Agregar el conjunto completo',
        },
    });
};

/* ---------- Cerrar ---------- */
const cerrar = () => {
    overlay.classList.remove('active');
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('inert', '');

    // Solo libera el scroll si ni el drawer ni el menú móvil están abiertos
    const hayPanel = (drawer && drawer.classList.contains('active'))
                  || (nav && nav.classList.contains('active'));
    if (!hayPanel) document.body.classList.remove('no-scroll');

    if (ultimoFoco) {
        ultimoFoco.focus({ preventScroll: true });
        ultimoFoco = null;
    }
};

/* ---------- Eventos ---------- */
closeBtn.addEventListener('click', cerrar);
overlay.addEventListener('click', cerrar);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalAbierto()) cerrar();
});

// Al agregar desde el modal, cerrarlo (el drawer del carrito se abre encima).
// También cierra si el clic cae en el contenedor .modal (fuera del panel);
// el clic en el overlay ya lo gestiona el listener de #modal-overlay.
modal.addEventListener('click', (e) => {
    if (e.target === modal) { cerrar(); return; }
    if (e.target.closest('.btn[data-id]')) cerrar();
});

// Foco atrapado dentro del modal (Tab / Shift+Tab)
modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusables = Array.from(modal.querySelectorAll(
        'button:not([disabled]), a[href], input, select, textarea'
    ));
    if (focusables.length === 0) return;

    const primero = focusables[0];
    const ultimo  = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
    }
});

/* ---------- Apertura desde la marquesina ---------- */

// Abrir al pulsar la portada de una card de la marquesina (delegación sobre el track)
if (track) {
    track.addEventListener('click', (e) => {
        const boton = e.target.closest('.marquesina__abrir');
        if (!boton) return;

        const card = boton.closest('.marquesina__card');
        const id = card?.dataset.conjunto;
        const conjunto = CONJUNTOS.find((c) => c.id === id);
        if (!conjunto) return;

        ultimoFoco = boton;
        abrirConjunto(conjunto);
    });
}
