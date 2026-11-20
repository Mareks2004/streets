/* Fuente única de los 6 conjuntos de la marquesina.
   `portada` es la foto de la card; `piezas` son las 2 prendas del modal. */
import { rutaImagen } from '../utils/rutas.js';

/* ---------- Datos de los 6 conjuntos ----------
   `portada`  = foto del conjunto completo (la que se ve en la card).
   `piezas`   = las 2 prendas que lo completan (foto + precio).
   `posicion` = (opcional) object-position de la portada; por defecto
                "50% 50%" (centrado). Úsalo para fotos muy verticales
                cuya cara quede recortada por arriba.
   Precios orientativos: ajústalos aquí. */
export const CONJUNTOS = [
    {
        id: 'conjunto-mezclilla',
        nombre: 'Conjunto Mezclilla',
        precio: 69990,
        tag: 'Nuevo',
        portada: rutaImagen('carrusel/conjunto_mezclilla.png'),
        piezas: [
            { id: 'chaqueta-mezclilla', nombre: 'Chaqueta Mezclilla', precio: 39990, talla: 'superior', foto: rutaImagen('carrusel/chaqueta_mezclilla_carr.png') },
            { id: 'pantalon-mezclilla', nombre: 'Pantalón Mezclilla', precio: 34990, talla: 'inferior', foto: rutaImagen('carrusel/pantalon_mezclilla_carr.jpg') },
        ],
    },
    {
        id: 'conjunto-reflex-cafe',
        nombre: 'Conjunto Reflex Café',
        precio: 59990,
        tag: 'Nuevo',
        portada: rutaImagen('carrusel/conjunto_reflex_cafe.png'),
        piezas: [
            { id: 'poleron-reflex-cafe', nombre: 'Polerón Reflex Café', precio: 32990, talla: 'superior', foto: rutaImagen('carrusel/poleron_reflex_cafe.jpg') },
            { id: 'pantalon-reflex-cafe', nombre: 'Pantalón Reflex Café', precio: 29990, talla: 'inferior', foto: rutaImagen('carrusel/pantalon_reflex-cafe.jpg') },
        ],
    },
    {
        id: 'conjunto-reflex-rosado',
        nombre: 'Conjunto Reflex Rosado',
        precio: 59990,
        tag: 'Nuevo',
        portada: rutaImagen('carrusel/conjunto_reflex_rosado.png'),
        piezas: [
            { id: 'poleron-reflex-rosado', nombre: 'Polerón Reflex Rosado', precio: 32990, talla: 'superior', foto: rutaImagen('carrusel/poleron-reflex-rosado.jpg') },
            { id: 'pantalon-reflex-rosado', nombre: 'Pantalón Reflex Rosado', precio: 29990, talla: 'inferior', foto: rutaImagen('carrusel/pantalon-rosado-reflex.jpg') },
        ],
    },
    {
        id: 'conjunto-reflex-verde',
        nombre: 'Conjunto Reflex Verde',
        precio: 59990,
        tag: 'Nuevo',
        portada: rutaImagen('carrusel/conjunto_reflex_verde.png'),
        piezas: [
            { id: 'poleron-reflex-verde', nombre: 'Polerón Reflex Verde', precio: 32990, talla: 'superior', foto: rutaImagen('carrusel/poleron_reflex_verde.jpg') },
            { id: 'pantalon-reflex-verde', nombre: 'Pantalón Reflex Verde', precio: 29990, talla: 'inferior', foto: rutaImagen('carrusel/pantalon_reflex_verde.jpg') },
        ],
    },
    {
        id: 'conjunto-mujer-blanco',
        nombre: 'Conjunto Mujer Blanco',
        precio: 54990,
        tag: 'Nuevo',
        portada: rutaImagen('carrusel/mujer_conjunto_blanco.png'),
        // La portada es más estrecha (539x1033) que la card 4:5; alineada arriba
        // para que se vea la cara de la modelo (centrada la recortaba por arriba).
        posicion: '50% 0%',
        piezas: [
            { id: 'poleron-mujer-blanco', nombre: 'Polerón Mujer Blanco', precio: 29990, talla: 'superior', foto: rutaImagen('carrusel/poleron_mujer_blanco.jpg') },
            { id: 'pantalon-mujer-blanco', nombre: 'Pantalón Mujer Blanco', precio: 27990, talla: 'inferior', foto: rutaImagen('carrusel/pantalon_mujer_blanco.jpg') },
        ],
    },
    {
        id: 'conjunto-mujer-negro',
        nombre: 'Conjunto Mujer Negro',
        precio: 54990,
        tag: 'Nuevo',
        portada: rutaImagen('carrusel/mujer_conjunto_negro.png'),
        piezas: [
            { id: 'chaqueta-mujer-negra', nombre: 'Chaqueta Mujer Negra', precio: 34990, talla: 'superior', foto: rutaImagen('carrusel/chaqueta_mujer_negro.png') },
            { id: 'pantalon-mujer-negro', nombre: 'Pantalón Mujer Negro', precio: 27990, talla: 'inferior', foto: rutaImagen('carrusel/pantalon_mujer_negro.png') },
        ],
    },
];
