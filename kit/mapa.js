// KIT DEMOS — mapa real con el pin de la marca anclado al local (kit 1.24).
//
// Reemplaza el patrón viejo "iframe de Google + un pin dibujado encima": ese pin queda quieto
// en el centro y, si el visitante mueve el mapa, el pin lo acompaña y deja de marcar el local.
// Acá el pin es un marcador del mapa: está en la coordenada y se mueve con el mapa.
//
//   <div class="mapa" data-kit-mapa
//        data-lat="-34.6106958" data-lng="-58.5070978" data-zoom="16"
//        data-pin="img/sello.svg" data-nombre="Panadería Sanabria" data-direccion="Sanabria 2804, Villa Devoto"
//        data-filtro="sepia(.25) saturate(.7)"></div>
//   <script type="module">import { montarMapas } from './kit/mapa.js'; montarMapas();</script>
//
// También se monta solo con initKit() si hay [data-kit-mapa] en la página.
//
// Coordenadas: SIEMPRE las del local (Google Maps → ficha del local → la URL trae "!3d<lat>!4d<lng>").
// Pin propio: un <template data-kit-mapa-pin> adentro del contenedor reemplaza el pin por defecto
//   (el HTML del template se dibuja con la punta abajo al centro, justo sobre la coordenada).
// data-filtro: filtro CSS para teñir las calles de OpenStreetMap
//   con la paleta de la marca (ej. "sepia(.25) saturate(.8)").  data-rotulo="false" quita el globo con el nombre;
//   data-globo-alto: alto del pin propio en px (el globo se abre arriba de él; por defecto 80).
// Gestos: en compu se arrastra y se hace zoom con los botones o Ctrl + rueda; en el celu un dedo
//   sigue scrolleando la página y con dos dedos se mueve y se acerca el mapa (como Google Maps embebido).
// Carga perezosa: Leaflet (alojado en kit/vendor, sin CDN; calles de OpenStreetMap) se baja recién cuando el mapa se acerca a la pantalla.

const BASE = new URL('./', import.meta.url);
// Calles de OpenStreetMap (sin clave). CARTO pide API key desde 2026: sus tiles salen con "API KEY REQUIRED".
// data-tiles="https://…/{z}/{x}/{y}.png" (+ data-atribucion) usa otro proveedor si el cliente tiene uno con clave.
const OSM = { url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', attr: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', sub: '' };

