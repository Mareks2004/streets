# AGENTS.md — STREETS

> ## ⚠️ REGLA #1 — ESTE ARCHIVO SIEMPRE DEBE ESTAR ACTUALIZADO
> Cada vez que se haga un cambio (nuevo archivo, sección, estilo, animación, dependencia,
> corrección de bug, decisión de diseño), **hay que actualizar este `AGENTS.md` en el mismo
> cambio**, antes de dar la tarea por terminada. Si algo de aquí deja de ser cierto,
> corrígelo o bórralo: un `AGENTS.md` desactualizado es peor que no tenerlo.
> Al terminar, revisa estructura, stack, animaciones, §9 (pendientes) y §11 (historial).

---

## 1. Contexto del proyecto

- **Nombre:** STREETS. **Rubro:** ropa urbana / streetwear con identidad chilena.
- **Estilo:** dark, moderna y urbana. **Idioma:** todo (contenido, comentarios, UI) en español.
- **Estado actual:** proyecto **Astro 7 estático** (desde §11-65). La experiencia principal es
  `src/pages/index.astro`: una sola página con scroll continuo (Inicio → Destacados →
  Colección → **Catálogo (API de TREINO, §11-67)** → Nueva Colección → Nosotros). Hay
  **4 rutas de respaldo** (`destacados`,
  `coleccion`, `nueva-coleccion`, `nosotros`) que muestran una sección cada una para la rúbrica.
  Desde §11-68 hay una **vista rápida única** (`ModalProducto.astro`) en las 5 rutas: abre desde
  la foto o el título de cualquier card (Destacados, marquesina y API) con dos modos (prenda /
  conjunto).
- **Git:** rama `astro` (trabajo en curso), rama `main` intacta; remoto único `origin` =
  `git@github.com:Mareks2004/streets.git`. **Deploy pendiente de decisión**: el sitio publicado
  (`https://mareks2004.github.io/streets/`) sigue siendo el de `main`; no hay workflow de Pages.
- **🔴 Regla de seguridad:** el proyecto **no está en la raíz del sistema**. Ruta real en §2.
  Existe otra copia antigua en `/home/mareks/` (documentada en `/home/mareks/AGENTS.md`):
  **no se toca ni se mezcla** con este proyecto.

---

## 2. Ubicación y cómo ejecutar

```
/home/mareks/Documentos/4° SEMESTRE/Programación/streets/
```

```bash
npm install          # una vez
npm run dev          # servidor de desarrollo (http://localhost:4321/streets/)
npm run build        # genera dist/ (HTML + CSS + JS + imágenes)
npm run preview      # sirve dist/ por HTTP
```

- Astro sirve bajo la base `/streets`: en dev, `http://localhost:4321/streets/`; en preview,
  `http://localhost:4321/streets/` también. Las rutas con `format: 'file'` son
  `/streets/index.html`, `/streets/destacados.html`, etc.
- **Siempre por HTTP** (`file://` rompe los módulos ES).
- `dist/` y `.astro/` están en `.gitignore`; el deploy necesita un build (decisión pendiente).

---

## 3. Estructura de archivos

```
streets/
├── AGENTS.md
├── astro.config.mjs          # site, base '/streets', output static, @tailwindcss/vite
├── tsconfig.json             # extends astro/tsconfigs/base
├── package.json              # dev/build/preview (sin Tailwind CLI)
├── .gitignore                # node_modules/, dist/, .astro/, .directory, .DS_Store
├── public/
│   └── assets/image/         # 74 fotos, tal cual (NUNCA recomprimir)
│       ├──hero/              # derivados AVIF 960/1280/1920/2560 + JPEG 1280
│       ├── productos/ accesorios/ catalogo_completo/ carrusel/
│       ├── otoño-invierno/ nuestra_historia/ historia/ redes_sociales/
│       └── STREETS.jpg       # original del hero (7,5 MB, ya no se sirve)
└── src/
    ├── pages/                # 5 rutas Astro (generan los 5 .html)
    │   ├── index.astro
    │   ├── destacados.astro
    │   ├── coleccion.astro
    │   ├── nueva-coleccion.astro
    │   └── nosotros.astro
    ├── layouts/
    │   └── BaseLayout.astro  # <head>, preload, header/footer/drawer, modal global, scripts comunes
    ├── components/
    │   ├── Header.astro  Footer.astro  CartDrawer.astro
    │   ├── WhatsAppFloat.astro  ModalProducto.astro  ProductoCard.astro
    │   └── secciones/
    │       ├── Hero.astro  Destacados.astro  Coleccion.astro
    │       ├── TiendaApi.astro        # sección "Catálogo" con productos en vivo de TREINO
    │       └── NuevaColeccion.astro  Nosotros.astro
    ├── data/                 # fuentes únicas de datos (SOLO productos propios)
    │   └── destacados.js  conjuntos.js   # productos.js se eliminó (§11-67)
    ├── scripts/              # 12 módulos JS vanilla + vendor/
    │   ├── main.js  scroll.js  tallas.js  cards-anim.js  carrito.js  pago.js
    │   ├── carrusel.js  destacados.js  marquesina.js  modal-producto.js
    │   ├── api-treino.js  tienda-api.js  # API externa + render/filtros (§7)
    │   └── vendor/ anime.esm.min.js  lenis.mjs
    ├── styles/global.css     # Tailwind v4 (theme+utilities, sin preflight) + estilos propios
    └── utils/rutas.js        # ruta(), rutaImagen(), srcsetHero, imagenHeroRespaldo
```

**Notas:**
- La carpeta es `public/assets/image/` (**singular** `image`). Las fotos se sirven tal cual.
  Muchas llegaron como `.webp` siendo JPEG/PNG y ya están **renombradas** a `.jpg`/`.png`
  (no recomprimir, §8-13). `STREETS.jpg` se conserva pero no se descarga.
- `catalogo_completo/` y `accesorios/` **se conservan a propósito** aunque ya no tengan
  referencias en el código (§11-67): el usuario pidió guardar las fotos para poder retroceder.
  No borrarlas como "huérfanas".
- Los scripts se importan con `import ... from '../scripts/xxx.js'` dentro de bloques
  `<script>` de Astro; Vite los empaqueta y deduplica en chunks compartidos (p. ej.
  `carrito.js` se evalúa una sola vez aunque lo importen varios módulos).
- Los bloques `<script>` de las páginas se emiten dentro de `<main>` pero son `type="module"`
  (diferidos): se ejecutan con el DOM completo. No moverlos antes del footer por "parecer"
  que están mal ubicados.

---

## 4. Stack y dependencias

| Elemento | Detalle |
|---|---|
| Astro | **7.4.13**, estático, `base: '/streets'`, `build.format: 'file'`. Requiere Node ≥ 22.23.4. |
| Tailwind | **4.3.5** integrado con **`@tailwindcss/vite`**. En `global.css`: `@layer theme, base, components, utilities` + `@import "tailwindcss/theme.css" layer(theme)` + `@import "tailwindcss/utilities.css" layer(utilities)`. **Preflight desactivado**. `@source` escanea `.astro` de páginas/componentes y todo `src/scripts/**/*.js`. |
| Reset propio | `* { margin:0; padding:0; box-sizing:border-box }` va dentro de `@layer base` para que las utilidades lo pisen (§8-18 de la numeración antigua). |
| Animaciones | **anime.js 4.5.0** vendido en `src/scripts/vendor/anime.esm.min.js`. Importar siempre `./vendor/anime.esm.min.js`, nunca `'animejs'`. No tocar el archivo. |
| Scroll suave | **Lenis 1.3.27** en `src/scripts/vendor/lenis.mjs`, importado en `scroll.js`. |
| Tipografías | Google Fonts: Anton, Bahiana, Inter (300–700) y VT323, en un único `<link>` del `<head>`. |
| Sin frameworks UI | Todo el comportamiento sigue en JS vanilla (12 módulos). |
| API externa | **TREINO** (`treino.cl/products.json`), REST pública de Shopify con `Access-Control-Allow-Origin: *`. Sin servidor propio: se consume con `fetch()` desde el navegador (ver §7 y §8-20). |

Variables `:root` (en `global.css`): `--bg:#0a0a0a; --surface:#141414; --surface-2:#1a1a1a;
--text:#f5f5f5; --text-soft:#9a9a9a; --border:#262626; --accent:#ffffff; --font-display:'Anton';
--font-body:'Inter'; --font-pixel:'VT323'; --font-hero:'Bahiana','VT323',cursive; --container:1200px;
--radius:14px; --transition:.3s ease;`

---

## 5. Convenciones

1. Comentarios y textos de UI **en español**.
2. Rutas de recursos **centralizadas** en `src/utils/rutas.js` (`rutaImagen('productos/x.jpg')`);
   nunca escribir rutas absolutas ni `assets/image/...` a secas en datos/HTML.
3. HTML semántico, responsive **mobile-first** (breakpoints 768 y 1024 px), estética dark.
4. **No modificar ni recomprimir imágenes** (excepto los derivados nuevos del hero, §6).
5. Estilos en `src/styles/global.css`; interactividad en módulos JS pequeños con nombre descriptivo.
6. Datos propios en `src/data/` (Destacados y Conjuntos); las cards de Destacados se generan
   desde `DESTACADOS` con `ProductoCard.astro`. El **Catálogo/Accesorios ya no tiene datos
   manuales** (§11-67): vienen de la API de TREINO y se filtran en `tienda-api.js`.

---

## 6. Arquitectura visual (idéntica a la estática + la sección "Catálogo")

- **Header** (`Header.astro`): transparente arriba, `.scrolled` oscuro + blur al pasar 50 px.
  Logo `STR<span>EETS</span>`, nav de 5 enlaces, botón de carrito (`#cart-open` + `#cart-badge`),
  hamburguesa (`#nav-toggle`). En `index` los enlaces son anclas; en las otras 4 rutas, archivos.
- **Hero** (`Hero.astro`, solo `index`): fondo `<picture>` con AVIF 960/1280/1920/2560 + JPEG de
  respaldo, `srcsetHero` compartido con el `<link rel="preload">` del layout (deben coincidir
  exacto o hay doble descarga), LQIP inline en `.hero__bg`, velo en `.hero__bg::after`,
  `h1` con Bahiana. `main.js` añade `.is-cargada` para el fundido de 300 ms.
- **Destacados** (`Destacados.astro` + `ProductoCard.astro`): carrusel **apilado** de 5 cards.
  Activa al centro (`data-pos="0"`), adyacentes y exteriores por detrás. Flechas, puntos,
  teclado, clic en card lateral y **swipe táctil** (solo la card activa se mueve bajo el dedo).
  Finito, sin autoplay; arranca en la 3.ª card. Sin JS: scroller con scroll-snap.
- **Colección / Lookbook** (`Coleccion.astro`): 2 bloques, Catálogo (foto apaisada 1024×443,
  `aspect-ratio`, `width:100%`, zoom contenido) y Accesorios (foto vertical con velo). Ambos
  botones dicen **"Explorar"** y son anclas a `#tienda` con `data-tienda-filtro` (`todos` /
  `ACCESORIOS`): ya **no hay paneles desplegables** (§11-67). En la ruta de respaldo
  `coleccion.html` apuntan a `index.html?categoria=...#tienda`.
- **Catálogo** (`TiendaApi.astro`, solo `index`, entre Colección y Nueva Colección): cards con
  productos **reales de TREINO** traídos por API. Buscador, chips de categoría, orden por
  precio/nombre y botón "Actualizar". Usa `.card` y `.catalogo__grid` (mismo diseño), pero el
  contenedor es **`flex flex-wrap justify-center gap-6`** (§11-69): 1 card en móvil (`w-full`),
  2 desde `sm` y 4 desde `lg`, con las filas incompletas centradas y los botones alineados por
  fila. Desde §11-70 la grilla es **progresiva**: 12 cards al inicio y 12 más por clic en
  `#tienda-mas` ("Cargar más"), que se oculta al agotar la lista; el contador sigue mostrando el
  total filtrado. Los banners del Lookbook fijan aquí el filtro; el menú no tiene enlace propio y
  `resaltarSeccion()` simplemente no marca ninguno al pasar por ella (comportamiento correcto,
  sin cambios en `main.js`).
- **Nueva Colección** (`NuevaColeccion.astro`): marquesina infinita de 6 conjuntos (3 sets = 18
  cards) movida por `requestAnimationFrame` sobre `scrollLeft` (~38 px/s), 2 flechas, pausa al
  hover/táctil. Desde §11-70 el rAF **solo corre cuando la escena está cerca del viewport**
  (`IntersectionObserver`, 200 px de margen). La portada y el título abren la **vista rápida**
  (`ModalProducto.astro`) con las 2 piezas y sus tallas.
- **Nosotros** (`Nosotros.astro`): foto vertical real + texto, zoom contenido al hover.
- **Footer** (`Footer.astro`): marca, enlaces a las 5 rutas y logos de redes. **WhatsApp flotante**
  (`WhatsAppFloat.astro`): fijo abajo a la derecha, z-index 90, `wa.me/56975608197` con mensaje.
- **Drawer del carrito** (`CartDrawer.astro`): 3 pasos (Carrito → Pago → Confirmación), IVA 19 %
  sumado, pago demo con validación Luhn real desactivada (`DEMO_PAGO = true`).
- **Vista rápida** (`ModalProducto.astro`, §11-68): panel único en las 5 rutas (lo monta
  `BaseLayout.astro`, sin `slot="modal"`). Fondo `bg-black/80 backdrop-blur-sm`, panel
  `max-w-4xl w-[95%] max-h-[90vh] overflow-y-auto bg-[#111113] border-white/10`, header sticky
  con ✕. Modos: **prenda** (foto `object-contain` + miniaturas, tallas y "Agregar al carrito") y
  **conjunto** (2 piezas en 2 columnas + "Agregar el conjunto completo" con tallas dobles).

---

## 7. JavaScript

Módulos en `src/scripts/`. Los bloques `<script>` de `BaseLayout.astro` importan los comunes
(`main`, `scroll`, `tallas`, `cards-anim`, `carrito`, `pago` y **`modal-producto`**); cada página
importa los suyos (`index`: todos + `tienda-api`; `destacados`: `carrusel` + `destacados`;
`coleccion`: ninguno extra, §11-67; `nueva-coleccion`: `marquesina`; `nosotros`: ninguno extra).
`index.astro` importa solo `tienda-api.js`, que a su vez importa `api-treino.js`.

- **`main.js`** — menú hamburguesa (`setMenu`), header `.scrolled`, enlace activo por scroll,
  fundido del hero. `body.no-scroll` bloquea el scroll detrás del menú.
- **`cards-anim.js`** — anima la **opacidad del `.destacados__track` completo** (no de cada card,
  porque `data-pos` controla la opacidad de cada una). Observa `.destacados__viewport`.
- **`carrito.js`** — estado en `localStorage` (`streets-carrito`), clave `id::talla`, IVA 19 %,
  delegación del botón "Agregar" sobre `document`, drawer, exporta `obtenerItems`,
  `obtenerTotales`, `vaciarCarrito`, `irAPaso`, `formatearCLP`. Usa `window.lenis` para el botón
  de carrito vacío. **No importa de `pago.js`** (evita ciclo).
- **`pago.js`** — formato en vivo, validaciones (Luhn, MM/AA no vencida, CVV 3–4), vista previa,
  spinner y confirmación animada. Modo demo `DEMO_PAGO = true`.
- **`carrusel.js`** — fotos estáticas, cambio solo con flechas, circular. Exporta
  `inicializarCarruseles(raiz)`; marca cada bloque con `data-carrusel-inicializado`.
