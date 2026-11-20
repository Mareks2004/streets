/* =========================================================
   STREETS — Catálogos desplegables (Catálogo y Accesorios)
   =========================================================
   El botón "Explorar" del bloque Catálogo abre/cierra
   un panel con TODAS las prendas (7 nuevas + 5 de Destacados).
   El botón "Explorar" del bloque Accesorios abre/cierra otro
   panel con las 3 piezas de assets/image/accesorios/.

   Las cards se renderizan desde los arrays PRODUCTOS (prendas) y
   ACCESORIOS (piezas): para agregar una prenda/accesorio nuevo solo
   se añade un objeto al array correspondiente, sin tocar el resto.

   - Cada panel está colapsado por defecto (CSS `grid-template-rows:
     0fr`); al abrir se le añade la clase .abierto y se quitan
     aria-hidden/inert. Al cerrar, se restauran.
   - El botón "Agregar" lo gestiona carrito.js por delegación de
     eventos, así que funciona en estas cards sin enlazarlas.
   - El carrusel de fotos de cada card se inicializa aquí llamando
     a inicializarCarruseles() de carrusel.js.
   Requiere servirse por http (Live Server); no uses file://.
*/

import { formatearCLP } from './carrito.js';
import { inicializarCarruseles } from './carrusel.js';
import { inicializarTallas } from './tallas.js';

/* Los arrays viven en src/data/productos.js (fuente única). */
import { PRODUCTOS, ACCESORIOS } from '../data/productos.js';

/* ---------- Utilidades ---------- */
const escapar = (texto) => String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const flecha = (clase, label, path) => `
    <button class="card__flecha ${clase}" type="button" aria-label="${label}">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none"
             stroke="currentColor" stroke-width="2" stroke-linecap="round"
             stroke-linejoin="round" aria-hidden="true">
            <path d="${path}"/>
        </svg>
    </button>`;

/* Selectores de talla de una prenda: ninguno (accesorios), uno (`talla`) o
   varios (`tallas: [...]`, p. ej. el conjunto chaqueta + pantalón). */
const selectoresTallasHTML = (p) => {
    const tipos = p.tallas || (p.talla ? [p.talla] : []);

    return tipos.map((tipo, i) => {
        const etiqueta = p.etiquetasTalla?.[i];
        return `<div class="tallas" data-tallas data-talla-tipo="${escapar(tipo)}"${
            etiqueta ? ` data-talla-etiqueta="${escapar(etiqueta)}"` : ''}></div>`;
    }).join('');
};

/* Genera el HTML de una card (mismo diseño que las de Destacados) */
const crearCard = (p) => {
    const principal = p.fotos[0];

    const fotosHTML = p.fotos.map((src, i) => `
        <img draggable="false" class="card__foto${i === 0 ? ' is-activa' : ''}"
             src="${src}" alt="${escapar(p.nombre)} — vista ${i + 1}"
             loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async">`).join('');

    // Solo se muestran flechas si hay 2 o más fotos
    const flechasHTML = p.fotos.length > 1
        ? flecha('card__flecha--prev', 'Ver imagen anterior', 'm15 18-6-6 6-6')
          + flecha('card__flecha--next', 'Ver imagen siguiente', 'm9 18 6-6-6-6')
        : '';

    const tagHTML = p.tag ? `<span class="card__tag">${escapar(p.tag)}</span>` : '';

    // Si la prenda pide varias tallas (conjunto), el botón lo dice en plural
    // hasta que estén todas elegidas (lo controla tallas.js).
    const variasTallas = (p.tallas?.length || 0) > 1;

    return `
        <article class="card">
            <div class="card__img card__carrusel" data-carrusel
                 role="group" aria-label="Fotos de ${escapar(p.nombre)}">
                ${fotosHTML}
                ${flechasHTML}
            </div>
            <div class="card__body">
                ${tagHTML}
                <h3 class="card__title">${escapar(p.nombre)}</h3>
                <p class="card__price">${formatearCLP(p.precio)}</p>
                ${selectoresTallasHTML(p)}
                <button class="btn btn--small" data-id="${escapar(p.id)}"
                        data-nombre="${escapar(p.nombre)}"
                        data-precio="${p.precio}"
                        ${variasTallas ? 'data-etiqueta-pendiente="Elegir tallas"' : ''}
                        data-img="${escapar(principal)}">Agregar</button>
            </div>
        </article>`;
};

/* ---------- Montar un catálogo desplegable ----------
   Renderiza las cards en `gridId` y conecta el botón `botonId`
   para abrir/cerrar el panel `catalogoId`. */
const montarCatalogo = (gridId, botonId, catalogoId, productos) => {
    const grid = document.getElementById(gridId);

    if (grid) {
        grid.innerHTML = productos.map(crearCard).join('');
        // Activa el carrusel de fotos y los selectores de talla en las cards recién generadas
        inicializarCarruseles(grid);
        inicializarTallas(grid);
    }

    const boton = document.getElementById(botonId);
    const catalogo = document.getElementById(catalogoId);

    if (boton && catalogo) {
        const estaAbierto = () => catalogo.classList.contains('abierto');

        const alternar = () => {
            const abrir = !estaAbierto();

            catalogo.classList.toggle('abierto', abrir);
            catalogo.setAttribute('aria-hidden', String(!abrir));
            if (abrir) catalogo.removeAttribute('inert');
            else catalogo.setAttribute('inert', '');

            boton.setAttribute('aria-expanded', String(abrir));
            boton.textContent = abrir ? 'Cerrar' : 'Explorar';
        };

        boton.addEventListener('click', alternar);
    }
};

/* Catálogo (todas las prendas) y Accesorios (3 piezas) */
montarCatalogo('catalogo-grid', 'catalogo-toggle', 'catalogo', PRODUCTOS);
montarCatalogo('accesorios-grid', 'accesorios-toggle', 'accesorios-catalogo', ACCESORIOS);
