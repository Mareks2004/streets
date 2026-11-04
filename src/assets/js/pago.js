/* =========================================================
   STREETS — Pago (formulario de tarjeta + confirmación)
   =========================================================
   - Validación real en el navegador: algoritmo Luhn, vencimiento
     MM/AA no vencido, CVV de 3-4 dígitos y titular obligatorio.
   - Vista previa de la tarjeta que se actualiza mientras se escribe.
   - PAGO SIMULADO: no hay servidor ni cobro real. Se muestra un
     estado "Procesando..." y luego la confirmación con un número de
     orden ficticio (el carrito se vacía al confirmar).
   - La animación final usa anime.js respetando las gotchas del
     AGENTS.md §8 (sin addEffect, sin cleanInlineStyles y borrando
     a mano los estilos inline al terminar).

   Requiere servirse por http (Live Server); no uses file://.
*/

import { animate, set, stagger } from './vendor/anime.esm.min.js';
import { obtenerTotales, vaciarCarrito, irAPaso } from './carrito.js';

const $ = (id) => document.getElementById(id);

const form      = $('pay-form');
const inputNum  = $('pay-numero');
const inputTit  = $('pay-titular');
const inputVen  = $('pay-vence');
const inputCvv  = $('pay-cvv');
const loading   = $('pay-loading');
const doneOrder = $('done-order');
const pvNumero  = $('pv-numero');
const pvTitular = $('pv-titular');
const pvVence   = $('pv-vence');

const prefiereQuieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let procesando = false;

// Modo demo (trabajo universidad): prellena la tarjeta con datos falsos y
// relaja la validación para que cualquier número/nombre sea aceptado.
// Cambia a false para restaurar la validación real (Luhn, vencimiento, etc.).
const DEMO_PAGO = true;

/* ---------- Formato de los campos (se aplica mientras se escribe) ---------- */
const soloDigitos = (v) => v.replace(/\D/g, '');

const formatearNumero = (v) => soloDigitos(v).slice(0, 19).replace(/(\d{4})(?=\d)/g, '$1 ');

const formatearTitular = (v) => v
    .toUpperCase()
    .replace(/[^A-ZÁÉÍÓÚÜÑ0-9 .\-]/g, '')
    .slice(0, 40);

