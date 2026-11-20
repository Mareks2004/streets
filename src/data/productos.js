/* Fuentes únicas del catálogo (12 prendas) y de Accesorios (3 piezas).
   Las rutas se resuelven con rutaImagen() para funcionar en local y en /streets/. */
import { rutaImagen } from '../utils/rutas.js';

/* ---------- Catálogo de productos (fuente única) ----------
   fotos[0] es la principal (portada y miniatura del carrito).
   Los precios de las prendas nuevas son orientativos: ajústalos aquí.

   Formatos: las fotos llegaron como .webp pero su contenido era JPEG,
   así que se renombraron a .jpg SIN recomprimir (regla §5.5 del
   AGENTS.md). Servirlas como .webp rompía la carga de las imágenes.
   Solo `polera_azul2.png` y `conjunto_mezclilla_azul4.png` son PNG reales. */
export const PRODUCTOS = [
    // --- Nuevas (catalogo_completo/) ---
    {
        id: 'polera-rosada',
        nombre: 'Polera Rosada',
        precio: 19990,
        tag: 'Nuevo',
        talla: 'superior',
        fotos: [
            rutaImagen('catalogo_completo/polera_rosa_frontal.jpg'),
            rutaImagen('catalogo_completo/polera_rosa.jpg'),
        ],
    },
    {
        id: 'polera-azul',
        nombre: 'Polera Azul',
        precio: 19990,
        tag: 'Nuevo',
        talla: 'superior',
        fotos: [
            rutaImagen('catalogo_completo/polera_azul1.jpg'),
            rutaImagen('catalogo_completo/polera_azul2.png'), // esta sí es PNG real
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
            rutaImagen('catalogo_completo/hoodie_negro3_Frontal.jpg'),
            rutaImagen('catalogo_completo/hoodie_negro1.jpg'),
            rutaImagen('catalogo_completo/hoodie_negro2.jpg'),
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
            rutaImagen('catalogo_completo/perfect_hoodie_negro_frontal.jpg'),
            rutaImagen('catalogo_completo/perfect_hoodie_negro_1.jpg'),
            rutaImagen('catalogo_completo/perfect_hoodie_negro_3.jpg'),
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
            rutaImagen('catalogo_completo/conjunto_mezclilla_azul3.jpg'),
            rutaImagen('catalogo_completo/conjunto_mezclilla_azul5.jpg'),
            rutaImagen('catalogo_completo/conjunto_mezclilla_azul4.png'), // esta sí es PNG real
            rutaImagen('catalogo_completo/conjunto_mezclilla_azul1.jpg'),
            rutaImagen('catalogo_completo/conjunto_mezclilla_azul2.jpg'),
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
            rutaImagen('catalogo_completo/pantalon_mezclilla_azul3.jpg'),
            rutaImagen('catalogo_completo/pantalon_mezclilla_azul2.jpg'),
            rutaImagen('catalogo_completo/pantalon_mezclilla_azul4.jpg'),
            rutaImagen('catalogo_completo/pantalon_mezclilla_azul5.jpg'),
            rutaImagen('catalogo_completo/pantalon_mezclilla_azul1.jpg'),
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
            rutaImagen('catalogo_completo/polera_con_diseño_azul2.jpg'),
            rutaImagen('catalogo_completo/polera_con_diseño_azul1.jpg'),
            rutaImagen('catalogo_completo/polera_con_diseño_azul3.jpg'),
            rutaImagen('catalogo_completo/polera_con_diseño_azul4.jpg'),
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
            rutaImagen('productos/TREINO_-_REVELACION_CONTINUA11443.jpg'),
            rutaImagen('productos/TREINO_-_REVELACION_CONTINUA11451.jpg'),
        ],
    },
    {
        id: 'barrio-sur',
        nombre: 'Polera Oversize White',
        precio: 29990,
        tag: 'Popular',
        talla: 'superior',
        fotos: [
            rutaImagen('productos/SEPTIEMBRE09TREINO9340.jpg'),
            rutaImagen('productos/SEPTIEMBRE09TREINO9346.jpg'),
        ],
    },
    {
        id: 'mapuche',
        nombre: 'Hoodie Full Black',
        precio: 34990,
        tag: 'Edición',
        talla: 'superior',
        fotos: [
            rutaImagen('productos/SEPTIEMBRE09TREINO9879.jpg'),
            rutaImagen('productos/SEPTIEMBRE09TREINO9886.jpg'),
        ],
    },
    {
        id: 'puerto',
        nombre: 'Polera "Luck"',
        precio: 18990,
        tag: 'Nuevo',
        talla: 'superior',
        fotos: [
            rutaImagen('productos/pomps-002B.jpg'),
            rutaImagen('productos/pomps-int-polera-002.jpg'),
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
            rutaImagen('productos/SEPTIEMBRE09TREINO10050.jpg'),
            rutaImagen('catalogo_completo/hoodie_verde3.jpg'),
            rutaImagen('catalogo_completo/hoodie_verde4.jpg'),
            rutaImagen('productos/SEPTIEMBRE09TREINO10065.jpg'),
        ],
    },
];

/* ---------- Accesorios (assets/image/accesorios/) ----------
   Se muestran en su propio catálogo desplegable (bloque "Accesorios"
   del Lookbook). Precios orientativos. */
export const ACCESORIOS = [
    {
        id: 'billetera',
        nombre: 'Billetera',
        precio: 9990,
        tag: 'Nuevo',
        fotos: [
            rutaImagen('accesorios/billetera1.jpg'),
            rutaImagen('accesorios/billetera2.jpg'),
        ],
    },
    {
        id: 'bolso',
        nombre: 'Bolso',
        precio: 19990,
        tag: 'Nuevo',
        fotos: [
            rutaImagen('accesorios/bolso1.jpg'),
            rutaImagen('accesorios/bolso2.jpg'),
        ],
    },
    {
        id: 'cinturon',
        nombre: 'Cinturón',
        precio: 12990,
        tag: 'Nuevo',
        fotos: [
            rutaImagen('accesorios/cinturon.png'), // PNG real
        ],
    },
];
