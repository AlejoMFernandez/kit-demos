// CARTA EN MÁS DE UN IDIOMA (kit 1.26). Primer uso: Fraga Bodegón (su carta oficial en inglés).
//   "carta": { "idiomas": ["es", "en"],
//     "campos": [{ "id": "nombreEn", "label": "Nombre en inglés" }, { "id": "descripcionEn", "label": "Descripción en inglés", "tipo": "textarea" }],
//     "traducciones": { "en": { "categorias": { "entradas": "Starters" }, "variantes": { "porcion": "Single" } } } }
// Cada producto lleva nombreEn / descripcionEn (el dueño los edita en el panel). Lo que no tiene traducción se ve en el idioma base.
const SUF = (l) => l.charAt(0).toUpperCase() + l.slice(1).toLowerCase();
const NOMBRES = { es: 'Español', en: 'English', pt: 'Português' };

export const idiomasCarta = (config) => (Array.isArray(config?.carta?.idiomas) && config.carta.idiomas.length > 1 ? config.carta.idiomas : null);
export const nombreIdioma = (l) => NOMBRES[l] || l.toUpperCase();

export function traducirCarta(config, cats, prods, l) {
  const base = config?.carta?.idiomas?.[0];
  if (!l || !base || l === base) return { cats, prods };
  const S = SUF(l), T = config.carta.traducciones?.[l] || {};
  return {
    cats: cats.map(c => ({ ...c, nombre: c[`nombre${S}`] || T.categorias?.[c.id] || c.nombre })),
    prods: prods.map(p => ({
      ...p,
      nombre: p[`nombre${S}`] || p.nombre,
      descripcion: p[`nombre${S}`] ? (p[`descripcion${S}`] || '') : p.descripcion,
      ...(p.variantes ? { variantes: p.variantes.map(v => ({ ...v, nombre: T.variantes?.[v.id] || v.nombre })) } : {}),
    })),
  };
}
