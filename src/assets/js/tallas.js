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
   - Al elegir una talla se habilita ("Agregar") y se le escribe
     `data-talla`, que carrito.js lee para identificar la línea.
   - La selección NO se reinicia al agregar (puedes cambiar de talla y
     agregar otra línea).

   Las píldoras forman un `role="radiogroup"` navegable con teclado
   (flechas mueven y eligen; Enter/Espacio eligen la actual).

   Requiere servirse por http (Live Server); no uses file://.
*/

export const TALLAS_SUPERIOR = ['XS', 'S', 'M', 'L', 'XL'];
export const TALLAS_INFERIOR = ['28', '30', '32', '34', '36', '38'];

const LISTAS   = { superior: TALLAS_SUPERIOR, inferior: TALLAS_INFERIOR };
const ETIQUETAS = { superior: 'Talla', inferior: 'Talla (cintura)' };

const escapar = (texto) => String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/* Contenido interno del selector: etiqueta + píldoras */
const contenidoTallasHTML = (tipo) => {
    const lista = LISTAS[tipo] || TALLAS_SUPERIOR;
    const etiqueta = ETIQUETAS[tipo] || 'Talla';

    const opciones = lista.map((talla, i) => `
        <button type="button" class="tallas__opcion" role="radio"
                aria-checked="false" data-talla="${escapar(talla)}"
                tabindex="${i === 0 ? 0 : -1}">${escapar(talla)}</button>`).join('');

    return `
        <span class="tallas__label">${etiqueta}</span>
        <div class="tallas__opciones">${opciones}</div>`;
};

/* El botón "Agregar" de la card/pieza que contiene este selector */
const botonAgregar = (grupo) =>
    grupo.closest('.card__body, .modal__pieza-info')?.querySelector('.btn[data-id]') || null;

/* Marca una opción como elegida y sincroniza el botón "Agregar" */
const elegir = (grupo, opcion) => {
    const talla = opcion.dataset.talla;

    grupo.querySelectorAll('.tallas__opcion').forEach((btn) => {
        const activa = btn === opcion;
        btn.classList.toggle('is-activa', activa);
        btn.setAttribute('aria-checked', String(activa));
        btn.tabIndex = activa ? 0 : -1;
    });

    const agregar = botonAgregar(grupo);
    if (agregar) {
        agregar.dataset.talla = talla;
        agregar.disabled = false;
        agregar.textContent = 'Agregar';
        agregar.dataset.etiqueta = 'Agregar';
    }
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

        // Si viene vacío (HTML estático), se rellena con las píldoras.
        if (!grupo.querySelector('.tallas__opciones')) {
            grupo.innerHTML = contenidoTallasHTML(tipo);
        }

        // Estado inicial del botón "Agregar": bloqueado hasta elegir talla.
        const agregar = botonAgregar(grupo);
        if (agregar) {
            agregar.disabled = true;
            agregar.textContent = 'Elegir talla';
            agregar.dataset.etiqueta = 'Elegir talla';
        }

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
