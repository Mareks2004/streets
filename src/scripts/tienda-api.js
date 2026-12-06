/* =========================================================
   STREETS — Catálogo en vivo (render, filtros y carrito)
   =========================================================
   Pinta en #tienda-grid los productos que entrega api-treino.js
   (API real de TREINO) con el MISMO markup que el resto del
   sitio, y añade la interactividad de la sección:

   - buscador por nombre (sin tildes, insensible a mayúsculas),
   - chips de categoría generados desde los propios datos,
   - orden por precio o nombre,
   - botón "Actualizar" que vuelve a consultar la API,
   - paginación progresiva: 12 cards al inicio y 12 más por clic en "Cargar
     más" (se reinicia al cambiar de categoría o de búsqueda),
   - accesos directos desde los banners del Lookbook: los enlaces
     [data-tienda-filtro] fijan la categoría y limpian la búsqueda
     (scroll suave lo hace scroll.js con Lenis). En la ruta de
     respaldo coleccion.html el filtro llega por ?categoria=.

   El botón "Agregar" NO se enlaza aquí: carrito.js ya escucha
   clics en .btn[data-id] por delegación sobre document, así que
   funciona igual en cards creadas después de cargar la página.
   Lo mismo pasa con carrusel.js e inicializarTallas(). Cada card lleva su
   producto en `data-modal-producto` (JSON) para que la vista rápida abra
   también las cards generadas tras filtrar.

   Requiere servirse por http (Astro dev/preview); no file://.
*/

import { obtenerProductos } from './api-treino.js';
import { formatearCLP } from './carrito.js';
import { inicializarCarruseles } from './carrusel.js';
import { inicializarTallas } from './tallas.js';

/* Escapa todo lo que viene de la API antes de meterlo en el HTML
   (nombres y URLs son texto externo, no de confianza). */
const escapar = (texto) => String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/* "Polerón" → "poleron", para que buscar "poleron" encuentre "Polerón". */
const sinTildes = (texto) => String(texto)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/* Paginación: pintar de golpe los ~62 productos de la API alargaba la página
   y retrasaba el primer scroll. Solo se montan 12 y se suman 12 por clic. */
const POR_PAGINA = 12;

const flecha = (clase, label, path) => `
    <button class="card__flecha ${clase}" type="button" aria-label="${label}">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none"
             stroke="currentColor" stroke-width="2" stroke-linecap="round"
             stroke-linejoin="round" aria-hidden="true">
            <path d="${path}"/>
        </svg>
    </button>`;

