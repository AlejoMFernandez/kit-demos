// KIT DEMOS — punto de entrada para el sitio público.
//
//   <link rel="stylesheet" href="kit/kit.css">
//   <script type="module">
//     import { initKit } from './kit/kit.js';
//     const kit = await initKit({ config: 'cliente.json' });
//   </script>
//
// Monta según "modulos" de cliente.json:
//   carta    → cada [data-kit="carta"]
//   carrito  → botón flotante + checkout (WhatsApp / Mercado Pago) y [data-kit-add], [data-kit-qty]
//   reservas → cada [data-kit="reservas"] y [data-kit-open="reservas"] (con "servicios": almuerzo / cena por tandas)
//   canchas  → complejos deportivos: [data-kit="canchas"], [data-kit-open="canchas"] y kit.canchas.* (turnos por cancha, pico/no pico, seña, abonos)
//   estadias → alojamientos: [data-kit="estadias"] y [data-kit-open="estadias"] (noches, habitaciones, tarifas por temporada, seña)
//   giftcards → [data-kit="giftcard"] o kit.giftcards.agregar({ monto, para, de, mensaje }) (necesita carrito)
//   eventos  → "eventos" en cliente.json: catas / pop-ups editables desde el panel; kit.eventos.lista() + evento kit:eventos
//   mapa     → cada [data-kit-mapa]: mapa real con el pin de la marca anclado al local (kit/mapa.js, kit 1.24)
//   admin    → el panel vive en /admin (ver kit/admin)
import { createStore } from './store/index.js';
import { applyTheme } from './core/theme.js';
import { setLang, t } from './core/i18n.js';
import { pais, crearFormatoMoneda } from './core/pais.js';
import { estadoAbierto, ahoraEn } from './core/turnos.js';
import { efectivoHoy } from './core/descuentos.js';
import { categoriasVisibles, estadoEspecial } from './core/encargos.js';
import { h, esc } from './core/util.js';
import { cargadorImagenes } from './core/imagenes.js';
import { mountCarta } from './modules/carta.js';
import { tieneVariantes } from './core/variantes.js';
import { stockDe } from './core/stock.js';
import { initCarrito } from './modules/carrito.js';
import { initReservas } from './modules/reservas.js';
import { initGiftcards } from './modules/giftcards.js';
import { initEstadias } from './modules/estadias.js';
import { destacadosDe } from './core/destacados.js';
import { aplicarPromosDestacadas, promosDelDia, mejorPromo } from './core/promos.js';
import { initCanchas } from './modules/canchas.js';
import { tieneEventos, aplicarEventos, proximos } from './core/eventos.js';
import { sucursales, preciosPorSucursal, precioEnSede, conPreciosSede } from './core/sucursales.js';

export const VERSION = '1.24.0';

export { stockDe };

export async function cargarConfig(src = 'cliente.json') {
  const url = new URL(src, location.href);
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`[kit] no se pudo leer ${url}`);
  const config = await res.json();
  const P = pais(config.pais);
  config.idioma = config.idioma || P.idioma;
  config.zonaHoraria = config.zonaHoraria || P.tz;
  config.modulos = { carta: true, carrito: false, reservas: false, estadias: false, canchas: false, admin: true, ...(config.modulos || {}) };
  config.prefijoPedido = config.prefijoPedido || String(config.nombre || 'PD').replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase() || 'PD';
  return { config, base: url };
}

