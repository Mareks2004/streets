/* =========================================================
   STREETS — Carrito de compras (estado + drawer + render)
   =========================================================
   - El estado vive en localStorage (clave: streets-carrito) y
     sobrevive a la recarga de la página.
 - El "drawer" es el panel lateral que se abre con el icono
     del carrito del header y contiene los 3 pasos del checkout:
     01 Carrito → 02 Pago → 03 Listo.
   - Totales: subtotal + IVA 19% (sumado al precio) = total.
   - pago.js importa de aquí: obtenerTotales, vaciarCarrito,
     irAPaso y formatearCLP. Este archivo NO importa de pago.js
     (para no crear dependencias circulares).

   Requiere servirse por http (Live Server); no uses file://.
*/

const CLAVE = 'streets-carrito';
const IVA = 0.19;

const $ = (id) => document.getElementById(id);

/* ---------- Elementos ---------- */
const drawer      = $('drawer');
const overlay     = $('drawer-overlay');
const cartOpen    = $('cart-open');
const cartBadge   = $('cart-badge');
const closeBtn    = $('drawer-close');
const cartList    = $('cart-list');
const cartEmpty   = $('cart-empty');
const emptyBtn    = $('cart-empty-btn');
const summary     = $('cart-summary');
const sumSubtotal = $('sum-subtotal');
const sumIva      = $('sum-iva');
const sumTotal    = $('sum-total');
const payBtn      = $('pay-btn');
const payActions  = $('pay-actions');
const drawerTitle = $('drawer-title');
const stepItems   = document.querySelectorAll('.steps__item');
const nav         = $('nav');

const VISTAS = { 1: 'view-carrito', 2: 'view-pago', 3: 'view-done' };
const TITULOS = { 1: 'Tu Carrito', 2: 'Método de Pago', 3: 'Confirmación' };

/* ---------- Formato chileno: $19.990 ---------- */
const CLP = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
});

export const formatearCLP = (monto) => CLP.format(monto);

/* Clave de línea del carrito: `id::talla` cuando hay talla, `id` cuando no
   (accesorios, conjuntos completos y productos antiguos de localStorage). Así
   una misma prenda en tallas distintas queda en líneas separadas. */
const claveItem = (item) => (item.talla ? `${item.id}::${item.talla}` : item.id);

/* ---------- Persistencia ---------- */
const cargar = () => {
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE));
        return (datos && typeof datos === 'object' && !Array.isArray(datos)) ? datos : {};
    } catch {
        return {}; // JSON corrupto o sin permisos: empezamos de cero
    }
};

const guardar = () => {
    try { localStorage.setItem(CLAVE, JSON.stringify(carrito)); }
    catch { /* modo privado / sin espacio: el carrito sigue funcionando en memoria */ }
};

let carrito = cargar();

/* ---------- API de estado (la usa pago.js) ---------- */
export const obtenerItems = () => Object.values(carrito);

export const obtenerTotales = () => {
    const subtotal = obtenerItems().reduce((suma, item) => suma + item.precio * item.cantidad, 0);
    const iva = Math.round(subtotal * IVA);
    return { subtotal, iva, total: subtotal + iva };
};

export const vaciarCarrito = () => {
    carrito = {};
    guardar();
    pintar();
};

/* ---------- Pasos del checkout (01 → 02 → 03) ---------- */
export const irAPaso = (n) => {
    drawer.dataset.paso = String(n); // lo leen sincronizarResumen() y pintar()

    Object.entries(VISTAS).forEach(([num, id]) => {
        const vista = $(id);
        vista.hidden = Number(num) !== n;
        if (Number(num) === n) vista.scrollTop = 0; // siempre arranca arriba
    });

    stepItems.forEach((li) => {
        const paso = Number(li.dataset.paso);
        li.classList.toggle('is-active', paso === n);
        li.classList.toggle('is-done', paso < n);
    });

    drawerTitle.textContent = TITULOS[n];
    sincronizarResumen();
};

/* Sincroniza los dos pies fijos del panel:
   - El resumen se muestra sólo en el paso 1 (y con productos).
   - El pie de pago (nota + Pagar + Volver), sólo en el paso 2. */