- **`destacados.js`** — índice + `data-pos`, flechas/puntos/teclado/click lateral, swipe con
  Pointer Events (touch/pen), decisión a 10 px, umbral 40 px o flick 18 px/260 ms, resistencia
  en extremos, snap-back de 250 ms y supresión del clic posterior. Solo se mueve la card activa.
- **`scroll.js`** — Lenis (`lerp: 0.1`, `allowNestedScroll: true`), desactiva el `scroll-behavior`
  nativo, anclas con `lenis.scrollTo`, `MutationObserver` de `body.no-scroll`, expone
  `window.lenis`. No se inicializa con `prefers-reduced-motion`.
- **`marquesina.js`** — importa `CONJUNTOS` de `src/data/conjuntos.js`, render + duplicado,
  bucle con acumulador float, flechas con easing, pausa **en vivo** con `matches(':hover')`.
  Desde §11-70 el bucle se detiene/cancela con `IntersectionObserver` cuando la escena sale de
  pantalla y se reanuda reiniciando `ultimo` (sin salto de `dt`); `resize` usa listener pasivo.
  Exporta `CONJUNTOS` y `ordenarConjuntos`.
- **`modal-producto.js`** — vista rápida **global** (§11-68). Importa `CONJUNTOS` directo de
  `src/data/conjuntos.js` (ya no arranca la marquesina como efecto secundario), lee los datos del
  DOM (`data-modal-producto` JSON / `data-modal-conjunto` id) y abre por **un delegado en
  `document`** al pulsar `[data-modal-abrir]` (solo foto y título: excluye `.card__flecha`,
  `.btn`, `a`, `input` y `.tallas`). Renderiza prenda (foto completa + miniaturas) o conjunto
  (2 piezas), foco atrapado, cierre por ✕/overlay/fuera/Escape y `body.no-scroll`. El botón
  `#modal-agregar` lleva `data-tallas-todas` y espera las 2 tallas. Los "Agregar" siguen en
  `carrito.js` por delegación: el listener del modal solo cierra la ventana.
- **`tallas.js`** — `TALLAS_SUPERIOR` (XS–XL) e `INFERIOR` (28–38), unisex. Exporta
  `inicializarTallas(raiz)` y `actualizarTallas(boton)`; soporta 1 o 2 selectores por card y
  escribe la talla combinada (`"M · 32"`) en `data-talla`. El ámbito del botón incluye
  `.modal__info` (vista rápida de prenda, §11-68) además de `.card__body` y `.modal__pieza-info`.
- **`api-treino.js`** — único módulo que habla con la API externa. `fetch` a
  `https://treino.cl/products.json?limit=250`, normalización a nuestro formato (`id` con prefijo
  `treino-`, precio numérico, hasta 3 fotos, categoría, tallas), filtro de productos sin stock,
  caché en `localStorage` (`streets-treino-productos-v2`, TTL 15 min) y fallback a copia guardada.
  Si `product_type` viene vacío, infiere la categoría por nombre (polera/polerón/pantalón/short/
  chaqueta) antes de caer en `ACCESORIOS`, para no colar prendas en Accesorios.
  Exporta `obtenerProductos({ forzar })` → `{ productos, origen: 'api'|'cache'|'cache-antigua' }`.
- **`tienda-api.js`** — renderiza `#tienda-grid` con el mismo markup que el resto del sitio, genera
  los chips de categoría desde los datos y añade búsqueda (sin tildes), orden y botón "Actualizar".
  `seleccionarCategoria(valor)` es compartida por los chips y por los enlaces
  `[data-tienda-filtro]` de los banners del Lookbook (delegación sobre `document`, sin interceptar
  el clic para que `scroll.js` haga el scroll suave). Lee `?categoria=` al cargar, para la ruta de
  respaldo `coleccion.html`. Llama a `inicializarCarruseles(grid)` e `inicializarTallas(grid)` tras
  cada render. El "Agregar" lo gestiona `carrito.js` por delegación (§8-21). Cada `<article>`
  lleva el producto normalizado en `data-modal-producto` (JSON escapado) y la foto/título el
  gatillo `data-modal-abrir`, así que la vista rápida funciona también tras filtrar. El markup de
  la card es `flex flex-col` (con `.card__body flex flex-1 flex-col`), título con
  `line-clamp-2 min-h-[2.75rem]` y bloque final de tallas + botón con `mt-auto` (§11-69).
  Desde §11-70 aplica paginación sobre el conjunto **ya filtrado y ordenado**: pinta
  `visibles.slice(0, cantidadVisible)` (12 + 12 por clic), oculta `#tienda-mas` cuando no quedan
  más y reinicia el contador al cambiar categoría, búsqueda u orden (y al recargar la API). Las
  fotos llevan `width`/`height` y `loading` eager solo en la portada visible.

---

## 8. Gotchas importantes (leer antes de tocar animaciones)

1. `splitText` de anime es asíncrono y `utils.cleanInlineStyles` es un `revert` (no borra): para
   dejar el estado final hay que limpiar `style.transform`/`opacity` a mano. (El título ya no se
   anima, pero la lección aplica a `pago.js`.)
2. `transform` crea bloque contenedor para hijos absolutos: `.card` necesita `position: relative`
   para que `.card__tag` no salte a la esquina de la página.
3. Evitar `transition: all` durante animaciones de anime.js; anima solo `opacity` del track.
4. Bahiana y VT323 son peso único: `.hero__title` fija `font-weight: 400`.
5. Servir siempre por HTTP; los módulos ES fallan con `file://`.
6. Si el editor del usuario guarda un buffer viejo, puede sobrescribir cambios; verificar con
   `grep` tras editar y avisar de cerrar/guardar pestañas.
7. `overflow-x: auto` recorta también en vertical: `.destacados__viewport` lleva
   `padding-block: 32px` para dar aire al hover/sombra.
8. Observar siempre una caja estable con `IntersectionObserver` (`.destacados__viewport`, nunca
   el track).
9. Lenis ignora `body.no-scroll`: `scroll.js` lo detiene/reanuda con un `MutationObserver`, y los
   enlaces del menú llaman `lenis.start()` **antes** de `lenis.scrollTo()`.
10. Un `.webp` con contenido JPEG/PNG no se decodifica: renombrar sin recomprimir, nunca convertir.
11. `.modal` debe ser `pointer-events: none` y `.modal__inner` `auto` para que el clic fuera cierre.
12. `object-fit: cover` recorta la cara en fotos muy verticales: "Conjunto Mujer Blanco" usa
    `object-position: 50% 0%` (campo `posicion` de `CONJUNTOS`).
13. En una marquesina con `scrollLeft`: nada de `scroll-snap`; usar acumulador float (Chrome
    redondea a entero) y pausa evaluada en vivo (los flags se quedan pegados).
14. Las 4 rutas de respaldo comparten header/footer/drawer: si cambias esos componentes Astro,
    las 5 se actualizan solas (antes había que editar 5 HTML).
15. `aspect-ratio` + altura fija calcula un ancho enorme: `.lookbook__item--foto` necesita
    `width: 100%` y `.lookbook__item` `min-width: 0` (bug de móvil corregido).
16. Dos productos distintos con el mismo `id` se fusionan en el carrito (`id::talla`): buscar
    duplicados al añadir datos.
17. `body { overflow-x: hidden }` no basta en Firefox: `html { overflow-x: clip }` recorta el
    desborde lateral sin crear contenedor de scroll.
18. En build Astro, `import.meta.env.BASE_URL` es `/streets` **sin** barra final; el helper
    `rutas.js` la añade. Sin eso las imágenes quedaban en `/streetsassets/...`.
19. Vite deduplica los módulos importados desde varios bloques `<script>` en chunks compartidos:
    no hay doble ejecución de `carrito.js`/`tallas.js`, pero no dupliques estados nuevos sin
    verificarlo en `dist/_astro/`.
20. La API de TREINO (`products.json`) responde con `Access-Control-Allow-Origin: *`, así que se
    consume con `fetch()` directo: **no hace falta proxy ni servidor Node** y el deploy sigue siendo
    estático. Si se cambia de tienda, lo primero es comprobar ese header (Malaño/badyear.net es
    WordPress y no expone `/products.json`).
21. `carrito.js` escucha `.btn[data-id]` por **delegación sobre `document`**: las cards que crea
    `tienda-api.js` después de cargar la página se agregan al carrito sin enlazarlas. No añadir un
    segundo listener ni importar `carrito.js` desde `tienda-api.js` (ya importa `formatearCLP`).
22. Caché de la API en `streets-treino-productos` (TTL 15 min). Hay **tres** estados de texto en
    `#tienda-estado`: recién actualizado, copia guardada vigente y copia antigua sin conexión.
    El botón "Actualizar" fuerza la petición (`forzar: true`). Al cambiar la forma de los datos,
    hay que limpiar esa clave de `localStorage` en el navegador de prueba.
23. TREINO usa tallas XS–XXL y el selector propio es XS–XL: se toma la **intersección** para no
    modificar `tallas.js` (eso cambiaría las 5 cards de Destacados y el catálogo). Los accesorios
    no llevan selector. Se descartan productos sin stock/precio/foto para no pintar cards muertas
    (de 72 products quedan ~62).
24. Todo lo que viene de la API se **escapa** antes de `innerHTML` (nombre y URL de imagen) y los
    ids llevan prefijo `treino-`: sin eso, un id numérico podría colisionar con los productos
    propios en la clave `id::talla` del carrito.
25. `--window-size` de Chrome headless impone un mínimo de **500 px**, así que no sirve para medir
    320/375/390. Usar CDP `Emulation.setDeviceMetricsOverride` (o Firefox) para verificar desborde.
26. La vista rápida la abre **un solo delegado en `document`** que lee el `closest()` a
    `[data-modal-producto]` / `[data-modal-conjunto]`; por eso funciona también en las cards que
    `tienda-api.js` recrea al filtrar. El gatillo es solo foto/título (`data-modal-abrir`): si los
    atributos de datos se movieran al botón "Agregar", se rompería la lectura (§11-68).
27. El producto se serializa como JSON en `data-modal-producto`: hay que **escapar las comillas**
    antes de meterlo en el HTML. Los conjuntos viajan solo por id (`data-modal-conjunto`) y se
    resuelven desde `src/data/conjuntos.js`, **no** desde `marquesina.js` (importarlo arrancaba la
    marquesina como efecto secundario).
28. Tras un swipe en Destacados, `destacados.js` cancela el clic en fase de captura; como el modal
    se abre por delegación en fase de burbujeo, un clic inmediato tras el gesto **no** abre la
    ventana. Es intencionado (evita aperturas accidentales) y se comprueba en la verificación.
29. El tamaño/fondo/borde del modal son utilidades de Tailwind escritas en `ModalProducto.astro`.
    Si se repiten en `global.css` sin `@layer`, el CSS sin capa gana y las utilidades dejan de
    aplicar: por eso `max-w-4xl`, `bg-black/80`, `backdrop-blur-sm`, etc. deben estar en las clases
    del componente y medirse en `dist/_astro/BaseLayout.*.css` tras el build.
30. En la grilla de la tienda, `mt-auto` solo funciona si la card estira a la altura de la fila:
    hace falta `flex flex-col` en `<article>` y `flex flex-1 flex-col` en `.card__body` (el flex
    container da `align-items: stretch` por defecto). Además, `line-clamp-2` en el `<h3>` **no**
    recorta el texto si dentro hay un `<button>` (es una caja atómica): hay que poner el clamp
    también en `.card__abrir` (§11-69). Los anchos `calc(50%-0.75rem)` y `calc(25%-1.125rem)`
    los normaliza Tailwind con espacios en el CSS generado; no escribirlos a mano en `global.css`.
31. `content-visibility: auto` solo en `.collection`, `.tienda-api`, `.about` y las cards de la
    API (`contain-intrinsic-size: auto 534px`). **No** ponerlo en `.marquesina` (marquesina.js
    mide `paso`/`anchoSet` con `getBoundingClientRect` al iniciar y una caja omitida daría ceros)
    ni en `#destacados` (su entrada se observa con `IntersectionObserver`). Los valores de
    `contain-intrinsic-size` se midieron a 390/768/1366 px antes de fijarlos.
32. La paginación se aplica **después** de filtrar y ordenar, nunca a la caché de la API: el
    contador muestra el total filtrado y el botón se oculta con `mas.hidden`. Al cambiar cualquier
    filtro hay que llamar a `reiniciarPagina()`; si no, una búsqueda corta heredaría el contador
    de la lista anterior y parecería que faltan cards.
33. Las transiciones shorthand (`transition: var(--transition)`) animaban TODO; se sustituyeron
    por listas concretas (`background-color`, `color`, `border-color`, `transform`, `opacity`).
    ⚠️ Editar `global.css` por número de línea puede destruir reglas de **una sola línea** (pasó con
    `.footer__links a` y generó un warning de Lightning CSS en el build): verificar con `git diff`.
34. El `backdrop-filter` del header (12 px) se quitó: repintar el blur en cada frame del scroll es
    caro. Ahora `.header.scrolled` usa `rgba(10,10,10,.9)`. Los blur del overlay del modal y del
    drawer se conservan porque solo existen con `body.no-scroll` (página detenida). El rAF de la
    marquesina también se detiene fuera de pantalla (§7).

---

## 9. Estado actual y pendientes

**Hecho:** migración a Astro (§11-65) sin cambios visuales: 5 rutas generadas, componentes
compartidos, datos centralizados, Tailwind v4 integrado, rutas con `BASE_URL`, 74 imágenes en
`public/`. Todo lo funcional de la versión estática sigue igual: carrito con tallas e IVA, pago
demo, carruseles, carrusel apilado con swipe, marquesina infinita, hero optimizado, Lenis y diseño
responsive. Además (§11-66) hay una **sección "Catálogo"** con la API pública de TREINO: 62
productos disponibles con búsqueda, filtro por categoría, orden, actualización manual, carrusel de
fotos, tallas y carrito. Desde §11-67 es la **única** fuente del catálogo: los paneles desplegables
del Lookbook y sus datos manuales se eliminaron, y los banners "Explorar" llevan a esta sección con
el filtro ya aplicado. Desde §11-68 hay una **vista rápida única** (prenda o conjunto) que abre
desde la foto o el título de cualquier card, presente en las 5 rutas. Desde §11-69 la grilla de
la tienda es flex centrada (1/2/4 cards por fila) con los botones alineados al fondo de cada card.
Desde §11-70 el catálogo se pagina (12 + 12 con "Cargar más"), las imágenes bajo el primer
pantallazo son `lazy`/`async` con dimensiones fijas, las transiciones son específicas, el header ya
no usa blur al scrollear y las secciones inferiores/cards usan `content-visibility`.

**Pendientes:**
- [ ] **Decidir el deploy** de la rama `astro` (Pages con build de Astro u otro). No hacerlo
      sin consultar: hoy solo está publicada la versión de `main`.
- [ ] **Autorizar commit/push** de la integración de la API, la unificación del catálogo, la
      vista rápida, la grilla centrada y la optimización de rendimiento (§11-70): los cambios están
      en el working tree de `astro`, aún **no commiteados ni subidos** (petición expresa).
- [ ] Confirmar visualmente en el navegador del usuario que el aspecto es idéntico al de `main`
      y que la sección "Catálogo" encaja bien entre Colección y Nueva Colección (ahora los banners
      del Lookbook llevan a ella, §11-67).
- [ ] **Confirmar visualmente la vista rápida** (§11-68) en el navegador del usuario: tamaño del
      panel, fotos sin recortes, miniaturas, tallas y botones; era un modal que se había revertido
      antes (§11-53) y ahora se reintrodujo por petición expresa.
- [ ] Confirmar en celular real la nitidez del AVIF del hero, la sensación del swipe y el manejo
      de la grilla en vivo (ahora 12 cards iniciales + "Cargar más").
