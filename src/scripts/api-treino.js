/* =========================================================
   STREETS — Productos en vivo desde la API de TREINO
   =========================================================
   TREINO (tienda de ropa urbana chilena) expone su catálogo
   como JSON público y con CORS abierto:

       https://treino.cl/products.json?limit=250

   Este módulo es el ÚNICO que habla con la tienda externa.
   Traduce los campos de Shopify a nuestro formato y deja los
   productos listos para las cards existentes (mismo id con
   prefijo, precio numérico, fotos y tipo de talla).

   - Caché en localStorage con vencimiento de 15 minutos.
   - Si la API falla, se usa la última copia guardada (aunque
     esté vencida); si no hay copia, se lanza el error para que
     la interfaz muestre un estado amable.
   - Se descartan los productos sin stock, sin precio o sin foto
     para no pintar cards muertas.

   No tiene efecto visual: solo entrega datos.
   Requiere servirse por http (Astro dev/preview); no file://.
*/

const URL_API = 'https://treino.cl/products.json?limit=250';
// v2: invalida la caché vieja que podía guardar prendas mal clasificadas como accesorios.
const CLAVE_CACHE = 'streets-treino-productos-v2';
const TTL_CACHE = 15 * 60 * 1000; // 15 minutos
const TIEMPO_ESPERA = 12000; // ms antes de abortar una petición lenta

/* TREINO usa XS, S, M, L, XL y XXL. Nuestro selector unisex es XS–XL
   (AGENTS.md §7), así que nos quedamos con la intersección: las tallas
   que ambas tiendas comparten. Los accesorios no llevan selector. */
const CATEGORIAS_CON_TALLA = new Set(['POLERA', 'POLERON', 'PANTALON', 'SHORT', 'CHAQUETA']);

const ETIQUETAS_CATEGORIA = {
    ACCESORIOS: 'Accesorios',
    CHAQUETA: 'Chaquetas',
    PANTALON: 'Pantalones',
    POLERA: 'Poleras',
    POLERON: 'Polerones',
    SHORT: 'Shorts',
};

/* Inferencia por nombre: algunos productos de TREINO vienen sin
   `product_type` (vacío). Antes eso los mandaba todos a Accesorios y colaba
   prendas (p. ej. poleras). Si el nombre suena a prenda, se reclasifica;
   si no, recién ahí cae en Accesorios. */
const categoriaPorNombre = (nombre) => {
    const texto = String(nombre || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
    if (/\b(polera|camiseta|t-shirt|tee)\b/.test(texto)) return 'POLERA';
    if (/\b(poleron|hoodie|buzo)\b/.test(texto)) return 'POLERON';
    if (/\b(pantalon|jogger|cargo|jean|buzo)\b/.test(texto)) return 'PANTALON';
    if (/\b(short|bermuda)\b/.test(texto)) return 'SHORT';
    if (/\b(chaqueta|cortaviento|parka|corta viento)\b/.test(texto)) return 'CHAQUETA';
    return 'ACCESORIOS';
};

/* Los productos sin `product_type` de TREINO son accesorios
   (llaveros, billeteras, tote bags), salvo que el nombre indique prenda. */
const normalizarCategoria = (tipo, nombre) => {
    const valor = String(tipo || '').trim().toUpperCase();
    if (valor && valor !== 'NONE' && valor !== 'DEFAULT TITLE') return valor;
    return categoriaPorNombre(nombre);
};

const normalizar = (producto) => {
    const categoria = normalizarCategoria(producto.product_type, producto.title);
    const variantes = Array.isArray(producto.variants) ? producto.variants : [];
    const imagenes = Array.isArray(producto.images) ? producto.images : [];

    return {
        // Prefijo para que nunca colisionen con los ids de STREETS en el carrito.
        id: `treino-${producto.id}`,
        nombre: String(producto.title || '').trim() || 'Producto TREINO',
        precio: Number(variantes[0]?.price) || 0,
        fotos: imagenes
            .map((img) => String(img.src || ''))
            .filter(Boolean)
            .slice(0, 3), // hasta 3 vistas por card, como el resto del sitio
        categoria,
        categoriaLabel: ETIQUETAS_CATEGORIA[categoria] || categoria,
        conTalla: CATEGORIAS_CON_TALLA.has(categoria),
        disponible: variantes.some((v) => v.available === true),
    };
};

const leerCache = () => {
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE_CACHE) || 'null');
        return datos && Array.isArray(datos.productos) ? datos : null;
    } catch {
        return null; // JSON corrupto o almacenamiento bloqueado
    }
};

const guardarCache = (productos) => {
    try {
        localStorage.setItem(CLAVE_CACHE, JSON.stringify({ momento: Date.now(), productos }));
    } catch {
        /* modo privado / sin espacio: se sigue sin caché */
    }
};

/**
 * Devuelve { productos, origen, momento }.
 * @param {{ forzar?: boolean }} opciones  `forzar: true` ignora la caché vigente.
 */
export const obtenerProductos = async ({ forzar = false } = {}) => {
    const cache = leerCache();
    const vigente = cache && (Date.now() - cache.momento) < TTL_CACHE;

    if (!forzar && vigente) {
        return { productos: cache.productos, origen: 'cache', momento: cache.momento };
    }

    const control = new AbortController();
    const temporizador = setTimeout(() => control.abort(), TIEMPO_ESPERA);

    try {
        const respuesta = await fetch(URL_API, { signal: control.signal });
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);

        const datos = await respuesta.json();
        const productos = (Array.isArray(datos.products) ? datos.products : [])
            .map(normalizar)
            .filter((p) => p.disponible && p.precio > 0 && p.fotos.length > 0);

        if (!productos.length) throw new Error('La API devolvió productos vacíos');

        guardarCache(productos);
        return { productos, origen: 'api', momento: Date.now() };
    } catch (error) {
        // Última copia guardada aunque ya esté vencida: mejor que una página vacía.
        if (cache?.productos?.length) {
            return { productos: cache.productos, origen: 'cache-antigua', momento: cache.momento };
        }
        throw error;
    } finally {
        clearTimeout(temporizador);
    }
};
