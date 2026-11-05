# AGENTS.md — STREETS

> ## ⚠️ REGLA #1 — ESTE ARCHIVO SIEMPRE DEBE ESTAR ACTUALIZADO
> Cada vez que se haga un cambio en el proyecto (nuevo archivo, sección, estilo,
> animación, dependencia, corrección de bug, decisión de diseño), **hay que
> actualizar este `AGENTS.md` en el mismo cambio**, antes de dar la tarea por
> terminada. Si algo de aquí deja de ser cierto, corrígelo o bórralo: un
> `AGENTS.md` desactualizado es peor que no tenerlo.
>
> Al terminar cualquier tarea, revisa: ¿cambió la estructura de archivos? ¿el
> stack? ¿alguna animación o sus parámetros? ¿el historial (§11)? ¿los pendientes
> (§9)? Si sí → actualízalo.

---

## 1. Contexto del proyecto

- **Nombre:** STREETS
- **Tipo:** landing / tienda de una sola página (catálogo de productos). Además hay **4 páginas
  sueltas** (`destacados.html`, `coleccion.html`, `nueva-coleccion.html`, `nosotros.html`) que
  muestran cada sección por separado como respaldo para la rúbrica (ver §2 y §11-55).
- **Rubro:** venta de ropa urbana / streetwear con identidad chilena.
- **Filosofía de diseño:** dark, moderna y urbana.
- **Idioma:** todo el contenido, comentarios de código y textos de interfaz **en español**.
- **Control de versiones:** **SÍ** es un repositorio git (desde §11-59). Rama `main`, remoto
  `origin` = `git@github.com:Mareks2004/streets.git`. Se publica con GitHub Pages (§2).
- **🔴 Regla de seguridad:** el proyecto **NO está en la raíz del sistema**. Su ruta real está en §2. No asumas que `~/index.html` o `~/src/` son el proyecto.

### 1.1 Relación con la copia de la raíz del home (¡importante!)

- Existe **otra copia de STREETS** en la **raíz del home**: `/home/mareks/index.html`,
  `/home/mareks/src/css/style.css`, `/home/mareks/src/js/main.js` y
  `/home/mareks/assets/images/products/` (≈235 fotos reales). Es una versión **anterior y más
  completa** (tiene carrito, filtros, cuenta atrás y fotos reales).
- Esa copia **se conserva a propósito** (como referencia / respaldo), pero es un **proyecto
  aparte**: **no se toca** desde aquí.
- El **`AGENTS.md` global** (`/home/mareks/AGENTS.md`) documenta **esa copia de la raíz**, **no**
  este proyecto. Este proyecto se rige por **este** archivo.
- ⛔ **No mezclar** rutas, archivos ni estilos entre ambas copias.

---

## 2. Ubicación y cómo ejecutar

**Ruta del proyecto:**

```
/home/mareks/Documentos/4° SEMESTRE/Programación/streets/
```

- El punto de entrada es **`index.html`**, en la **raíz del proyecto**. Es la **única página
  real**: Inicio, Destacados, Colección, Nueva Colección y Nosotros viven una debajo de otra en
  esa misma página, con scroll continuo.
- **Estructura plana (desde §11-59):** los HTML y la carpeta `assets/` cuelgan de la **raíz**.
  Ya **no** existe `src/`. Todas las rutas del sitio son **relativas** (`assets/css/style.css`,
  `assets/image/...`, `assets/js/...`), para que funcione igual en local que en un subdirectorio
  (GitHub Pages: `https://<usuario>.github.io/streets/`). ⛔ **No** usar rutas absolutas tipo
  `/src/assets/...` ni `/assets/...`: rompen el deploy en Pages.
- **Debe servirse por HTTP** (p. ej. VS Code Live Server, o `python3 -m http.server` desde la
  raíz). Con `file://` **fallan** los módulos ES (`<script type="module">`) por la política
  CORS/origen.
- **Sí hay `package.json` y npm, pero SOLO para el build del CSS de Tailwind.** El sitio
  publicado es 100 % estático: `tailwind.css` se genera y se commitea, así que el deploy no
  necesita Node. Para regenerarlo: `npm install` (una vez) y `npm run css:build` (o
  `npm run css:watch` mientras se edita). Si no se toca Tailwind, se sirve igual que antes.
- **Deploy en GitHub Pages:** repo `github.com/Mareks2004/streets`, publicación desde la rama
  `main` y carpeta **`/` (root)**. No hay paso de build en Pages: se sube `tailwind.css` ya
  compilado. `node_modules/` está ignorado por `.gitignore`.
  - URL publicada: `https://mareks2004.github.io/streets/`.
  - **Una sola copia publicada.** Se evaluó publicar una segunda copia en
    `github.com/Mareks2004/streets2` (`https://mareks2004.github.io/streets2/`), pero **se
    descartó** por decisión del usuario (§11-60): el único repo/remoto es `origin`. Si algún día
    se quisiera, bastaría con crear el repo vacío en la web de GitHub (**sin** README,
    `.gitignore` ni licencia; aquí no hay `gh` ni token), `git remote add streets2
    git@github.com:Mareks2004/streets2.git`, `git push -u streets2 main` y activar Pages en
    *Settings → Pages* → *Deploy from a branch* → `main` → `/ (root)`. Como todas las rutas son
    relativas, el mismo código funcionaría igual en ese subdirectorio.
- **Páginas sueltas de respaldo:** `destacados.html`, `coleccion.html`, `nueva-coleccion.html` y
  `nosotros.html` son copias que muestran **una sola sección cada una** (con su propio header,
  footer y drawer), para cumplir la rúbrica de "varios archivos .html". La experiencia principal
  del sitio es `index.html` con scroll (§11-55).

---

## 3. Estructura de archivos

```
streets/
├── package.json                      # Solo dev: Tailwind CLI (npm run css:build / css:watch)
├── .gitignore                        # ignora node_modules/, .directory, .DS_Store
├── index.html                       # Única página real (Inicio → Destacados → Colección → Nueva Colección → Nosotros)
├── destacados.html                  # Respaldo: solo la sección Destacados
├── coleccion.html                   # Respaldo: solo la sección Colección
├── nueva-coleccion.html             # Respaldo: solo la sección Nueva Colección (+ modal)
├── nosotros.html                    # Respaldo: solo la sección Nosotros
└── assets/
    ├── css/
    │   ├── tailwind-entrada.css   # ENTRADA de Tailwind v4 (@theme + @source; NO se enlaza)
    │   ├── tailwind.css           # GENERADO por Tailwind (se enlaza ANTES de style.css)
    │   └── style.css              # Estilos propios (componentes, animaciones, tokens)
    ├── image/
    │   ├── STREETS.jpg              # Foto ORIGINAL del hero (4683x3122, 7,5 MB) — ya NO se sirve
    │   ├── hero/                     # Derivados optimizados del hero (los que SÍ se sirven)
    │   │   ├── streets-960.avif      # 960x640  · ~40 KB  (móvil)
    │   │   ├── streets-1280.avif     # 1280x853 · ~70 KB  (móvil grande / tablet)
    │   │   ├── streets-1920.avif     # 1920x1280 · ~148 KB (notebook)
    │   │   ├── streets-2560.avif     # 2560x1707 · ~251 KB (monitor retina)
    │   │   └── streets-1280.jpg      # Respaldo JPEG (navegadores sin AVIF) · ~132 KB
    │   ├── placeholder-producto.svg  # Placeholder SVG (ACTUALMENTE SIN USAR)
    │   ├── otoño-invierno/          # Foto de la campaña del Lookbook (JPEG, sin recomprimir)
    │   │   └── trebol-barroco.jpg   # Catálogo (1024x443)
    │   ├── nuestra_historia/        # Foto del bloque Accesorios del Lookbook (PNG, sin recomprimir)
    │   │   └── 1_ce2adda5-cfe9-4e8c-a7ee-0c66aef9ed7d.png   # Accesorios (598x798, vertical)
    │   ├── historia/                # Foto de la sección "Nuestra Historia" (PNG, sin recomprimir)
    │   │   └── historia.png         # Nuestra Historia (598x798, vertical)
    │   ├── accesorios/              # Fotos de los accesorios del Lookbook (JPG/PNG, sin recomprimir)
    │   │   ├── billetera1.jpg       # Billetera · foto 1 (683x1024)
    │   │   ├── billetera2.jpg       # Billetera · foto 2 (683x1024)
    │   │   ├── bolso1.jpg           # Bolso · foto 1 (683x1024)
    │   │   ├── bolso2.jpg           # Bolso · foto 2 (683x1024)
    │   │   └── cinturon.png         # Cinturón (600x900, PNG real)
    │   ├── redes_sociales/          # Logos de redes del footer (PNG, sin recomprimir)
    │   │   ├── instagram.png        # Instagram (512x512)
    │   │   ├── whatsapp.png         # WhatsApp (512x512)
    │   │   └── facebook.png         # Facebook (512x512)
    │   ├── productos/               # Fotos reales de producto (JPEG, sin recomprimir)
    │       ├── TREINO_-_REVELACION_CONTINUA11443.jpg   # Producto 1 · foto 1 (683x1024)
    │       ├── TREINO_-_REVELACION_CONTINUA11451.jpg   # Producto 1 · foto 2 (683x1024)
    │       ├── SEPTIEMBRE09TREINO9879.jpg              # Producto 3 · foto 1 (683x1024)
    │       ├── SEPTIEMBRE09TREINO9886.jpg              # Producto 3 · foto 2 (683x1024)
    │       ├── SEPTIEMBRE09TREINO9340.jpg              # Producto 2 · foto 1 (683x1024)
    │       ├── SEPTIEMBRE09TREINO9346.jpg              # Producto 2 · foto 2 (683x1024)
    │       ├── pomps-002B.jpg                          # Producto 4 · foto 1 (683x1024)
    │       ├── pomps-int-polera-002.jpg                # Producto 4 · foto 2 (683x1024)
    │       ├── SEPTIEMBRE09TREINO10050.jpg             # Producto 5 · foto 1 (683x1024)
    │       └── SEPTIEMBRE09TREINO10065.jpg             # Producto 5 · foto 2 (683x1024)
    │   ├── catalogo_completo/       # Fotos del catálogo (JPG/PNG, sin recomprimir)
    │       ├── polera_rosa_frontal.jpg    # Polera rosada · foto 1 (1000x1500)
    │       ├── polera_rosa.jpg            # Polera rosada · foto 2 (1000x1500)
    │       ├── polera_azul1.jpg           # Polera azul · foto 1 (1000x1500)
    │       ├── polera_azul2.png           # Polera azul · foto 2 (1000x1500, PNG real)
    │       ├── hoodie_negro1.jpg          # Hoodie negro · foto 1 (683x1024)
    │       ├── hoodie_negro2.jpg          # Hoodie negro · foto 2 (683x1024)
    │       ├── hoodie_negro3_Frontal.jpg  # Hoodie negro · foto 3 (683x1024) [portada]
    │       ├── perfect_hoodie_negro_frontal.jpg  # Perfect hoodie negro · frontal (683x1024) [portada]
    │       ├── perfect_hoodie_negro_1.jpg  # Perfect hoodie negro · vista 1 (683x1024)
    │       ├── perfect_hoodie_negro_3.jpg  # Perfect hoodie negro · vista 3 (683x1024)
    │       ├── hoodie_verde1.jpg          # = productos/SEPTIEMBRE09TREINO10065.jpg (duplicado, sin uso)
    │       ├── hoodie_verde2.jpg          # = productos/SEPTIEMBRE09TREINO10050.jpg (duplicado, sin uso)
    │       ├── hoodie_verde3.jpg          # Perfect Hoodie · vista 2 (683x1024)
    │       ├── hoodie_verde4.jpg          # Perfect Hoodie · vista 3 (683x1024)
    │       ├── conjunto_mezclilla_azul1.jpg  # Conjunto mezclilla · foto 1 (683x1024)
    │       ├── conjunto_mezclilla_azul2.jpg  # Conjunto mezclilla · foto 2 (683x1024)
    │       ├── conjunto_mezclilla_azul3.jpg  # Conjunto mezclilla · foto 3 (683x1024) [portada]
    │       ├── conjunto_mezclilla_azul4.png  # Conjunto mezclilla · foto 4 (683x1024, PNG real)
    │       ├── conjunto_mezclilla_azul5.jpg  # Conjunto mezclilla · foto 5 (683x1024)
    │       ├── pantalon_mezclilla_azul1.jpg  # Pantalón mezclilla · foto 1 (683x1024)
    │       ├── pantalon_mezclilla_azul2.jpg  # Pantalón mezclilla · foto 2 (683x1024)
    │       ├── pantalon_mezclilla_azul3.jpg  # Pantalón mezclilla · foto 3 (683x1024) [portada]
    │       ├── pantalon_mezclilla_azul4.jpg  # Pantalón mezclilla · foto 4 (683x1024)
    │       ├── pantalon_mezclilla_azul5.jpg  # Pantalón mezclilla · foto 5 (683x1024)
    │       ├── polera_con_diseño_azul1.jpg   # Polera con diseño · foto 1 (761x1024)
    │       ├── polera_con_diseño_azul2.jpg   # Polera con diseño · foto 2 (753x1020) [portada]
    │       ├── polera_con_diseño_azul3.jpg   # Polera con diseño · foto 3 (683x1024)
    │       └── polera_con_diseño_azul4.jpg   # Polera con diseño · foto 4 (683x1024)
    │   └── carrusel/                # Conjuntos de la marquesina "Nueva Colección" (JPG/PNG, sin recomprimir)
    │       ├── conjunto_mezclilla.png       # Conjunto Mezclilla · portada (900x1033, PNG)
    │       ├── chaqueta_mezclilla_carr.png  # Conjunto Mezclilla · chaqueta (600x900, PNG)
    │       ├── pantalon_mezclilla_carr.jpg  # Conjunto Mezclilla · pantalón (600x900, JPEG)
    │       ├── conjunto_reflex_cafe.png     # Conjunto Reflex Café · portada (900x1033, PNG)
    │       ├── poleron_reflex_cafe.jpg      # Conjunto Reflex Café · polerón (600x900, JPEG)
    │       ├── pantalon_reflex-cafe.jpg     # Conjunto Reflex Café · pantalón (600x900, JPEG)
    │       ├── conjunto_reflex_rosado.png   # Conjunto Reflex Rosado · portada (900x1033, PNG)
    │       ├── poleron-reflex-rosado.jpg    # Conjunto Reflex Rosado · polerón (600x900, JPEG)
    │       ├── pantalon-rosado-reflex.jpg   # Conjunto Reflex Rosado · pantalón (600x900, JPEG)
    │       ├── conjunto_reflex_verde.png    # Conjunto Reflex Verde · portada (900x1033, PNG)
    │       ├── poleron_reflex_verde.jpg     # Conjunto Reflex Verde · polerón (600x900, JPEG)
    │       ├── pantalon_reflex_verde.jpg    # Conjunto Reflex Verde · pantalón (600x900, JPEG)
    │       ├── mujer_conjunto_blanco.png    # Conjunto Mujer Blanco · portada (539x1033, PNG)
    │       ├── poleron_mujer_blanco.jpg     # Conjunto Mujer Blanco · polerón (600x900, JPEG)
    │       ├── pantalon_mujer_blanco.jpg    # Conjunto Mujer Blanco · pantalón (600x900, JPEG)
    │       ├── mujer_conjunto_negro.png     # Conjunto Mujer Negro · portada (900x1033, PNG)
    │       ├── chaqueta_mujer_negro.png     # Conjunto Mujer Negro · chaqueta (600x900, PNG)
    │       └── pantalon_mujer_negro.png     # Conjunto Mujer Negro · pantalón (600x900, PNG)
    └── js/
        ├── main.js                  # Interacciones base (menú, header, link activo)
        ├── cards-anim.js            # Animación de entrada de los productos (módulo ES)
        ├── carrito.js               # Carrito: estado, persistencia y drawer (módulo ES)
        ├── pago.js                   # Formulario de tarjeta + validación y confirmación (módulo ES)
        ├── carrusel.js              # Carrusel de fotos de producto (módulo ES)
        ├── destacados.js            # Carrusel horizontal centrado de Destacados (módulo ES)
        ├── scroll.js                # Scroll suave con inercia (Lenis) (módulo ES)
        ├── catalogo.js              # Catálogo desplegable del Lookbook (módulo ES)
        ├── marquesina.js            # Marquesina infinita "Nueva Colección" (módulo ES)
        ├── modal-conjunto.js        # Modal flotante de producto/conjunto (módulo ES)
        ├── tallas.js                # Selector de tallas (superior XS–XL / inferior 28–38; soporta 1 o 2 selectores) (módulo ES)
        └── vendor/
            ├── anime.esm.min.js     # anime.js v4.5.0 (bundle ESM minificado, ~119 KB)
            └── lenis.mjs            # Lenis v1.3.27 (scroll suave, bundle ESM, ~33 KB)
```