- [ ] **Confirmar visualmente la fluidez del scroll** tras §11-70 (header sin blur, transiciones
      concretas, `content-visibility`, marquesina pausada fuera de pantalla) y que no hay saltos de
      layout al acercarse a las secciones diferidas.
- [ ] Revisar precios orientativos de conjuntos/piezas y de 3 prendas nuevas.
- [ ] Logo real; sección de contacto (los filtros por categoría ya están hechos en la tienda API).
- [ ] Opcional: reaprovechar fotos/cuenta atrás de la copia antigua del home.

---

## 10. Cómo verificar cambios

```bash
npm run build                 # debe compilar las 5 rutas sin errores
npm run preview -- --host 127.0.0.1 --port 8777
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8777/streets/index.html
firefox --headless --profile $(mktemp -d) --window-size=1366,900 \
  --screenshot /tmp/x.png "http://127.0.0.1:8777/streets/index.html" 2>&1 | grep -iE 'error|syntax'
```

- **Conteos esperados en `index`:** 5 cards/carruseles/puntos, 2 enlaces "Explorar" en el Lookbook
  (sin paneles `#catalogo`/`#accesorios-catalogo`), **12 cards en `#tienda-grid`** y `#tienda-mas`
  visible (el total, ~62 de 72 según stock, va en `#tienda-contador`; nunca escribir el número a
  mano), 18 cards de marquesina, 2 flechas, modal cerrado con `#modal-agregar` deshabilitado,
  `window.lenis` presente.
- **Grilla de la tienda (§11-69):** `#tienda-grid` debe calcular `display: flex`, `flex-wrap: wrap`,
  `justify-content: center` y `gap: 24px`; las cards miden el ancho del contenedor a 390 px,
  `(ancho - 24px)/2` a 768 px y `(ancho - 72px)/4` a 1366 px. Con 9/10/11 productos las filas
  son 4+4+1 / 4+4+2 / 4+4+3 y la última queda centrada. El bloque del botón lleva la clase
  `mt-auto` (el `margin-top` computado se resuelve a px, no a `auto`) y todos los botones de una
  fila comparten el mismo `bottom`. El título mide 44 px de alto aunque tenga una sola línea.
- **API:** comprobar que `#tienda-estado` termina en "actualizados ahora desde TREINO" (o en
  alguna de las dos variantes de copia guardada) y que los chips salen de los datos. Probar los
  dos banners "Explorar": el de Catálogo deja `Todos` is-activo y muestra 12 cards con "Cargar más"; el de
  Accesorios deja `ACCESORIOS` is-activo y solo cards de accesorios (§11-67). Probar
  que "Cargar más" suma 12, que el botón desaparece al agotar la lista y que cambiar de
  categoría o buscar reinicia a 12 (§11-70). Para medir
  viewports <500 px con Chrome headless usar CDP (§8-25), no `--window-size`.
- **Rendimiento (§11-70):** `getComputedStyle(...).contentVisibility === 'auto'` en
  `.collection`, `.tienda-api`, `.about` y cards de la API; `.header.scrolled` sin
  `backdrop-filter`; imágenes de Destacados/Colección/Nosotros/marquesina/modal con
  `loading="lazy"`, `decoding="async"` y `width`/`height`, salvo el hero (`eager` + `high`) y
  WhatsApp (`eager`). Con la marquesina fuera de pantalla su `scrollLeft` no cambia en 500 ms;
  al llevar `#nueva-coleccion` al viewport avanza ~38 px/s; al salir se detiene. Todos los
  listeners de `scroll`/`touchstart`/`resize` propios son `{ passive: true }`. Verificado con
  28/28 comprobaciones CDP (Chrome headless + API inyectada) y comprobación con la API real.
- **Hero:** a 390 px debe pedir `streets-960.avif`; a 1366 px, `streets-1920.avif`. El
  `imagesrcset` del preload debe ser idéntico al `srcset` del `<source>` (una sola descarga).
- **Responsive:** `document.documentElement.scrollWidth == clientWidth` a 320/375/390/430 px
  en las 5 rutas. No basta una captura: hay que medir.
- **Técnica de beacons (Firefox headless no muestra `console`):** inyectar en una copia temporal
  de `dist/index.html` un script que en `DOMContentLoaded` haga
  `new Image().src='/_log?d='+encodeURIComponent(JSON.stringify(mediciones))` y servir un
  servidor Python que registre `/_log`. Para pruebas con `setTimeout`, mantener la página viva
  con un `<img src="/_slow.gif">` servido con ~8 s de retardo. **Borrar los archivos de prueba.**
- **Limitación conocida:** el motor de anime.js a veces cuelga a Firefox headless con
  `--dump-dom`; usar `--screenshot`. Para validar animaciones, pedir confirmación al usuario.
- **Limpieza:** no dejar `_t*.html`, logs ni servidores; `dist/` está ignorado por git.

---

## 11. Historial de cambios

1. **Estructura y archivos base** (carpetas `src/assets/{css,image,js}`).
2. **Maquetación HTML** de todas las secciones (header, hero, destacados, colección, nosotros, footer).
3. **Estilos dark/urbanos + responsive** (mobile-first; breakpoints 768px y 1024px).
4. **Interactividad** en `main.js` (menú hamburguesa, header `.scrolled`, enlace activo).
5. **Renombrado a STREETS** (título, meta, logos, comentarios).
6. **anime.js v4.5.0** añadido local en `vendor/`.
7. **Animación del título** (`title-anim.js`): ola palabra a palabra → evolucionó a
   **letra a letra, una sola vez, de izquierda a derecha, con repetición al reentrar** en
   pantalla. Corregidos: `splitText` asíncrono y el uso indebido de `addEffect`.
8. **Fuente VT323** añadida al `<link>` de Google Fonts y aplicada al `h1` del hero
   (`--font-pixel`, `font-weight: 400`).
9. **Animación de entrada de los productos** (`cards-anim.js`): las 4 tarjetas de
   `#destacados` entran escalonadas; se repite al reentrar. Corregido el uso de
   `cleanInlineStyles` (era un `revert`) y el conflicto con `transition: all`.
10. **Bug de las etiquetas `.card__tag`** (los `span` "desaparecían" al terminar la
    animación): causa = `transform` creaba/quitaba el bloque contenedor. Arreglado con
    **`position: relative` en `.card`**.
11. **Creado este `AGENTS.md`** con todo el historial y las lecciones aprendidas.
12. **Delimitado el alcance de los dos `AGENTS.md`**: se anotó que el global
    (`/home/mareks/AGENTS.md`) describe la copia de la raíz del home y este describe
    `streets` (§1.1), para que no se confundan.
13. **Pase de pulido** (revisión de estado): corrección del `AGENTS.md` desactualizado
    (§7.2: el título anima con `duration: 1000` y `stagger(90)`, no 800/70) + mejoras reales:
    - `main.js`: nuevo helper **`setMenu(abierto)`** que sincroniza clases + `aria-expanded` +
      `aria-label` en todos los caminos de cierre; `body.no-scroll` para **bloquear el scroll**
      detrás del menú móvil; `resaltarSeccion()` también se ejecuta **al cargar**; listeners de
      `scroll` con `{ passive: true }`; el menú se cierra solo al pasar a desktop (`matchMedia`,
      para que `body.no-scroll` no deje la página sin scroll en pantallas grandes).
    - `style.css`: `.nav` con `height: 100dvh` (fallback `100vh`); `.nav__link.activo` deja de
      desfasarse 8px en desktop; nuevo bloque final `@media (prefers-reduced-motion: reduce)`
      (anula `scroll-behavior: smooth` y el `bounce` de `.hero__scroll`).
    - `index.html`: **favicon SVG inline** (data URI, letra S bicolor), sin archivo extra.
    - §3 del AGENTS.md: orden de secciones de `style.css` corregido (faltaba "Botones").
14. **Aclaración en §2**: si al abrir la carpeta aparece el listado de archivos (`src/` +
    `AGENTS.md`), es que se abrió la raíz en vez de `src/index.html`; instrucción de usar
    Live Server desde `src/`.
15. **Efecto zoom en el Lookbook** (`#coleccion`): el degradado de `.lookbook__item` se movió a
    un `::before` que al hover hace `scale(1.15)` con `transition: .6s ease`; el bloque no crece
    (lo recorta `overflow: hidden`) y el `.lookbook__overlay` quedó con `position: relative;
    z-index: 1` para que el texto no se mueva. Anulado en `prefers-reduced-motion`. **Nota:**
    durante esta tarea se detectó que `style.css` había sido sobrescrito (editor del usuario con
    buffer viejo), perdiendo los cambios del punto 13 en CSS; se reaplicaron todos y se añadió la
    gotcha §8.8.
16. **Foto `assets/image/STREETS.jpg` como fondo del hero**: el degradado de `.hero__bg` pasó a
    ser **4 capas** (la primera va encima): velo oscuro `linear-gradient(rgba(10,10,10,.65),
    rgba(10,10,10,.75))` → las "luces urbanas" (radiales, igual que antes) → la **foto original**
    (`url('../image/STREETS.jpg')`, misma URL que el header ⇒ sin descarga extra, sale de la
    caché) → el degradado `#0a0a0a → #1a1a1a → #0a0a0a` como **respaldo** si la foto no carga.
    `background-size: cover` + `center` + `no-repeat`; **sin** `background-attachment: fixed`
    (da problemas en iOS/móviles). No se tocó el HTML: seguía existiendo el `<div class="hero__bg">`.
17. **Header transparente arriba + oscuro al hacer scroll**: se le **quitó la foto propia**
    (`background-image`, `cover`, `center`, `no-repeat`) y el velo `.header::before`
    (`rgba(10,10,10,.72)`), junto con `.header.scrolled::before` (quedaba huérfano). Motivo: al
    llevar el hero la misma foto, el header mostraba otra "banda" con distinto recorte y se veía
    la costura. Ahora `.header` es transparente en reposo (logo, nav y carrito se leen gracias al
    velo del hero) y `.header.scrolled` aporta el fondo real: `rgba(10,10,10,.85)` +
    `backdrop-filter: blur(12px)` + borde inferior. El comportamiento de `main.js`
    (`scrollY > 50` → `.scrolled`) no cambió. El panel del menú móvil (`.nav`, `var(--surface)`)
    y el drawer del carrito tienen fondo propio, así que no se ven afectados.
18. **Fotos reales + carrusel en el producto 1 (Polera Oversize BLACK)**: se añadieron
    `assets/image/productos/TREINO_-_REVELACION_CONTINUA11443.jpg` y `…11451.jpg` (683x1024,
    ~46/53 KB). Llegaron como `.webp` pero eran **JPEG**: se **renombraron** a `.jpg` sin tocar
    su contenido (regla §5.5). En la tarjeta, `.card__img` pasó a **300 px** de alto y entró
    `.card__carrusel` con dos `.card__foto` (una con `.is-activa`), `object-fit: cover` y
    crossfade por `opacity`; se añadieron las flechas `.card__flecha` (34 px, siempre visibles,
    `z-index: 2`). Nuevo módulo **`carrusel.js`** (§7.6): las fotos quedan **estáticas** y
    cambian **solo al pulsar las flechas** (sin auto-avance). El botón "Agregar" del producto 1 ahora lleva en
    `data-img` la **ruta de la foto**, y `carrito.js` elige `<img>` cuando `data-img` parece ruta
    o `<div class="card__img--N">` cuando es una clase (compatible con carritos ya guardados);
    `.cart-item__img` añadió `object-fit: cover`. El **HTML de los productos 2–4 no se tocó**.
19. **Mismo carrusel para el producto 3 (Poleron "Mapuche")**: se añadieron
    `assets/image/productos/SEPTIEMBRE09TREINO9879.jpg` y `…9886.jpg` (683x1024), también
    renombradas de `.webp` a `.jpg` sin recomprimir (eran JPEG). La tarjeta copia la estructura
    del producto 1 (`card__img--3 card__carrusel` + `.card__foto` + `.card__flecha`) y su botón
    "Agregar" lleva en `data-img` la ruta de la primera foto. `carrusel.js` **no necesitó
    cambios**: ya recorre todos los `[data-carrusel]`.
20. **Mismo carrusel para el producto 2 (Hoodie "Barrio Sur")**: se añadieron
    `assets/image/productos/SEPTIEMBRE09TREINO9340.jpg` y `…9346.jpg` (683x1024), también
    renombradas de `.webp` a `.jpg` sin recomprimir (eran JPEG). La tarjeta copia la estructura
    de los productos 1 y 3 (`card__img--2 card__carrusel` + `.card__foto` + `.card__flecha`) y
    su botón "Agregar" lleva en `data-img` la ruta de la primera foto. `carrusel.js` sigue **sin
    cambios**; ya solo queda el producto 4 con degradado.
21. **Mismo carrusel para el producto 4 (Polera "Puerto")**: se añadieron
    `assets/image/productos/pomps-002B.jpg` y `pomps-int-polera-002.jpg` (683x1024), también
    renombradas de `.webp` a `.jpg` sin recomprimir (eran JPEG). La tarjeta copia la estructura
    de los demás (`card__img--4 card__carrusel` + `.card__foto` + `.card__flecha`) y su botón
    "Agregar" lleva en `data-img` la ruta de la primera foto. **Los 4 productos quedan con fotos
    reales y carrusel**; `carrusel.js` sigue sin cambios. Los degradados `.card__img--1…4` se
    mantienen como respaldo si una foto no carga.
22. **Flechas del carrusel minimalistas y nítidas**: se cambiaron los glifos de texto `‹ ›` (se
    veían borrosos por el antialiasing de la fuente) por **chevrons SVG inline** de 18 px
    (`stroke-width: 2`). Se eliminó el círculo (fondo, borde y `backdrop-filter`) y se dejó el
    icono blanco con `drop-shadow` para legibilidad; el botón conserva **40×40 px** de área
    táctil. En **desktop con mouse** las flechas están ocultas (`opacity: 0` +
    `pointer-events: none`) y se revelan con `.card:hover` / `.card:focus-within`; en **táctil**
    (`@media (hover: none)`) siguen siempre visibles con `opacity: .8`. `:focus-visible` con
    contorno blanco y `transition: none` bajo `prefers-reduced-motion`. `carrusel.js` y las
    clases/`aria-label` de los botones no cambiaron; solo su contenido interno.
23. **Quinta tarjeta en Destacados (Polera Oversize "Valparaíso")**: se añadieron
    `assets/image/productos/SEPTIEMBRE09TREINO10050.jpg` y `…10065.jpg` (683x1024), renombradas
    de `.webp` a `.jpg` sin recomprimir (eran JPEG). La tarjeta copia la estructura de las otras
    cuatro (`card__img--5 card__carrusel` + `.card__foto` + `.card__flecha`), con
    `data-id="valparaiso"`, precio `$19.990` y `data-img` apuntando a la primera foto. Se añadió
    el degradado de respaldo `.card__img--5` y se actualizaron los comentarios de `cards-anim.js`
    (ya no hablan de "4 tarjetas"; el selector es dinámico y anima las 5 con el mismo stagger).
24. **Carrusel horizontal centrado en Destacados**: el `.grid` de 5 cards se reemplazó por
    `.destacados__carrusel` → `.destacados__escena` → `.destacados__viewport` →
    `.destacados__track` (con espaciadores a ambos lados). La card activa queda centrada y las
    laterales asoman **más chicas** (`scale(.92)`) y **atenuadas** (`opacity: .6`). Nuevo módulo
    **`destacados.js`** (§7.7): centro activo por scroll (rAF), flechas, puntos generados por JS,
    arrastre con mouse, clic en card lateral, teclado (`← →`, `Inicio`, `Fin`), resize y
    `prefers-reduced-motion`. Navegación **finita** (flechas `disabled` en los extremos),
    **sin autoplay**; arranca centrado en la **3.ª card** para que se asomen las dos primeras.
    Scroll-snap nativo + `padding-block: 32px` en el viewport (evita el recorte del hover/sombra,
    §8.9). `cards-anim.js` pasó a animar **solo opacidad** (§8.10) y su observer apuntaba a
    `#destacados-track` (corregido en el punto 25). En móvil/táctil se ocultan las flechas
    laterales (swipe + puntos). `carrusel.js`, el carrito y el HTML interno de las cards no
    cambiaron.
