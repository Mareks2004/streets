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

/* ---------- Catálogo de productos (fuente única) ----------
   fotos[0] es la principal (portada y miniatura del carrito).
   Los precios de las prendas nuevas son orientativos: ajústalos aquí.

   Formatos: las fotos llegaron como .webp pero su contenido era JPEG,
   así que se renombraron a .jpg SIN recomprimir (regla §5.5 del
   AGENTS.md). Servirlas como .webp rompía la carga de las imágenes.
   Solo `polera_azul2.png` y `conjunto_mezclilla_azul4.png` son PNG reales. */
const PRODUCTOS = [
    // --- Nuevas (catalogo_completo/) ---
    {
        id: 'polera-rosada',
        nombre: 'Polera Rosada',
        precio: 19990,
        tag: 'Nuevo',
        talla: 'superior',
        fotos: [
            'assets/image/catalogo_completo/polera_rosa_frontal.jpg',
            'assets/image/catalogo_completo/polera_rosa.jpg',
        ],
    },
    {
        id: 'polera-azul',
        nombre: 'Polera Azul',
        precio: 19990,
        tag: 'Nuevo',
        talla: 'superior',
        fotos: [
            'assets/image/catalogo_completo/polera_azul1.jpg',
            'assets/image/catalogo_completo/polera_azul2.png', // esta sí es PNG real
        ],
    },
    {
        id: 'hoodie-negro',
        nombre: 'Hoodie Negro',
        precio: 29990,
        tag: 'Nuevo',
        talla: 'superior',
        // Portada: la vista frontal; luego la espalda (detalle y completa).
        fotos: [
            'assets/image/catalogo_completo/hoodie_negro3_Frontal.jpg',
            'assets/image/catalogo_completo/hoodie_negro1.jpg',
            'assets/image/catalogo_completo/hoodie_negro2.jpg',
        ],
    },
    {
        id: 'perfect-hoodie-negro',
        nombre: 'Perfect hoodie negro',
        precio: 32990,
        tag: 'Nuevo',
        talla: 'superior',
        // Portada: la vista frontal; luego las otras dos vistas.
        fotos: [
            'assets/image/catalogo_completo/perfect_hoodie_negro_frontal.jpg',
            'assets/image/catalogo_completo/perfect_hoodie_negro_1.jpg',
            'assets/image/catalogo_completo/perfect_hoodie_negro_3.jpg',
        ],
    },
    // NOTA: el "Hoodie Verde" NO va como producto aparte. Sus fotos
    // (hoodie_verde1 y hoodie_verde2) son byte a byte las mismas que las del
    // producto 5 de Destacados ("Perfect Hoodie", id 'valparaiso'); sus otras
    // dos vistas (3 y 4) se añadieron a ese producto más abajo. Duplicarlo
    // habría mostrado la misma prenda dos veces.
    {
        // OJO: este id NO puede repetir el del conjunto de la marquesina
        // ('conjunto-mezclilla' en marquesina.js): son productos distintos
        // (precio distinto) y compartirían línea en el carrito.
        id: 'conjunto-mezclilla-azul',
        nombre: 'Conjunto Mezclilla Azul',
        precio: 79990,
        tag: 'Nuevo',
        // Es un set (chaqueta + pantalón): pide las DOS tallas antes de agregar.
        // La talla combinada se guarda como "M · 32" (ver tallas.js).
        tallas: ['superior', 'inferior'],
        etiquetasTalla: ['Chaqueta', 'Pantalón'],
        // Portada: looks completo (3). Luego frente plano, espalda y detalles.
        fotos: [
            'assets/image/catalogo_completo/conjunto_mezclilla_azul3.jpg',
            'assets/image/catalogo_completo/conjunto_mezclilla_azul5.jpg',
            'assets/image/catalogo_completo/conjunto_mezclilla_azul4.png', // esta sí es PNG real
            'assets/image/catalogo_completo/conjunto_mezclilla_azul1.jpg',
            'assets/image/catalogo_completo/conjunto_mezclilla_azul2.jpg',
        ],
    },
    {
        // Distinto del pantalón de la marquesina ('pantalon-mezclilla').
        id: 'pantalon-mezclilla-azul',
        nombre: 'Pantalón Mezclilla Azul',
        precio: 54990,
        tag: 'Nuevo',
        talla: 'inferior',
        // Portada: vista de frente completa (3). Luego look, espalda y detalles.
        fotos: [
            'assets/image/catalogo_completo/pantalon_mezclilla_azul3.jpg',
            'assets/image/catalogo_completo/pantalon_mezclilla_azul2.jpg',
            'assets/image/catalogo_completo/pantalon_mezclilla_azul4.jpg',
            'assets/image/catalogo_completo/pantalon_mezclilla_azul5.jpg',
            'assets/image/catalogo_completo/pantalon_mezclilla_azul1.jpg',
        ],
    },
    {
        id: 'polera-diseno-azul',
        nombre: 'Polera con Diseño Azul',
        precio: 24990,
        tag: 'Nuevo',
        talla: 'superior',
        // Portada: frente (2). Luego espalda y las dos vistas planas.
        fotos: [
            'assets/image/catalogo_completo/polera_con_diseño_azul2.jpg',
            'assets/image/catalogo_completo/polera_con_diseño_azul1.jpg',
            'assets/image/catalogo_completo/polera_con_diseño_azul3.jpg',
            'assets/image/catalogo_completo/polera_con_diseño_azul4.jpg',
        ],
    },

    // --- Las 5 de Destacados (mismos ids para que el carrito las una) ---
    {
        id: 'black',
        nombre: 'Polera Oversize BLACK',
        precio: 29990,
        tag: 'Nuevo',
        talla: 'superior',
        fotos: [
            'assets/image/productos/TREINO_-_REVELACION_CONTINUA11443.jpg',
            'assets/image/productos/TREINO_-_REVELACION_CONTINUA11451.jpg',
        ],
    },
    {
        id: 'barrio-sur',
        nombre: 'Polera Oversize White',
        precio: 29990,
        tag: 'Popular',
        talla: 'superior',
        fotos: [
            'assets/image/productos/SEPTIEMBRE09TREINO9340.jpg',
            'assets/image/productos/SEPTIEMBRE09TREINO9346.jpg',
        ],
    },
    {
        id: 'mapuche',
        nombre: 'Hoodie Full Black',
        precio: 34990,
        tag: 'Edición',
        talla: 'superior',
        fotos: [
            'assets/image/productos/SEPTIEMBRE09TREINO9879.jpg',
            'assets/image/productos/SEPTIEMBRE09TREINO9886.jpg',
        ],
    },
    {
        id: 'puerto',
        nombre: 'Polera "Luck"',
        precio: 18990,
        tag: 'Nuevo',
        talla: 'superior',
        fotos: [
            'assets/image/productos/pomps-002B.jpg',
            'assets/image/productos/pomps-int-polera-002.jpg',
        ],
    },
    {
        id: 'valparaiso',
        nombre: 'Perfect Hoodie',
        precio: 39990,
        tag: 'Nuevo',
        talla: 'superior',
        // Estas dos primeras son las mismas fotos que el "Hoodie Verde" de
        // catalogo_completo/ (hoodie_verde2 y hoodie_verde1, bytes idénticos).
        // Las vistas 3 y 4 solo estaban en catalogo_completo/, así que se suman aquí.
        fotos: [
            'assets/image/productos/SEPTIEMBRE09TREINO10050.jpg',
            'assets/image/catalogo_completo/hoodie_verde3.jpg',
            'assets/image/catalogo_completo/hoodie_verde4.jpg',
            'assets/image/productos/SEPTIEMBRE09TREINO10065.jpg',
        ],
    },
];

/* ---------- Accesorios (assets/image/accesorios/) ----------
   Se muestran en su propio catálogo desplegable (bloque "Accesorios"
   del Lookbook). Precios orientativos. */
const ACCESORIOS = [
    {
        id: 'billetera',
        nombre: 'Billetera',
        precio: 9990,
        tag: 'Nuevo',
        fotos: [
            'assets/image/accesorios/billetera1.jpg',
            'assets/image/accesorios/billetera2.jpg',
        ],
    },
    {
        id: 'bolso',
        nombre: 'Bolso',
        precio: 19990,
        tag: 'Nuevo',
        fotos: [
            'assets/image/accesorios/bolso1.jpg',
            'assets/image/accesorios/bolso2.jpg',
        ],
    },
    {
        id: 'cinturon',
        nombre: 'Cinturón',
        precio: 12990,
        tag: 'Nuevo',
        fotos: [
            'assets/image/accesorios/cinturon.png', // PNG real
        ],
    },
];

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