**Notas de estructura:**
- La carpeta es `assets/image/` (singular), **no** `assets/images/`.
- Las **fotos reales de producto** viven en `assets/image/productos/` y hoy las usan los
  **5 productos** (2 fotos cada uno). Llegaron con extensión `.webp` pero su contenido era
  **JPEG**, así que se **renombraron a `.jpg`** (renombrar no recompone ni recomprime; regla
  §5.5). Usarlas siempre tal cual.
- **Fotos del catálogo** (`assets/image/catalogo_completo/`, 25 archivos, 6 prendas nuevas):
  llegaron todas como `.webp` pero **19 eran JPEG**; se **renombraron a `.jpg` sin recompresión**
  (bytes idénticos, verificado con SHA-256). Servirlas como `.webp` hacía que el navegador
  **no las decodificara** (el servidor las enviaba como `image/webp`). Solo `polera_azul2.png` y
  `conjunto_mezclilla_azul4.png` son **PNG reales** y se quedan así. Ver §7.9 y §11-35.
- **Fotos de la marquesina** (`assets/image/carrusel/`, 18 archivos, 6 conjuntos de 3 fotos
  cada uno = portada + 2 piezas): llegaron **12 con extensión `.webp` que no coincidía** con su
  contenido real (4 eran PNG y 8 JPEG). Se **renombraron a `.png`/`.jpg` sin recomprimir**
  (SHA-256 idéntico antes y después) para que el navegador las decodifique. Las usan
  `marquesina.js` (portadas) y `modal-conjunto.js` (piezas). Ver §7.10/§7.11 y §11-47.
- La **foto del bloque Catálogo** vive en
  `assets/image/otoño-invierno/trebol-barroco.jpg` (1024x443). También llegó como `.webp`
  siendo **JPEG**: se **renombró a `.jpg` sin recomprimir** (mismos bytes). Se usa en el bloque
  grande del Lookbook con `object-fit: cover` (sin recompresión); el bloque conserva su
  proporción apaisada con `aspect-ratio: 1024/443`.
- `STREETS.jpg` es el **original** de la foto del hero: se conserva en el repo pero **ya no se
  sirve** (7,5 MB). Lo que se sirve son sus **derivados** de `assets/image/hero/`
  (`streets-{960,1280,1920,2560}.avif` + `streets-1280.jpg` de respaldo), elegidos por `srcset`
  y servidos con `object-fit: cover` (§6, §11-62). El original **no se recalcula ni se
  recomprime**: los derivados son archivos nuevos (excepción a §5.5). El **header no lleva foto**
  (es transparente arriba a propósito, ver §6).
- `placeholder-producto.svg` existe pero **no se referencia en ningún archivo**.
- `index.html` (la página única) carga **todos** los scripts al final del `<body>`:
  - `<script src="assets/js/main.js">` (clásico)
  - `<script type="module" src="assets/js/scroll.js">`
  - `<script type="module" src="assets/js/tallas.js">`
  - `<script type="module" src="assets/js/cards-anim.js">`
  - `<script type="module" src="assets/js/carrito.js">`
  - `<script type="module" src="assets/js/pago.js">`
  - `<script type="module" src="assets/js/carrusel.js">`
  - `<script type="module" src="assets/js/destacados.js">`
  - `<script type="module" src="assets/js/catalogo.js">`
  - `<script type="module" src="assets/js/marquesina.js">`
  - `<script type="module" src="assets/js/modal-conjunto.js">`
- Las páginas sueltas de respaldo cargan solo lo que su sección necesita (p. ej.
  `destacados.html` carga `tallas.js` + `cards-anim.js` + `carrusel.js` + `destacados.js`, más la base).
  `coleccion.html` y `nueva-coleccion.html` reciben `tallas.js` vía `catalogo.js`/`modal-conjunto.js`.

---

## 4. Stack y dependencias

| Elemento | Detalle |
|---|---|
| HTML/CSS/JS | Vanilla (sin frameworks ni bundler). **Tailwind CSS v4.3.4** solo para las utilidades de layout; el resto del estilo es CSS propio en `style.css`. |
| Animaciones | **anime.js v4.5.0** (bundle ESM minificado), **vendida local** en `assets/js/vendor/anime.esm.min.js`. |
| Import de anime | Siempre **relativo local**: `import { ... } from './vendor/anime.esm.min.js';` — **NO** usar `'animejs'` (eso es el paquete npm, no existe aquí). |
| Scroll suave | **Lenis v1.3.27** (bundle ESM), **vendido local** en `assets/js/vendor/lenis.mjs`. Se importa en `scroll.js` como `import Lenis from './vendor/lenis.mjs';`. |
| Tailwind CSS | **v4.3.4** (última). Configuración **CSS-first** en `assets/css/tailwind-entrada.css` (`@theme` con los tokens + `@source`). Build con `npx @tailwindcss/cli` → `tailwind.css` (minificado, commiteado). **Preflight desactivado** (solo `theme.css` + `utilities.css`) para no chocar con `style.css`. |
| Tipografías | Google Fonts (requiere internet): **Anton**, **Bahiana**, **Inter** (300–700) y **VT323**. Se cargan con un único `<link>` + dos `preconnect` en el `<head>`. |

> **Cómo está montado Tailwind (v4, sin `tailwind.config.js`):** en v4 la configuración
> equivale al antiguo archivo de config, pero vive en el CSS: `@theme` define los tokens
> (colores/fuentes) y `@source` le dice a Tailwind qué archivos escanear (los 5 HTML y los
> `assets/js/**/*.js`, porque `catalogo.js` y `marquesina.js` generan cards con clases).
> `@layer theme, base, components, utilities;` + importar solo `theme.css`/`utilities.css`
> (sin `preflight.css`) desactiva el reset de Tailwind. **Carga:** `tailwind.css` va ANTES de
> `style.css` en el `<head>`. Las utilidades migradas son de LAYOUT (flex/grid/gap/responsive);
> colores, tipografías, botones y animaciones siguen en `style.css`.

**Variables de fuentes en `:root`:**
```css
--font-display: 'Anton', sans-serif;              /* títulos de sección */
--font-body:    'Inter', sans-serif;              /* cuerpo */
--font-pixel:   'VT323', monospace;               /* pasos, tarjeta y nº de pedido */
--font-hero:    'Bahiana', 'VT323', cursive; /* título del hero (h1) */
```

---

## 5. Convenciones

1. **Comentarios y textos de UI en español.**
2. **Rutas relativas** para todos los recursos (`assets/...`).
3. **HTML semántico** y diseño **responsive mobile-first**.
4. Mantener la coherencia visual **dark / moderna / urbana**.
5. **NO modificar ni recomprimir imágenes**: las fotos originales se usan tal cual. **Única
   excepción (hero):** se añadieron **derivados** optimizados en `assets/image/hero/` (§6, §11-62)
   porque servir el original de 7,5 MB hacía que la foto tardara muchos segundos en móvil. El
   original `STREETS.jpg` **no se toca ni se borra**; los derivados son archivos nuevos.
6. Estilos centralizados en `style.css`; la interactividad, en módulos JS pequeños y con nombre descriptivo en español.

---

## 6. Arquitectura de la página (`index.html`)

El sitio es **una sola página** (`index.html`) con todas las secciones una debajo de otra y
scroll continuo. Los enlaces del menú son **anclas** (`#inicio`, `#destacados`, …) y el enlace
activo se resalta según la sección visible (`main.js`).

Además existen **4 páginas sueltas de respaldo** (`destacados.html`, `coleccion.html`,
`nueva-coleccion.html`, `nosotros.html`) que muestran **una sola sección cada una** (con su
propio header, footer y drawer) para cumplir la rúbrica de "varios archivos .html". No son la
experiencia principal del sitio (§11-55).

> **Layout con Tailwind (§4, §11-58):** la estructura de header, hero, cabeceras de sección,
> grillas del lookbook/catálogo/accesorios/footer/modal y la grilla de Nosotros usa **utilidades
> de Tailwind v4.3.4** (`flex`, `grid`, `gap-*`, variantes `sm:`/`md:`/`lg:`). Colores,
> tipografías, botones, cards y animaciones siguen en `style.css` (que carga **después** de
> `tailwind.css`).

Secciones, en orden:

| Sección | id | Contenido destacado |
|---|---|---|
| Header | `#header` | **Transparente arriba** (deja ver el fondo del hero; **sin foto propia**, para no repetirla en una banda con otro recorte) y **oscuro + blur al hacer scroll** (`.scrolled`: `rgba(10,10,10,.85)` + `backdrop-filter: blur(12px)` + borde). Logo `STR<span>EETS</span>` (dos tonos), `<nav id="nav">` con 5 enlaces, botón carrito (`#cart-open` + badge `#cart-badge`) y botón hamburguesa (`#nav-toggle`). |
| Hero | `#inicio` | **Fondo con la foto optimizada del hero** (`<picture>` AVIF 960/1280/1920/2560 + JPEG de respaldo, ver §6), `.hero__subtitle`, **`h1.hero__title` = "STREETS"** con la fuente **Bahiana** (`--font-hero`), `.hero__text`, botones y `.hero__scroll`. |
| Destacados | `#destacados` | **Carrusel apilado (stacked)** (`.destacados__carrusel`) con **5 `article.card`** en capas: la activa al centro (al frente, sombra pronunciada), las adyacentes y exteriores por detrás (más chicas y atenuadas). Flechas SVG circulares (`z-40`), puntos de paginación, **swipe táctil** en el celular y transición `transform/opacity/filter` al cambiar (ver §6 y §7.7). Las cards **no** abren modal: solo muestran su carrusel de fotos y el botón "Agregar". |
| Colección / Lookbook | `#coleccion` | `.lookbook` con **2 `.lookbook__item`**: el grande `--foto` (Catálogo) y **Accesorios `--img`**. Ambos usan foto real con `object-fit: cover` (rellenan recortando, sin deformarse) y **zoom sutil contenido** al hover (la imagen crece **dentro** del bloque, sin salirse). El grande conserva su **proporción apaisada** con `aspect-ratio: 1024/443` (marca la altura de la fila) y lleva **`width: 100%`** (con `min-width: 0` en `.lookbook__item`) para que **en móvil no desborde la columna** (§11-60); Accesorios usa una foto **vertical** con un **sombreado** (`::after`). En tablet/desktop van **lado a lado** (`3fr 2fr`, foto a la izquierda más ancha); en móvil quedan **apilados** (260 px). El `.lookbook__overlay` va **siempre** superpuesto al pie (`position: absolute`) sobre la foto, en todas las vistas. Ambos bloques llevan botón "Explorar". |
| Nueva Colección | `#nueva-coleccion` | **Marquesina infinita** (`.marquesina__escena` → `.marquesina__viewport` → `.marquesina__track`): 6 `article.card` de conjuntos que se desplazan solas en bucle (scroll horizontal con `requestAnimationFrame`, controlado por `marquesina.js`). A los extremos hay **dos flechas** (`.marquesina__flecha`) para saltar de producto en producto. La portada de cada card es un `<button class="marquesina__abrir">` que abre el **modal de piezas** (`#modal-conjunto`) con las 2 prendas que completan el conjunto, sus precios y botones "Agregar". Ver subsección siguiente, §7.10 y §7.11. |
| Nosotros | `#nosotros` | `.about__img` (foto real `assets/image/historia/historia.png`, 598x798 vertical, con `object-fit: cover` y **zoom sutil contenido** al hover) + `.about__text`. |
| Footer | — | Marca, enlaces y redes (logos de Instagram, WhatsApp y Facebook en `.footer__icons`, imágenes PNG de `assets/image/redes_sociales/`). |