25. **Bug del “recargado” de cards al pasar por el producto 2**: al mover el carrusel de
    Destacados hacia la izquierda, todas las cards volvían a hacer la entrada desde
    `opacity: 0`. Causa: `cards-anim.js` observaba `#destacados-track`; al ser el contenido de un
    scroller horizontal (`overflow-x: auto`), **su caja se desplaza con el scroll** y a
    `scrollLeft` alto queda casi fuera del viewport. Al volver hacia la card 2, la intersección
    superaba otra vez el umbral de 0.2 y el observer re-disparaba la entrada. Solución: observar
    `.destacados__viewport` (el scroller, con caja fija) en vez del track. Añadida la gotcha
    §8.11. El resto de la animación (solo opacidad, stagger y limpieza) no cambió.
26. **Foto real en el bloque Otoño / Invierno del Lookbook**: se incorporó
    `assets/image/otoño-invierno/trebol-barroco.jpg` (1024x443). Llegó como `.webp` pero su
    contenido era **JPEG**, así que se **renombró a `.jpg` conservando los mismos bytes**
    (verificado con SHA-256), sin recomprimir. En `index.html` el bloque grande recibió
    `lookbook__item--foto` y un `<img class="lookbook__foto">` con `width`/`height` y
    `decoding="async"`. En `style.css`, la foto usa su **proporción natural**
    (`width: 100%; height: auto`) y el bloque `height: auto`, de modo que **no se recorta ni
    deja franjas**; en tablet/desktop el overlay vuelve a ir superpuesto al pie y en móvil
    queda debajo. Se anuló el `::before` con zoom para esta foto y se reemplazó por un
    **brillo sutil** (`brightness(1.06)`) que no altera el encuadre; en
    `prefers-reduced-motion` se desactiva su transición. Verificado por HTTP en 1366, 768 y
    375 px: la imagen cargó y mantuvo la proporción 2,3115 exacta (733x317, 674x292 y
    321x139 respectivamente), sin recortes. No hubo cambios de JavaScript.
27. **Eliminado el bloque Footwear del Lookbook** (no se vende calzado) y **adaptado el
    resto a 2 bloques**: en `index.html` se quitó el tercer `.lookbook__item` (Footwear) y se
    añadió el botón **"Explorar"** al bloque Accesorios para igualarlo al de Otoño / Invierno.
    En `style.css`, el grid del Lookbook pasó a **`3fr 2fr`** en tablet y desktop (antes
    `1fr 1fr` en tablet con el grande a ancho completo, y `2fr 1fr` + 2 filas en desktop): la
    foto queda **a la izquierda (más ancha)** y Accesorios **a la derecha**, ambos estirando a
    la altura de la fila que marca la foto (`height: auto`). Se eliminó el `grid-column: 1/-1`
    + `height: 360px` de tablet y el `grid-template-rows` + `grid-row: 1/3` de desktop (que
    habrían dejado una celda vacía al faltar Footwear). En móvil siguen apilados. La foto
    conserva su proporción natural y Accesorios su degradado con zoom. Sin cambios de JavaScript.
28. **Foto real con sombreado en el bloque Accesorios del Lookbook**: se incorporó
    `assets/image/nuestra_historia/1_ce2adda5-cfe9-4e8c-a7ee-0c66aef9ed7d.png` (598x798, PNG
    real, **vertical**) aportada por el usuario en una subcarpeta nueva `image/nuestra_historia/`.
    En `index.html`, el bloque Accesorios recibió la clase `lookbook__item--img` y un
    `<img class="lookbook__img">` con `width`/`height` y `decoding="async"`. En `style.css`, a
    diferencia de Otoño / Invierno (que conserva su proporción natural), aquí la foto va
    **absoluta con `object-fit: cover` + `object-position: center`** para **rellenar el bloque
    recortando** lo que sobra (sin deformar), porque es vertical y el bloque es más ancho que
    alto; lleva un **zoom sutil** al hover (`scale(1.06)`, el velo y el texto no se escalan al ser
    hermanos, no hijos). Se añadió el **sombreado** pedido: un `::after` con degradado
    `linear-gradient(to top, rgba(0,0,0,.82), rgba(0,0,0,.30) 45%, rgba(0,0,0,.40))` sobre la
    imagen, y el `.lookbook__overlay` queda **siempre** absoluto al pie (en móvil también), para
    que el título y el botón se lean sobre la foto. Se anuló el `::before` con zoom para este
    bloque y se desactivó su transición/zoom en `prefers-reduced-motion`. La foto se sirve
    **tal cual**, sin renombrar ni recomprimir (regla §5.5). Sin cambios de JavaScript.
29. **Zoom sutil también en el bloque Otoño / Invierno del Lookbook**: antes este bloque solo
    hacía un **brillo** (`brightness(1.06)`) al hover, porque al mostrar la foto a su proporción
    natural un `scale` la recortaba. Ahora `index.html` no cambió y `style.css` igualó el efecto
    al de Accesorios: `.lookbook__foto` pasa a `transition: transform .6s ease` y
    `.lookbook__item--foto:hover .lookbook__foto { transform: scale(1.06); }`. Para que el zoom
    **no recorte** los bordes de la foto (que no llena el bloque) se añadió
    `.lookbook__item--foto:hover { overflow: visible; }`: durante el hover la foto puede crecer
    un poco **por encima** del borde del bloque (el overlay del texto no se escala, es hermano).
    En `prefers-reduced-motion` se anula el zoom de la foto. Sin cambios de JavaScript.
30. **Zoom contenido en el bloque Otoño / Invierno** (antes la foto se salía del contenedor al
    hacer hover): se reemplazó el enfoque de `overflow: visible` del punto 29 por el mismo patrón
    de Accesorios, para que la imagen **no se salga** del bloque. En `style.css`, `.lookbook__foto`
    pasó de `width: 100%; height: auto` (proporción natural) a
    `position: absolute; inset: 0; object-fit: cover; object-position: center`, y el bloque
    `.lookbook__item--foto` conserva su **proporción apaisada** con `aspect-ratio: 1024/443`
    (marca la altura de la fila en tablet/desktop; en móvil usa los 260 px de `.lookbook__item`).
    Se eliminó `.lookbook__item--big.lookbook__item--foto { height: auto; }` y
    `.lookbook__item--foto:hover { overflow: visible; }`; ahora el zoom `scale(1.06)` lo recorta el
    `overflow: hidden` de `.lookbook__item` (la imagen crece **dentro**, sin salirse). El overlay
    pasó a ir **siempre** al pie (`position: absolute`) también en móvil. `index.html` no cambió.
    Sin cambios de JavaScript.
31. **Scroll suave con Lenis**: se vendió **Lenis v1.3.27** local en
    `src/assets/js/vendor/lenis.mjs` (~33 KB, ESM) y se creó el módulo **`scroll.js`** (§7.8), que
    se carga en `index.html` justo después de `main.js`. Da **inercia/buttery** al desplazamiento
    (`lerp: 0.1`, `allowNestedScroll: true`), desactiva el `scroll-behavior: smooth` nativo (inline,
    solo cuando Lenis está activo) y hace que los enlaces de ancla (`a[href^="#"]`) usen
    `lenis.scrollTo`. Se integra con `body.no-scroll` mediante un `MutationObserver` (`stop`/`start`
    al abrir/cerrar menú o drawer) y expone `window.lenis`. `carrito.js` usa `window.lenis` para el
    botón de carrito vacío (antes `scrollIntoView`). Bajo `prefers-reduced-motion` Lenis **no** se
    inicializa. No se tocó `style.css`.
32. **Carrusel de Destacados apilado (stacked)**: el carrusel horizontal con scroll-snap se
    reemplazó por un **abanico de 5 cards en capas**. En `style.css`, con `[data-listo="si"]` el
    `.destacados__track` pasa a `display: grid` con todas las cards en la misma celda
    (`grid-area: 1/1`) y cada una recibe su posición por `data-pos` (atributo que fija
    `destacados.js`): `0` = activa (`scale(1)`, `z-30`, `opacity: 1`, sombra pronunciada), `±1` =
    adyacentes (`translateX(±32%) scale(.9)`, `z-20`, `opacity: .75`, `brightness(.75)`), `±2` =
    exteriores (`translateX(±56%) scale(.75)`, `z-10`, `opacity: .4`, `brightness(.5)`) y `±3/±4` =
    ocultas (`opacity: 0`, `pointer-events: none`). Transición `transform/opacity/filter/box-shadow`
    `.5s ease-out` en `.destacados__track .card`. Las flechas pasan a `z-40` (por encima de las
    cards) y los puntos se mantienen igual. `destacados.js` se reescribió: ya no usa scroll/arrastre,
    sino un índice (`indiceActual`) que reparte `data-pos`; navegación por flechas, puntos, teclado y
    clic en card lateral. `cards-anim.js` pasó a animar la opacidad del **track completo** (no cada
    card) para no chocar con `data-pos`. Se quitó el arrastre con mouse y el cursor `grab`. Sin JS el
    carrusel sigue siendo un scroller horizontal (fallback).
33. **Modo demo en el pago** (`pago.js`): se añadió la constante `DEMO_PAGO = true` que (a)
    **prellena** el formulario de tarjeta con datos falsos (`4111 1111 1111 1111`, `PEDRO GARCIA`,
    `12/30`, `123`) y refresca la vista previa, y (b) **relaja las validaciones**: cada `validarXxx`
    devuelve válido de inmediato en demo, así que cualquier número/nombre/vto/CVV se acepta y el
    "Pagar" avanza directo. Con `DEMO_PAGO = false` se restaura la validación real (Luhn, vencimiento,
    etc.). Es para mostrar al profesor; quitar/desactivar antes de entregar si se desea.
34. **Catálogo desplegable en Otoño / Invierno** (`catalogo.js`): el botón "Explorar" del bloque
    Otoño / Invierno (antes un `<a href="#">`) pasó a ser un `<button id="catalogo-toggle">` con
    `aria-expanded` + `aria-controls`, y abre/cierra un panel (`#catalogo`) debajo del Lookbook con
    **todas las prendas** (las 5 de Destacados + 3 nuevas). Se creó `catalogo.js` con el array
    `PRODUCTOS` (fuente única) que renderiza las cards (mismo diseño que Destacados: carrusel de
    fotos, etiqueta, precio y "Agregar"). Para que "Agregar" y el carrusel funcionen en las cards
    generadas por JS: `carrito.js` pasó el botón "Agregar" a **delegación de eventos** sobre
    `document`, y `carrusel.js` pasó a **exportar `inicializarCarruseles(raiz)`** (lo ejecuta al
    cargar y `catalogo.js` lo llama sobre su grilla). CSS: `.catalogo` se despliega con
    `grid-template-rows: 0fr → 1fr` + `opacity` (contenido en `.catalogo__inner` con
    `min-height: 0`/`overflow: hidden`), grilla responsive 2/3/4 columnas y `prefers-reduced-motion`.
    Fotos nuevas en `assets/image/catalogo_completo/` (`.webp`/`.png`, tal cual). **Destacados no
    se tocó.**
35. **Imágenes del catálogo "pixeladas"/en blanco: causa real = extensión `.webp` con contenido
    JPEG.** Se reportó que las fotos nuevas se veían con mala calidad. Al renderizar el catálogo
    en Firefox headless se comprobó que **no cargaban**: se veía el texto alternativo en el
    recuadro. Motivo: de los 25 archivos de `catalogo_completo/`, **19 eran JPEG renombrados a
    `.webp`**; el servidor los envía como `Content-Type: image/webp` y el navegador no los
    decodifica. Solución: **renombrar a `.jpg` sin recomprimir** (SHA-256 idéntico antes y
    después). Solo `polera_azul2.png` y `conjunto_mezclilla_azul4.png` son PNG reales.
    Comprobado que la resolución **no era el problema**: todas son 683×1024 o 1000×1500 y la
    calidad JPEG (~77) es la misma que la de los productos de Destacados, que se veían bien; los
    originales en el CDN de treino.cl también son 1000×1500, así que no existe una versión mayor.
    Además, en `catalogo.js`: se actualizaron las rutas, se **quitaron `width`/`height` fijos**
    (estaban puestos a 683×1024 para todas; el CSS ya clava el tamaño con
    `position: absolute; inset: 0`), la portada (`fotos[0]`) va con `loading="eager"` y se
    **añadieron 3 prendas nuevas** (Conjunto Mezclilla Azul, Pantalón Mezclilla Azul y Polera con
    Diseño Azul) → el catálogo pasa de 8 a **11 prendas / 33 fotos**. La cuarta, "Hoodie Verde",
    resultó ser **el mismo producto que "Perfect Hoodie" de Destacados** (`hoodie_verde1/2.jpg` son
    **byte a byte** `productos/SEPTIEMBRE09TREINO10050/10065.jpg`), así que **no se duplicó**: sus
    dos vistas nuevas (`hoodie_verde3/4.jpg`) se sumaron a `valparaiso`, que pasa de 2 a 4 fotos.
    Los precios de las prendas nuevas son orientativos. **Destacados no se tocó.**
36. **Fuente del título del hero cambiada a Bungee Inline**: se añadió `Bungee Inline` al **mismo
    `<link>`** de Google Fonts (sin preconnect ni `<link>` extra) y se creó la variable
    **`--font-hero: 'Bungee Inline', 'VT323', cursive`** en `:root`. `.hero__title` la usa ahora,
    con `font-size: clamp(3.2rem, 11vw, 7rem)` (algo menor que antes porque la fuente es más
    ancha), `letter-spacing: 1px` (antes 2px) y `padding-bottom: .14em` (antes `.1em`) para que el
    `wrap: 'clip'` de `splitText` no recorte la base. **No** se reutilizó `--font-pixel`: ese
    sigue en VT323 para los números de los pasos del carrito, el número de la tarjeta y el número
    de pedido. El fallback `'VT323', cursive` cubre el caso de que Google Fonts no cargue.
37. **Foto real en la sección Nosotros ("Nuestra Historia")**: se incorporó la imagen
    `assets/image/historia/historia.png` (598x798, PNG real, **vertical**), aportada por el
    usuario en una subcarpeta nueva `image/historia/`. En `index.html`, el `<div
    class="about__img">` (antes vacío, con degradado) pasó a contener un
    `<img class="about__foto">` con `width`/`height` y `decoding="async"`. En `style.css`,
    `.about__img` añadió `position: relative; overflow: hidden;` (conservando el degradado
    original como **respaldo** si la foto no carga) y se creó `.about__foto` con
    `position: absolute; inset: 0; width/height: 100%; object-fit: cover;
    object-position: center;` (rellena recortando, sin deformarse). Se añadió **zoom sutil
    contenido** al hover (`.about__img:hover .about__foto { transform: scale(1.06); }`,
    `transition: .6s ease`), recortado por el `overflow: hidden` (la imagen crece **dentro**
    del bloque, sin salirse). En `prefers-reduced-motion` se anulan su transición y su zoom.
    La foto se sirve **tal cual**, sin recomprimir (regla §5.5). Sin cambios de JavaScript.