export async function crearContexto({ config, base }) {
  setLang(config.idioma, config.textos);
  applyTheme(config.marca);
  // fuentes alojadas (kit 1.23): "marca.fuentes.css": "css/fuentes.css" (relativo a cliente.json) se enlaza
  // también en /carta y /admin, así las páginas del kit usan las mismas fuentes que la web
  const fcss = config.marca?.fuentes?.css;
  if (fcss && !document.querySelector('link[data-kit-fuentes]')) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.kitFuentes = '';
    l.href = new URL(fcss, base).href; document.head.appendChild(l);
  }
  const store = await createStore(config);
  const P = pais(config.pais);
  return {
    config, store, t, pais: P, lang: config.idioma, tz: config.zonaHoraria,
    money: crearFormatoMoneda(config.pais),
    // rutas de cliente.json (img/…) relativas al propio cliente.json: funcionan igual desde / y desde /admin
    asset: (p) => !p ? '' : /^(data:|blob:|https?:|\/)/.test(p) ? p : new URL(p, base).href,
    abierto: (horarios = config.horarios) => estadoAbierto(horarios, config.zonaHoraria),
    // { pct, dia, feriado } del descuento en efectivo de hoy (pagos.efectivo)
    efectivoHoy: () => efectivoHoy(config),
    // ¿se puede sumar al carrito? Con "pedidos.sinPrecio": "a_confirmar" también los que no tienen precio.
    // Con "carta.stock": true, un producto con stock 0 está agotado por hoy.
    pedible: (p) => !!p && p.disponible !== false && stockDe(config, p) !== 0 && (p.precio != null || tieneVariantes(p) || config.pedidos?.sinPrecio === 'a_confirmar'),
    // stock del día (kit 1.13): número que queda, o null si el negocio no lo usa / el producto no tiene límite
    stockDe: (p) => stockDe(config, p),
    agotado: (p) => stockDe(config, p) === 0,
    stockAviso: Number(config.carta?.stockAviso ?? 6),
    hoy: () => ahoraEn(config.zonaHoraria).fecha,
    fechaPromo: null,                                       // fecha forzada para las promos (pitch: ?dia=miercoles)
    // promos fijas del día (kit 1.19): [{ id, nombre, pct, categorias }] y la mejor para una categoría
    promosHoy() { return promosDelDia(config.pedidos, this.fechaPromo || this.hoy()); },
    promoDe(categoria) { return mejorPromo(config.pedidos, this.fechaPromo || this.hoy(), categoria); },
    forzarEspecial: null,                                   // id de fecha especial a mostrar sí o sí (pitch: ?sala=pascuas)
    visibles(cats) { return categoriasVisibles(cats, this.hoy(), this.forzarEspecial); },
    especiales(cats) { return this.visibles(cats).filter(c => c.especial); },
    estadoEspecial(cat) { return estadoEspecial(cat, this.hoy()); },
  };
}