**Logo:** se escribe `STR<span>EETS</span>` (el `span` cambia de color para el efecto bicolor). Aparece en header y footer.

**Botón flotante de WhatsApp:** hay un `<a class="whatsapp-float">` **fijo abajo a la derecha**
(56 px, circular, con el logo `whatsapp.png`) siempre visible en toda la página; abre
`https://wa.me/56975608197?text=...` en una pestaña nueva con el mensaje prefijado
"Hola STREETS 👋 Quiero hacer una consulta". Su `z-index` (90) queda por debajo del header (1000)
y del drawer (1200), así que no tapa los paneles abiertos.

### Fondo del hero (`<picture>` + AVIF, ya **no** es `background-image`)
```html
<!-- index.html, <head>: arranca la descarga antes de parsear los CSS -->
<link rel="preload" as="image" type="image/avif" fetchpriority="high"
      imagesrcset="assets/image/hero/streets-960.avif 960w, … 1280w, … 1920w, … 2560w"
      imagesizes="100vw">

<!-- index.html, dentro de #inicio -->
<div class="hero__bg" aria-hidden="true">
    <picture>
        <source type="image/avif" sizes="100vw" srcset="…960w, …1280w, …1920w, …2560w">
        <img class="hero__foto" src="assets/image/hero/streets-1280.jpg" alt=""
             width="1280" height="853" fetchpriority="high" decoding="async">
    </picture>
</div>
```
```css
.hero__bg {                 /* degradados + LQIP; la foto NO va aquí */
    position: absolute; inset: 0;
    background:
        radial-gradient(circle at 20% 30%, rgba(255,255,255,.06), transparent 45%),
        radial-gradient(circle at 80% 70%, rgba(255,255,255,.04), transparent 40%),
        url("data:image/jpeg;base64,…"),                       /* LQIP 64 px, ~820 bytes */
        linear-gradient(160deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%); /* respaldo */
    background-size: cover; background-position: center; background-repeat: no-repeat;
    z-index: -1;
}
.hero__foto { position: absolute; inset: 0; width: 100%; height: 100%;
              object-fit: cover; object-position: center; z-index: 0; }
.hero__bg::after {          /* velo oscuro ENCIMA de la foto */
    content: ''; position: absolute; inset: 0; z-index: 1; pointer-events: none;
    background: linear-gradient(rgba(10,10,10,.65), rgba(10,10,10,.75));
}
```
- **Por qué así (rendimiento):** el original `STREETS.jpg` pesa **7,5 MB** (4683x3122, JPEG q100).
  Servido como `background-image` se descubría **después** de parsear los CSS y con prioridad
  baja, así que en móvil la foto tardaba varios segundos. Ahora es un `<img>` con `srcset` que
  el navegador elige por tamaño (**~40–251 KB**), con **preload** + `fetchpriority="high"` y un
  **LQIP** de ~820 bytes que se ve al instante.
- **Los derivados** viven en `assets/image/hero/` (AVIF 960/1280/1920/2560 + JPEG 1280 de
  respaldo). Se generaron **sin tocar el original** (regla §5.5, excepción documentada):
  `magick STREETS.jpg -resize Nx -strip -colorspace sRGB PNG24:tmp.png` +
  `avifenc -s 4 -q 62 tmp.png streets-N.avif`. ⚠️ El encoder AVIF de ImageMagick saca archivos
  corruptos en gris: hay que usar `avifenc` aparte.
- **El `srcset`/`sizes` del preload debe coincidir EXACTO con el `<source>`**, o el navegador
  descarga la imagen dos veces. El `type="image/avif"` hace que los navegadores sin AVIF ignoren
  el preload y usen el JPEG del `<picture>`.
- **Orden de capas:** el `<img>` pinta **encima** del `background` de `.hero__bg`, por eso el
  velo oscuro va en `::after` (si estuviera en el `background`, la foto lo taparía). El LQIP y
  las luces urbanas quedan debajo de la foto, como respaldo.
- **Fundido:** `main.js` añade `.is-cargada` al `<img>` cuando termina de cargar →
  `animation: hero-aparece .3s ease both`. La opacidad base es 1, así que si el JS fallara la
  foto se ve igual (la animación solo suaviza el "pop"). Anulada en `prefers-reduced-motion`.
- **El header NO lleva foto** a propósito: es transparente arriba para que se vea el hero
  completo, sin una "banda" con otro recorte de la misma imagen. Al hacer scroll, `main.js`
  añade `.header.scrolled` → `rgba(10,10,10,.85)` + `backdrop-filter: blur(12px)` + borde.

### Foto del Lookbook (Catálogo)

El bloque grande del Lookbook (`#coleccion`) usa la foto real
`assets/image/otoño-invierno/trebol-barroco.jpg` (1024x443, JPEG original):

```html
<div class="lookbook__item lookbook__item--big lookbook__item--foto">
    <img class="lookbook__foto"
         src="assets/image/otoño-invierno/trebol-barroco.jpg"
         alt="Catálogo de STREETS"
         width="1024" height="443" decoding="async">
    <div class="lookbook__overlay">
        <h3>Catálogo</h3>
        <button type="button" class="btn btn--ghost" id="catalogo-toggle"
                aria-expanded="false" aria-controls="catalogo">Explorar</button>
    </div>
</div>
```

- **Relleno con recorte:** `.lookbook__foto` va absoluta (`inset: 0`) con `object-fit: cover` y
  `object-position: center`, de modo que **llena el bloque sin deformarse** (recorta lo que sobra).
  Como el bloque conserva su proporción apaisada (`aspect-ratio: 1024 / 443`) en tablet/desktop, la
  foto encaja sin recorte visible; en móvil el bloque es más alto (260 px) y sí recorta arriba/abajo.
- **⚠️ Ancho en móvil (bug corregido, §11-60):** `.lookbook__item--foto` lleva **`width: 100%`** y
  `.lookbook__item` lleva **`min-width: 0`**. Sin eso, en móvil la altura fija de 260 px + el
  `aspect-ratio: 1024/443` calculaban un ancho automático de **≈601 px** dentro de una columna de
  ~338 px: el bloque desbordaba a la derecha (página "rota" en el celular, con ~300 px de scroll
  horizontal) aunque en ≥768 px se viera bien. No quitar ninguna de las dos reglas. Ver §8-18.
- **Texto:** el `.lookbook__overlay` va **siempre** superpuesto al pie (`position: absolute;
  inset: auto 0 0 0`), sobre la foto, en todas las vistas (igual que Accesorios).
- **Hover:** el `::before` con zoom se anula en este bloque; en su lugar, `.lookbook__foto` hace un
  **zoom sutil** como el de Accesorios (`transform: scale(1.06)`, `transition: .6s`), **contenido
  dentro del bloque**: el `overflow: hidden` de `.lookbook__item` lo recorta, así que la imagen
  crece **sin salirse** del contenedor (antes se usaba `overflow: visible`, que la dejaba asomar por
  fuera). El overlay (texto/botón) **no** se escala (es hermano, no hijo), así que queda fijo.
  (Ver §11-30.)
- La foto se sirve **original**, sin redimensionar ni recomprimir. El fondo `#050505` del bloque
  cubre la espera de carga.
- **Botón "Explorar":** es un `<button id="catalogo-toggle">` que abre/cierra el catálogo
  desplegable (ver subsección siguiente). Lleva `aria-expanded` + `aria-controls="catalogo"`.

### Foto del bloque Accesorios

El bloque Accesorios del Lookbook (`#coleccion`) usa la foto real
`assets/image/nuestra_historia/1_ce2adda5-cfe9-4e8c-a7ee-0c66aef9ed7d.png` (598x798, PNG,
**vertical**):

```html
<div class="lookbook__item lookbook__item--img">
    <img class="lookbook__img"
         src="assets/image/nuestra_historia/1_ce2adda5-cfe9-4e8c-a7ee-0c66aef9ed7d.png"
         alt="Accesorios de STREETS"
         width="598" height="798" decoding="async">
    <div class="lookbook__overlay">
        <h3>Accesorios</h3>
        <button type="button" class="btn btn--ghost" id="accesorios-toggle"
                aria-expanded="false" aria-controls="accesorios-catalogo">Explorar</button>
    </div>
</div>
```

- **Relleno con recorte:** `.lookbook__img` va absoluta (`inset: 0`) con `object-fit: cover` y
  `object-position: center`, de modo que la foto vertical **llena el bloque sin deformarse**
  (recorta lo que sobra). A diferencia de Catálogo, aquí **sí** se recorta (allí la
  proporción natural era requisito; aquí el objetivo es rellenar el bloque).
- **Sombreado:** un `::after` superpone un velo con degradado
  (`linear-gradient(to top, rgba(0,0,0,.82), rgba(0,0,0,.30) 45%, rgba(0,0,0,.40))`) para que el
  texto y el botón se lean sobre la foto.
- **Hover:** zoom sutil (`scale(1.06)`, `transition: .6s`) en la imagen, como en el resto del
  Lookbook. El velo y el overlay **no** se escalan (son hermanos, no hijos), así que quedan fijos.
- **Texto:** `.lookbook__item--img .lookbook__overlay` va **siempre** absoluto al pie
  (`inset: auto 0 0 0`), sobre la imagen, en todas las vistas.
- Se anula el `::before` con degradado para este bloque. La foto se sirve **original**, sin
  renombrar ni recomprimir; el fondo `#050505` cubre la espera de carga.

### Catálogos desplegables (Catálogo y Accesorios)

Al pulsar "Explorar" en el bloque Catálogo se despliega un panel a lo ancho, debajo
del Lookbook, con **todas las prendas** (7 nuevas + las 5 de Destacados = **12**). `catalogo.js`
lo puebla desde el array `PRODUCTOS`; **agregar una prenda = añadir un objeto**.

Al pulsar "Explorar" en el bloque **Accesorios** se despliega **otro panel** igual, con las **3
piezas** de `assets/image/accesorios/` (Billetera, Bolso y Cinturón), poblado desde el array
`ACCESORIOS`. Ambos paneles comparten las clases `.catalogo`/`.catalogo__grid` y el mismo helper
`montarCatalogo()` de `catalogo.js`.

```html
<div class="catalogo" id="catalogo" aria-hidden="true" inert>
    <div class="catalogo__inner">
        <div class="catalogo__grid" id="catalogo-grid"><!-- Lo renderiza catalogo.js --></div>
    </div>
</div>

<div class="catalogo" id="accesorios-catalogo" aria-hidden="true" inert>
    <div class="catalogo__inner">
        <div class="catalogo__grid" id="accesorios-grid"><!-- Lo renderiza catalogo.js --></div>
    </div>
</div>
```

- **Abrir/cerrar:** `catalogo.js` alterna la clase `.abierto` y gestiona `aria-hidden` +
  `inert` + `aria-expanded` (y cambia el texto del botón "Explorar" ↔ "Cerrar").
- **Despliegue suave:** `.catalogo` usa `grid-template-rows: 0fr → 1fr` (el contenido vive en
  `.catalogo__inner` con `min-height: 0` y `overflow: hidden`) + `opacity`. Así la transición
  anima hasta la altura real, sin trucos de `max-height`. Anulado con `prefers-reduced-motion`.
- **Grilla:** mobile-first **2 columnas** → **3** en tablet (≥768) → **4** en desktop (≥1024).
- **Cards:** mismo diseño que Destacados (`.card`, carrusel de fotos con flechas, etiqueta,
  precio y "Agregar"); **no** abren modal de detalle. El botón "Agregar" funciona
  por **delegación de eventos** en `carrito.js`; el carrusel se inicializa con
  `inicializarCarruseles()` de `carrusel.js`.
- Las fotos nuevas viven en `assets/image/catalogo_completo/` y se usan **tal cual**
  (`.jpg`/`.png`), sin recomprimir. Ojo: **nunca** volver a ponerles `.webp` (19 eran JPEG
  renombrados; servir `.webp` rompe la carga). Las dimensiones no se fijan en el HTML: el CSS
  ya las clava con `position: absolute; inset: 0; width/height: 100%`.
- Las fotos de **Accesorios** viven en `assets/image/accesorios/` (`billetera1/2.jpg`,
  `bolso1/2.jpg` y `cinturon.png`). Los dos `bolso*.webp` originales eran JPEG y se renombraron
  a `.jpg`; `cinturon.png` es PNG real.

### Estructura de las tarjetas de producto

**Estructura mínima** (sin fotos; hoy **ningún producto la usa**, pero los degradados
`.card__img--1…5` se conservan como respaldo si una foto no carga):
```html
<article class="card">
    <div class="card__img card__img--2"></div>   <!-- degradado CSS de respaldo -->
    <div class="card__body">
        <span class="card__tag">Popular</span>    <!-- etiqueta; position: absolute -->
        <h3 class="card__title">Hoodie "Barrio Sur"</h3>
        <p class="card__price">$29.990</p>
        <button class="btn btn--small">Agregar</button>
    </div>
</article>
```

**Los 5 productos** (fotos reales + carrusel; misma estructura):
```html
<article class="card">
    <div class="card__img card__img--1 card__carrusel" data-carrusel
         role="group" aria-label="Fotos de la Polera Oversize BLACK">
        <img class="card__foto is-activa" src="assets/image/productos/…443.jpg"
             alt="…" width="683" height="1024">          <!-- visible -->
        <img class="card__foto" src="assets/image/productos/…451.jpg"
             alt="…" width="683" height="1024">          <!-- oculta: opacity 0 -->
        <button class="card__flecha card__flecha--prev" type="button"
                aria-label="Ver imagen anterior">‹</button>
        <button class="card__flecha card__flecha--next" type="button"
                aria-label="Ver imagen siguiente">›</button>
    </div>
    <div class="card__body"> … </div>
</article>
```
El producto 2 (`card__img--2`) usa las fotos `SEPTIEMBRE09TREINO9340.jpg` y
`SEPTIEMBRE09TREINO9346.jpg`; el producto 3 (`card__img--3`), `SEPTIEMBRE09TREINO9879.jpg`
y `SEPTIEMBRE09TREINO9886.jpg`; el producto 4 (`card__img--4`), `pomps-002B.jpg` y
`pomps-int-polera-002.jpg`; el producto 5 (`card__img--5`), `SEPTIEMBRE09TREINO10050.jpg` y
`SEPTIEMBRE09TREINO10065.jpg`. Los degradados `.card__img--1…5` se conservan como respaldo por si
una foto no carga.