const sincronizarResumen = () => {
    const hayProductos = obtenerItems().length > 0;
    const paso = Number(drawer.dataset.paso);

    summary.hidden  = paso !== 1 || !hayProductos;
    payActions.hidden = paso !== 2 || !hayProductos;
};

/* ---------- Abrir / cerrar el panel ---------- */
const abrirDrawer = () => {
    drawer.classList.add('active');
    overlay.classList.add('active');
    drawer.setAttribute('aria-hidden', 'false');
    drawer.removeAttribute('inert');       // ahora sí se puede navegar con teclado
    cartOpen.setAttribute('aria-expanded', 'true');

    // Si se abrió estando en el paso 2/3 sin productos, volvemos al carrito
    if (drawer.dataset.paso !== '1' && obtenerItems().length === 0) irAPaso(1);

    closeBtn.focus({ preventScroll: true });

    // main.js cierra el menú móvil en ese mismo clic (burbuja) y podría
    // quitar .no-scroll; lo reforzamos en el siguiente frame.
    requestAnimationFrame(() => document.body.classList.add('no-scroll'));
};

const cerrarDrawer = () => {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    cartOpen.setAttribute('aria-expanded', 'false');

    // Solo libera el scroll si el menú móvil no está abierto
    if (!nav || !nav.classList.contains('active')) document.body.classList.remove('no-scroll');

    cartOpen.focus({ preventScroll: true });
};

const drawerAbierto = () => drawer.classList.contains('active');

/* ---------- Render ---------- */
// Escapa texto antes de insertarlo en el HTML (el nombre viene de
// los data-* de la tarjeta o de localStorage).
const escapar = (texto) => String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const pintar = () => {
    const items = obtenerItems();
    const unidades = items.reduce((suma, item) => suma + item.cantidad, 0);

    /* Contador del header */
    cartBadge.textContent = unidades > 99 ? '99+' : String(unidades);
    cartBadge.hidden = unidades === 0;
    cartOpen.setAttribute(
        'aria-label',
        unidades ? `Abrir carrito (${unidades} ${unidades === 1 ? 'producto' : 'productos'})` : 'Abrir carrito'
    );

    /* Lista de productos */
    cartList.innerHTML = items.map((item) => {
        /* La miniatura puede venir de dos formas:
           - una ruta de imagen real (ej. "assets/image/productos/x.jpg") → <img>
           - el nombre de una clase degradado (ej. "card__img--2")         → <div>
           Los productos antiguos guardados en localStorage siguen funcionando. */
        const img = String(item.img);
        const esRuta = /[\/.]/.test(img);
        const miniatura = esRuta
            ? `<img class="cart-item__img" src="${escapar(img)}" alt="" width="68" height="68" loading="lazy" decoding="async">`
            : `<div class="cart-item__img ${escapar(img.replace(/[^a-z0-9_-]/gi, ''))}"></div>`;
        return `
            <li class="cart-item" data-clave="${escapar(claveItem(item))}">
                ${miniatura}
                <div class="cart-item__info">
                    <div class="cart-item__top">
                        <h4 class="cart-item__title">${escapar(item.nombre)}</h4>
                        <button class="cart-item__remove" data-accion="quitar" aria-label="Eliminar ${escapar(item.nombre)}">✕</button>
                    </div>
                    ${item.talla ? `<p class="cart-item__talla">Talla: ${escapar(item.talla)}</p>` : ''}
                    <p class="cart-item__price">${formatearCLP(item.precio)}</p>
                    <div class="cart-item__bottom">
                        <div class="qty">
                            <button class="qty__btn" data-accion="menos" aria-label="Quitar una unidad">−</button>
                            <span class="qty__num">${item.cantidad}</span>
                            <button class="qty__btn" data-accion="mas" aria-label="Agregar una unidad">+</button>
                        </div>
                        <strong class="cart-item__total">${formatearCLP(item.precio * item.cantidad)}</strong>
                    </div>
                </div>
            </li>`;
    }).join('');

    /* Estado vacío */
    const vacio = items.length === 0;
    cartEmpty.hidden = !vacio;
    if (vacio && drawer.dataset.paso !== '1') irAPaso(1); // nada que pagar

    /* Totales (subtotal + IVA 19% = total) */
    const { subtotal, iva, total } = obtenerTotales();
    sumSubtotal.textContent = formatearCLP(subtotal);
    sumIva.textContent = formatearCLP(iva);
    sumTotal.textContent = formatearCLP(total);

    /* Etiqueta del botón de pago (la lee pago.js al mostrar el paso 2) */
    payBtn.textContent = `Pagar ${formatearCLP(total)}`;

    sincronizarResumen();
};