38. **Fuente del título del hero cambiada a Bahiana**: en `index.html` se reemplazó `Bungee+Inline`
    por `Bahiana` en el **mismo `<link>`** de Google Fonts (sin `<link>` extra) y en `style.css`
    se actualizó `--font-hero` a `'Bahiana', 'VT323', cursive`. `.hero__title` mantiene
    `font-weight: 400` (Bahiana también es peso único, para evitar el falso-negrita) y su
    `font-size`/`letter-spacing` se dejaron **tal cual** (los revisará el usuario visualmente).
    Se actualizaron los comentarios de `.hero__title` (ya no hablan de Bungee Inline ni del
    `wrap:'clip'` de `splitText`).
39. **Eliminada la animación del título del hero**: se borró el archivo `title-anim.js` y se
    quitó su `<script type="module" src="assets/js/title-anim.js">` de `index.html`. El
    `h1.hero__title` queda **estático** (ya no sube letra por letra al cargar/volver a entrar).
    `anime.esm.min.js` **se queda** porque lo siguen usando `cards-anim.js` y `pago.js`. Se
    actualizó §7.2 (marcado como eliminado) y §8.6 (la nota del peso único pasa a Bahiana).
40. **Nuevo producto "Perfect hoodie negro" en el catálogo**: se añadieron 3 fotos nuevas
    (`HOODIE_NEGRO1.webp`, `HOODIE_NEGRO2_frontal.webp` y `HOODIE_NEGRO3.webp`) que eran **JPEG**
    con extensión `.webp`; se **renombraron a `.jpg` sin recomprimir** (mismos bytes, regla §5.5)
    como `perfect_hoodie_negro_frontal.jpg` (portada), `perfect_hoodie_negro_1.jpg` y
    `perfect_hoodie_negro_3.jpg`. En `catalogo.js` se añadió al array `PRODUCTOS` el objeto
    `{ id: 'perfect-hoodie-negro', nombre: 'Perfect hoodie negro', precio: 32990, tag: 'Nuevo' }`
    con esas 3 fotos (la frontal de portada). Es un **hoodie distinto** al "Hoodie Negro" ya
    existente (por eso va como card aparte, con su propio `id`). El catálogo pasa de **11 → 12
    prendas**. Sin tocar Destacados.
41. **Logos de redes sociales en el footer**: se añadió la carpeta `assets/image/redes_sociales/`
    con 3 PNG reales (512x512, RGBA): `instagram.png`, `whatsapp.png` y `facebook.png`. En
    `index.html`, los enlaces de texto "IG / TT / X" de `.footer__icons` se reemplazaron por
    `<img>` de esos logos (orden Instagram → WhatsApp → Facebook), con `alt=""` (el `aria-label`
    del enlace ya describe cada red) y `loading="lazy" decoding="async"`. En `style.css` se quitaron
    `font-size/font-weight/color` del `.footer__icons a` (ya no hay texto) y se añadió
    `.footer__icons img { width: 22px; height: 22px; object-fit: contain; }`; el círculo de 42 px
    y el hover con fondo blanco se mantienen. Las imágenes se sirven **tal cual** (PNG, sin
    recomprimir, regla §5.5).
42. **Enlace de WhatsApp en el footer**: el logo de WhatsApp de `.footer__icons` dejó de apuntar a
    `#` y ahora enlaza a `https://wa.me/56975608197` (número +56 9 75608197 en formato
    internacional), con `target="_blank" rel="noopener"` para abrir el chat en una pestaña nueva.
    Instagram y Facebook siguen en `#` a la espera de sus URLs.
43. **Botón "Pedir por WhatsApp" en el carrito**: en `index.html` se añadió el botón
    `#go-whatsapp` (clase `btn--whatsapp`, verde) dentro del pie `#cart-summary` del paso 1,
    debajo de "Ir a pagar". En `carrito.js` se añadió `WHATSAPP_NUMERO` + `armarMensajeWhatsApp()`
    (arma el mensaje con productos, cantidades y subtotal/IVA/total) y `pedirPorWhatsApp()` (abre
    `https://wa.me/56975608197?text=...` en pestaña nueva con `window.open`). En `style.css` se
    creó la variante `.btn--whatsapp` (fondo `#25D366`, hover `#1ebe5b`). Así el cliente puede
    elegir entre pagar con tarjeta (simulado) o mandar el pedido completo por WhatsApp.
    **(Descartado poco después: al usuario no le convenció; se revirtió todo en favor del botón
    flotante, ver §44.)**
44. **Botón flotante de WhatsApp**: se añadió un `<a class="whatsapp-float">` fijo (abajo a la
    derecha, `position: fixed`, 56 px, circular, con el logo `whatsapp.png`) que abre
    `https://wa.me/56975608197?text=Hola%20STREETS%20👋%20Quiero%20hacer%20una%20consulta` en una
    pestaña nueva (`target="_blank" rel="noopener"`). En `style.css` se añadió `.whatsapp-float`
    (z-index 90, por debajo del drawer 1200 y del header 1000) con hover `scale(1.08)` y su
    anulación en `prefers-reduced-motion`. Va antes del cierre de `</body>`, con `aria-label`
    "Escríbenos por WhatsApp" y `alt=""` en la imagen. (Sustituye al botón "Pedir por WhatsApp"
    del carrito, descartado en §43.)
45. **Catálogo de Accesorios**: se añadió la carpeta `assets/image/accesorios/` con 3 piezas
    (Billetera, Bolso y Cinturón). Los dos `bolso*.webp` eran **JPEG** y se renombraron a `.jpg`
    sin recomprimir; `Billetera*.jpg` se pasó a minúsculas (`billetera*.jpg`); `cinturon.png` es
    PNG real. En `index.html`, el botón "Explorar" del bloque Accesorios pasó de `<a href="#">` a
    `<button id="accesorios-toggle">` y se añadió un segundo panel `#accesorios-catalogo` (mismas
    clases `.catalogo`). En `catalogo.js` se añadió el array `ACCESORIOS` (Billetera $9.990,
    Bolso $19.990, Cinturón $12.990) y se generalizó el render + toggle en el helper
    `montarCatalogo()`, que ahora monta los dos catálogos (Catálogo y Accesorios). El botón
    "Agregar" y el carrusel funcionan igual que en el resto (delegación + `inicializarCarruseles`).
    Sin cambios de CSS (se reutilizan `.catalogo`/`.catalogo__grid`).
46. **Renombrado "Otoño / Invierno" → "Catálogo"**: se cambió el nombre visible del bloque grande
    del Lookbook (y sus referencias en comentarios y documentación) de "Otoño / Invierno" a
    **"Catálogo"**. En `index.html`: `<h3>Otoño / Invierno</h3>` → `<h3>Catálogo</h3>`, el `alt`
    de la foto y el comentario. En `catalogo.js` y `style.css` se actualizaron los comentarios.
    La carpeta `assets/image/otoño-invierno/` **se conserva** (ruta interna, no se renombra para
    no chocar con `catalogo_completo/`). Las entradas históricas de §11 que mencionan
    "Otoño / Invierno" (26–34) siguen igual porque describen ese momento; ahora se refieren al
    bloque "Catálogo".
47. **Sección "Nueva Colección" — marquesina infinita + modal de conjuntos**: se incorporó la
    carpeta `assets/image/carrusel/` (18 archivos, 6 conjuntos de 3 fotos = portada + 2 piezas).
    12 llegaron como `.webp` con contenido distinto (4 PNG y 8 JPEG) y se **renombraron a
    `.png`/`.jpg` sin recomprimir** (SHA-256 idéntico, §5.5). En `index.html` se añadió la
    sección `#nueva-coleccion` (entre Colección y Nosotros) con `.marquesina__viewport` →
    `#marquesina-track`, los enlaces "Nueva Colección" en nav y footer, y el modal estático
    (`#modal-overlay` + `#modal-conjunto`) al final del body. Se creó **`marquesina.js`** (§7.10):
    array `CONJUNTOS` (6 conjuntos con portada + 2 piezas), `ordenarConjuntos()` (los de
    "conjunto" primero), render de las 6 cards y **duplicado** del set para el bucle (copia con
    `aria-hidden` + `inert`). Se creó **`modal-conjunto.js`** (§7.11): abre el modal al pulsar la
    portada, muestra las 2 piezas con precio y botones "Agregar", con cierre (✕/overlay/Escape),
    foco atrapado y `body.no-scroll`. En `style.css` se añadieron los bloques `.marquesina*`
    (animación `translateX(-50%)`, pausa al hover/foco, fundido con `mask-image`) y `.modal*`
    (overlay + panel centrado, grilla 1→2 columnas), más sus reglas en
    `prefers-reduced-motion` (sin animación → scroll horizontal con snap y copia oculta). Los
    precios de los conjuntos/piezas son orientativos. Sin tocar `carrito.js` ni `carrusel.js`
    (funcionan por delegación y reutilización). Verificado por HTTP: 12 cards en el track y sin
    errores JS.
48. **Arreglos de la marquesina y el modal**: (a) el hover/zoom era **intermitente** porque las
    cards duplicadas llevaban `inert`, que bloquea los eventos de puntero (solo "funcionaba" la
    mitad del bucle). Se quitó `inert` y ahora las copias se marcan con `aria-hidden="true"` +
    `tabindex="-1"` en sus botones: siguen clicables y con hover, pero fuera del tab-order y de
    los lectores de pantalla. Además se añadió el **zoom sutil** (`scale(1.06)`) a
    `.marquesina__card .card__foto` (antes solo había elevación de `.card`), con su anulación en
    `prefers-reduced-motion`. (b) el modal tenía **barra de scroll** porque `.modal__inner` era
    `max-width: 720px`/`max-height: min(88dvh, 700px)` y las fotos usaban `aspect-ratio: 2/3` (muy
    altas). Se agrandó a `max-width: 900px`/`max-height: 92dvh`, se acotó la foto a
    `height: clamp(200px, 40dvh, 360px)` (más baja en móvil) y se ocultó la barra con
    `scrollbar-width: none` + `::-webkit-scrollbar { display: none }` (queda scroll por rueda/touch
    si una pantalla muy baja lo necesita). Verificado por HTTP: 12 cards, 6 copias sin `inert` y
    sin errores JS.
49. **Flechas en la marquesina, cierre del modal al hacer clic fuera y encuadre de "Conjunto Mujer
    Blanco"**: (a) se añadió `.marquesina__escena` con **dos flechas circulares** (chevrons SVG) a
    los extremos; la marquesina pasó de la animación CSS (`@keyframes marquesina`) a un **scroll
    horizontal controlado por JS** (`requestAnimationFrame` sobre `viewport.scrollLeft`, 3 sets =
    18 cards, auto-avance ~38 px/s, pausa al hover/táctil) y las flechas saltan **una card**
    con easing (~450 ms) envolviendo el bucle con `normalizar()`. (b) el modal ahora **cierra al
    hacer clic fuera del panel**: `.modal` pasó a `pointer-events: none` y `.modal__inner` a
    `auto` (más el respaldo `e.target === modal` en `modal-conjunto.js`), manteniendo ✕ y Escape.
    (c) la portada de "Conjunto Mujer Blanco" (539×1033) se alinea arriba con
    `object-position: 50% 0%` mediante el nuevo campo `posicion` de `CONJUNTOS`, para que se vea la
    cara; las demás portadas siguen centradas. Sin tocar ni recomprimir imágenes. Verificado por
    HTTP: 18 cards, 12 copias, 2 flechas, `object-position` correcto, el clic en el overlay cierra
    el modal y la flecha avanza `scrollLeft` una card; sin errores JS.
50. **Corrección: la marquesina se detenía sin el cursor encima.** La pausa por foco
    (`focusin`/`focusout` con `:focus-visible`) era el problema: al hacer clic en una flecha, esta
    conserva el foco y, en Firefox, `:focus-visible` coincide también con el clic de mouse, así
    que `pausado` quedaba en `true` aunque el cursor ya no estuviera sobre el carrusel. Se eliminó
    la pausa por foco y ahora la pausa solo depende del mouse (`pointerenter`/`pointerleave`,
    puntero de mouse) y del táctil (`touchstart`/`touchend`), combinados en `aplicarPausa()`
    (`mouseEncima || toquePausa`). El foco en una card no necesita pausa porque abrir el
    modal/drawer ya pone `body.no-scroll`. Verificado por HTTP: tras clic en la flecha y
    `pointerleave`, el `scrollLeft` vuelve a avanzar solo (sin errores JS).
51. **La marquesina se veía estática (auto-avance congelado) aunque flechas y modal funcionaban.**
    Tres causas posibles y su arreglo definitivo: (a) **`prefers-reduced-motion`** desactivaba el
    auto-avance (`!reduced.matches` en el bucle) y además el bloque CSS ponía
    `scroll-snap-type: x mandatory`, que devuelve el `scrollLeft` al anclaje cada frame y congela
    el movimiento; la flecha, en cambio, saltaba bien (por eso parecía "solo el movimiento" roto).
    Se decidió que **la marquesina avance siempre** (la preferencia solo quita el easing de las
    flechas) y se **quitó el `scroll-snap`** del bloque `prefers-reduced-motion`. (b) **redondeo de
    `scrollLeft`**: en Chrome `scrollLeft` se redondea a entero, así que `scrollLeft += 0.6` podía no
    aplicarse (o acelerar a 60 px/s). Se pasó a un **acumulador float propio** (`pos`) que se asigna a
    `scrollLeft` cada frame (velocidad exacta 38 px/s) y se re-sincroniza cuando el usuario desliza a
    mano. (c) **pausa pegada por flags**: `pointerenter`/`pointerleave` y `touchstart` sin
    `touchend`/`touchcancel` podían dejar `pausado` en `true` para siempre. La pausa ahora se evalúa
    **en vivo** con `enPausa()` = `(puntero fino y escena.matches(':hover')) || toquePausa ||
    body.no-scroll` (sin flags de hover), y se manejan `touchcancel`/`pointercancel`. Verificado por
    HTTP en Chrome (normal y con `--force-prefers-reduced-motion`) y Firefox: ~38 px/s en los tres,
    flecha salta una card, sin errores JS. Añadida la gotcha §8.16.
52. **Modal de detalle para Destacados, Catálogo y Accesorios.** Se generalizó `modal-conjunto.js`
    (mismo archivo, ahora "modal de producto/conjunto") para que el clic en la **foto o el título**
    de una card abra la ventana de detalle:
    - `catalogo.js`: **exporta `PRODUCTOS` y `ACCESORIOS`**; `crearCard()` añade `data-id` al
      `<article>` y renderiza el título como `<button class="card__abrir">`.
    - `index.html` (5 cards de Destacados): `data-id` en cada `<article>` y título envuelto en el
      mismo botón; el `<p class="modal__eyebrow">` ahora tiene `id="modal-eyebrow"`.
    - `modal-conjunto.js`: `abrir()` genérico con dos modos. **Producto** → eyebrow "Producto",
      galería con **todas sus fotos** (`.modal__grid--galeria`, y `.modal__grid--unica` si es una
      sola) y botón "Agregar al carrito". **Conjunto** → 2 piezas con "Agregar" + "Agregar el
      conjunto completo". La apertura desde Destacados usa **fase de captura** y solo abre si la
      card es la activa (`data-pos="0"`), para no chocar con el "clic en card lateral = centrar".
    - `destacados.js`: el guard de clic ahora exceptúa `.card__abrir` (`button:not(.card__abrir)`)
      para que el título de una card lateral también la centre.
    - `style.css`: `.card__abrir` (reset del botón-título), `.card__img { cursor: pointer }` y los
      estilos `.modal__foto` / `.modal__grid--galeria` / `.modal__grid--unica`.
    Verificado por HTTP (Chrome headless): card lateral solo centra; foto y título de la activa
    abren el modal con galería; el catálogo abre con todas las fotos (3 para el Hoodie Negro); el
    cinturón (1 foto) usa la galería `--unica`; el conjunto de la marquesina sigue con 2 piezas y
    "Agregar el conjunto completo"; Escape/✕ cierran; sin errores JS.