**Selector de talla:** en las prendas con talla, entre el precio y el botón "Agregar" va un
contenedor vacío que rellena `tallas.js`:
```html
<div class="tallas" data-tallas data-talla-tipo="superior"></div>
<!-- o data-talla-tipo="inferior" para pantalones/jeans -->
```
`tallas.js` lo rellena con las píldoras (`role="radiogroup"`) y deja el botón "Agregar"
deshabilitado ("Elegir talla") hasta elegir una. **Conjuntos con dos tallas** (p. ej. "Conjunto
Mezclilla Azul": chaqueta + pantalón) llevan **dos** `<div class="tallas">` seguidos (con
`data-talla-etiqueta="Chaqueta"` / `"Pantalón"`), y el botón espera a las dos ("Elegir tallas"),
guardando la talla combinada (`"M · 32"`). En las cards del catálogo y en las piezas del modal lo
genera el JS (`catalogo.js` / `modal-conjunto.js`); en Destacados va escrito en el HTML.

- `.card__img` mide **300 px** de alto (antes 260) para que las fotos verticales 2:3 respiren.
  Dentro del carrusel de Destacados pasa a `aspect-ratio: 4 / 5` (ver más abajo).
- `.card__foto` va absoluta, `object-fit: cover`; el fundido es por `opacity` y `.is-activa`.
- Las flechas `.card__flecha` son **chevrons SVG inline** (18 px, `stroke-width: 2`, `currentColor`;
  nunca glifos `‹ ›`, que se veían borrosos), **sin fondo ni borde**, con
  `filter: drop-shadow(0 1px 3px rgba(0,0,0,.85))` para leerse sobre fotos claras y **40×40 px**
  de área táctil (visible 18 px). En **desktop con mouse** (`@media (hover: hover) and
  (pointer: fine)`) están **ocultas** (`opacity: 0` + `pointer-events: none`) y aparecen al
  `:hover` o al `:focus-within` de `.card`; en **táctil** (`@media (hover: none)`) quedan siempre
  visibles con `opacity: .8`. Llevan `z-index: 2` sobre las fotos y `:focus-visible` con contorno.
  La lógica está en `carrusel.js` (§7.6).
- `data-img` del botón "Agregar" de **todas las tarjetas** apunta a la **ruta de su primera foto**
  (el carrito la dibuja como `<img>`).
- El **único `<span>`** de cada tarjeta es `.card__tag` (etiquetas: Nuevo / Popular / Edición / Nuevo / Nuevo).
- **Abrir detalle:** las cards de Destacados, Catálogo y Accesorios **no** abren modal. Solo
  la marquesina "Nueva Colección" abre el modal de piezas (ver §7.11).

### Carrusel apilado (stacked) de Destacados (`#destacados`)
```html
<div class="destacados__carrusel" role="region" aria-roledescription="carrusel"
     aria-label="Productos destacados">
    <div class="destacados__escena">
        <button class="destacados__flecha destacados__flecha--prev" …>…</button>
        <div class="destacados__viewport">
            <div class="destacados__track" id="destacados-track">
                <div class="destacados__espaciador" aria-hidden="true"></div>
                <!-- 5 article.card -->
                <div class="destacados__espaciador" aria-hidden="true"></div>
            </div>
        </div>
        <button class="destacados__flecha destacados__flecha--next" …>…</button>
    </div>
    <div class="destacados__puntos" role="group" aria-label="Ir al producto"></div>
</div>
```
- **Apilado en capas**: con `data-listo="si"` el `.destacados__track` pasa a `display: grid` y las
  5 cards comparten la misma celda (`grid-area: 1/1`, `place-items/justify-content: center`). Cada
  card recibe `data-pos` (su offset respecto a la activa) y el CSS la apila:
  - `data-pos="0"` (activa): `scale(1)`, `z-index: 30`, `opacity: 1`, sombra pronunciada.
  - `data-pos="±1"` (adyacentes): `translateX(±32%) scale(.9)`, `z-index: 20`, `opacity: .75`, `brightness(.75)`.
  - `data-pos="±2"` (exteriores): `translateX(±56%) scale(.75)`, `z-index: 10`, `opacity: .4`, `brightness(.5)`.
  - `data-pos="±3"/"±4"` (ocultas): `opacity: 0`, `z-index: 0`, `pointer-events: none`.
- **Transición**: `transform / opacity / filter / box-shadow` con `.5s ease-out` en
  `.destacados__track .card`, para que al cambiar de card se deslicen y escalen suaves.
- **Controles**: flechas circulares laterales (44 px, `z-index: 40` por encima de las cards; solo
  visibles en desktop con hover), puntos debajo (uno por card, generados por JS), teclado
  (`← →`, `Inicio`, `Fin`) y **swipe táctil** con el dedo en el celular/tablet. Clic en una card
  lateral la trae al centro.
- **Swipe táctil** (§7.7): se desliza el dedo a los lados para pasar de card (no hay scroll
  horizontal nativo en el modo apilado). El gesto lo maneja `destacados.js` con Pointer Events y
  solo responde a dedo/lápiz (el mouse sigue con flechas/puntos/teclado). **Solo se mueve la card
  activa** bajo el dedo: el resto del abanico queda quieto. Si el gesto no cambia de card, esta
  vuelve con un snap-back de 250 ms; si cambia, la transición CSS de 500 ms la lleva a su nuevo
  puesto a la vez que recoloca el abanico (igual que con las flechas). Con
  `prefers-reduced-motion` el cambio y el retorno son instantáneos.
- **Área táctil de los puntos:** el punto visible sigue midiendo 8 px, pero un `::before` con
  `inset: -14px -7px` da ~36 px de alto de zona pulsable; en móvil el `gap` de
  `.destacados__puntos` sube a 14 px para que dos zonas vecinas no se solapen.
- **Finito**: en la primera/última card la flecha correspondiente queda `disabled` y el swipe
  hacia ese lado se resiste (la card se mueve solo un 35 % y no cambia). Arranca en la **3.ª card**
  para que el abanico se vea completo.
- Medidas: `--destacados-ancho: min(62vw, 380px)`, escena `max-width: 808px`. La foto de estas
  cards usa `aspect-ratio: 4 / 5`; el resto de `.card__img` sigue con 300 px.
- **Fallback sin JS**: sin `data-listo` el `.destacados__track` sigue siendo un `flex` con
  scroll-snap horizontal (`x mandatory`), así que el carrusel sigue desplazable sin JS.

### `style.css` — orden de secciones
`:root` (variables) → Reset → Botones → Header → Hero → Secciones genéricas → Destacados →
Colección/Lookbook → Nosotros → Footer → **Responsive** (`@media min-width: 768px` y `1024px`)
→ **Accesibilidad** (`@media prefers-reduced-motion`).

### Variables CSS (`:root`)
```css
--bg:#0a0a0a; --surface:#141414; --surface-2:#1a1a1a;
--text:#f5f5f5; --text-soft:#9a9a9a; --white:#ffffff;
--border:#262626; --accent:#ffffff;
--font-display:'Anton',sans-serif; --font-body:'Inter',sans-serif; --font-pixel:'VT323',monospace;
--font-hero:'Bahiana','VT323',cursive;
--container:1200px; --radius:14px; --transition:.3s ease;
```

### Marquesina infinita (Nueva Colección) + modal de conjunto

```html
<section class="section marquesina" id="nueva-coleccion">
    <div class="container">
        <div class="section__head">
            <h2 class="section__title">Nueva Colección</h2>
            <p class="section__desc">Los nuevos conjuntos, en movimiento.</p>
        </div>
    </div>
    <div class="marquesina__escena" role="region" aria-roledescription="carrusel"
         aria-label="Nueva colección">
        <button class="marquesina__flecha marquesina__flecha--prev" type="button"
                aria-label="Ver conjunto anterior" aria-controls="marquesina-track">…</button>
        <div class="marquesina__viewport">
            <div class="marquesina__track" id="marquesina-track"><!-- Lo renderiza marquesina.js --></div>
        </div>
        <button class="marquesina__flecha marquesina__flecha--next" type="button"
                aria-label="Ver conjunto siguiente" aria-controls="marquesina-track">…</button>
    </div>
</section>
```

- **Marquesina continua:** el movimiento lo controla `marquesina.js` con **scroll horizontal**
  (`viewport.scrollLeft`) animado con `requestAnimationFrame` (~38 px/s). El track
  (`display: flex; width: max-content`) **se duplica 2 veces** (3 sets = 18 cards) para que el
  bucle no deje huecos en pantallas anchas; las copias van con `aria-hidden="true"` y
  `tabindex="-1"` (sin `inert`, que bloquearía el `:hover`/zoom). Cada card lleva `margin-right`
  (no `gap`) para que la medida de un set sea exacta.
- **Flechas laterales:** dos botones circulares (`.marquesina__flecha--prev/--next`) a los extremos
  que saltan **exactamente una card** (ancho + margen) con easing (~450 ms) y envuelven el bucle sin
  salto visible (`envolver()` devuelve la posición al rango `[0, anchoSet)` al cruzar el límite).
- **Pausa al interactuar:** al pasar el mouse (solo puntero fino) por encima o al tocar/deslizar en
  móvil; se reanuda al salir. La pausa se evalúa **en vivo** cada frame (`escena.matches(':hover')`),
  sin flags que puedan quedarse pegados. Durante la pausa se puede abrir el modal o agregar al carrito.
- **Portada clicable:** la foto de cada card es un `<button class="marquesina__abrir">` (no un
  `div`), así abre el modal también con teclado/lectores de pantalla. Lleva la etiqueta
  `.marquesina__ver` ("Ver conjunto") que aparece al hover/foco, y la foto hace un **zoom sutil**
  al hover/foco (`scale(1.06)`, contenido por el `overflow: hidden` de `.card`), como el resto de
  la página. Cada card puede llevar un `object-position` propio (campo `posicion` de `CONJUNTOS`);
  la de "Conjunto Mujer Blanco" usa `50% 0%` para que se vea la cara.
- **Modal de piezas** (`#modal-conjunto`, overlay `#modal-overlay`, z-index 1110/1100 → debajo del
  drawer 1200, encima del header 1000): al pulsar la portada, `modal-conjunto.js` muestra el título
  y precio del conjunto + una grilla (`.modal__grid`, 1 col. móvil → 2 en ≥640px) con las **2
  piezas** (foto, nombre, precio y "Agregar") y un botón "Agregar el conjunto completo". Cierre por
  ✕, clic en el overlay o `Escape`; foco atrapado y devuelto al botón que lo abrió; `body.no-scroll`
  mientras está abierto (Lenis se detiene vía `scroll.js`). Para que el **clic fuera del panel**
  cierre el modal, `.modal` es `pointer-events: none` y `.modal__inner` `auto` (más un respaldo
  `e.target === modal` en JS). La ventana es grande
  (`max-width: 900px`, `max-height: 92dvh`) y **sin barra de scroll visible**: las fotos usan
  `height: clamp(200px, 40dvh, 360px)` (más bajas en móvil) y el panel lleva
  `scrollbar-width: none` + `::-webkit-scrollbar { display: none }`.
- **Carrito:** los botones "Agregar" (conjunto y piezas) llevan `data-*` y los maneja `carrito.js`
  por delegación; al agregar desde el modal, este se cierra y el drawer se abre por encima.
- **`prefers-reduced-motion`:** el auto-avance **NO** se detiene (la sección "en movimiento" avanza
  siempre); la preferencia solo hace que las flechas salten **sin easing** (instantáneo).

---

## 7. JavaScript

### 7.1 `main.js` (script clásico) — interacciones base
- **Menú hamburguesa:** helper `setMenu(abierto)` que deja SIEMPRE sincronizado el estado completo:
  alterna `.active` en `#nav`, `#nav-toggle` y en `body` (clase `.no-scroll`, que bloquea el scroll
  de la página detrás del panel móvil) y actualiza `aria-expanded` / `aria-label`. Se cierra al
  pulsar un enlace, al hacer clic fuera o con el botón.
- **Header con scroll:** añade la clase `.scrolled` a `#header` cuando `window.scrollY > 50`.
- **Enlace activo:** al hacer scroll, marca `.activo` en el `.nav__link` de la sección visible.
  También se ejecuta **una vez al cargar** (por si la página recarga con scroll).
- Los dos listeners de `scroll` usan `{ passive: true }`.
- **Foto del hero:** añade `.is-cargada` a `.hero__foto` cuando la imagen termina de cargar (o al
  instante si ya estaba en caché, comprobando `complete && naturalWidth`), para el fundido de
  300 ms del CSS (§6, §11-62). Si el `<img>` no existe (páginas de respaldo), no hace nada.
- Al cruzar el breakpoint a desktop (`matchMedia('(min-width: 1024px)')`) se cierra el menú por si
  quedó abierto (evitaría que `body.no-scroll` deje la página sin scroll en desktop).

### 7.2 ~~`title-anim.js`~~ (eliminado)
- La **animación del título del hero** (letras subiendo desde abajo con `splitText`) **se eliminó**.
  Ya no existe el archivo `title-anim.js` ni su `<script>` en `index.html` (ver §11-38/§11-39).
  El `h1.hero__title` queda **estático**, solo con su fuente (`--font-hero`).

### 7.3 `cards-anim.js` (módulo ES) — entrada del carrusel de DESTACADOS
- Anima la **opacidad del `.destacados__track` completo** (no cada card) al entrar la sección en
  pantalla (`opacity: 0 → 1`, `duration: 700`, `ease: 'outExpo'`), y se repite al volver a entrar.