const iniciar = () => {
    const grid = document.getElementById('tienda-grid');
    const buscar = document.getElementById('tienda-buscar');
    const ordenar = document.getElementById('tienda-orden');
    const chips = document.getElementById('tienda-categorias');
    const estado = document.getElementById('tienda-estado');
    const contador = document.getElementById('tienda-contador');
    const actualizar = document.getElementById('tienda-actualizar');
    const mas = document.getElementById('tienda-mas');

    // Esta sección solo existe en index.astro; en las demás rutas no hace nada.
    if (!grid || !buscar || !ordenar || !chips || !estado || !contador || !actualizar || !mas) return;

    let productos = [];
    let categorias = [];
    /* En index el banner escribe data-tienda-filtro; en coleccion.html se
       vuelve a index.html?categoria=...#tienda y se lee aquí al cargar. */
    let categoriaActiva = new URLSearchParams(location.search).get('categoria') || 'todos';
    let textoBusqueda = '';
    let ordenActivo = 'original';
    let cantidadVisible = POR_PAGINA;

    /* ---------- Card (idéntica a la del catálogo) ---------- */
    const crearCard = (p) => {
        const fotosHTML = p.fotos.map((src, i) => `
            <img draggable="false" class="card__foto${i === 0 ? ' is-activa' : ''}"
                 src="${escapar(src)}" alt="${escapar(p.nombre)} — vista ${i + 1}"
                 width="683" height="1024"
                 loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async">`).join('');

        const flechasHTML = p.fotos.length > 1
            ? flecha('card__flecha--prev', 'Ver imagen anterior', 'm15 18-6-6 6-6')
              + flecha('card__flecha--next', 'Ver imagen siguiente', 'm9 18 6-6-6-6')
            : '';

        /* Las prendas usan el selector unisex existente; los accesorios no. */
        const tallasHTML = p.conTalla
            ? '<div class="tallas" data-tallas data-talla-tipo="superior"></div>'
            : '';

        /* El producto completo viaja en el <article>. Al filtrar, las cards se
           vuelven a crear y este atributo se actualiza solo. */
        const datosModal = escapar(JSON.stringify({
            id: p.id,
            nombre: p.nombre,
            etiqueta: p.categoriaLabel,
            precio: p.precio,
            talla: p.conTalla ? 'superior' : null,
            fotos: p.fotos,
        }));

        /* Ancho responsivo: 1 card en móvil, 2 desde sm y 4 desde lg. Como el
           contenedor es flex-wrap justify-center, sobrantes de 1/2/3 cards se
           centran solos. El restante de cada ancho compensa exactamente gap-6
           (1,5 rem): 50 % - .75 rem y 25 % - 1.125 rem (§11-69). */
        return `
            <article class="card flex w-full flex-col sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]" data-modal-producto="${datosModal}">
                <div class="card__img card__carrusel" data-modal-abrir data-carrusel
                     role="group" aria-label="Fotos de ${escapar(p.nombre)}">
                    ${fotosHTML}
                    ${flechasHTML}
                </div>
                <!-- flex-col + flex-1: la card estira a la altura de la fila y
                     mt-auto deja los botones a la misma altura. El título con
                     line-clamp-2 y leading de 1.375rem mide 2,75 rem tanto con
                     una línea como con dos; el clamp se repite en .card__abrir
                     porque el botón es una caja atómica (§8-30, §11-69). -->
                <div class="card__body flex flex-1 flex-col">
                    <span class="card__tag">${escapar(p.categoriaLabel)}</span>
                    <h3 class="card__title line-clamp-2 min-h-[2.75rem] leading-[1.375rem]">
                        <button class="card__abrir line-clamp-2 w-full" type="button" data-modal-abrir>${escapar(p.nombre)}</button>
                    </h3>
                    <p class="card__price">${formatearCLP(p.precio)}</p>
                    <div class="mt-auto">
                        ${tallasHTML}
                        <button class="btn btn--small" type="button"
                                data-id="${escapar(p.id)}"
                                data-nombre="${escapar(p.nombre)}"
                                data-precio="${p.precio}"
                                data-img="${escapar(p.fotos[0])}">Agregar</button>
                    </div>
                </div>
            </article>`;
    };

    /* ---------- Categorías derivadas de los datos (nada escrito a mano) ---------- */
    const categoriasDe = (lista) => {
        const mapa = new Map();
        lista.forEach((p) => mapa.set(p.categoria, p.categoriaLabel));
        return [
            { valor: 'todos', etiqueta: 'Todos' },
            ...Array.from(mapa, ([valor, etiqueta]) => ({ valor, etiqueta }))
                .sort((a, b) => a.etiqueta.localeCompare(b.etiqueta, 'es')),
        ];
    };

    const pintarChips = () => {
        chips.innerHTML = categorias.map((c) => {
            const activo = c.valor === categoriaActiva;
            return `<button type="button" class="tienda-api__chip${activo ? ' is-activo' : ''}"
                            data-categoria="${escapar(c.valor)}" aria-pressed="${activo}">${escapar(c.etiqueta)}</button>`;
        }).join('');
    };

    /* Al cambiar cualquier filtro volvemos a las 12 primeras cards: si no,
       una búsqueda corta podría heredar el contador de la lista anterior. */
    const reiniciarPagina = () => { cantidadVisible = POR_PAGINA; };

    /* Selección de categoría compartida por los chips y por los botones
       "Explorar" del Lookbook. Si llega antes de que cargue la API, basta con
       fijar categoriaActiva: cargar() pinta los chips ya resaltados. */
    const seleccionarCategoria = (valor) => {
        categoriaActiva = valor || 'todos';
        textoBusqueda = '';
        buscar.value = '';
        reiniciarPagina();
        if (!productos.length) return;
        pintarChips();
        pintar();
    };

    /* ---------- Pintar grilla filtrada y ordenada ---------- */
    const pintar = () => {
        const visibles = productos.filter((p) =>
            (categoriaActiva === 'todos' || p.categoria === categoriaActiva)
            && (!textoBusqueda || sinTildes(p.nombre).includes(textoBusqueda))
        );

        if (ordenActivo === 'precio-asc') visibles.sort((a, b) => a.precio - b.precio);
        if (ordenActivo === 'precio-desc') visibles.sort((a, b) => b.precio - a.precio);
        if (ordenActivo === 'nombre') visibles.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));

        /* Paginación sobre el conjunto YA filtrado y ordenado: el botón
           "Cargar más" añade 12 y desaparece cuando no queda nada. */
        const pagina = visibles.slice(0, cantidadVisible);
        grid.innerHTML = pagina.length
            ? pagina.map(crearCard).join('')
            : '<p class="tienda-api__vacio">No hay productos con esos filtros. Prueba con otra búsqueda.</p>';
        mas.hidden = visibles.length <= cantidadVisible;

        // Las cards son nuevas en cada render: hay que inicializar sus carruseles y tallas.
        inicializarCarruseles(grid);
        inicializarTallas(grid);

        contador.textContent = visibles.length === productos.length
            ? `${visibles.length} ${visibles.length === 1 ? 'producto' : 'productos'}`
            : `${visibles.length} de ${productos.length} productos`;
    };

    /* ---------- Carga desde la API (con caché y fallback) ---------- */
    const cargar = async ({ forzar = false } = {}) => {
        actualizar.disabled = true;
        estado.classList.remove('is-error');
        estado.textContent = 'Cargando productos desde TREINO…';

        try {
            const resultado = await obtenerProductos({ forzar });
            productos = resultado.productos;
            categorias = categoriasDe(productos);
            // Un ?categoria= erróneo (o desaparecido de la API) cae a "Todos".
            const existe = categoriaActiva === 'todos'
                || productos.some((p) => p.categoria === categoriaActiva);
            if (!existe) categoriaActiva = 'todos';
            reiniciarPagina();
            pintarChips();
            pintar();

            if (resultado.origen === 'api') {
                estado.textContent = 'Precios y disponibilidad actualizados ahora desde TREINO.';
            } else if (resultado.origen === 'cache') {
                estado.textContent = 'Productos desde la copia guardada (se actualiza cada 15 min).';
            } else {
                estado.textContent = 'Sin conexión con TREINO: mostrando la última copia guardada.';
            }
        } catch (error) {
            estado.classList.add('is-error');
            estado.textContent = 'No se pudo conectar con TREINO. Pulsa “Actualizar” para reintentar.';
            grid.innerHTML = '<p class="tienda-api__vacio">La tienda no está disponible en este momento.</p>';
            mas.hidden = true;
            contador.textContent = '';
        } finally {
            actualizar.disabled = false;
        }
    };

    /* ---------- Eventos ---------- */
    let temporizadorBusqueda;
    buscar.addEventListener('input', () => {
        clearTimeout(temporizadorBusqueda);
        temporizadorBusqueda = setTimeout(() => {
            textoBusqueda = sinTildes(buscar.value.trim());
            reiniciarPagina();
            pintar();
        }, 120);
    });

    chips.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-categoria]');
        if (chip) seleccionarCategoria(chip.dataset.categoria);
    });

    /* Banners del Lookbook → filtro de la tienda. Se usa delegación porque
       los enlaces viven en otro componente; no se intercepta el clic para que
       scroll.js siga haciendo el scroll suave hasta #tienda. */
    document.addEventListener('click', (e) => {
        const enlace = e.target.closest('[data-tienda-filtro]');
        if (enlace) seleccionarCategoria(enlace.dataset.tiendaFiltro);
    });

    ordenar.addEventListener('change', () => {
        ordenActivo = ordenar.value;
        reiniciarPagina();
        pintar();
    });

    mas.addEventListener('click', () => {
        cantidadVisible += POR_PAGINA;
        pintar();
    });

    actualizar.addEventListener('click', () => cargar({ forzar: true }));

    cargar();
};

iniciar();