/* ---------- Acciones sobre el carrito ---------- */
const agregar = (item) => {
    const clave = claveItem(item);
    if (carrito[clave]) carrito[clave].cantidad += 1;
    else carrito[clave] = { ...item, cantidad: 1 };
    guardar();
    pintar();
};

const cambiarCantidad = (id, delta) => {
    const item = carrito[id];
    if (!item) return;
    item.cantidad += delta;
    if (item.cantidad <= 0) delete carrito[id];
    guardar();
    pintar();
};

const eliminar = (id) => {
    delete carrito[id];
    guardar();
    pintar();
};

/* ---------- Eventos ---------- */
cartOpen.addEventListener('click', abrirDrawer);
closeBtn.addEventListener('click', cerrarDrawer);
overlay.addEventListener('click', cerrarDrawer);

// Escape cierra el panel (solo si está abierto)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawerAbierto()) cerrarDrawer();
});

// Cantidades y eliminar (delegacion: la lista se re-renderiza entera)
cartList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-accion]');
    if (!btn) return;
    const clave = btn.closest('.cart-item')?.dataset.clave;
    if (!clave) return;

    if (btn.dataset.accion === 'mas') cambiarCantidad(clave, 1);
    if (btn.dataset.accion === 'menos') cambiarCantidad(clave, -1);
    if (btn.dataset.accion === 'quitar') eliminar(clave);
});

// "Ir a pagar" → paso 2 (pago.js refresca el monto al mostrarse)
$('go-pay').addEventListener('click', () => {
    if (obtenerItems().length === 0) return;
    irAPaso(2);
});

// "Volver al carrito" → paso 1
$('back-cart').addEventListener('click', () => irAPaso(1));

// Carrito vacío: cerrar el panel y llevar a la sección Destacados
emptyBtn.addEventListener('click', () => {
    cerrarDrawer();
    // Si Lenis está activo, lo usamos (respeta el scroll suave); si no, fallback nativo.
    if (window.lenis) {
        window.lenis.start(); // por si el drawer se acaba de cerrar y Lenis sigue detenido
        window.lenis.scrollTo('#destacados');
    } else {
        $('destacados')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});

// Tras el pago confirmado: cerrar y volver al inicio del checkout
$('done-close').addEventListener('click', () => {
    irAPaso(1);
    cerrarDrawer();
});

// Botones "Agregar" de las tarjetas (delegación: funciona para las cards de
// #destacados y también para las del catálogo, que se renderizan por JS después
// de cargar la página, sin necesidad de volver a enlazarlas a mano).
const temporizadores = new WeakMap();

document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn[data-id]');
    if (!btn) return;

    agregar({
        id: btn.dataset.id,
        nombre: btn.dataset.nombre,
        precio: Number(btn.dataset.precio) || 0,
        img: btn.dataset.img,
        talla: btn.dataset.talla || undefined,
    });
    abrirDrawer();

    // Feedback breve en el propio botón; al terminar vuelve a su etiqueta base
    // ("Agregar" o "Elegir talla", según la haya fijado tallas.js).
    btn.textContent = 'Agregado ✓';
    clearTimeout(temporizadores.get(btn));
    temporizadores.set(btn, setTimeout(() => {
        btn.textContent = btn.dataset.etiqueta || 'Agregar';
    }, 1400));
});

/* ---------- Arranque ---------- */
irAPaso(1);
pintar();