- **Por qué el track y no las cards:** el carrusel apilado (`destacados.js`) fija la opacidad de
  cada card según su `data-pos`; animar las cards una a una chocaría con esas opacidades.
- **Disparo:** `IntersectionObserver` sobre `.destacados__viewport` (caja fija), `threshold: 0.2`.
- **Limpieza** (`onComplete`): borra `opacity` inline para dejar el estado final del CSS.
- Respeta `prefers-reduced-motion` (no hace nada si está activo).

### 7.4 `carrito.js` (módulo ES) — estado del carrito + drawer + checkout
- **Estado** en `localStorage` con clave `streets-carrito` (`{id, nombre, precio, img, talla?, cantidad}`);
  se guarda con `guardar()` en cada cambio y se lee con `cargar()` (con `try/catch` por JSON
  corrupto o modo privado).
- **Clave de línea por talla:** `claveItem(item)` devuelve `id::talla` cuando el item tiene
  `talla`, y `id` cuando no (accesorios, conjuntos completos y carritos antiguos). Así la misma
  prenda en tallas distintas queda en líneas separadas; las cantidades y el eliminar operan por
  esa clave (`data-clave` en el `<li>`).
- **Totales:** `subtotal`, `iva = Math.round(subtotal * 0.19)` (**IVA sumado al precio**) y
  `total = subtotal + iva`. Formato chileno con `Intl.NumberFormat('es-CL', {style:'currency', currency:'CLP'})` → `$19.990`.
- **Exporta** (los usa `pago.js`): `obtenerItems`, `obtenerTotales`, `vaciarCarrito`,
  `irAPaso`, `formatearCLP`. **NO importa de `pago.js`** (así no hay dependencia circular).
- **Drawer:** `abrirDrawer()` / `cerrarDrawer()` alternan `.active` en `#drawer` y
  `#drawer-overlay`, gestionan `inert` + `aria-hidden` y añaden `body.no-scroll` (se libera
  sólo si el menú móvil no está abierto). `Escape` lo cierra.
- **Pasos (01 → 02 → 03):** `irAPaso(n)` fija `#drawer.dataset.paso`, oculta/muestra las
  vistas (`.drawer__view[hidden]`), marca `.is-active` / `.is-done` en los pasos, cambia el
  título y llama a `sincronizarResumen()`.
- **Pies fijos** (son hermanos del `.drawer__view`, no están en el scroller):
  - `#cart-summary` → sólo en **paso 1** y con productos.
  - `#pay-actions` (nota + `#pay-btn` + `#back-cart`) → sólo en **paso 2** y con productos.
  - Ambos los controla `sincronizarResumen()`; `pintar()` lo llama, así que vaciar el carrito
    desde el paso 2 también oculta el pie de pago.
- **Render (`pintar()`):** badge del header (unidades, `99+` sobre 100), lista con *escaping*
  de HTML (cada línea muestra su talla como `Talla: M` / `Talla: 32` cuando la tiene), estado
  vacío, totales y etiqueta `Pagar $23.788` (la lee `pago.js`).
- **Botones "Agregar":** usan **delegación de eventos** sobre `document`
  (`e.target.closest('.btn[data-id]')`), así funcionan también en las cards que `catalogo.js`
  renderiza después de cargar la página. Leen `data-id / data-nombre / data-precio / data-img`
  **y `data-talla`**, agregan, abren el drawer y muestran feedback temporal (`Agregado ✓` por
  1,4 s; al terminar vuelve a `data-etiqueta`, que es "Agregar" o "Elegir talla").
- **Carrito vacío ("Ver destacados"):** cierra el drawer y desplaza a la sección `#destacados`
  (con Lenis si está activo; si no, `scrollIntoView`). Al ser una sola página, esa sección
  siempre está presente.

### 7.5 `pago.js` (módulo ES) — formulario de tarjeta + confirmación
- **Modo demo** (constante `DEMO_PAGO`, hoy `true`): prellena los campos con datos falsos
  (`4111 1111 1111 1111`, `PEDRO GARCIA`, `12/30`, `123`) y **relaja las validaciones** (cada
  `validarXxx` devuelve válido de inmediato, sin Luhn ni vencimiento). Con `DEMO_PAGO = false`
  se restaura la validación real. Es para la demo del trabajo; quitar/cambiar antes de entregar.
- **Formato en vivo** (evento `input`): número en bloques de 4 (máx. 19), titular en
  mayúsculas (`[A-ZÁÉÍÓÚÜÑ0-9 .-]`), vencimiento `MM/AA` y CVV de 3–4 cifras; **reposiciona
  el cursor** (`setSelectionRange`) para que el formato no lo devuelva al principio.
- **Validaciones** (se ejecutan al `blur` y todas juntas en el `submit`):
  - Número: no vacío → ≥ 13 dígitos → **algoritmo Luhn**.
  - Vencimiento: formato `MM/AA`, mes 01–12 y **no vencida** (compara con `new Date()`).
  - CVV: 3 o 4 dígitos. Titular: obligatorio y ≥ 4 caracteres.
- **Vista previa de la tarjeta** (`#pv-numero`, `#pv-titular`, `#pv-vence`) con
  `•••• •••• •••• ••••` por defecto.
- **Pago simulado:** `submit` (botón `form="pay-form"` que vive **fuera** del `<form>`,
  en `#pay-actions`) → spinner 1,6 s → `confirmarPedido()` que genera el número
  `STR-2026-XXXX`, **vacía el carrito**, va al paso 3 y anima la confirmación con anime.js
  (`set` + `animate`, limpieza manual de estilos inline en `onComplete`).
- Respeta `prefers-reduced-motion` (en ese caso no anima; sólo cambia el contenido).
- Mensajes de error (texto exacto, con acentos): `Ingresa el número de la tarjeta.`,
  `Ese número no es válido, revísalo.`, `El número debe tener al menos 13 dígitos.`,
  `Esta tarjeta está vencida.`, `El mes debe ir entre 01 y 12.`,
  `El CVV son 3 o 4 dígitos.`

### 7.6 `carrusel.js` (módulo ES) — carrusel de fotos de producto
- Se aplica a **todos los `[data-carrusel]`** (hoy los 5 productos). Requiere al menos
  2 `.card__foto`; si no, no hace nada.
- **Sin auto-avance**: las fotos quedan **estáticas** y solo cambian al pulsar una flecha
  (`.card__flecha--prev` / `--next`). Índice circular.
- Las flechas son `<button type="button">` con `aria-label`; no hay temporizadores ni listeners
  de hover/foco que pausar.
- Con **`prefers-reduced-motion`**: el CSS anula el fundido de `.card__foto` (cambio instantáneo);
  las flechas siguen funcionando.
- No toca `transform` ni `opacity` de `.card` → **no choca** con `cards-anim.js` (gotchas §8.4/§8.5)
  ni con el hover de elevación.
- **Exporta `inicializarCarruseles(raiz = document)`** y lo ejecuta una vez al cargar. `catalogo.js`
  lo importa y lo vuelve a llamar sobre su grilla para inicializar los carruseles que genera; cada
  bloque se marca con `data-carrusel-inicializado` para no duplicar listeners.

### 7.7 `destacados.js` (módulo ES) — carrusel apilado (stacked) de Destacados
- Genera los **puntos** (un `<button>` por card, con `aria-label` `Ir a <título>` y `aria-current`
  en el activo) y los inserta en `.destacados__puntos`.
- **Posición por índice**: mantiene `indiceActual` y asigna a cada card `data-pos = i - indiceActual`
  (offset). El CSS usa ese atributo para apilarlas en capas (z-index, scale, opacity, translateX).
- **`actualizar()`**: reparte `data-pos`, marca `aria-hidden="true"` en las cards no activas y
  sincroniza puntos (`is-activo`) y `disabled` de las flechas (finito: primera/última).
- **Flechas** (`← →`): cambian `indiceActual` ± 1. **Teclado:** `← →`, `Inicio`, `Fin`.
- **Clic en una card lateral** la trae al centro (salvo que el clic sea en un botón o enlace).
- **Swipe táctil** (Pointer Events, solo `pointerType` `touch`/`pen`; el mouse se ignora):
  - `pointerdown` sobre el track inicia el gesto (solo el puntero primario y uno a la vez) y
    guarda la **card activa** (`cards[indiceActual]`), que es la única que se va a mover.
  - A los **10 px** (`DECISION`) se decide: si `|dx| > |dy| * 1.2` es horizontal y lo maneja el
    carrusel; si no, el gesto se cancela, la card vuelve a su sitio y la página scrollea normal
    (el CSS pone `touch-action: pan-y pinch-zoom` en `.destacados__escena` para que el navegador
    no se quede el gesto horizontal).
  - Mientras se arrastra se aplica `translateX` **solo a la card activa** (con `transition: none`),
    **nunca al track**: las demás cards del abanico quedan quietas. El desplazamiento se limita a
    `TOPE = .32` del `offsetWidth` de la card (un puesto), así nunca se pasa de su destino. En la
    primera/última card el arrastre hacia el lado imposible se multiplica por `.35` (resistencia).
  - Al soltar (`pointerup`): cambia de card si el arrastre llegó a **40 px** (`UMBRAL`) o si fue un
    **flick** (≥18 px en menos de 260 ms) y hay card a ese lado (finito, sin bucle).
    `pointercancel` cancela el gesto.
  - **Si cambia:** se borran `transform`/`transition` inline de la card y se llama a `irA(destino)`;
    la transición CSS de 500 ms lleva la card a su nuevo puesto a la vez que recoloca el abanico.
  - **Si no cambia:** `volverCard(card, true)` devuelve la card con `.25s ease-out` y limpia el
    `style` inline (instantáneo con `prefers-reduced-motion`). Un contador `tokenVolver` invalida
    limpiezas pendientes si ya empezó otro gesto.
  - **Supresión del clic:** un `click` en fase de captura sobre `.destacados__carrusel` se anula si
    ocurre dentro de los **350 ms** posteriores a un swipe **y** el arrastre superó los 18 px
    (`UMBRAL_FLICK`), con el objetivo dentro del track, para que el gesto no active sin querer
    "Agregar", una talla o las flechas de foto. Un toque con temblor no anula el clic.
- **Arranque:** `actualizar()` + `data-listo="si"`; arranca en la **3.ª card** (`indiceInicial = 2`)
  para que el abanico se vea completo.
- **`prefers-reduced-motion`:** lo maneja la CSS (`transition: none` en `.destacados__track .card`);
  el swipe sigue funcionando pero el snap-back es instantáneo (lo comprueba `destacados.js`).

### 7.8 `scroll.js` (módulo ES) — scroll suave con Lenis
- Importa `Lenis` desde `./vendor/lenis.mjs`. Bajo `prefers-reduced-motion` **no** se inicializa
  (queda el scroll nativo; la CSS ya pone `scroll-behavior: auto` en ese caso).
- Al activarse, desactiva el `scroll-behavior: smooth` nativo (`document.documentElement.style.scrollBehavior = 'auto'`) para que no compita con Lenis, y crea la instancia con `lerp: 0.1` y `allowNestedScroll: true` (deja que el drawer del carrito y el carrusel se desplacen por su cuenta).
- **Bucle rAF** propio: `raf(time) → lenis.raf(time)`.
- **Enlaces de ancla** (`a[href^="#"]` con destino real): `preventDefault()` + `lenis.scrollTo(objetivo)`. Antes de desplazar, si el body **no** tiene `no-scroll`, llama `lenis.start()` (por si el menú móvil se acaba de cerrar y Lenis sigue detenido por el observer).
- **Integración con `no-scroll`:** un `MutationObserver` sobre la clase de `<body>` llama
  `lenis.stop()`/`lenis.start()` al abrir/cerrar el menú móvil o el drawer.
- **Expone** `window.lenis` para que otros módulos (p. ej. `carrito.js`, botón de carrito vacío)
  puedan desplazar con Lenis (`window.lenis?.scrollTo(...)`).

### 7.9 `catalogo.js` (módulo ES) — catálogos desplegables del Lookbook
- Define el array **`PRODUCTOS`** (prendas): **12** = 7 nuevas (`catalogo_completo/`:
  Polera Rosada, Polera Azul, Hoodie Negro, Perfect hoodie negro, Conjunto Mezclilla Azul,
  Pantalón Mezclilla Azul y Polera con Diseño Azul) + las 5 de Destacados (con sus mismos `id`
  para que el carrito las una). Cada producto: `{ id, nombre, precio, tag?, talla?, tallas?,
  etiquetasTalla?, fotos[] }`; `fotos[0]` es la portada y la miniatura del carrito. `talla` es
  `'superior'` (poleras, hoodies, chaquetas) o `'inferior'` (pantalones/jeans).
- **Conjuntos con dos tallas:** el "Conjunto Mezclilla Azul" (chaqueta + pantalón) lleva
  `tallas: ['superior', 'inferior']` + `etiquetasTalla: ['Chaqueta', 'Pantalón']`: su card muestra
  **dos selectores** y el botón "Agregar" espera a las **dos** tallas ("Elegir tallas" → "Agregar").
  La talla se guarda combinada (`"M · 32"`). Lo resuelve `selectoresTallasHTML(p)` (pinta 0, 1 o N
  `.tallas[data-tallas]`) + el gating multi-selector de `tallas.js` (§7.12).
- **Ids únicos:** el `id` es la clave del carrito (`id::talla`), así que **no puede repetirse**
  entre dos productos distintos. Aquí el conjunto y el pantalón de mezclilla son
  `conjunto-mezclilla-azul` y `pantalon-mezclilla-azul` justo para no chocar con los de
  `marquesina.js` (`conjunto-mezclilla`, `pantalon-mezclilla`), que son otros productos y otros
  precios. Ver §8-19.
- Define el array **`ACCESORIOS`** (3 piezas de `assets/image/accesorios/`): Billetera ($9.990),
  Bolso ($19.990) y Cinturón ($12.990), con la misma forma `{ id, nombre, precio, tag?, fotos[] }`.
