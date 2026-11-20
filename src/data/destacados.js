/* Fuente única de las 5 cards estáticas de Destacados.
   Las fotos se sirven desde public/assets/image/ (rutas relativas a esa carpeta). */

export const DESTACADOS = [
  {
    id: 'black',
    nombre: 'Polera Oversize BLACK',
    etiqueta: 'Nuevo',
    precio: 29990,
    clase: 'card__img--1',
    aria: 'Fotos de la Polera Oversize BLACK',
    fotos: [
      { ruta: 'productos/TREINO_-_REVELACION_CONTINUA11443.jpg', alt: 'Polera Oversize BLACK — vista 1' },
      { ruta: 'productos/TREINO_-_REVELACION_CONTINUA11451.jpg', alt: 'Polera Oversize BLACK — vista 2' },
    ],
  },
  {
    id: 'barrio-sur',
    nombre: 'Polera Oversize White',
    etiqueta: 'Popular',
    precio: 29990,
    clase: 'card__img--2',
    aria: 'Fotos del Hoodie Barrio Sur',
    fotos: [
      { ruta: 'productos/SEPTIEMBRE09TREINO9340.jpg', alt: 'Hoodie Barrio Sur — vista 1' },
      { ruta: 'productos/SEPTIEMBRE09TREINO9346.jpg', alt: 'Hoodie Barrio Sur — vista 2' },
    ],
  },
  {
    id: 'mapuche',
    nombre: 'Hoodie Full Black',
    etiqueta: 'Edición',
    precio: 34990,
    clase: 'card__img--3',
    aria: 'Fotos del Poleron Mapuche',
    fotos: [
      { ruta: 'productos/SEPTIEMBRE09TREINO9879.jpg', alt: 'Poleron Mapuche — vista 1' },
      { ruta: 'productos/SEPTIEMBRE09TREINO9886.jpg', alt: 'Poleron Mapuche — vista 2' },
    ],
  },
  {
    id: 'puerto',
    nombre: 'Polera "Luck"',
    etiqueta: 'Nuevo',
    precio: 18990,
    clase: 'card__img--4',
    aria: 'Fotos de la Polera Puerto',
    fotos: [
      { ruta: 'productos/pomps-002B.jpg', alt: 'Polera Puerto — vista 1' },
      { ruta: 'productos/pomps-int-polera-002.jpg', alt: 'Polera Puerto — vista 2' },
    ],
  },
  {
    id: 'valparaiso',
    nombre: 'Perfect Hoodie',
    etiqueta: 'Nuevo',
    precio: 39990,
    clase: 'card__img--5',
    aria: 'Fotos de la Polera Oversize Valparaíso',
    fotos: [
      { ruta: 'productos/SEPTIEMBRE09TREINO10050.jpg', alt: 'Polera Oversize Valparaíso — vista 1' },
      { ruta: 'productos/SEPTIEMBRE09TREINO10065.jpg', alt: 'Polera Oversize Valparaíso — vista 2' },
    ],
  },
];
