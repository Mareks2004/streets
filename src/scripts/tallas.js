/* =========================================================
   STREETS — Selector de tallas (parte superior e inferior)
   =========================================================
   - TALLAS_SUPERIOR: XS–XL (poleras, chaquetas, hoodies, polerones).
   - TALLAS_INFERIOR: 28–38 (pantalones, jeans) — cintura.
   - Todo es UNISEX: un solo set de tallas, sin distinguir hombre/mujer.

   inicializarTallas(raiz) rellena cada contenedor `[data-tallas]`
   (que en el HTML va vacío, con `data-talla-tipo="superior"|"inferior"`)
   con sus píldoras y enlaza la selección con el botón "Agregar" de la
   card/pieza:
   - El botón arranca DESHABILITADO con el texto "Elegir talla".
   - Al elegir la talla (o TODAS las tallas, si la card tiene varias) se
     habilita y se le escribe `data-talla` ("M" o "M · 32"), que carrito.js
     lee para identificar la línea.
   - La selección NO se reinicia al agregar (puedes cambiar de talla y
     agregar otra línea).

   Varias tallas en un mismo bloque:
   - Una card puede tener 1 selector (prenda normal) o 2 (conjuntos: chaqueta
     + pantalón). El botón "Agregar" de la card espera a que estén TODAS.
   - En el modal de conjuntos, `#modal-agregar` lleva `data-tallas-todas` y
     espera a las tallas de TODAS las piezas del modal (ver más abajo).

   Etiquetas:
   - Por defecto "Talla" / "Talla (cintura)".
   - Se puede sobrescribir con `data-talla-etiqueta="Chaqueta"` en el div.

   Las píldoras forman un `role="radiogroup"` navegable con teclado
   (flechas mueven y eligen; Enter/Espacio eligen la actual).

   Requiere servirse por http (Live Server); no uses file://.
*/

export const TALLAS_SUPERIOR = ['XS', 'S', 'M', 'L', 'XL'];
export const TALLAS_INFERIOR = ['28', '30', '32', '34', '36', '38'];

const LISTAS   = { superior: TALLAS_SUPERIOR, inferior: TALLAS_INFERIOR };
const ETIQUETAS = { superior: 'Talla', inferior: 'Talla (cintura)' };

/* Ámbitos donde vive el botón que controla un selector:
   - .card__body        → botón "Agregar" de la card
   - .modal__pieza-info → botón "Agregar" de una pieza del conjunto
   - .modal__info       → botón "Agregar al carrito" de la vista rápida */
const AMBITO_BOTON = '.card__body, .modal__pieza-info, .modal__info';

const escapar = (texto) => String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/* Contenido interno del selector: etiqueta + píldoras */
const contenidoTallasHTML = (tipo, etiquetaPropia) => {
    const lista = LISTAS[tipo] || TALLAS_SUPERIOR;
    const etiqueta = etiquetaPropia || ETIQUETAS[tipo] || 'Talla';

    const opciones = lista.map((talla, i) => `
        <button type="button" class="tallas__opcion" role="radio"
                aria-checked="false" data-talla="${escapar(talla)}"
                tabindex="${i === 0 ? 0 : -1}">${escapar(talla)}</button>`).join('');

    return `
        <span class="tallas__label">${escapar(etiqueta)}</span>
        <div class="tallas__opciones">${opciones}</div>`;
};

/* Talla marcada en un selector (o '' si no hay ninguna) */
const tallaElegida = (grupo) =>
    grupo.querySelector('.tallas__opcion.is-activa')?.dataset.talla || '';

/* Selectores de talla de los que depende un botón */
const selectoresDe = (boton) => {
    // El botón "Agregar el conjunto completo" depende de TODAS las piezas.
    if (boton.hasAttribute('data-tallas-todas')) {
        const modal = boton.closest('.modal__inner');
        return modal ? Array.from(modal.querySelectorAll('#modal-piezas [data-tallas]')) : [];
    }
    // El resto (cards y piezas): los selectores de su propio bloque.
    const ambito = boton.closest(AMBITO_BOTON);
    return ambito ? Array.from(ambito.querySelectorAll('[data-tallas]')) : [];
};