- **Ojo con el "Hoodie Verde":** sus fotos `hoodie_verde1/2.jpg` son **byte a byte** las mismas
  que `productos/SEPTIEMBRE09TREINO10050.jpg` y `…10065.jpg`, o sea el producto **"Perfect Hoodie"**
  (id `valparaiso`) que ya está en Destacados. Por eso **no** va como card aparte: sus dos vistas
  nuevas (`hoodie_verde3/4.jpg`) se añadieron a `valparaiso`, que así tiene **4 fotos**. Antes de
  añadir una prenda, comparar hashes con lo ya existente para no duplicar productos.
- **Render:** genera el HTML de cada `.card` (mismo diseño que Destacados: `.card__img card__carrusel`
  con `[data-carrusel]`, `.card__foto`, flechas, `.card__tag`, `.card__title`, `.card__price`,
  los selectores `.tallas[data-tallas]` (`selectoresTallasHTML(p)`: 0, 1 o 2) y botón "Agregar"
  con `data-*`) con
  `crearCard()` y lo vuelca en la grilla correspondiente. Las cards
  **no** abren modal. Los arrays **`PRODUCTOS`** y **`ACCESORIOS`** son locales de este módulo. El
  helper **`montarCatalogo(gridId, botonId, catalogoId, productos)`** renderiza + conecta el toggle
  y se llama dos veces: `montarCatalogo('catalogo-grid', 'catalogo-toggle', 'catalogo', PRODUCTOS)`
  y `montarCatalogo('accesorios-grid', 'accesorios-toggle', 'accesorios-catalogo', ACCESORIOS)`.
  Luego llama a `inicializarCarruseles(grid)` e `inicializarTallas(grid)`.
- Las `<img>` **no** llevan `width`/`height` porque el CSS las clava
  (`position: absolute; inset: 0; width/height: 100%`). La portada (`fotos[0]`) va con
  `loading="eager"`; el resto, `lazy`.
- **Abrir/cerrar:** cada botón (`#catalogo-toggle` y `#accesorios-toggle`) alterna `.abierto` en
  su panel (`#catalogo` y `#accesorios-catalogo`), gestiona `aria-hidden` + `inert` +
  `aria-expanded` y cambia el texto "Explorar" ↔ "Cerrar".
- Importa `formatearCLP` de `carrito.js` e `inicializarCarruseles` de `carrusel.js` (sin
  dependencias circulares). El botón "Agregar" lo maneja `carrito.js` por delegación, así que
  aquí **no** hay que enlazar esos botones.
- Para **agregar una prenda** solo se añade un objeto a `PRODUCTOS`; para un **accesorio**, a
  `ACCESORIOS`. Las fotos deben quedar en `assets/image/catalogo_completo/` o
  `assets/image/accesorios/`, sin recomprimir. Si llegan como `.webp` **comprueba con `file` si
  son JPEG** y, en ese caso, **renómbralas a `.jpg`** (§11-35).
- Los **precios de las prendas/accesorios nuevos son orientativos** y están puestos a mano; se
  cambian en el array.

### 7.10 `marquesina.js` (módulo ES) — marquesina infinita "Nueva Colección"
- Define el array **`CONJUNTOS`** (fuente única): 6 conjuntos, cada uno con
  `{ id, nombre, precio, tag, portada, posicion?, piezas:[{id,nombre,precio,talla?,foto}, {…}] }`.
  `portada` es la foto del conjunto completo (la que se ve en la card) y `piezas` son las **2
  prendas** que lo completan (se muestran en el modal). Cada pieza lleva `talla: 'superior'`
  (chaquetas/polerones) o `'inferior'` (pantalones) para que el modal le muestre su selector. El
  campo opcional `posicion` fija el
  `object-position` de la portada (por defecto `50% 50%`); "Conjunto Mujer Blanco" usa
  `50% 0%` porque su foto es más estrecha (539×1033) y centrada se le recortaba la cara.
  Precios orientativos, editables aquí.
- **`ordenarConjuntos(lista)`** devuelve la lista ordenada poniendo **primero** los que incluyen
  `"conjunto"` en el nombre (hoy los 6; queda preparado por si se añaden piezas sueltas).
- **`crearCard()`** genera el HTML de cada `.card marquesina__card` (misma estética que las de
  Destacados): la portada es un `<button class="marquesina__abrir">` (abre el modal) con un
  `style="object-position: …"`, el cuerpo lleva `.card__tag`, `.card__title`, `.card__price` y el
  botón "Agregar" con `data-*` del **conjunto completo**.
- **Render + duplicado:** vuelca las 6 cards en `#marquesina-track` y luego **clona el set dos
  veces** (3 sets = 18 cards), marcando cada copia con `aria-hidden="true"` y `tabindex="-1"` en
  sus botones (sigue clicable y con hover; **sin `inert`**, que bloquearía el `:hover`/zoom).
- **Movimiento (scroll + rAF, no CSS):** un `requestAnimationFrame` mueve `viewport.scrollLeft`
  (~38 px/s) y `envolver()` devuelve la posición al rango `[0, anchoSet)` al cruzar el ancho de un
  set (el set se repite, así que el bucle es imperceptible). La posición se guarda en un **acumulador
  float** propio (`pos`) y se asigna a `scrollLeft` desde ahí: así la velocidad es exacta y no se
  atasca con el redondeo de `scrollLeft` (Chrome lo redondea a entero y un incremento sub-píxel
  podía no aplicarse). Si el usuario desliza a mano (rueda/táctil), el bucle adopta ese `scrollLeft`
  y sigue desde ahí. Mide `paso` (ancho de card + margen) y `anchoSet` con `getBoundingClientRect`
  y los recalcula en `resize`.
- **Flechas:** `.marquesina__flecha--prev/--next` llaman a `mover(±1)`, que anima `scrollLeft`
  una card con easing (~450 ms); si el destino se sale por la izquierda, salta un set antes de
  animar para poder ir hacia atrás en bucle. Con clics seguidos se acumula el destino.
- **Pausa:** se evalúa **en vivo** cada frame con `enPausa()` = `(puntero fino y
  escena.matches(':hover')) || toquePausa || body.no-scroll`. **No** usa flags de hover ni se pausa
  por foco: al hacer clic en una flecha esta conserva el foco y dejaba el bucle detenido; y un
  `pointerleave` perdido (página que se desplaza bajo el cursor) dejaba la pausa pegada. El
  `matches(':hover')` se repara solo. La pausa táctil (`touchstart`/`touchend`) reanuda a los 1,5 s
  y también se libera con `touchcancel`/`pointercancel`. El foco en una card no necesita pausa porque
  abrir el modal/drawer ya pone `body.no-scroll`. El **auto-avance NO depende de
  `prefers-reduced-motion`** (avanza siempre); esa preferencia solo hace que `mover()` salte sin
  easing.
- Importa `formatearCLP` de `carrito.js`. **Exporta** `CONJUNTOS` y `ordenarConjuntos` (los usa
  `modal-conjunto.js`). El botón "Agregar" lo gestiona `carrito.js` por delegación (sin enlazarlo).

### 7.11 `modal-conjunto.js` (módulo ES) — modal flotante de conjunto
- Una única ventana `#modal-conjunto` (overlay `#modal-overlay`) para **un solo caso**: los
  **conjuntos** de la marquesina. Escucha el clic sobre `.marquesina__abrir` (delegación sobre
  `#marquesina-track`), lee `data-conjunto` y busca en `CONJUNTOS` (importado de `marquesina.js`).
  Las cards de Destacados, Catálogo y Accesorios **no** abren este modal.
- **`abrir(opciones)`** genérico: `{ eyebrow, nombre, precioValor, piezas, accion }`. Muestra las
  2 piezas (foto, nombre, precio y "Agregar"), eyebrow "Conjunto completo" y botón inferior
  **"Agregar el conjunto completo"**. Rellena `#modal-eyebrow`, `#modal-titulo`, `#modal-precio` y
  `#modal-piezas` (`.modal__grid` con `.modal__pieza`), y actualiza los `data-*` + texto de
  `#modal-agregar`. Añade `.active` a overlay + modal, quita `inert`/`aria-hidden`, pone
  `body.no-scroll` y lleva el foco a `#modal-close`.
- **`cerrar()`:** quita `.active`, restaura `inert`/`aria-hidden` y devuelve el foco al control que
  abrió el modal (`ultimoFoco`). **No** libera `body.no-scroll` si el drawer del carrito o el menú
  móvil están abiertos (evita dejar la página con scroll por error).
- **Cierre por** ✕, clic en el overlay, clic fuera del panel o `Escape`. **Foco atrapado** dentro
  del modal (Tab/Shift+Tab).
  El clic fuera funciona porque `.modal` es `pointer-events: none` (deja pasar el clic al overlay)
  y `.modal__inner` es `pointer-events: auto`; además hay un respaldo en JS:
  `if (e.target === modal) cerrar()`.
- Al hacer clic en un botón `.btn[data-id]` **dentro del modal**, lo cierra (el drawer del carrito
  se abre encima, z-index 1200 > 1110). Importa `formatearCLP` de `carrito.js` y `CONJUNTOS` de
  `marquesina.js` (sin dependencias circulares).
- **Tallas de las piezas:** cada pieza del conjunto lleva su selector (`.tallas[data-tallas]`)
  cuando tiene campo `talla` (`'superior'` o `'inferior'`); `abrir()` llama a `inicializarTallas`
  sobre `#modal-piezas`. El botón **"Agregar el conjunto completo"** (`#modal-agregar`, en
  `index.html` y `nueva-coleccion.html`) lleva `data-tallas-todas` y arranca **deshabilitado** con
  el texto "Elegir tallas": `actualizarTallas()` (de `tallas.js`) lo habilita —"Agregar el conjunto
  completo", vía `data-etiqueta-listo`— solo cuando **las 2 piezas** tienen talla, y escribe la
  combinada (`"M · 32"`) en `data-talla`. En `abrir()` los `data-*` y la etiqueta se fijan **antes**
  de `inicializarTallas`/`actualizarTallas` (si no, el texto se pisa), se borra la talla anterior
  (`delete agregarBtn.dataset.talla`) y al reabrir el modal vuelve a pedir las dos tallas.
- **Añadir una pieza con talla** a un conjunto: basta con darle `talla` en `piezas` (§7.10); el
  modal lo pide automáticamente.

### 7.12 `tallas.js` (módulo ES) — selector de tallas
- Define **`TALLAS_SUPERIOR`** (`XS, S, M, L, XL`) e **`TALLAS_INFERIOR`** (`28, 30, 32, 34, 36, 38`).
  Todo es **unisex**: un solo set, sin distinguir hombre/mujer.
- **`inicializarTallas(raiz = document)`**: rellena cada contenedor `[data-tallas]` (que en el
  HTML va vacío, con `data-talla-tipo="superior"|"inferior"`) con sus píldoras (`role="radiogroup"`,
  navegable con flechas/Enter/Espacio). Una card o pieza puede tener **uno o varios** selectores.
- **`actualizarTallas(boton)`** (exportada) sincroniza un botón con las tallas de las que depende:
  - **Card / pieza** → los `[data-tallas]` de su bloque (`.card__body` o `.modal__pieza-info`).
  - **Conjunto completo** → si el botón lleva **`data-tallas-todas`**, los `[data-tallas]` de
    `#modal-piezas` (todas las piezas del modal). Es así porque `#modal-agregar` vive fuera de las
    piezas, en `.modal__inner`.
  - Si falta alguna talla: `disabled` + texto pendiente (`data-etiqueta-pendiente`, por defecto
    "Elegir talla"; en los conjuntos "Elegir tallas"). Si están todas: habilitado, texto
    `data-etiqueta-listo` (por defecto "Agregar") y `data-talla` **combinada** (`"M"`,
    `"M · 32"`) que `carrito.js` lee. Sin selectores (accesorios, prendas sin talla) no se toca el
    botón.
- **Etiquetas de cada selector:** por defecto "Talla" / "Talla (cintura)"; se sobrescriben con
  `data-talla-etiqueta="Chaqueta"` (lo usa el conjunto de mezclilla).
- La talla **no se reinicia** al agregar; se puede cambiar y agregar otra línea.
- Se **auto-inicializa** al cargar (para las 5 cards estáticas de Destacados) y la reutilizan
  `catalogo.js` y `modal-conjunto.js` para los contenidos que renderizan después. Cada contenedor
  se marca con `data-tallas-listo` para no duplicar listeners.
- **CSS:** `.tallas` + `.tallas` compacta el segundo selector de una card (conjuntos) para que no
  crezca de más; las prendas con una sola talla no cambian.

---

## 8. Lecciones aprendidas / *gotchas* (¡LEER ANTES DE TOCAR ANIMACIONES!)

Estas son trampas reales que ya costaron tiempo. No repetirlas:

1. **`splitText` es asíncrono.** Justo después de crearlo, `split.chars` está **vacío**.
   Hay que esperar (aquí se hace con `requestAnimationFrame`) a que existan las letras antes de animar; si no, `animate()` corre pero no aplica nada (invisible).

2. **NO usar `split.addEffect(...)`.** Su callback solo se ejecuta cuando el splitter está
   `ready`, lo que depende de `document.fonts.ready` y puede no dispararse nunca. Se anima `split.chars` directamente.

3. **`utils.cleanInlineStyles(x)` NO "borra los estilos inline": es un `revert`.**
   Devuelve las propiedades al **valor inline previo** a la animación. Si antes de animar
   fijaste un estado inicial oculto (`opacity: 0`), al "limpiar" la animación **vuelve a
   `opacity: 0`** y el elemento desaparece. → Para dejar el estado final, **borrar a mano**
   `element.style.transform = ''` / `opacity = ''`.

4. **`transform` crea bloque contenedor para hijos `position: absolute`.**
   Un elemento con `transform` se convierte en el bloque contenedor de sus descendientes
   absolutos. Al **quitar** el transform, esos hijos saltan a su contenedor real.
   → Este fue el bug de las etiquetas `.card__tag`: sin ancestro posicionado, saltaban a la
   esquina de la página (detrás del header fijo) y "desaparecían". **Arreglado con
   `position: relative` en `.card`** (ver §11).

5. **Cuidado con `transition: all` (p. ej. `.card { transition: .3s ease; }`).**
   - Interpola **cada frame** que anime.js escribe → la animación se ve lenta.
   - Con el estado inicial oculto produce un **fade-out visible al cargar**.
   → Desactivar la transición mientras anima (`transition: none`) y restaurarla al terminar.

