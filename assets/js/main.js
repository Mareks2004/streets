/* =========================================================
   STREETS — Interacciones
   ========================================================= */

// Seleccionar elementos
const header      = document.getElementById('header');
const nav         = document.getElementById('nav');
const navToggle   = document.getElementById('nav-toggle');
const navLinks    = document.querySelectorAll('.nav__link');

/* ---------- Menú hamburguesa ---------- */
// Abre/cierra el menú dejando SIEMPRE sincronizado todo el estado
// (clases + accesibilidad + bloqueo de scroll del body).
const setMenu = (abierto) => {
    nav.classList.toggle('active', abierto);
    navToggle.classList.toggle('active', abierto);
    // Bloquea el scroll de la página mientras el panel móvil está abierto
    document.body.classList.toggle('no-scroll', abierto);

    navToggle.setAttribute('aria-expanded', abierto);
    navToggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
};

navToggle.addEventListener('click', () => {
    setMenu(!nav.classList.contains('active'));
});

// Cerrar menú al pulsar un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});

// Cerrar menú al hacer clic fuera de él
document.addEventListener('click', (e) => {
    const dentroNav   = nav.contains(e.target);
    const esToggle    = navToggle.contains(e.target);
    if (!dentroNav && !esToggle && nav.classList.contains('active')) setMenu(false);
});

// Al pasar a desktop (>= 1024px) el panel lateral no aplica: cerrarlo por si quedó abierto
// (si no, body.no-scroll dejaría la página sin scroll en desktop)
const esEscritorio = window.matchMedia('(min-width: 1024px)');
esEscritorio.addEventListener('change', (e) => { if (e.matches) setMenu(false); });

/* ---------- Header con efecto al hacer scroll ---------- */
const onScroll = () => {
    // Cuando bajas más de 50px, el header se vuelve sólido
    header.classList.toggle('scrolled', window.scrollY > 50);
};

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // Ejecutar al cargar por si la página recarga con scroll

/* ---------- Menú: resaltar sección activa (opcional) ---------- */
const secciones = document.querySelectorAll('section[id]');

const resaltarSeccion = () => {
    const scrollY = window.scrollY + 150;
    secciones.forEach(seccion => {
        const inicio = seccion.offsetTop;
        const alto   = seccion.offsetHeight;
        const id     = seccion.getAttribute('id');
        const link   = document.querySelector(`.nav__link[href="#${id}"]`);

        if (link) {
            if (scrollY >= inicio && scrollY < inicio + alto) {
                link.classList.add('activo');
            } else {
                link.classList.remove('activo');
            }
        }
    });
};

window.addEventListener('scroll', resaltarSeccion, { passive: true });
resaltarSeccion(); // Ejecutar al cargar: si la página recarga con scroll, la sección visible ya queda marcada

/* ---------- Foto del hero: fundido al cargar ---------- */
// La foto llega como <img> (con srcset, ver index.html). Mientras baja, el
// placeholder LQIP de .hero__bg ya se ve. Al terminar, se añade `.is-cargada`
// para un fundido de 300 ms (CSS). Si el navegador la tenía en caché,
// `complete` ya es true y el fundido se aplica igual.
const heroFoto = document.querySelector('.hero__foto');
if (heroFoto) {
    const mostrarHero = () => heroFoto.classList.add('is-cargada');
    if (heroFoto.complete && heroFoto.naturalWidth > 0) {
        mostrarHero();
    } else {
        heroFoto.addEventListener('load', mostrarHero, { once: true });
    }
}