let leafletP = null;
function cargarLeaflet() {
  if (window.L?.map) return Promise.resolve(window.L);
  if (leafletP) return leafletP;
  // devuelve una promesa: el mapa se crea recién con los estilos puestos (si no, nace con alto 0 y queda vacío)
  const css = (href, attr) => new Promise((ok) => {
    const ya = document.querySelector(`link[${attr}]`);
    if (ya?.sheet) return ok();
    const l = ya || document.createElement('link');
    l.addEventListener('load', ok, { once: true }); l.addEventListener('error', ok, { once: true }); setTimeout(ok, 4000);
    if (!ya) { l.rel = 'stylesheet'; l.href = href; l.setAttribute(attr, ''); document.head.appendChild(l); }
  });
  const estilos = Promise.all([css(new URL('vendor/leaflet/leaflet.css', BASE).href, 'data-kit-leaflet'),
    css(new URL('mapa.css', BASE).href, 'data-kit-mapa-css')]);
  leafletP = new Promise((ok, mal) => {
    const s = document.createElement('script');
    s.src = new URL('vendor/leaflet/leaflet.js', BASE).href;
    s.onload = () => estilos.then(() => ok(window.L)); s.onerror = () => { leafletP = null; mal(new Error('[kit] no cargó Leaflet')); };
    document.head.appendChild(s);
  });
  return leafletP;
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tactil = () => matchMedia('(hover: none) and (pointer: coarse)').matches;

function pinHTML(el, d) {
  const tpl = el.querySelector('template[data-kit-mapa-pin]');
  const dentro = tpl ? tpl.innerHTML
    : `<span class="kit-mapa-pin__cabeza">${d.pin ? `<img src="${esc(new URL(d.pin, location.href).href)}" alt="" width="56" height="56">` : '<span class="kit-mapa-pin__punto"></span>'}</span><span class="kit-mapa-pin__punta"></span>`;
  return `<span class="kit-mapa-pin${tpl ? ' kit-mapa-pin--propio' : ''}" role="img" aria-label="${esc(d.nombre || 'El local')}">${dentro}</span><span class="kit-mapa-pin__sombra"></span>`;
}

async function montar(el, opts = {}) {
  if (el.__kitMapa) return el.__kitMapa;
  const d = { ...el.dataset, ...opts };
  let lat = Number(d.lat), lng = Number(d.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) { console.warn('[kit] mapa sin data-lat / data-lng', el); return null; }
  let zoom = Number(d.zoom || 16);
  const destinoDe = (x) => x.destino || `https://www.google.com/maps/dir/?api=1&destination=${x.lat},${x.lng}`;
  let L;
  try { L = await cargarLeaflet(); }
  catch (err) {
    // sin Leaflet: Google con su propio marcador (nunca un pin encima del iframe)
    console.warn(err);
    el.innerHTML = `<iframe title="Mapa: ${esc(d.nombre || '')}" src="https://www.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>`;
    return null;
  }
  const est = d.tiles ? { url: d.tiles, attr: d.atribucion || OSM.attr, sub: d.subdominios || 'abc' } : OSM;
  const caja = document.createElement('div');
  caja.className = 'kit-mapa';
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  caja.style.cssText = 'position:absolute;inset:0'; // no depende de que mapa.css haya llegado
  if (d.filtro) caja.style.setProperty('--kit-mapa-filtro', d.filtro);
  el.querySelectorAll(':scope > iframe, :scope > .mapa__pin, :scope > [data-kit-mapa-viejo]').forEach(n => n.remove());
  el.appendChild(caja);
  const touch = tactil();
  const map = L.map(caja, {
    center: [lat, lng], zoom, minZoom: 12, maxZoom: 19,
    zoomControl: false, attributionControl: true,
    scrollWheelZoom: false, dragging: !touch, touchZoom: true, tap: false,
    keyboard: true, zoomSnap: .5,
  });
  map.attributionControl.setPrefix(false);
  L.tileLayer(est.url, { attribution: est.attr, subdomains: est.sub || 'abc', maxZoom: 19, detectRetina: false }).addTo(map);

  const icono = L.divIcon({ className: 'kit-mapa-marcador', html: pinHTML(el, d), iconSize: [0, 0], iconAnchor: [0, 0] });
  const marcador = L.marker([lat, lng], { icon: icono, keyboard: true, title: d.nombre || '', riseOnHover: true }).addTo(map);
  const globo = (x) => `<strong class="kit-mapa-globo__t">${esc(x.nombre || '')}</strong>${x.direccion ? `<span class="kit-mapa-globo__d">${esc(x.direccion)}</span>` : ''}<a class="kit-mapa-globo__a" href="${esc(destinoDe(x))}" target="_blank" rel="noopener">${esc(d.textoLlegar || 'Cómo llego')} →</a>`;
  if (d.rotulo !== 'false' && (d.nombre || d.direccion)) {
    marcador.bindPopup(globo({ ...d, lat, lng }), { className: 'kit-mapa-globo', offset: [0, -Number(d.globoAlto || 80)], closeButton: false, autoPanPadding: [24, 24] });
  }

  // controles: acercar, alejar, volver al local
  const ctl = L.control({ position: 'bottomright' });
  ctl.onAdd = () => {
    const c = L.DomUtil.create('div', 'kit-mapa-ctl');
    c.innerHTML = `<button type="button" data-z="+" aria-label="Acercar">+</button><button type="button" data-z="-" aria-label="Alejar">−</button><button type="button" data-z="0" aria-label="Volver al local" title="Volver al local"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor"/><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4" stroke="currentColor" stroke-width="2"/></svg></button>`;
    L.DomEvent.disableClickPropagation(c);
    c.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.z === '+') map.zoomIn(); else if (b.dataset.z === '-') map.zoomOut(); else map.flyTo([lat, lng], zoom, { duration: .6 });
    });
    return c;
  };
  ctl.addTo(map);

  // aviso de gesto (como el embed de Google): Ctrl + rueda en compu, dos dedos en el celu
  const aviso = document.createElement('div');
  aviso.className = 'kit-mapa-aviso';
  aviso.textContent = touch ? (d.avisoTactil || 'Usá dos dedos para mover el mapa') : (d.avisoRueda || `Usá ${/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl'} + rueda para acercar el mapa`);
  el.appendChild(aviso);
  let tAviso;
  const mostrar = () => { aviso.classList.add('is-on'); clearTimeout(tAviso); tAviso = setTimeout(() => aviso.classList.remove('is-on'), 1400); };
  caja.addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      map.setZoomAround(map.mouseEventToContainerPoint(e), map.getZoom() + (e.deltaY < 0 ? .5 : -.5));
    } else mostrar();
  }, { passive: false });
  if (touch) {
    let uno = false;
    caja.addEventListener('touchstart', (e) => { uno = e.touches.length === 1; }, { passive: true });
    caja.addEventListener('touchmove', (e) => { if (uno && e.touches.length === 1) mostrar(); else aviso.classList.remove('is-on'); }, { passive: true });
  }

  // si el contenedor cambia de tamaño (entrada animada, layout), recalcular sin perder el centro
  if ('ResizeObserver' in window) new ResizeObserver(() => map.invalidateSize({ pan: false })).observe(caja);
  const api = {
    map, marcador,
    centrar: () => map.setView([lat, lng], zoom),
    // cambiar de sede (cadenas con varios locales): mueve el pin y el mapa a la otra dirección
    irA(x = {}) {
      lat = Number(x.lat); lng = Number(x.lng); if (x.zoom) zoom = Number(x.zoom);
      Object.assign(d, x);
      marcador.setLatLng([lat, lng]);
      if (marcador.getPopup()) { marcador.closePopup(); marcador.setPopupContent(globo({ ...d, lat, lng })); }
      const lejos = map.distance(map.getCenter(), [lat, lng]) > 5000;
      lejos ? map.setView([lat, lng], zoom, { animate: false }) : map.flyTo([lat, lng], zoom, { duration: .6 });
    },
  };
  el.__kitMapa = api;
  el.classList.add('kit-mapa-on');
  el.dispatchEvent(new CustomEvent('kit:mapa', { bubbles: true, detail: api }));
  return api;
}

// Monta todos los [data-kit-mapa] cuando se acercan a la pantalla (no pesa en la carga inicial).
export function montarMapas(raiz = document, opts = {}) {
  const els = Array.from(raiz.querySelectorAll('[data-kit-mapa]')).filter(el => !el.__kitMapaVisto);
  els.forEach(el => { el.__kitMapaVisto = true; });
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach(el => montar(el, opts)); return; }
  const io = new IntersectionObserver((ents) => ents.forEach(en => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target); montar(en.target, opts);
  }), { rootMargin: '600px 0px' });
  els.forEach(el => io.observe(el));
}
export { montar as montarMapa };