6. **Bahiana (y VT323) tienen un solo peso (400).** El `<h1>` hereda `font-weight: bold`,
   lo que produciría una **negrita falsa** (bordes borrosos). Por eso `.hero__title` fija
   `font-weight: 400`.

7. **Servir siempre por `http://`.** Los módulos ES fallan con `file://`.

8. **Cuidado con el editor del usuario: puede sobrescribir los cambios.** Si el usuario tiene
   un archivo abierto en VS Code (u otro editor) con un buffer viejo y **guarda encima**, los
   cambios hechos por el agente **se pierden sin aviso** (pasó con `style.css`: se perdieron
   `body.no-scroll`, `100dvh`, el bloque `prefers-reduced-motion` y el arreglo del enlace activo).
   → Tras editar varios archivos (o al empezar una tarea), **verificar con `grep`** que los
   cambios siguen ahí, y avisar al usuario de cerrar/guardar bien sus pestañas del editor.

9. **`overflow-x: auto` recorta también en vertical.** En CSS no se puede tener
   `overflow-x: auto` y `overflow-y: visible`: el eje Y pasa a `auto`. Eso **corta** el
   `translateY(-6px)` del hover de `.card` y su `box-shadow` (60 px). → En
   `.destacados__viewport` se añade `padding-block: 32px` (y `overflow-y: hidden`) para dar
   aire dentro del propio scroller. Si se aumenta la elevación o la sombra, subir ese padding.

10. **En el carrusel apilado, la opacidad de cada card la controla `data-pos` (CSS).** Por eso
    `cards-anim.js` **NO** debe animar la opacidad de las cards una a una (chocaría con esas
    opacidades y, al terminar, las cards "saltarían" a su `data-pos`). En su lugar anima la
    opacidad del `.destacados__track` completo.

11. **Con `IntersectionObserver`, observar siempre una caja estable.** En el antiguo carrusel
    horizontal (scroll-snap) observar el `#destacados-track` era un error: su caja se desplazaba con
    el `scrollLeft` y la entrada se re-disparaba. El carrusel apilado ya no tiene scroll horizontal,
    pero se mantiene la regla: se observa `.destacados__viewport` (o `#destacados`), nunca el track.

12. **Lenis y `body.no-scroll`:** cuando el menú móvil o el drawer del carrito abren, ponen
    `body.no-scroll { overflow: hidden }`, pero Lenis **ignora** ese `overflow` (hace `scrollTo`
    por JS). Por eso `scroll.js` **detiene** Lenis (`lenis.stop()`) al detectar `no-scroll` (con un
    `MutationObserver`) y lo reanuda al quitarlo. Además: (a) **no** dejar `scroll-behavior: smooth`
    en el `html` si Lenis está activo (compiten) — `scroll.js` lo desactiva inline; y (b) el
    `MutationObserver` es asíncrono, así que al hacer clic en un enlace del menú (que cierra el menú
    y desplaza en el mismo clic) hay que llamar `lenis.start()` **antes** de `lenis.scrollTo()`, o el
    scroll se ignora por estar aún detenido.

13. **Una imagen `.webp` que en realidad es JPEG = la imagen NO se ve.** El servidor la manda
    como `image/webp` y el navegador no la decodifica (queda el `alt` en el recuadro), y se
    confunde fácilmente con "baja resolución"/"pixelado". → Antes de culpar a la calidad,
    comprobar el formato real con `file archivo.webp` o los primeros bytes (`ffd8` = JPEG) y,
    si no coincide, **renombrar** a la extensión correcta (nunca recomprimir, §5.5). Ya pasó en
    `productos/`, en `otoño-invierno/` y en `catalogo_completo/` (§11-35).

14. **El contenedor `.modal` tapa el overlay y se come los clics.** Si `.modal` ocupa toda la
    pantalla (`inset: 0`) y está por encima del overlay, los clics "fuera del panel" caen en
    `.modal`, no en `#modal-overlay`, y el listener de cierre no se dispara. → Dejar
    `.modal { pointer-events: none }` y `.modal__inner { pointer-events: auto }` (y/o comprobar
    `e.target === modal` en JS).

15. **`object-fit: cover` con `object-position: center` recorta la cara en fotos muy verticales.**
    Si la portada es más estrecha que la card (p. ej. 539×1033 en una card 4:5), el recorte se
    lleva la parte superior, donde suele estar la cara. → Poner `object-position: 50% 0%` (u otro
    valor) solo para esa portada, sin recomprimir (p. ej. el campo `posicion` de `CONJUNTOS`).

16. **Una marquesina con `scrollLeft` puede quedarse estática por tres trampas.** (a) `scroll-snap-type:
    x mandatory` devuelve el `scrollLeft` al anclaje cada frame, así que el scroll continuo parece
    congelado; no lo uses en un carrusel que se mueve por JS. (b) `scrollLeft` se redondea a entero
    (Chrome): `scrollLeft += 0.6` puede no aplicarse (o acelerar a 60 px/s). Guarda la posición en
    un **acumulador float** propio y asigna desde ahí. (c) La pausa basada en flags
    (`pointerenter`/`pointerleave`) puede quedarse pegada si `pointerleave` se pierde (la página se
    desplaza bajo el cursor) o si `touchstart` llega sin `touchend`/`touchcancel`. → Evalúa la pausa
    **en vivo** (`escena.matches(':hover')`) y maneja `touchcancel`/`pointercancel`.

17. **Las 4 páginas sueltas de respaldo DUPLICAN header, footer y drawer.** `destacados.html`,
    `coleccion.html`, `nueva-coleccion.html` y `nosotros.html` son copias de una sola sección cada
    una (para la rúbrica de "varios .html") y repiten header (con su enlace activo), footer,
    drawer del carrito y botón flotante de WhatsApp. La página principal (`index.html`) es la
    única real con todo junto. Si cambias el menú/footer/drawer, recuerda actualizar también esas
    4 páginas, o quedarán desincronizadas. Para borrarlas basta con eliminar esos 4 archivos:
    no rompen nada del sitio principal.

18. **`aspect-ratio` + altura fija = ANCHO automático enorme; en una columna de grid desborda.**
    El bloque Catálogo del Lookbook tenía `.lookbook__item--foto { aspect-ratio: 1024/443 }` y
    heredaba `height: 260px` en móvil. Como no tenía `width`, el navegador sacaba el ancho de la
    proporción (**260 × 1024/443 ≈ 601 px**) y lo metía en una columna de ~338 px: la página
    quedaba con **~300 px de scroll horizontal** en el celular (y `body { overflow-x: hidden }`
    no lo arregla, solo lo recorta). Además, una celda de grid/flex tiene `min-width: auto` por
    defecto, así que tampoco se encoge. → Fijar **`width: 100%`** al elemento con `aspect-ratio`
    (así manda la altura) y **`min-width: 0`** al ítem del grid. Y para comprobarlo no basta con
    mirar: hay que medir `document.documentElement.scrollWidth` vs `clientWidth` a 320–430 px
    (§10). Afecta a `index.html` y a `coleccion.html` (mismo `style.css`).

19. **Dos productos distintos con el mismo `id` se "fusionan" en el carrito.** La clave de línea
    es `id::talla` (§7.4), así que si el catálogo y la marquesina usan el mismo `id` con la misma
    talla, el carrito suma cantidades y **cobra el precio del primero que se agregó**. Pasó con
    `conjunto-mezclilla` y `pantalon-mezclilla` (el set del catálogo cuesta $79.990 y el de la
    marquesina $69.990). → Al añadir prendas/conjuntos, buscar el `id` con `grep` en `catalogo.js`
    y `marquesina.js`; si se repite y son productos distintos, renombrar (aquí quedaron
    `conjunto-mezclilla-azul` / `pantalon-mezclilla-azul`).

20. **`overflow-x: hidden` en `body` NO siempre recorta: en Firefox la página se deja arrastrar a
    los lados.** Las cards exteriores del carrusel apilado de Destacados (`data-pos="±2"`,
    `translateX(±56%)`) sobresalen del viewport a propósito, y con solo `body { overflow-x: hidden }`
    la página se desplazaba **~37 px en horizontal** en el celular (en Firefox). `scrollWidth`
    daba 415 con `clientWidth` 378 a 390 px, y `window.scrollTo(200, 0)` dejaba `scrollX ≈ 37`.
    → Poner **`overflow-x: clip` en `html`**: recorta el desborde lateral **sin crear un
    contenedor de scroll** (`overflow-y` sigue `visible`, así que el scroll vertical y Lenis no se
    tocan) y deja el `overflow-x: hidden` del `body` como respaldo para navegadores sin `clip`.
    Ojo: `clip` en el `body` **no** sirve como sustituto en todos los motores; va en `html`.
    Para detectarlo no basta una captura: medir `document.documentElement.scrollWidth` vs
    `clientWidth` y probar `scrollTo(200, 0)` + leer `scrollX` (§10, §11-63).

---

## 9. Estado actual y pendientes

**Hecho:** estructura, maquetación completa de las secciones, estilos dark + responsive,
interactividad base (menú, header, link activo), renombrado a **STREETS**, fuente **Bahiana**
en el título, animación de entrada de los productos
(`cards-anim.js`), arreglo de las etiquetas `.card__tag`, favicon SVG inline, **efecto zoom
en los bloques del Lookbook** (`::before` con `scale(1.15)` al hover, salvo la foto) y un **pase de
pulido** (menú móvil con bloqueo de scroll y `100dvh`, enlace activo sin desfase en desktop,
`prefers-reduced-motion` en CSS, listeners `scroll` passive y AGENTS.md sincronizado). Además, **carrito y métodos de pago con validación**: drawer lateral (Carrito → Pago → Confirmación), totales con **IVA 19% sumado**, tarjeta con validación Luhn, vencimiento MM/AA no vencida, CVV 3–4 dígitos, vista previa de la tarjeta, spinner de simulación y animación de éxito con anime.js. **El sitio es una sola página** (`index.html`) con todas las secciones una debajo de otra y scroll continuo (navegación por anclas con enlace activo por scroll); además hay **4 páginas sueltas de respaldo** (`destacados.html`, `coleccion.html`, `nueva-coleccion.html`, `nosotros.html`) que muestran una sección cada una, para la rúbrica de "varios .html" (§6, §8-17, §11-55). Sin backend y con acceso por HTTP. **La foto del hero se sirve optimizada** (`<picture>` con AVIF 960/1280/1920/2560 + JPEG de respaldo, `assets/image/hero/`, preload + `fetchpriority="high"` + LQIP inline; el original `STREETS.jpg` de 7,5 MB se conserva pero ya no se descarga, §11-62), con el velo oscuro en `.hero__bg::after` y el degradado como respaldo. El **header quedó transparente arriba** (deja ver el hero) y pasa a **oscuro + blur al hacer scroll** (`.scrolled`); se le quitó la foto propia y su velo `::before` para no duplicar la banda. El **producto 1 (Polera Oversize BLACK), el producto 2 (Hoodie "Barrio Sur"), el producto 3 (Poleron "Mapuche"), el producto 4 (Polera "Puerto") y el producto 5 (Polera Oversize "Valparaíso")** tienen **2 fotos reales cada uno con carrusel** (`carrusel.js`: fotos estáticas, cambio **solo manual con las flechas**, sin auto-avance), y su **miniatura en el carrito muestra la foto real**. En **Destacados**, las 5 cards viven en un **carrusel apilado (stacked)** (`destacados.js`): la activa va al centro al frente (con sombra pronunciada), las adyacentes y exteriores quedan por detrás (más chicas y atenuadas), y se navega con flechas, puntos, clic en card lateral, teclado y **swipe táctil con el dedo** (finito, sin autoplay). El **bloque Catálogo** ya usa su foto real (`assets/image/otoño-invierno/trebol-barroco.jpg`) en el bloque grande del Lookbook: va con `object-fit: cover` y **zoom contenido** (la imagen crece **dentro** del bloque, sin salirse), conservando su proporción apaisada con `aspect-ratio: 1024/443`; el texto va superpuesto al pie en todas las vistas. El **Lookbook quedó con 2 bloques**: se **eliminó el bloque Footwear** (no se vende calzado) y **Accesorios** ahora va **lado a lado** con la foto en tablet/desktop (`3fr 2fr`, foto a la izquierda) y **apilado** en móvil, con su botón **"Explorar"**. El bloque **Accesorios** usa una foto real **vertical** (`assets/image/nuestra_historia/1_ce2adda5-cfe9-4e8c-a7ee-0c66aef9ed7d.png`, 598x798) con `object-fit: cover` (rellena recortando) y un **sombreado** (velo `::after`) para que el texto se lea. Además, **scroll suave con Lenis** (`scroll.js`): inercia en el desplazamiento con la rueda, enlaces de ancla que usan `lenis.scrollTo` y pausa automática al abrir el menú/drawer (`body.no-scroll`). Por último, **catálogo desplegable** (`catalogo.js`): el botón "Explorar" abre/cierra un panel bajo el Lookbook con **todas las prendas** (las 5 de Destacados + 7 nuevas: Polera Rosada, Polera Azul, Hoodie Negro, Perfect hoodie negro, Conjunto Mezclilla Azul, Pantalón Mezclilla Azul y Polera con Diseño Azul), renderizadas desde el array `PRODUCTOS` (fuente única) con el mismo diseño de card (carrusel de fotos, etiqueta, precio y "Agregar" funcionando por delegación en `carrito.js`); las fotos nuevas viven en `assets/image/catalogo_completo/` (`.jpg`/`.png`, ya **renombradas de `.webp` a `.jpg`** porque 19 de ellas eran JPEG y así se rompía la carga, §11-35). La sección **Nosotros** ("Nuestra Historia") ya usa su foto real `assets/image/historia/historia.png` (598x798, PNG, vertical) en `.about__img`, con `object-fit: cover` (rellena recortando, sin deformarse) y **zoom sutil contenido** al hover (la imagen crece **dentro** del bloque, `scale(1.06)`, sin salirse por el `overflow: hidden`); el degradado original se conserva como **respaldo** si la foto no carga. El bloque **Accesorios** del Lookbook ahora también tiene su **catálogo desplegable** (`catalogo.js`): su botón "Explorar" abre un panel con las **3 piezas nuevas** (Billetera $9.990, Bolso $19.990 y Cinturón $12.990, con fotos en `assets/image/accesorios/`), con el mismo diseño de card (carrusel, etiqueta, precio y "Agregar" por delegación en `carrito.js`). Por último, se añadió la sección **"Nueva Colección"** (`#nueva-coleccion`): una **marquesina infinita** (`marquesina.js`) con **6 conjuntos** (fotos en `assets/image/carrusel/`, 3 por conjunto = portada + 2 piezas, con las 12 extensiones `.webp` mal etiquetadas **renombradas a `.png`/`.jpg` sin recomprimir**), que se desplazan solas en bucle (scroll horizontal con `requestAnimationFrame`, controlado por
`marquesina.js`, con **dos flechas laterales** para saltar de producto en producto, pausa al
hover/táctil) y, al pulsar la portada de una card, se abre un **modal flotante**
(`modal-conjunto.js`, `#modal-conjunto`) con las **2 piezas que completan el conjunto**, sus
precios y botones "Agregar" (conjunto completo o pieza suelta), integrados al carrito por
delegación; el modal **cierra al hacer clic fuera del panel** (además de ✕ y Escape) y la
portada de "Conjunto Mujer Blanco" quedó **alineada arriba** (`object-position: 50% 0%`) para que
se vea la cara. Los precios de los conjuntos/piezas son orientativos. El **modal de conjunto**
(`modal-conjunto.js`) se abre **solo** al pulsar la portada de una card de la marquesina, mostrando
las 2 piezas con "Agregar el conjunto completo". Las cards de **Destacados, Catálogo y Accesorios
no abren modal**: solo muestran su carrusel de fotos y el botón "Agregar" (el modal de detalle de
producto se retiró por decisión de diseño, §11-53).