53. **Reversión del modal de detalle para Destacados, Catálogo y Accesorios.** Al usuario no le
    gustó la ventana que emergía al pulsar la foto o el título de esas cards, así que se deshizo la
    generalización del punto 52 y el modal quedó **solo para los conjuntos** de la marquesina:
    - `modal-conjunto.js`: se quitó el `import` de `PRODUCTOS`/`ACCESORIOS`, el `Map` `porId`,
      `abrirProducto()`, `productoDeCard()` y los listeners de `#destacados-track`, `#catalogo` y
      `#accesorios-catalogo`; `abrir()` solo maneja `piezas` (conjunto) y la cabecera del archivo
      ahora describe únicamente el modal de conjunto.
    - `catalogo.js`: `PRODUCTOS` y `ACCESORIOS` volvieron a ser `const` locales (sin `export`) y
      `crearCard()` renderiza el título como texto plano y el `<article>` sin `data-id`.
    - `index.html` (5 cards de Destacados): título plano y `<article class="card">` sin `data-id`.
    - `destacados.js`: el guard de clic volvió a `button, a, input` (sin la excepción `.card__abrir`).
    - `style.css`: se quitó `cursor: pointer` de `.card__img`, el bloque `.card__abrir` y los
      estilos de galería del modal (`.modal__grid--galeria`, `--unica`, `.modal__foto`).
    El carrito, los carruseles de fotos, la marquesina y su modal quedaron intactos.
54. **Separación del sitio en 5 páginas HTML.** La página larga única pasó a ser un sitio
    multi-página dentro de `src/`, **sin cambios visuales** (mismos estilos, fotos, animaciones
    y markup de cada sección, copiado tal cual):
    - Nuevas páginas: `index.html` (Inicio, hero), `destacados.html`, `coleccion.html`,
      `nueva-coleccion.html` y `nosotros.html`. Cada una repite header, footer, drawer del
      carrito (con overlay, pasos y formulario de pago) y el botón flotante de WhatsApp (§8-17).
    - El **modal de conjunto** (`#modal-overlay` + `#modal-conjunto`) quedó **solo** en
      `nueva-coleccion.html`.
    - Navegación: nav y footer enlazan a archivos (`index.html`, `destacados.html`, …); el logo
      y los botones del hero también (`Explorar el Drop` → `destacados.html`, `Lookbook` →
      `coleccion.html`). El enlace activo se marca **estático** con `class="nav__link activo"` +
      `aria-current="page"` en cada página.
    - `main.js`: se eliminó el resaltado de la sección activa por scroll (quedaba sin efecto con
      los enlaces a archivo).
    - `carrito.js`: el botón "Ver destacados" del carrito vacío navega a `destacados.html` cuando
      no hay `#destacados` en la página actual.
    - Scripts por página (ver §3): base (`main.js`, `scroll.js`, `carrito.js`, `pago.js`) en las
      5; `destacados.html` añade `cards-anim.js`, `carrusel.js` y `destacados.js`; `coleccion.html`
      añade `catalogo.js`; `nueva-coleccion.html` añade `marquesina.js` y `modal-conjunto.js`.
    - `style.css` **no se tocó** (cero cambios visuales).
55. **Vuelta a una sola página (opción B2, reversible).** Al usuario no le convenció el sitio
    multi-página y quería "una sola ventana, una debajo de la otra, con scroll"; como la rúbrica
    igual exige "varios archivos .html", se aplicó la opción **B2** (duplicado simple):
    - `index.html` volvió a ser la **página única completa** con todas las secciones inline
      (Inicio → Destacados → Colección → Nueva Colección → Nosotros), nav por **anclas** y enlace
      activo por scroll (restaurado en `main.js`).
    - `carrito.js`: el botón "Ver destacados" volvió a desplazar a `#destacados` (ancla), no a
      navegar a `destacados.html`.
    - Se **conservan** `destacados.html`, `coleccion.html`, `nueva-coleccion.html` y
      `nosotros.html` como **páginas sueltas de respaldo** (cada una con una sola sección + su
      header/footer/drawer), para cumplir la rúbrica. Borrarlas no afecta al sitio principal.
    - `style.css` sigue **sin tocarse** (cero cambios visuales).