export async function initKit(opts = {}) {
  // loader de fotos (brillo + vista previa borrosa) en todas las demos, desde el primer momento; imagenes:false lo apaga
  const imagenes = opts.imagenes === false ? null : cargadorImagenes(opts.imagenes || {});
  const loaded = await cargarConfig(opts.config);
  const ctx = await crearContexto(loaded);
  if (opts.fechaEspecial) ctx.forzarEspecial = opts.fechaEspecial;
  if (opts.fechaPromo) ctx.fechaPromo = opts.fechaPromo;
  const M = ctx.config.modulos;
  document.documentElement.classList.add('kit-on', `kit-${ctx.store.modo}`);
  ctx.imagenes = imagenes;

  // precio por sucursal (kit 1.22): la carta y el carrito leen los precios de la sede elegida
  if (preciosPorSucursal(ctx.config)) {
    const sedes = sucursales(ctx.config);
    const KEY = `kit:${ctx.config.id}:sede`;
    try { ctx.sedePrecios = localStorage.getItem(KEY) || ''; } catch (_) { ctx.sedePrecios = ''; }
    if (!sedes.some(s => s.id === ctx.sedePrecios)) ctx.sedePrecios = sedes[0].id;
    const base = ctx.store.getProductos.bind(ctx.store);
    ctx.store.getProductos = async (...a) => conPreciosSede(await base(...a), ctx.sedePrecios);
    ctx.precio = (p) => precioEnSede(p, ctx.sedePrecios);
    document.addEventListener('kit:sucursal', (e) => {
      const id = e.detail?.id; if (!id || id === ctx.sedePrecios) return;
      ctx.sedePrecios = id;
      (ctx.cartas || []).forEach(c => c.recargar());
      ctx.carrito?.recargar?.();
      document.dispatchEvent(new CustomEvent('kit:precios', { detail: { sede: id } }));
    });
  } else ctx.precio = (p) => p?.precio ?? null;

  if (M.carrito) ctx.carrito = initCarrito(ctx, opts.carrito);
  // checkout en página aparte (kit 1.17): <div data-kit="checkout"></div>
  if (ctx.carrito) document.querySelectorAll('[data-kit="checkout"]').forEach(el => ctx.carrito.montarCheckout(el));
  if (M.carta) ctx.cartas = Array.from(document.querySelectorAll('[data-kit="carta"]')).map(el => mountCarta(el, ctx, (opts.cartas && el.id && opts.cartas[el.id]) || opts.carta));
  // eventos editables (kit 1.18): se cargan ANTES de las reservas, así la inscripción ya ve sus fechas
  if (tieneEventos(ctx.config) && ctx.store.getEventos) {
    let lista = [];
    const cargar = async (avisar = true) => {
      try { lista = await ctx.store.getEventos(); } catch (err) { console.warn('[kit] eventos', err); return; }
      aplicarEventos(ctx.config, lista);
      if (avisar) document.dispatchEvent(new CustomEvent('kit:eventos', { detail: { eventos: lista, proximos: proximos(lista, ctx.hoy()) } }));
    };
    await cargar(false);
    ctx.eventos = { lista: () => lista.slice(), proximos: () => proximos(lista, ctx.hoy()), recargar: () => cargar() };
    ctx.store.onChange(() => cargar());
  }
  if (M.reservas) ctx.reservas = initReservas(ctx);
  if (M.estadias) ctx.estadias = initEstadias(ctx, opts.estadias);
  if (M.canchas) ctx.canchas = initCanchas(ctx, opts.canchas);
  if (M.carrito && ctx.config.giftcards) ctx.giftcards = initGiftcards(ctx);
  // destacados editables desde el panel: [data-kit-destacado="tolva.origen"] + evento kit:destacados
  if (destacadosDe(ctx.config).length && ctx.store.getDestacados) {
    ctx.destacados = {};
    ctx.destacado = (id) => ctx.destacados[id] || {};
    const pintar = async () => {
      try { ctx.destacados = await ctx.store.getDestacados(); } catch (err) { console.warn('[kit] destacados', err); return; }
      aplicarPromosDestacadas(ctx.config, ctx.destacados);
      document.querySelectorAll('[data-kit-destacado]').forEach(el => {
        const [d, c] = el.dataset.kitDestacado.split('.');
        const v = ctx.destacados[d]?.[c]; if (v != null && el.textContent !== v) el.textContent = v;
      });
      document.dispatchEvent(new CustomEvent('kit:destacados', { detail: ctx.destacados }));
    };
    ctx.store.onChange(pintar);
    await pintar();
  }

  // mapa con pin anclado (kit 1.24): se baja solo si la página tiene uno
  if (document.querySelector('[data-kit-mapa]')) import('./mapa.js').then(m => m.montarMapas()).catch(err => console.warn('[kit] mapa', err));

  // Píldora "Probá el panel": en la demo invita al dueño a entrar a /admin.
  if (ctx.store.modo === 'demo' && M.admin && opts.badge !== false) {
    const href = opts.adminUrl || 'admin/';
    const b = h(`<a class="kit-root kit-demo-pill" href="${esc(href)}" target="_blank" rel="noopener"><span class="kit-demo-pill__dot"></span>${esc(opts.badgeTexto || (ctx.lang === 'pt-BR' ? 'Testar o painel do dono' : 'Probá el panel del dueño'))}<span aria-hidden="true">→</span></a>`);
    document.body.appendChild(b);
    requestAnimationFrame(() => setTimeout(() => b.classList.add('is-in'), 1400));
  }
  if (ctx.eventos) document.dispatchEvent(new CustomEvent('kit:eventos', { detail: { eventos: ctx.eventos.lista(), proximos: ctx.eventos.proximos() } }));
  document.dispatchEvent(new CustomEvent('kit:listo', { detail: ctx }));
  return ctx;
}