const formatearVence = (v) => {
    const d = soloDigitos(v).slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

const formatearCvv = (v) => soloDigitos(v).slice(0, 4);

/* ---------- Vista previa de la tarjeta ---------- */
const actualizarPreview = () => {
    pvNumero.textContent  = inputNum.value || '•••• •••• •••• ••••';
    pvTitular.textContent = inputTit.value || 'NOMBRE APELLIDO';
    pvVence.textContent   = inputVen.value || 'MM/AA';
};

/* ---------- Errores por campo ---------- */
const marcarError = (cont, msg, texto) => {
    cont.classList.add('field--error');
    msg.textContent = texto;
    return false;
};

const limpiarError = (cont, msg) => {
    cont.classList.remove('field--error');
    msg.textContent = '';
    return true;
};

/* ---------- Validaciones ---------- */
// Algoritmo Luhn: detecta dígitos erróneos en números de tarjeta reales
const luhn = (digitos) => {
    let suma = 0;
    let alterna = false;
    for (let i = digitos.length - 1; i >= 0; i--) {
        let d = Number(digitos[i]);
        if (alterna) {
            d *= 2;
            if (d > 9) d -= 9;
        }
        suma += d;
        alterna = !alterna;
    }
    return suma % 10 === 0;
};

const validarNumero = () => {
    const cont = $('f-numero');
    const msg  = $('e-numero');
    if (DEMO_PAGO) return limpiarError(cont, msg); // demo: cualquier número es válido

    const digitos = soloDigitos(inputNum.value);

    if (!digitos) return marcarError(cont, msg, 'Ingresa el número de la tarjeta.');
    if (digitos.length < 13) return marcarError(cont, msg, 'El número debe tener al menos 13 dígitos.');
    if (!luhn(digitos)) return marcarError(cont, msg, 'Ese número no es válido, revísalo.');
    return limpiarError(cont, msg);
};

const validarTitular = () => {
    const cont = $('f-titular');
    const msg  = $('e-titular');
    if (DEMO_PAGO) return limpiarError(cont, msg); // demo: cualquier nombre es válido

    const valor = inputTit.value.trim();

    if (!valor) return marcarError(cont, msg, 'Ingresa el nombre del titular.');
    if (valor.length < 4) return marcarError(cont, msg, 'Escribe el nombre completo como en la tarjeta.');
    return limpiarError(cont, msg);
};

const validarVence = () => {
    const cont = $('f-vence');
    const msg  = $('e-vence');
    if (DEMO_PAGO) return limpiarError(cont, msg); // demo: cualquier vencimiento es válido

    const valor = inputVen.value;

    if (!/^\d{2}\/\d{2}$/.test(valor)) return marcarError(cont, msg, 'Usa el formato MM/AA.');

    const mes = Number(valor.slice(0, 2));
    const anio = Number(valor.slice(3, 5));
    if (mes < 1 || mes > 12) return marcarError(cont, msg, 'El mes debe ir entre 01 y 12.');

    const hoy = new Date();
    const anioAhora = hoy.getFullYear() % 100;
    const mesAhora = hoy.getMonth() + 1;
    if (anio < anioAhora || (anio === anioAhora && mes < mesAhora)) {
        return marcarError(cont, msg, 'Esta tarjeta está vencida.');
    }
    return limpiarError(cont, msg);
};

const validarCvv = () => {
    const cont = $('f-cvv');
    const msg  = $('e-cvv');
    if (DEMO_PAGO) return limpiarError(cont, msg); // demo: cualquier CVV es válido

    if (!/^\d{3,4}$/.test(inputCvv.value)) return marcarError(cont, msg, 'El CVV son 3 o 4 dígitos.');
    return limpiarError(cont, msg);
};

/* ---------- Simulación de pago + pantalla de éxito ---------- */
const animarConfirmacion = () => {
    if (prefiereQuieto) return; // respeta prefers-reduced-motion

    const icono  = $('done-icon');
    const resto  = [
        $('done-title'),
        $('done-order')?.parentElement,
        document.querySelector('.done__text'),
        document.querySelector('.done .btn'),
    ].filter(Boolean);

    // Estado inicial SIN dejar estilos visibles si algo falla
    set(icono, { opacity: 0, scale: .4 });
    set(resto, { opacity: 0, y: 18 });

    const limpiar = () => {
        // Borra a mano los estilos inline (NO cleanInlineStyles: eso es un revert)
        [icono, ...resto].forEach((el) => {
            el.style.opacity = '';
            el.style.transform = '';
        });
    };

    animate(icono, {
        opacity: [0, 1],
        scale: [.4, 1],
        duration: 650,
        ease: 'outExpo',
        onComplete: () => {
            animate(resto, {
                opacity: [0, 1],
                y: [18, 0],
                duration: 700,
                ease: 'outExpo',
                delay: stagger(110),
                onComplete: limpiar,
            });
        },
    });
};

const confirmarPedido = () => {
    const orden = `STR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    doneOrder.textContent = orden;

    // Primero se vacia (pintar() nos devolvería al paso 1) y DESPUÉS
    // se muestra la confirmación. Así el orden queda fijo en el paso 3.
    vaciarCarrito();
    irAPaso(3);

    form.reset();
    ['numero', 'titular', 'vence', 'cvv'].forEach((n) => {
        const campo = $(`f-${n}`);
        const msg   = $(`e-${n}`);
        if (campo) campo.classList.remove('field--error');
        if (msg) msg.textContent = '';
    });
    actualizarPreview();
    animarConfirmacion();
};

const procesarPago = () => {
    if (procesando) return;
    procesando = true;

    form.hidden = true;
    loading.hidden = false;

    setTimeout(() => {
        loading.hidden = true;
        procesando = false;
        confirmarPedido();
    }, 1600); // "pasarela" simulada
};

/* ---------- Conexión de los campos ---------- */
const conectar = (input, formatear, validar) => {
    input.addEventListener('input', () => {
        const posicion = input.selectionStart;
        const largo = input.value.length;
        input.value = formatear(input.value);
        // Reposiciona el cursor: el formato puede agregar caracteres
        const delta = input.value.length - largo;
        try {
            const pos = Math.max(0, posicion + (delta > 0 ? delta : 0));
            input.setSelectionRange(pos, pos);
        } catch { /* navegadores sin soporte de selección */ }

        // Al escribir de nuevo se borra el error del campo
        limpiarError(input.closest('.field'), input.closest('.field').querySelector('.field__msg'));
        actualizarPreview();
    });

    input.addEventListener('blur', validar);
};

conectar(inputNum, formatearNumero, validarNumero);
conectar(inputTit, formatearTitular, validarTitular);
conectar(inputVen, formatearVence, validarVence);
conectar(inputCvv, formatearCvv, validarCvv);

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (procesando) return;

    // Evalúa todos los campos (el array se construye entero antes de .every)
    const resultados = [
        validarNumero(),
        validarTitular(),
        validarVence(),
        validarCvv(),
    ];

    if (resultados.includes(false)) {
        form.querySelector('.field--error .field__input')?.focus();
        return;
    }

    // El botón siempre refleja el total real del carrito
    const { total } = obtenerTotales();
    if (total <= 0) { irAPaso(1); return; }

    procesarPago();
});

actualizarPreview();

/* ---------- Modo demo: datos falsos precargados ---------- */
if (DEMO_PAGO) {
    inputNum.value = '4111 1111 1111 1111'; // Visa de prueba (irrelevante en demo)
    inputTit.value = 'PEDRO GARCIA';
    inputVen.value = '12/30';               // futuro, para que se vea realista
    inputCvv.value = '123';
    actualizarPreview();
}