56. **Tallas en las prendas (selector de píldoras).** Se añadió el módulo **`tallas.js`** y el
    selector de talla a todas las prendas:
    - Listas **unisex**: parte de arriba `XS, S, M, L, XL` (`TALLAS_SUPERIOR`) y parte de abajo
      (pantalones/jeans) cintura `28, 30, 32, 34, 36, 38` (`TALLAS_INFERIOR`).
    - `catalogo.js`: campo `talla: 'superior'|'inferior'` en los productos (el "Conjunto Mezclilla
      Azul" no lleva, es un set); `crearCard()` pinta el contenedor `.tallas[data-tallas]` y
      `montarCatalogo()` llama a `inicializarTallas(grid)`.
    - `marquesina.js`: campo `talla` en las 12 piezas de `CONJUNTOS` (6 superiores + 6 inferiores).
    - `modal-conjunto.js`: cada pieza con `talla` muestra su selector; `abrir()` llama a
      `inicializarTallas(piezasWrap)`. El botón "Agregar el conjunto completo" sigue sin talla.
    - `index.html` y `destacados.html` (respaldo): las 5 cards estáticas de Destacados llevan
      `<div class="tallas" data-tallas data-talla-tipo="superior">` y cargan `tallas.js`.
    - `carrito.js`: clave de línea `id::talla` (`claveItem`), muestra `Talla: M` / `Talla: 32`,
      cantidades/eliminar por `data-clave`, y lee `data-talla` del botón; feedback que respeta
      `data-etiqueta` ("Agregar" / "Elegir talla").
    - `style.css`: bloques `.tallas` / `.tallas__opcion` (píldoras, activa en blanco), `.btn:disabled`
      y `.cart-item__talla`; anulación en `prefers-reduced-motion`.
    - Comportamiento: el botón "Agregar" arranca **deshabilitado** ("Elegir talla") y se habilita al
      elegir una píldora; la talla no se reinicia al agregar. Selección única y navegable con teclado.
    Verificado por HTTP (perfil limpio de Firefox): 16 selectores/81 píldoras en `index.html`
    (5 estáticas + 11 de catálogo), 11/56 en `coleccion.html` y 5/25 en `destacados.html`; la
    interacción "elegir XS → Agregar" deja el carrito con "Talla: XS" y badge 1, sin errores JS.
57. **Navegación entre páginas y corrección de enlaces/precio (pre-RA2).** Para que la rúbrica
    "5 páginas conectadas por un menú funcional" quede cubierta desde **cualquier** página, se
    arreglaron estos detalles **sin tocar el diseño ni el menú superior**:
    - `index.html`: el **footer** ("Enlaces") pasó de anclas a los 4 archivos
      (`index.html`, `destacados.html`, `coleccion.html`, `nueva-coleccion.html`, `nosotros.html`),
      así la página única ya enlaza a las 4 de respaldo (antes era una "isla": solo tenía anclas).
      El menú superior **se mantiene con anclas** (experiencia de scroll continuo).
    - Logos: `index.html` → logo del header `#inicio` y logo del footer `index.html`.
    - Botón "Conócenos más": en `index.html` → `#nosotros`; en `nosotros.html` → `index.html#nosotros`.
    - **Precio Polera Oversize BLACK** (`id: black`): se cuadró a **$29.990** en los 3 sitios donde
      estaba desincronizado (mostraba `$29.990` pero cobraba `$19.990`): `index.html`,
      `destacados.html` y `catalogo.js` (`precio: 29990`).
    - Instagram y Facebook **siguen con `href="#"`** (decisión del usuario, sin cuentas reales aún).
    Verificado por HTTP: sin errores JS; el carrito cobra `$29.990` al agregar la Polera Oversize BLACK.
58. **Tailwind CSS v4.3.4 (build estático) + migración del layout.** Para cubrir el criterio de
    "Tecnologías: HTML + Tailwind CSS" (25 % de la rúbrica), se añadió Tailwind **solo para el
    layout**, dejando colores/tipografías/componentes/animaciones en `style.css`:
    - **Nuevos:** `package.json` (scripts `css:build`/`css:watch`, devDeps `tailwindcss@4.3.4` +
      `@tailwindcss/cli@4.3.4`), `.gitignore` (`node_modules/`, `.directory`, `.DS_Store`),
      `src/assets/css/tailwind-entrada.css` (config CSS-first: `@theme` + `@source`) y
      `src/assets/css/tailwind.css` (generado, minificado, commiteado).
    - **Config v4:** `@layer theme, base, components, utilities;` + import de `theme.css` y
      `utilities.css` (preflight **desactivado**); `@source "../../*.html"` y
      `"../../assets/js/**/*.js"` para que Tailwind escanee también las clases de las cards que
      generan `catalogo.js`/`marquesina.js`.
    - **Carga:** `<link rel="stylesheet" href="assets/css/tailwind.css">` **antes** de `style.css`
      en las 5 páginas.
    - **Migrado a utilidades (layout):** `.header__inner` (`flex items-center justify-between`),
      `.header__actions` (`flex items-center gap-[18px]`), `.nav__list`
      (`flex flex-col gap-[26px] lg:flex-row lg:gap-[34px]`), `.hero`
      (`relative flex min-h-screen items-center overflow-hidden`), `.hero__content` (`text-center`),
      `.hero__btns` (`flex flex-wrap justify-center gap-[14px]`), `.section` (`py-[90px]`),
      `.section__head` (`text-center mb-[50px]`, en Destacados `mb-7`), `.lookbook`
      (`grid grid-cols-1 gap-[18px] md:grid-cols-[3fr_2fr]`), `.catalogo__grid`
      (`grid grid-cols-2 gap-[18px] md:grid-cols-3 lg:grid-cols-4`), `.footer__inner`
      (`grid grid-cols-1 gap-9 pb-10 md:grid-cols-[2fr_1fr_1fr]`), `.footer__links ul`
      (`flex flex-col gap-[10px]`), `.footer__icons` (`flex gap-3`), `.modal__grid`
      (`mt-[18px] grid grid-cols-1 gap-4 sm:grid-cols-2`) y `.about__inner`
      (`grid grid-cols-1 gap-10 md:grid-cols-2`, conservando `align-items: center` en CSS).
    - **`style.css`:** se **eliminaron** las reglas de layout migradas (quedan sus comentarios
      explicativos) y el reset `* { margin:0; padding:0; box-sizing:border-box }` se envolvió en
      `@layer base` para que las utilidades de espaciado de Tailwind (que viven en la capa
      `utilities`) puedan pisarlo. **Gotcha importante:** el CSS sin capa gana siempre a las capas;
      sin ese `@layer base`, `py-[90px]`/`mb-*`/`pb-10` NO se aplicaban (el `* { padding:0 }` las
      anulaba) y las secciones perdían su espaciado vertical.
    Verificado por HTTP (Firefox headless, medición de estilos computados): a 375 px y 1366 px los
    valores de flex/grid/gap/padding/margin coinciden con los que daba el CSS original (p. ej.
    `.section` `padding-block: 90px`, `.footer__inner` `grid-template-columns: 2fr 1fr 1fr`,
    `.catalogo__grid` 2 columnas en móvil / 4 en desktop); sin errores JS en las 5 páginas.
59. **Estructura aplanada para GitHub Pages (assets en la raíz + rutas relativas).** Al publicar en
    Pages solo se veía el HTML "en blanco" (sin estilos ni imágenes) por dos causas: (a) los 5
    HTML enlazaban el CSS con ruta **absoluta** (`/src/assets/css/...`), que en Pages apunta a la
    raíz del dominio y no al subdirectorio `/streets/`; y (b) los HTML/JS referenciaban
    `assets/...` mientras los archivos seguían dentro de `src/assets/`. Cambios:
    - Se movieron los HTML a la raíz (hecho por el usuario) y se completó el movimiento con
      `git mv src/assets assets`; se eliminó la carpeta `src/` vacía. Ahora `index.html`, los 4
      HTML de respaldo, `assets/`, `package.json` y `AGENTS.md` viven en la raíz.
    - Los 5 HTML: `<link href="/src/assets/css/...">` → `href="assets/css/..."` (rutas
      **relativas**, válidas en local y en el subdirectorio de Pages). Las referencias a
      `assets/image/...`, `assets/js/...` y los arrays de `catalogo.js`/`marquesina.js` ya
      estaban bien escritas y **no** se tocaron.
    - `assets/css/tailwind-entrada.css`: `@source "../../assets/js/**/*.js"` →
      `@source "../js/**/*.js"`; `@source "../../*.html"` ahora resuelve a los HTML de la raíz.
    - `package.json`: scripts `css:build` / `css:watch` a `./assets/css/...`; `tailwind.css`
      regenerado con `npm run css:build` (mismas utilidades de layout).
    - Se borró `assets/image/accesorios/bolso3.webp` (huérfano, no referenciado y con extensión
      `.webp` probablemente incorrecta, §8-13).
    - Verificado por HTTP desde la raíz: **214 referencias locales** (HTML + fotos de los arrays
      de JS) responden **200**, el log del servidor no registra ningún **404**, y el render en
      Firefox headless sale con el tema oscuro aplicado (no una página blanca).
    - **Deploy:** GitHub Pages desde la rama `main`, carpeta `/` (root) →
      `https://mareks2004.github.io/streets/`. No hay build en Pages (Tailwind se sube compilado).
60. **Arreglo responsive (desborde horizontal en móvil).**
    El usuario abrió el sitio en el celular y "no cargó bien": no era (solo) la caché, había un
    **bug real de CSS por debajo de 768 px**. Medido con Firefox headless a 320/360/390/414/768/
    1024/1366 px: la página desbordaba **+313 / +273 / +243 / +219 px** por debajo de 768 y **0**
    a partir de 768. Causa: el bloque **Catálogo** del Lookbook (`.lookbook__item--foto`) tenía
    `aspect-ratio: 1024/443` + la `height: 260px` del móvil y **ningún `width`**, así que su ancho
    se calculaba solo (**≈601 px**) dentro de una columna de ~338 px. Arreglo (solo
    `assets/css/style.css`, 2 declaraciones + comentarios):
    - `.lookbook__item { min-width: 0 }` — permite que la celda del grid encoja.
    - `.lookbook__item--foto { width: 100% }` — en móvil llena la columna (manda la altura de
      260 px) y el `aspect-ratio` solo actúa desde 768 px, donde la altura es automática.
    Verificado después del arreglo: `scrollWidth == clientWidth` a **320/360/375/390/414/430 px**
    (0 px de desborde) en **las 5 páginas**; el Lookbook mide 268/308/338 × 260 en móvil y
    395×171 / 548×237 / 661×286 en 768/1024/1366 (proporción 2,31 intacta); Accesorios
    263/366/441 × 171/237/286. No se recomprimió ninguna imagen (la foto del hero sigue pesando
    7,7 MB: en datos móviles tarda, pero ya no rompe el layout). No hizo falta recompilar Tailwind
    (no se tocaron clases utilitarias).
    - **Segunda publicación (descartada):** se evaluó subir el mismo contenido a un segundo repo
      (`github.com/Mareks2004/streets2` → `https://mareks2004.github.io/streets2/`), y se dejó el
      remoto `streets2` preparado, pero **el usuario prefirió dejar una sola copia publicada**;
      se eliminó el remoto. Queda solo `origin` → `streets` (§2). (En esta máquina no hay `gh`,
      así que crear un repo nuevo siempre requiere hacerlo desde la web de GitHub.)
    - Añadida la gotcha **§8-18** y actualizados §1 (el proyecto **sí** es repo git) y §2
      (deploy de la copia publicada).

61. **Tallas dobles en conjuntos (catálogo y modal).**
    El usuario pidió que el "Conjunto Mezclilla Azul" del catálogo pregunte las tallas y que el
    botón "Agregar el conjunto completo" de la marquesina también las pida. Cambios:
    - `tallas.js` reescrito: `actualizarTallas(boton)` es **exportada** y resuelve uno o **varios**
      selectores. Los botones de card/pieza usan su bloque (`.card__body` / `.modal__pieza-info`);
      `#modal-agregar` lleva **`data-tallas-todas`** y depende de los `[data-tallas]` de
      `#modal-piezas`. Textos configurables (`data-etiqueta-pendiente` / `data-etiqueta-listo`) y
      `data-talla` **combinada** (`"M · 32"`), que `carrito.js` ya sabía usar como clave
      (`id::talla`). Se mantiene `data-etiqueta` para el feedback "Agregado ✓".
    - `catalogo.js`: `conjunto-mezclilla` pasa a `tallas: ['superior','inferior']` +
      `etiquetasTalla: ['Chaqueta','Pantalón']`; nuevo helper `selectoresTallasHTML(p)` (0, 1 o N
      selectores) y el botón "Agregar" usa `data-etiqueta-pendiente="Elegir tallas"` cuando hay
      más de una.
    - `modal-conjunto.js`: importa `actualizarTallas`; en `abrir()` fija los `data-*` y la etiqueta
      **antes** de `inicializarTallas`/`actualizarTallas`, borra `data-talla` y deja el botón
      bloqueado hasta que las 2 piezas tengan talla.
    - `index.html` y `nueva-coleccion.html`: `#modal-agregar` con `data-tallas-todas`,
      `data-etiqueta-pendiente="Elegir tallas"`, `data-etiqueta-listo="Agregar el conjunto
      completo"`, `disabled` y texto "Elegir tallas".
    - `style.css`: `.tallas + .tallas` (margen compacto + etiqueta más chica) para la card con dos
      selectores.
    - **Bug encontrado al verificar:** `conjunto-mezclilla` y `pantalon-mezclilla` estaban
      repetidos en `catalogo.js` y `marquesina.js` siendo productos distintos (precios distintos):
      con la misma talla se fusionaban en una línea del carrito. Se renombraron los del catálogo a
      `conjunto-mezclilla-azul` / `pantalon-mezclilla-azul` (§8-19).
    Verificado por HTTP (Firefox headless + beacons): la card de mezclilla tiene 2 selectores
    (5 + 6 píldoras, etiquetas "Chaqueta"/"Pantalón"), "Agregar" deshabilitado ("Elegir tallas")
    hasta elegir ambas, luego `data-talla="M · 32"`; al agregar dos veces la misma talla sube la
    cantidad (1 línea); el carrito muestra "Talla: M · 32". Los 6 conjuntos del modal abren con
    `#modal-agregar` deshabilitado y se habilita al elegir las 2 tallas (`"M · 32"`), se resetea al
    reabrir, y al agregar abre el drawer; el conjunto del catálogo y el de la marquesina con la
    misma talla quedan en **líneas separadas**. Sin desborde horizontal (`scrollWidth ==
    clientWidth` a 320/375/414 px en index, destacados, coleccion, nueva-coleccion y nosotros).
    Queda **por confirmar con el usuario** que el conjunto sea chaqueta + pantalón (las etiquetas
    de los selectores) y revisar el aspecto de la card con dos selectores.

62. **Hero: foto optimizada, `<picture>` responsive, preload y LQIP (arreglo de la carga lenta).**
    El usuario reportó que la foto del hero (`STREETS.jpg`) "no cargaba instantánea" al entrar por
    GitHub Pages, Live Server o el celular. **Causa real:** el archivo pesa **7,77 MB**
    (4683×3122, JPEG calidad 100) y se servía como `background-image` de CSS, así que el navegador
    lo descubría **después** de descargar y parsear `tailwind.css` + `style.css`, con prioridad
    baja, y en móvil se bajaba los 4683 px completos para una pantalla de ~390 px (además de
    decodificar 14,6 megapíxeles). Medido: 1,6 s en fibra, ~8 s en datos móviles a 8 Mbps.
    **Solución (sin tocar el original, excepción a §5.5):**
    - **Derivados nuevos** en `assets/image/hero/`: `streets-{960,1280,1920,2560}.avif`
      (~40 / 70 / 148 / 251 KB) + `streets-1280.jpg` de respaldo (~132 KB). Generados con
      `magick STREETS.jpg -resize Nx -strip -colorspace sRGB PNG24:tmp.png` +
      `avifenc -s 4 -q 62 tmp.png streets-N.avif`. ⚠️ **El encoder AVIF de ImageMagick 7 produce
      archivos corruptos en gris**: hay que usar `avifenc` (paquete `libavif`) aparte.
      La foto es **en blanco y negro** (R=G=B en todo el original), por eso los derivados también.
    - `index.html`: `<link rel="preload" as="image" type="image/avif" fetchpriority="high"
      imagesrcset=… imagesizes="100vw">` en el `<head>` (antes de los CSS) y, dentro de
      `.hero__bg`, un `<picture>` con `<source type="image/avif" sizes="100vw" srcset=…>` +
      `<img class="hero__foto" src="…1280.jpg" fetchpriority="high" decoding="async">`.
      El `srcset`/`sizes` del preload **coincide exacto** con el `<source>` para no descargar dos veces.
    - `style.css`: `.hero__bg` perdió la `url()` de la foto y el velo; ahora lleva luces urbanas →
      **LQIP** (JPEG 64 px en base64, ~820 bytes) → degradado de respaldo. Nuevos `.hero__foto`
      (absoluta, `object-fit: cover`, `z-index: 0`), `.hero__bg::after` (velo oscuro **encima** de
      la foto, `z-index: 1`, `pointer-events: none`) y `@keyframes hero-aparece` (fundido de 300 ms
      con `.is-cargada`; opacidad base 1, así que si el JS falla la foto se ve igual). Anulado en
      `prefers-reduced-motion`.
    - `main.js`: bloque que añade `.is-cargada` al `.hero__foto` en `load` (o al instante si ya
      venía de caché con `complete`).
    **Verificado por HTTP** (Firefox headless, midiendo las peticiones del servidor y con beacons):
    a 390 px pide **solo** `streets-960.avif`, a 1366 px `streets-1920.avif` y a 2560 px
    `streets-2560.avif` (una sola petición por carga, sin doble descarga); el `<img>` llena el hero
    (`363×812` y `1354×768`) con `object-fit: cover`; el LQIP está presente; el velo es
    `linear-gradient(rgba(10,10,10,.65), rgba(10,10,10,.75))` con `z-index: 1` y
    `pointer-events: none`; el fundido termina en opacidad 1; sin desborde horizontal
    (`scrollWidth == clientWidth`). **Pendiente:** confirmar visualmente la nitidez en el celular
    del usuario y, tras el push, que GitHub Pages sirva los `.avif` con
    `content-type: image/avif` (`curl -I`); si no, el `<source>` cae solo al JPEG.

63. **Swipe táctil en Destacados + arreglo del desborde lateral del carrusel apilado.**
    El usuario pidió poder pasar de producto en el celular deslizando el dedo, porque en el
    carrusel apilado no hay scroll horizontal nativo y solo quedaban los puntos (pequeños).
    - `assets/js/destacados.js`: se añadió el bloque de **swipe** (§7.7). Pointer Events sobre
      `.destacados__track` limitados a `pointerType` `touch`/`pen` (el mouse no cambia nada).
      Decisión a 10 px (`|dx| > |dy| * 1.2` = horizontal; si no, se cancela y scrollea la página),
      umbral de **40 px** o **flick** (≥18 px en <260 ms), resistencia `dx * .35` en la
      primera/última card, feedback moviendo el track con `translateX` y snap-back de `.25s`
      (instantáneo con `prefers-reduced-motion`) protegido por un contador `tokenSoltar`.
      Además, un `click` en **fase de captura** se anula si ocurre <350 ms después de un swipe y
      el objetivo está dentro del track, para que el gesto no pulse "Agregar", una talla o las
      flechas de foto sin querer. *(El feedback moviendo el track completo se sustituyó poco
      después por mover solo la card activa: ver §64.)*
    - `assets/css/style.css`: `touch-action: pan-y pinch-zoom` en
      `.destacados__carrusel[data-listo="si"] .destacados__escena` (solo en el modo apilado; sin
      JS sigue el scroll nativo). Los puntos conservan su tamaño visible de 8 px pero ganan un
      `::before { inset: -14px -7px }` (~36 px de zona táctil), y en móvil
      `.destacados__puntos { gap: 14px }` para que las zonas vecinas no se solapen.
    - **Bug preexistente encontrado al medir:** la página se dejaba arrastrar **~37 px** a los
      lados en el celular (`scrollWidth` 415 vs `clientWidth` 378 a 390 px). Causa: las cards
      exteriores de Destacados (`data-pos="±2"`, `translateX(±56%)`) sobresalen del viewport a
      propósito y `body { overflow-x: hidden }` **no las recortaba en Firefox**. Se añadió
      **`overflow-x: clip` a `html`**, que recorta sin crear contenedor de scroll (el vertical y
      Lenis siguen igual); el `hidden` del `body` queda de respaldo (§8-20).
    **Verificado por HTTP** (Firefox headless + PointerEvents sintéticos, `index.html` y
    `destacados.html`, 390 px): swipe izquierda 2→3 y derecha 3→2; arrastre corto y gesto vertical
    no cambian; en la primera card el swipe a la derecha se queda en 0; el mouse no cambia de card;
    el track queda sin `transform`/`transition` inline; el clic inmediato tras un swipe no marca la
    talla (`aria-checked=false`) y a los 500 ms sí (`true`); `touch-action` computado
    `pan-y pinch-zoom`; `scrollWidth == clientWidth == 378` y `scrollX == 0`; `scrollY` intacto;
    con `prefers-reduced-motion` el swipe funciona y el retorno es instantáneo; sin errores JS en
    las 5 páginas. **Pendiente:** que el usuario confirme la sensación real del dedo en su celular.

64. **Corrección del swipe: se mueve solo la card activa (no el track).**
    Al probarlo en el celular, el usuario notó un efecto raro: mientras deslizaba el dedo, **todas
    las cards del abanico se movían en la misma dirección** que el gesto. Causa: el feedback
    arrastraba el `.destacados__track` completo; al soltar, el snap-back del track (`.25s`) y la
    recolocación del abanico (transición de `.5s`) ocurrían a la vez y se peleaban, y las cards
    laterales parecían "seguir" al dedo mientras la arrastrada frenaba. Se reescribió el bloque de
    swipe en `assets/js/destacados.js` (§7.7):
    - En `pointerdown` se guarda la **card activa** (`cards[indiceActual]`) y se le pone
      `transition: none`. En `pointermove` se aplica `translateX` **solo a esa card**, con el
      desplazamiento limitado a `TOPE = .32` de su `offsetWidth` (un puesto) para que nunca se pase
      de su destino; el track **nunca** recibe estilos inline, así que el resto del abanico queda
      quieto durante el gesto.
    - **Con cambio de card:** se borran `transform`/`transition` inline y se llama a `irA(destino)`,
      de modo que la transición CSS de 500 ms lleva la card a su nuevo puesto a la vez que recoloca
      el abanico (igual que con las flechas). Sin rebote intermedio.
    - **Sin cambio:** `volverCard(card, true)` hace un snap-back corto de `.25s ease-out`
      (instantáneo con `prefers-reduced-motion`) protegido por el contador `tokenVolver`.
      `soltarTrack()`/`tokenSoltar` desaparecieron.
    - **Supresión del clic más fina:** ahora `ultimoSwipe` solo se marca si el arrastre superó los
      **18 px** (`UMBRAL_FLICK`), así un toque con algo de temblor no deja el botón "muerto"; el
      clic se anula igual dentro de los 350 ms y solo si el objetivo está dentro del track.
    **Verificado por HTTP** (Firefox headless + PointerEvents sintéticos, `index.html`, 390 px):
    durante el arrastre la card activa tiene `translateX(-30px)`/`translateX(-70px)` inline, el
    track queda sin `transform` y los `transform` computados de las demás cards **no cambian**
    (`fanQuieta=true`); al soltar con 70 px cambia de card (2→3), la card queda sin estilos inline
    y el abanico se recoloca (`data-pos` -3,-2,-1,0,1); un arrastre corto y lento (22 px) vuelve
    con `.25s` sin cambiar de card y luego limpia el inline; el gesto vertical se cancela; el mouse
    se ignora; en la primera card un arrastre de +100 px se resiste a ~27 px y no cambia; el clic
    inmediato tras un swipe no marca la talla (`aria-checked=false`) y a los 500 ms sí (`true`); un
    toque con 6 px de temblor sí marca la talla; `scrollWidth == clientWidth` (308/363/418 a
    320/375/430 px) y `scrollX == 0` en las 5 páginas; con `prefers-reduced-motion` el swipe
    funciona y el retorno es instantáneo; sin errores JS. **Pendiente:** confirmar la sensación real
    del dedo en el celular del usuario.



65. **Migración a Astro 7 (rama `astro`, sin cambios visuales ni funcionales).**
    El profesor pidió mejorar la página; antes se migró el proyecto estático a Astro para
    dejar una estructura ordenada por carpetas. Trabajo en la rama **`astro`** (creada desde
    `main`, que queda intacta). El deploy se decidirá después: **no se creó workflow ni se
    cambió el sitio publicado**, que sigue siendo el de `main`.
    - **Stack:** Astro `7.4.13` (estático, `output: 'static'`), Tailwind `4.3.5` vía
      `@tailwindcss/vite` (se retiró `@tailwindcss/cli`). Se eliminaron `css:build`/`css:watch`.
      Node `>=22.23.4` (hay `v26.13.0`). **Sin frameworks UI**: los 11 módulos JS vanilla siguen
      igual, incluidos anime.js y Lenis vendidos localmente.
    - **Estructura nueva:** `src/pages/*.astro` (5 rutas), `src/layouts/BaseLayout.astro`,
      `src/components/` (Header, Footer, CartDrawer, WhatsAppFloat, ConjuntoModal,
      ProductoCard y `secciones/` con Hero, Destacados, Coleccion, NuevaColeccion, Nosotros),
      `src/data/` (arrays `DESTACADOS`, `PRODUCTOS`, `ACCESORIOS`, `CONJUNTOS`),
      `src/scripts/` (JS + `vendor/`), `src/styles/global.css`, `src/utils/rutas.js`,
      `public/assets/image/` (74 fotos, **sin recomprimir**) y `public/_astro` generado.
    - Se borraron los 5 HTML de la raíz y `assets/css/tailwind{,-entrada}.css`; el CSS propio
      y Tailwind viven ahora en un único `global.css` con `@layer` + `@import` + `@source`.
    - **Rutas centralizadas:** `ruta()`, `rutaImagen()`, `srcsetHero` en `src/utils/rutas.js`
      usan `import.meta.env.BASE_URL`. Ojo: en build Astro devuelve `/streets` **sin** barra
      final, así que el helper la añade (sin eso salía `/streetsassets/...`).
    - `astro.config.mjs`: `site`, `base: '/streets'`, `build.format: 'file'` → genera
      `index.html`, `destacados.html`, `coleccion.html`, `nueva-coleccion.html` y
      `nosotros.html` (rúbrica de "varios .html"). Nav de `index` por anclas; la de las otras
      4 rutas apunta a los archivos. El preload del hero solo se emite en `index`.
    - **Verificado:** `npm run build` compila las 5 rutas; las 5 responden 200 con la base
      `/streets/`; sin errores JS; 5 cards/carruseles, 12 prendas, 3 accesorios, 18 cards de
      marquesina, modal con 2 piezas y tallas combinadas, carrito con talla, y AVIF correcto
      (960 a 390 px, 1920 a 1366 px); `scrollWidth == clientWidth` a 390 y 1366 px en las 5.

66. **Integración de una API real (TREINO) — sección "Tienda en vivo".** El profesor pidió
    "interactivo + API". Se evaluó Malaño (`malano.cl` no resuelve; `badyear.net/products.json`
    da 404) y se eligió **TREINO**, tienda urbana chilena cuya API Shopify (`/products.json`)
    responde 200 con CORS abierto. Se mantiene el sitio **estático**: `fetch()` directo desde el
    navegador, sin proxy, sin SSR y sin dependencias nuevas.
    - **Archivos nuevos:** `src/scripts/api-treino.js` (único que habla con la API; normaliza
      id con prefijo `treino-`, precio numérico, hasta 3 fotos, categoría, tallas; descarta sin
      stock/precio/foto; caché `streets-treino-productos` con TTL 15 min y fallback),
      `src/scripts/tienda-api.js` (render + búsqueda sin tildes + chips de categoría derivados
      de los datos + orden por precio/nombre + "Actualizar" + tres estados de texto) y
      `src/components/secciones/TiendaApi.astro` (sección `#tienda` con `.section`,
      `.section__head`, `.catalogo__grid` y `.card`, sin enlace propio en el nav).
    - **Ediciones mínimas:** `src/pages/index.astro` importa el componente entre Colección y
      Nueva Colección e importa `tienda-api.js`; `src/styles/global.css` solo **añade** reglas
      `.tienda-api__…` al final. **No se tocaron** `BaseLayout.astro`, `carrito.js`, `tallas.js`,
      `carrusel.js`, `main.js`, los datos propios de `src/data/` ni los `vendor/`.
    - Interactividad reutilizada: el "Agregar" funciona por la delegación ya existente en
      `carrito.js` (§8-21) y cada render llama a `inicializarCarruseles(grid)` e
      `inicializarTallas(grid)`. Las tallas de TREINO son XS–XXL y las propias XS–XL: se usa la
      intersección XS–XL para no alterar el selector global; los accesorios van sin talla.
      Todo el texto externo se escapa antes de `innerHTML` (§8-24).
    - **Verificado por HTTP** (Chrome headless + CDP, `npm run build` + `npm run preview`):
      5 rutas compilan; 62 cards en `#tienda-grid`, selectores de talla en las prendas, chips
      Todos/Accesorios/Chaquetas/Pantalones/Poleras/Polerones/Shorts generados desde los datos;
      buscar "poleron" → 11 cards correctas; filtro POLERON → 11; orden precio-asc correcto;
      elegir XS habilita "Agregar" y el carrito queda con "Talla: XS" y badge 1; sin errores JS;
      fallback sin red muestra aviso y fallback con caché antigua muestra 2 cards de prueba;
      caché normal en la segunda carga; 6 secciones en orden; la sección no aparece en las otras
      4 rutas; `scrollWidth == clientWidth` a 320/375/390/430/768/1366 px; 1 solo preload del
      hero. **Sin commit ni push**: pendiente de autorización del usuario (§9 y §12-10).

67. **Unificación del catálogo: los banners del Lookbook llevan a la API.** El usuario pidió
    eliminar los catálogos manuales para no tener dos fuentes de productos y que los botones
    "Explorar" llevaran a la tienda en vivo.
    - **Eliminados:** los paneles `#catalogo` y `#accesorios-catalogo` de `Coleccion.astro`, el
      script `src/scripts/catalogo.js`, el archivo `src/data/productos.js` (12 prendas + 3
      accesorios), los imports en `index.astro`/`coleccion.astro` y el CSS de `.catalogo`,
      `.catalogo__inner`, `.catalogo.abierto` (incluida su anulación en `prefers-reduced-motion`).
      Se conserva `.catalogo__grid`, que usa la tienda. Los scripts bajan a **12 módulos**.
      **Las fotos de `catalogo_completo/` y `accesorios/` NO se borraron**: el usuario pidió
      guardarlas para poder retroceder (§3, §12-11).
    - **Banners:** los dos "Explorar" siguen igual visualmente pero ahora son `<a>` a `#tienda`
      con `data-tienda-filtro="todos"` / `"ACCESORIOS"`; el scroll suave lo hace `scroll.js`
      (Lenis) sin lógica nueva. En `coleccion.html` (que no tiene `#tienda`) apuntan a
      `index.html?categoria=...#tienda` (propiedad `enIndex={false}` del componente).
    - **`tienda-api.js`:** extrae `seleccionarCategoria(valor)` compartida por los chips y por los
      enlaces `[data-tienda-filtro]` (delegación sobre `document`, sin `preventDefault`). Fija el
      filtro **antes** de que llegue la API, limpia el buscador y valida el parámetro al cargar
      (un valor inexistente cae a "Todos"). El título visible pasa de "Tienda en vivo" a
      **"Catálogo"**, con subtítulo integrado a la marca.
    - **Nav sin cambios:** "Colección" sigue siendo `#coleccion` en `index`; las 4 rutas de
      respaldo siguen compilando. Sin dependencias nuevas ni frameworks UI.
    - **Verificado:** `npm run build` compila las 5 rutas; cero referencias a `catalogo.js`,
      `productos.js`, `catalogo-toggle`, `accesorios-toggle`, `#catalogo-grid` ni
      `#accesorios-grid`. **Sin commit ni push** (petición expresa del usuario).

68. **Vista rápida única para prendas y conjuntos.** El usuario pidió rediseñar y unificar la
    ventana que antes era solo de conjuntos (y que se había revertido en §11-53), para que abra
    también desde Destacados y desde la API. Cambios:
    - **Renombrados:** `ConjuntoModal.astro` → `ModalProducto.astro` y `modal-conjunto.js` →
      `modal-producto.js` (archivos viejos eliminados, cero referencias). `BaseLayout.astro` monta
      el modal **global en las 5 rutas** e importa el script entre los comunes; las páginas ya no
      pasan `slot="modal"` ni importan el modal por separado.
    - **Diseño:** overlay propio `.modal-overlay` con `bg-black/80 backdrop-blur-sm`; panel
      `max-w-4xl w-[95%] max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10
      bg-[#111113]`, header `sticky` con ✕ siempre visible, fotos `object-contain` en marcos
      `aspect-square`/`aspect-[4/5]` con `p-4`. `role="dialog"`, `aria-modal`, `aria-hidden`/`inert`
      al cerrar, foco atrapado y devuelto, `body.no-scroll`; cierre por ✕, Escape, overlay o clic
      fuera. Los tamaños/fondo son utilidades de Tailwind en el componente (§8-29).
    - **Datos y gatillos:** un delegado en `document` lee `closest('[data-modal-producto],
      [data-modal-conjunto]')`: JSON **escapado** para prendas (`ProductoCard.astro` y
      `tienda-api.js`) e id para conjuntos (`marquesina.js`, resuelto desde `src/data/conjuntos.js`
      sin importar `marquesina.js`). Solo abren la foto y el título (`data-modal-abrir`); se
      ignoran `.card__flecha`, `.btn`, `a`, `input` y `.tallas`. Funciona tras filtrar la API.
    - **Modos:** *prenda* → `#modal-imagen` + miniaturas clicables `[data-miniatura]`, tallas y
      "Agregar al carrito"; *conjunto* → `#modal-piezas` en `grid-cols-1 md:grid-cols-2`, 2 piezas
      con foto/nombre/precio/talla y `#modal-agregar` ("Agregar el conjunto completo", con
      `data-tallas-todas` y tallas combinadas `M · 32`). Los "Agregar" siguen en `carrito.js` por
      delegación: el listener del modal solo cierra la ventana.
    - **Integraciones mínimas:** `tallas.js` añadió `.modal__info` al ámbito del botón;
      `destacados.js` excluye `[data-modal-abrir]` del handler "clic en card lateral = centrar"
      (foto y título abren el modal aunque la card no sea la activa); se reescribió el bloque MODAL
      de `global.css` (miniaturas, `.card__abrir`, cursor y `prefers-reduced-motion`). Sin
      dependencias nuevas ni frameworks UI.
    - **Verificado:** `npm run build` compila las 5 rutas; **60/60 comprobaciones por CDP**
      (Chrome headless + `npm run preview`) sin errores JS: modal en las 5 rutas y sin modal viejo;
      medidas del panel (896 px de ancho, `max-height` = 90 % del viewport, fondo `#111113`, borde
      10 %, blur, header sticky); Destacados activa y lateral por foto y por título; miniaturas;
      tallas simples y dobles; "Agregar" cierra y abre el drawer con la talla guardada; flechas de
      foto y "Agregar" de card **no** abren; ✕/Escape/clic fuera cierran y devuelven el foco;
      conjunto en 2 columnas; API con 3 fotos y accesorio sin selector; cards recreadas tras
      filtrar; `scrollWidth == clientWidth` a 320/375/1366 px en las 5 rutas.
    - **Sin commit ni push** (petición expresa del usuario). Queda pendiente la confirmación
      visual del usuario (§9).

69. **Grilla de la tienda centrada y cards alineadas.** El usuario pidió que nunca queden cards
    sueltas a la izquierda ni botones desalineados. Cambios:
    - **`TiendaApi.astro`:** `#tienda-grid` pasó de `grid grid-cols-2 gap-[18px] md:grid-cols-3
      lg:grid-cols-4` a **`flex flex-wrap justify-center gap-6`**. Sin `grid` ni columnas fijas:
      cada fila se centra sola aunque sobre 1, 2 o 3 productos.
    - **`tienda-api.js`:** el `<article>` lleva `flex w-full flex-col` y anchos responsivos
      `sm:w-[calc(50%-0.75rem)]` / `lg:w-[calc(25%-1.125rem)]` (1 / 2 / 4 cards por fila; los
      restantes compensan exactamente `gap-6`). `.card__body` es `flex flex-1 flex-col`, el título
      `line-clamp-2 min-h-[2.75rem] leading-[1.375rem]` y tallas + botón van dentro de un
      `<div class="mt-auto">`. El clamp se repite en `.card__abrir` porque un `<button>` es una
      caja atómica: sin eso un nombre largo seguía ocupando 3–4 líneas dentro del `<h3>` (§8-30).
      El resto del markup (datos del modal, carrusel, tallas, `data-id`) no cambió.
    - **Sin CSS nuevo:** Todo se hizo con utilidades de Tailwind ya escaneadas desde
      `src/scripts/**/*.js`; `global.css` no se tocó. Destacados y marquesina usan la misma clase
      `.card` pero **no** recibieron estas utilidades, así que su diseño sigue igual.
    - **Verificado:** `npm run build` compila las 5 rutas; Tailwind genera
      `calc(50% - .75rem)` y `calc(25% - 1.125rem)` con espacios válidos; **66/66 comprobaciones
      por CDP** sin errores JS a 390 / 768 / 1366 px con 9, 10 y 11 productos: contenedor flex
      centrado con `gap: 24px`, anchos exactos, filas 1×10 / 2×5 / 4+4+2 / 4+4+1 / 4+4+3, última
      fila centrada en todos los casos, `mt-auto` presente, cards y botones con el mismo `bottom`
      dentro de cada fila, título de 44 px (2 líneas máx.) y sin desborde horizontal. La talla,
      el "Agregar" (abre el carrito), la vista rápida desde el título y las flechas del carrusel
      siguen funcionando. **Sin commit ni push** (petición expresa del usuario).

70. **Auditoría de rendimiento y scroll fluido + paginación del catálogo.** El usuario pidió
    optimizar el rendimiento y la fluidez del scroll sin cambiar el diseño. Cambios:
    - **Imágenes:** `loading="lazy" decoding="async"` + `width`/`height` (o proporción fija) en
      las cards de Destacados (`ProductoCard.astro`), del catálogo (`tienda-api.js`), de la
      marquesina (`marquesina.js`), del modal (`modal-producto.js`), Colección, Nosotros y
      miniaturas del carrito (`carrito.js`). El hero queda como única imagen prioritaria
      (`loading="eager" fetchpriority="high"`); el logo de WhatsApp también es `eager`.
    - **Paginación (§6/§7):** `POR_PAGINA = 12` en `tienda-api.js`; `pintar()` renderiza solo
      `visibles.slice(0, cantidadVisible)`; botón `#tienda-mas` en `TiendaApi.astro` (oculto con
      `hidden` cuando no quedan productos) suma 12 por clic. `reiniciarPagina()` se llama al
      cambiar categoría, búsqueda, orden y al recargar la API. El contador sigue mostrando el
      total filtrado; filtros, carruseles, tallas, carrito y vista rápida intactos.
    - **CSS (`global.css`):** 20 `transition: var(--transition)` sustituidas por propiedades
      concretas; `.header.scrolled` pasa de `blur(12px)` a `rgba(10,10,10,.9)`; se eliminan los
      blur de flechas y `.card__tag`; sombras de cards reducidas. `content-visibility: auto` +
      `contain-intrinsic-size: auto Xpx` en Colección/Tienda/Nosotros y en las cards de la API
      (valores medidos a 390/768/1366 px; NO en marquesina ni Destacados, §8-31). Estilos nuevos
      `.tienda-api__mas` para centrar el botón.
    - **Scroll:** `marquesina.js` detiene/cancela su rAF con `IntersectionObserver` (rootMargin
      200 px) cuando la escena está fuera de pantalla y lo reanuda sin salto de `dt`; `resize`
      usa `{ passive: true }`. Ya no hay listeners no pasivos propios (§7).
    - **Verificado:** `npm run build` compila las 5 rutas sin warnings; 28/28 comprobaciones por
      CDP (12→24→30 cards, filas centradas, reset por filtros, modal/tallas/carrito, atributos de
      imagen, `content-visibility`, header sin blur, marquesina detenida/reanudada, sin desborde
      a 320/375/390/768/1366 px y 0 errores JS) y comprobación con la API real (12 cards,
      "Cargar más" visible, 62 productos, 7 chips). **Sin commit ni push** (petición expresa).
      Queda pedir confirmación visual de la fluidez (§9).

---

## 12. Reglas para agentes (resumen accionable)

1. **Mantener este `AGENTS.md` actualizado en cada cambio** (regla al inicio). Obligatorio.
2. Trabajar en la **rama `astro`** (o la que indique el usuario), dentro de la ruta de §2.
   No publicar ni crear workflow sin consultar: el deploy está pendiente de decisión.
3. Probar siempre por **HTTP** con `npm run build` + `npm run preview`; nunca `file://`.
4. Editar datos en `src/data/`, componentes en `src/components/`, estilos en
   `src/styles/global.css` y rutas nuevas en `src/pages/`. No revivir los HTML de la raíz ni
   la carpeta `assets/` del proyecto estático.
5. Usar `rutaImagen()` para cualquier imagen; no escribir rutas `assets/image/...` a secas.
6. Importar anime.js desde `./vendor/anime.esm.min.js`; no tocar los `vendor/`.
7. **No recomprimir imágenes** (salvo los derivados nuevos del hero, que son archivos nuevos).
8. Escribir comentarios y textos en español.
9. Antes de animar, releer §8. Tras editar, verificar con `grep` (el editor puede sobrescribir).
10. Al terminar: borrar archivos/servidores de prueba y `npm run build`. El commit en español y
    `git push origin astro` (o la rama acordada) **solo con autorización explícita del usuario**;
    durante la integración de la API (§11-66) pidió dejar los cambios sin subir. **Nunca push a
    `main`.**
11. Si el cambio afecta a animaciones o al aspecto, pedir confirmación visual al usuario.
12. **No borrar `public/assets/image/catalogo_completo/` ni `public/assets/image/accesorios/`**
    aunque no tengan referencias desde §11-67: el usuario las conserva a propósito para poder
    retroceder.
