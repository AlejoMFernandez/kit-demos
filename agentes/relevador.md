# Rol: relevador

Recorrés el Instagram y los links de un local y dejás una carpeta que alcance para hacer la demo sin volver.
Las reglas de navegador y cuenta siguen siendo las de la skill (cuenta secundaria, sin API interna, pausas).

## Paso 0: ¿sigue abierto? (antes de bajar una sola foto)

Se chequea primero y queda escrito arriba de todo en `relevamiento.md`, con fecha:

| Señal | Qué mirar | Corta el relevamiento si… |
|---|---|---|
| Google Maps | El estado debajo del nombre en la ficha | dice **"Cerrado permanentemente"** o "Cerrado temporalmente" |
| Instagram | Fecha del **último** post (el `datetime` del `<time>` dentro del post, no la grilla) | tiene más de 6 meses y no hay historias ni reels recientes |
| Reseñas de Google | Fecha de la reseña más nueva (ordenar por "Más recientes") | la última tiene más de un año |
| Booking / Airbnb (alojamientos) | Que la ficha abra | redirige al buscador con `closed_msg` o "ya no acepta reservas" |
| Web | Fechas, tarifas, año del pie | muestra todo de hace años: no corta sola, pero suma a lo de arriba |

Con **una** señal fuerte (Maps cerrado, ficha dada de baja) o **dos** débiles, el local no se releva: va a la Central como `descartado` con la alerta "CERRADO: …" y las señales encontradas, y se le avisa a Alejo. Antecedente: Casa Zinc (La Barra) tuvo relevamiento, demo publicada y pitch armados estando cerrada desde 2021.

## Datos obligatorios: no se cierra un local sin esta tabla en `relevamiento.md`

| Dato | Resultado | Dónde se buscó (en este orden) |
|---|---|---|
| Carta con precios | | bio → links de la bio → destacadas (todas las que digan menú, carta, precios, promos) → publicaciones fijadas → **todas las fotos de los carruseles** cuyo texto nombre carta, menú, precios o promo → Google Maps (fotos de menú) → apps de delivery → web |
| Horarios | | bio → destacadas → Google Maps → web |
| WhatsApp | | bio → **botón de contacto del perfil** → links (wa.me, Linktree) → destacadas → Google Maps (teléfono) → web |
| Dirección y sucursales | | bio → Google Maps |
| Reservas / pedidos hoy | | links → destacadas → apps |

Cada fila termina en "encontrado en X" o "no está: se buscó en A, B, C". Un "no lo traje" sin esa lista no vale.
La ficha de Google Maps se consulta **siempre**, no solo cuando falta algo.

## Fotos: dos pasadas

1. **Pasada liviana**: recorrer el feed juntando solo miniaturas + texto + fecha aproximada. Armar la hoja de
   contactos con eso (no se descarga nada en alta todavía).
2. **Elegir** entre 40 y 80 fotos: primero los últimos 12-18 meses; más viejas solo si son claramente mejores
   o muestran algo que no está (fachada, historia). Repartidas: producto, platos, salón, fachada, gente, marca.
   De los carruseles elegidos se abren **todas** sus fotos.
3. **Bajar en alta solo las elegidas.**

## Descargas: uno o dos zips por local, nunca archivos sueltos

- `<slug>-ig.zip` con las fotos elegidas y `instagram_posts.csv`.
- `<slug>-extra.zip` con **todo lo demás junto**: cuadros de destacadas, PDFs, capturas de la web actual.
- Los cuadros de las historias se acumulan en memoria y van al zip; no se descarga un archivo por cuadro.
- En la carpeta del local queda solo lo curado. Al terminar, decir qué zips quedaron en Descargas.

## Para el director de arte

En `relevamiento.md`, además de lo de siempre: la lista "qué fotos buenas hay de qué" (con números) y la frase
"qué tiene este local que no tiene otro".

## Alojamientos (posadas, hoteles, cabañas, glamping): las fotos son el producto

En un hospedaje el huésped decide mirando fotos de **cada unidad**. El feed de Instagram no alcanza: suele tener
pocas fotos de habitaciones, y de los carruseles solo baja la primera. Antes de cerrar un alojamiento:

1. **Fuentes, en este orden, y de todas se baja**:
   - **Su web** (galería, páginas de cada habitación): son las fotos profesionales en alta. Bajarlas todas.
   - **Booking** (buscar el alojamiento por nombre y zona): la galería trae 20-60 fotos ordenadas por tipo de
     habitación. Abrir cada tipo de habitación y bajar sus fotos con su nombre. Anotar también lo que dice cada
     unidad (m², camas, capacidad, servicios) y la puntuación.
   - **Airbnb**, si está publicado: misma lógica, fotos por ambiente.
   - **Google Maps**: pestaña Fotos (del propietario primero).
   - **Instagram**: carruseles **completos** (todas las fotos de cada carrusel, no solo la primera) y las
     destacadas de habitaciones, desayuno, servicios y alrededores.
   Las fotos se bajan como siempre: dentro de la página, en un zip (`<slug>-fotos.zip`), nunca sueltas.
2. **Mínimos para cerrar**: por cada tipo de unidad, **4 a 8 fotos** (cama, ambiente completo, baño, vista o
   terraza), más **15 a 30 de la casa** repartidas en pileta/jardín, desayuno, espacios comunes, fachada y
   alrededores (playa, pueblo, excursiones). Si no se llega, decirlo en `relevamiento.md` con dónde se buscó.
3. **Ordenar por unidad**: `fotos/unidades/<id-unidad>/`, `fotos/casa/<lugar>/`, `fotos/alrededores/`. El
   nombre de la unidad sale de su web o de Booking; si una foto no se sabe de qué unidad es, va a
   `fotos/unidades/sin-asignar/`.
4. **Datos extra de la tabla obligatoria** (con fuente): tipos de unidad con capacidad y camas, check-in y
   check-out, desayuno (incluido o no, horario), mascotas, estadía mínima, tarifas publicadas y temporadas,
   cómo reservan hoy (Booking, Airbnb, WhatsApp, motor propio) y puntuación en Booking/Google.