**Pendientes / ideas (no implementadas):**
- [x] **Carrito funcional** (con checkout simulado)
- [x] **Fotos reales en los 5 productos** (2 fotos + carrusel con flechas cada uno).
      `placeholder-producto.svg` sigue sin usar.
- [x] **Catálogo desplegable** (`catalogo.js`) con las **12 prendas** actuales
      (7 nuevas + las 5 de Destacados).
- [x] **Fotos del catálogo con la extensión correcta**: se renombraron 19 `.webp` a `.jpg`
      (eran JPEG) porque rompían la carga de las imágenes (§11-35).
- [x] **Marquesina infinita "Nueva Colección"** (`marquesina.js`) con 6 conjuntos en bucle
      continuo + **modal de piezas** (`modal-conjunto.js`); fotos de `carrusel/` renombradas a
      la extensión correcta (§11-47).
- [x] **Páginas sueltas de respaldo** (`destacados.html`, `coleccion.html`, `nueva-coleccion.html`
      y `nosotros.html`) para la rúbrica de "varios .html", manteniendo `index.html` como la única
      página real con scroll (§11-54/§11-55).
- [x] **Carga del hero**: de 7,77 MB (JPEG original 4683×3122 como `background-image`) a
      **~40–251 KB** según pantalla, con `<picture>` AVIF + preload + LQIP (§6, §11-62).
- [ ] **Confirmar en el navegador del usuario** que la foto del hero se ve nítida en el celular
      (el AVIF está a `-q 62`; si se ve con bandas, subir a `-q 68` y regenerar) y que GitHub Pages
      sirve los `.avif` con `content-type: image/avif`.
- [x] **Tallas en las prendas**: selector de píldoras obligatorio (sin preselección). Parte de
      arriba `XS, S, M, L, XL`; parte de abajo (pantalones/jeans) cintura `28, 30, 32, 34, 36, 38`;
      todo **unisex**. El carrito separa líneas por `id::talla` y muestra "Talla: …" (§7.12, §11-56).
      **Conjuntos**: el "Conjunto Mezclilla Azul" del catálogo pide **dos** tallas (chaqueta +
      pantalón) y el botón "Agregar el conjunto completo" del modal también (guarda `"M · 32"`,
      §7.11, §11-61). Pendiente opcional: tallas específicas por género si algún día se quiere
      separar hombre/mujer.
- [x] **Responsive en móvil**: se corrigió el desborde horizontal del bloque Catálogo del
      Lookbook (`min-width: 0` + `width: 100%`), que rompía la página por debajo de 768 px
      (§8-18, §11-60). Verificado a 320–430 px en las 5 páginas.
- [x] **Swipe táctil en Destacados**: en el celular se pasa de card deslizando el dedo a los lados
      (Pointer Events, umbral 40 px o flick de 18 px/260 ms, resistencia en los extremos,
      snap-back de 250 ms y supresión del clic posterior al gesto). **Solo se mueve la card activa**
      (el resto del abanico queda quieto) y al cambiar de card la recoloca la misma transición que
      las flechas (§11-64). Además se amplió el área táctil de los puntos y se corrigió el desborde
      lateral de ~37 px que dejaba arrastrar la página (`overflow-x: clip` en `html`; §8-20,
      §11-63).
- [ ] **Confirmar en el celular del usuario** que el swipe se siente bien (el headless solo prueba
      PointerEvents sintéticos; no valida inercia ni tacto real).
- [x] **Una sola copia publicada**: se evaluó un segundo repo (`streets2`) pero **se descartó**
      por decisión del usuario; queda solo `https://mareks2004.github.io/streets/` (§2, §11-60).
- [ ] **Revisar los precios** de los 6 conjuntos de la marquesina y sus 12 piezas (orientativos,
      puestos a mano en `marquesina.js`).
- [ ] **Agregar más prendas al catálogo** (el usuario las va pasando; solo hay que añadirlas
      al array `PRODUCTOS` de `catalogo.js` y dejar sus fotos en `catalogo_completo/`).
- [ ] **Revisar los precios** de las 3 prendas nuevas añadidas a ojo (Conjunto Mezclilla,
      Pantalón Mezclilla y Polera con Diseño), que son orientativos.
- [ ] **Filtros por categoría** en los productos.
- [ ] **Logo real** (hoy es texto `STR<span>EETS</span>`).
- [ ] Sección de contacto / formulario.
- [ ] Textos y precios de producto podrían refinarse respecto a la identidad STREETS.
- [ ] (Opcional) Reaprovechar de la copia de la raíz del home (§1.1) lo que falte aquí:
      fotos reales de producto, carrito, filtros y cuenta atrás.

---

## 10. Cómo verificar cambios

- **Sí hay Node.js/npm**, pero solo se usa para compilar Tailwind (`npm run css:build`). La
  verificación se hace con **Firefox headless** + **Python 3** (PIL).
- **Comprobación rápida de errores:** servir la **raíz del proyecto** por HTTP y abrir
  `index.html` en Firefox headless, luego buscar `SyntaxError` / `JavaScript error` en la salida.
  ```bash
  # en la raíz del proyecto (donde está index.html)
  python3 -m http.server 8777
  firefox --headless --profile $(mktemp -d) --screenshot /tmp/x.png \
    "http://localhost:8777/index.html" 2>&1 | grep -iE "syntaxerror|error"
  ```
- **Comprobar que NO haya scroll horizontal (responsive):** el bug de §11-60 no se ve en una
  captura; hay que medir. En Firefox headless a 320–430 px, `document.documentElement.scrollWidth`
  debe ser **igual** a `clientWidth` (0 de desborde) en **las 5 páginas**. Ojo: las cards que
  asoman a los lados en Destacados y las del track de la marquesina **sí** quedan fuera del
  viewport a propósito (las recorta su propio scroller / `body { overflow-x: hidden }`); no
  cuentan como desborde si `scrollWidth == clientWidth`.
- **Comprobar rutas rotas:** revisar que todas las referencias locales devuelvan 200. Tras el
  cambio a estructura plana se validaron 214 referencias (HTML + arrays de JS) → 0 errores.
  ```bash
  # extrae src/href/data-img de los HTML y las fotos de los arrays de JS y prueba cada URL
  curl -s -o /dev/null -w "%{http_code} tailwind\n" http://127.0.0.1:8777/assets/css/tailwind.css
  ```
- **Comprobar la foto del hero (que no se baje el original de 7,5 MB):** el `<img>` debe elegir
  **un solo** `.avif` de `assets/image/hero/` según el ancho. Truco sin tocar el HTML: servir por
  HTTP con `python3 -m http.server` y mirar qué archivo pide Firefox headless a cada tamaño:
  ```bash
  : > /tmp/http.log   # (redirige el log del servidor aquí)
  firefox --headless --profile $(mktemp -d) --window-size=390,844 \
    --screenshot /tmp/x.png "http://127.0.0.1:8777/index.html" >/dev/null 2>&1
  grep -oE 'GET /assets/image/hero/[^ ]+' /tmp/http.log   # → streets-960.avif (y nada más)
  ```
  A 390 px → `streets-960.avif`; a 1366 px → `streets-1920.avif`; a 2560 px → `streets-2560.avif`.
  Si aparecen **dos** archivos hero en la misma carga, el `imagesrcset` del preload no coincide con
  el `srcset` del `<picture>` (doble descarga). Ojo: en Firefox, `img.naturalWidth` de una imagen
  con `srcset` viene **corregido por densidad**, así que no sirve para comprobar el tamaño real.
- **⚠️ Limitación conocida:** el motor de **anime.js se cuelga a veces en Firefox headless**
  (`Script terminated by timeout` en `computeDeltaTime`) y la animación no avanza. Eso **no**
  es un bug del proyecto: en un navegador normal funciona. Para verificar el *resultado
  visual* de una animación, **pedir confirmación al usuario**.
- **Técnica útil (canal de texto desde la página):** durante el desarrollo se usó un
  servidor Python local y **beacons** (`new Image().src = 'http://127.0.0.1:PUERTO/_log?d=...'`)
  para volcar mediciones (`getComputedStyle`, `getBoundingClientRect`) a un archivo de log,
  ya que `console.*` **no** aparece en la salida de Firefox headless.
- **Probar gestos táctiles sin celular (PointerEvent sintético):** el swipe de Destacados se
  verificó despachando `pointerdown` / `pointermove` / `pointerup` con
  `new PointerEvent(tipo, { pointerId: 1, pointerType: 'touch', isPrimary: true, clientX, clientY,
  bubbles: true, cancelable: true })` sobre la card activa (down) y `window` (move/up), con
  `await` entre pasos para simular la duración. Así se comprueba que cambia de card, que un
  arrastre corto o vertical no cambia, que con `pointerType: 'mouse'` no pasa nada, que **solo la
  card activa recibe `transform` inline** (el track queda sin `transform`/`transition`) y que el
  clic inmediato posterior queda anulado. **Ojo:** `--force-prefers-reduced-motion` no funcionó en este
  Firefox; para simularlo se crea `user.js` en el perfil con `user_pref("ui.prefersReducedMotion", 1);`.
- **Firefox headless se cierra antes de las pruebas asíncronas.** Si el test usa `setTimeout`/
  `await` largos, el navegador termina al cargar la página y los beacons no llegan. Truco: añadir
  al final del HTML de prueba un `<img src="/_slow.gif">` servido por un pequeño servidor Python
  que duerme ~9 s antes de responder, para mantener la página viva mientras corren las mediciones.
- **Medir el desborde lateral de verdad:** `document.documentElement.scrollWidth` debe ser igual a
  `clientWidth`, y además `window.scrollTo(200, 0)` debe dejar `window.scrollX === 0`. Con
  `body { overflow-x: hidden }` y `scrollWidth > clientWidth`, Firefox **sí** desplaza la página
  (~37 px en Destacados); la solución es `overflow-x: clip` en `html` (§8-20, §11-63).
- **Ojo con la caché:** al cambiar CSS/JS, usar perfil nuevo (`firefox -profile $(mktemp -d)`)
  y/o cache-busting (`style.css?v=2`).
- **Limpieza:** no dejar archivos de prueba (`_t*.html`, `*.png`, logs, servidores). El
  proyecto debe quedar solo con los archivos listados en §3.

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

---

## 12. Reglas para agentes (resumen accionable)

1. **Mantener este `AGENTS.md` actualizado en cada cambio** (regla al inicio del documento). Es obligatorio.
2. Trabajar dentro de la **raíz del proyecto** (`streets/`); el punto de entrada es
   `index.html` (única página real) y los recursos viven en `assets/`. **No** volver a mover los
   HTML a una subcarpeta ni usar rutas absolutas (`/assets/...`): en GitHub Pages el sitio se
   sirve desde `/streets/` y se rompería (§11-59). Las 4 páginas sueltas (`destacados.html`,
   `coleccion.html`, `nueva-coleccion.html`, `nosotros.html`) son respaldo para la rúbrica: si
   cambias el menú/footer/drawer, actualízalas también (§8-17).
3. Probar siempre por **HTTP**, nunca `file://`.
4. Importar anime.js desde **`./vendor/anime.esm.min.js`**, no desde `'animejs'`.
5. **No** tocar `vendor/anime.esm.min.js` (es la librería tal cual).
6. **No** recomprimir ni modificar imágenes. Única excepción: los **derivados** del hero en
   `assets/image/hero/` (§6, §11-62), que son archivos **nuevos**; el original no se toca.
7. Escribir comentarios y textos en **español**, con rutas **relativas**.
8. **No tocar** la copia de la raíz del home (§1.1) ni mezclar sus archivos/rutas con este proyecto.
9. Antes de animar, releer §8 (gotchas) — ahí están los errores que ya nos costaron tiempo.
10. Al terminar: eliminar archivos/servidores de prueba y dejar el repo con los archivos de §3.
11. Si un cambio afecta a las animaciones, indicar al usuario que **verifique visualmente**
    en su navegador (el headless no es fiable para anime.js).
12. **Git:** el proyecto **sí** es un repositorio (rama `main`). Al terminar un cambio, commit en
    español y `git push origin main`. Hoy el único remoto es `origin`; el segundo repo
    (`streets2`) se descartó (§2, §11-60).