const textoPendiente = (boton) => boton.dataset.etiquetaPendiente || 'Elegir talla';
const textoListo     = (boton) => boton.dataset.etiquetaListo || 'Agregar';

/* Sincroniza un botón con las tallas elegidas (1 o varias).
   - Si falta alguna talla → deshabilitado y texto pendiente.
   - Si están todas → habilitado, `data-talla` combinada ("M · 32") y texto listo. */
export const actualizarTallas = (boton) => {
    if (!boton) return;

    const selectores = selectoresDe(boton);
    if (!selectores.length) return; // accesorios y prendas sin talla: no se tocan

    const elegidas = selectores.map(tallaElegida);
    const completo = elegidas.every(Boolean);

    boton.disabled = !completo;

    if (completo) {
        boton.dataset.talla = elegidas.join(' · ');
        boton.textContent = textoListo(boton);
        boton.dataset.etiqueta = textoListo(boton);
    } else {
        delete boton.dataset.talla;
        boton.textContent = textoPendiente(boton);
        boton.dataset.etiqueta = textoPendiente(boton);
    }
};

/* Botones afectados al cambiar un selector:
   - el de su propio bloque (card / pieza),
   - y el "conjunto completo" del modal, si el selector vive en un modal. */
const botonesDe = (grupo) => {
    const botones = new Set();

    const ambito = grupo.closest(AMBITO_BOTON);
    if (ambito) ambito.querySelectorAll('.btn[data-id]').forEach((b) => botones.add(b));

    const modal = grupo.closest('.modal__inner');
    if (modal) modal.querySelectorAll('.btn[data-id][data-tallas-todas]').forEach((b) => botones.add(b));

    return botones;
};

/* Marca una opción como elegida y sincroniza los botones que dependen de ella */
const elegir = (grupo, opcion) => {
    grupo.querySelectorAll('.tallas__opcion').forEach((btn) => {
        const activa = btn === opcion;
        btn.classList.toggle('is-activa', activa);
        btn.setAttribute('aria-checked', String(activa));
        btn.tabIndex = activa ? 0 : -1;
    });

    botonesDe(grupo).forEach(actualizarTallas);
};

/* Mueve el foco y elige la opción siguiente/anterior (comportamiento de radiogroup) */
const moverOpcion = (grupo, dir) => {
    const opciones = Array.from(grupo.querySelectorAll('.tallas__opcion'));
    if (!opciones.length) return;

    const indiceActual = opciones.findIndex((o) => o === document.activeElement);
    const desde = indiceActual === -1 ? 0 : indiceActual;
    const siguiente = opciones[(desde + dir + opciones.length) % opciones.length];

    siguiente.focus();
    elegir(grupo, siguiente);
};

export const inicializarTallas = (raiz = document) => {
    raiz.querySelectorAll('[data-tallas]:not([data-tallas-listo])').forEach((grupo) => {
        const tipo = grupo.dataset.tallaTipo || 'superior';

        // Si viene vacío (HTML estático o card generada por JS), se rellena.
        if (!grupo.querySelector('.tallas__opciones')) {
            grupo.innerHTML = contenidoTallasHTML(tipo, grupo.dataset.tallaEtiqueta);
        }

        // Estado inicial de los botones que dependen de este selector:
        // bloqueados hasta elegir la talla (o todas las tallas).
        botonesDe(grupo).forEach(actualizarTallas);

        // Clic / táctil: elegir la píldora pulsada.
        grupo.addEventListener('click', (e) => {
            const opcion = e.target.closest('.tallas__opcion');
            if (!opcion) return;
            elegir(grupo, opcion);
        });

        // Teclado: flechas mueven/eligen; Enter/Espacio eligen la actual.
        grupo.addEventListener('keydown', (e) => {
            const opcion = e.target.closest('.tallas__opcion');
            if (!opcion) return;

            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                moverOpcion(grupo, 1);
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                moverOpcion(grupo, -1);
            } else if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                elegir(grupo, opcion);
            }
        });

        grupo.dataset.tallasListo = 'si';
    });
};

// Inicializa los selectores que ya están en el HTML (las 5 cards de Destacados).
inicializarTallas();
