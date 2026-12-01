# Catálogo de diseño y reglas de no repetición

Sale de medir 22 demos publicadas (`diseno/registro.json`, noviembre 2026). El dato que explica por qué
"todas se parecen":

- **11 de 22 heros son el mismo**: título a la izquierda + foto recortada a la derecha + 2 botones + chip de estado.
- **6 de esas fotos van dentro de un arco.**
- **19 de 22 barras son la misma**: logo a la izquierda, links al centro, acción a la derecha.
- Títulos: serif en 12 de 22, con familias repetidas (Fraunces ×3, Cormorant ×2, Instrument Serif ×2, Anton ×2).
- Las demos con un hero de otro molde son, casi todas, las que Alejo eligió como referencia (ver la rúbrica del proyecto).

## Reglas (las aplica el director de arte y las verifica el revisor)

1. **Hero**: el arquetipo `texto-izq-foto-der` queda **vetado** hasta que haya 10 demos nuevas con otro arquetipo.
   Ningún arquetipo se repite dentro de las últimas 5 demos del registro.
2. **Máscara de foto**: el arco queda vetado. La forma de la foto sale de la marca (su logo, su vajilla, su
   cartel, su fachada) o no lleva máscara.
3. **Tipografía de títulos**: no repetir una familia usada en las últimas 8 demos. Serif + fondo crema solo si
   la marca real es así, y entonces el hero tiene que ser de un arquetipo sin usar.
4. **Navegación**: la barra clásica como máximo en 1 de cada 3 demos. Elegir del catálogo.
5. **Links y botones**: la dupla "píldora rellena + píldora con borde" como máximo en 1 de cada 3 demos.
6. **Firma de movimiento**: cada demo declara una (una sola idea de movimiento que se repite en toda la página)
   y no puede ser la de las últimas 5.
7. **WOW**: uno protagonista, atado al nombre o a la marca, que no exista en el registro. Reusar la mecánica de
   otra demo (brújula, armá tu X, mitad y mitad) solo si el negocio la pide a gritos, y con otra forma.
8. Toda propuesta de moodboard arranca con una tabla "esto ya se hizo / esto es nuevo" contra el registro.

## Lo que distingue a las mejores (tanda de noviembre 2026, 7 demos V2)

Tres salieron excelentes y cuatro no. Mirándolas juntas, la diferencia no está en el arquetipo sino en esto:

1. **La pantalla la domina el lenguaje gráfico de la marca**, plano y contundente: su patrón, su logo, su
   tipografía, sus colores a pleno. El mantel cuadrillé de un bodegón, el logo gigante hecho ventana, la carta
   impresa con sus marcos. No una escena realista armada con objetos apoyados.
2. **Una sola idea que se entiende en un segundo y tiene actitud**: una frase con gracia atada a lo que el local
   tiene de único, no una descripción del rubro.
3. **Fotos reales, grandes y recortadas con forma** (papel recortado, bordes irregulares, dentro de letras).
   Nunca muchas fotos chicas repartidas.
4. **La marca aparece también en lo funcional**: el pin del mapa con su isotipo, los botones, los estados.

Y lo que tuvieron en común las que no convencieron:

- **Superficies fotorrealistas simuladas** (mesa de madera vista desde arriba con tazas y platos apoyados): se ve
  armado y viejo, y salió tres veces en siete demos. **Vetado**: nada de madera, mármol ni manteles imitados con
  degradés. Si hay textura, es la de la marca y es plana.
- **Muchas piezas chicas compitiendo** (tazas sueltas, platos colgados, etiquetas con flechas) en vez de una
  grande.
- **Composición de siempre con otro disfraz**: texto a un lado y una pieza al otro sigue siendo el molde vetado
  aunque la pieza sea una ventana o una puerta.
- **Fondo oscuro con elementos chicos**: pierde fuerza. Oscuro solo si la marca es así y la pieza es enorme.

### Familias visuales (la repetición se mide por lo que se ve, no por el nombre)

Dos demos son "la misma" si una captura del hero achicada a 300 px se parece, aunque el registro las llame
distinto. Familias ya usadas: `mesa vista desde arriba con objetos` (4 usos: agotada), `título + pieza al costado`
(agotada), `foto de fondo completa`, `logo o nombre gigante como ventana`, `patrón de marca a pantalla completa`,
`impreso de la casa`. Una familia no se repite dentro de las últimas 10 demos.

### Reservar antes de construir

Varias demos se arman en paralelo y cada chat no ve a las otras hasta que se publican: así salieron tres mesas.
Apenas Alejo aprueba un moodboard, se suma la demo a `diseno/registro.json` con `"estado": "en curso"`, su
arquetipo, su familia visual, su firma de movimiento y su WOW, con commit y push. Y antes de proponer, se hace
`git pull` y se leen también las que están en curso.

## Arquetipos de hero

Usados (ver el registro para dónde):

| Arquetipo | Qué es |
|---|---|
| `texto-izq-foto-der` | título a un lado, foto recortada al otro. **Vetado.** |
| `foto-de-fondo-completa` | foto a pantalla completa con texto encima. 3 usos: solo con una foto excepcional. |
| `partido-color-foto` | mitad color pleno de marca, mitad foto a sangre (Fornole, LACADÉ). |
| `objeto-grafico-propio` | un objeto de la marca hace de hero (los afiches de Bandini). |
| `tipografia-gigante-sobre-foto` | el título enorme pisa la foto (Pãozito). |
| `marca-centrada-objetos-alrededor` | nombre al centro, productos alrededor (Compadre). |
| `collage-de-fotos` | polaroids, banderines, recortes (Bodegón Parque). |
| `escena-interactiva` | el hero es una escena que se toca (el globo de Mundoloco). |
| `texto-izq-ilustracion-der` | ilustración de la marca en vez de foto (MILA). |

Sin usar todavía (prioridad para las próximas):

| Arquetipo | Qué es | Sirve cuando |
|---|---|---|
| `el-wow-es-el-hero` | la pieza protagonista abre la página, sin "hero" previo | el WOW se entiende solo |
| `vidriera` | el hero es el mostrador: productos reales ordenados, con precio, se elige ahí | panaderías, pastelerías, heladerías con buen producto |
| `video-o-loop` | un loop corto del local o del producto (fotos en secuencia si no hay video) | hay reels buenos |
| `secuencia-con-scroll` | la primera pantalla queda fija y el scroll cuenta 3-4 momentos | hay un proceso (horno, masa, fuego) |
| `cartel-o-marquesina` | el cartel, neón o toldo real del local reconstruido como pieza gráfica | fachada o cartel icónico |
| `tipografico-puro` | solo tipografía y color, sin foto, con el nombre como dibujo | marca fuerte, fotos flojas |
| `mesa-desde-arriba` | una mesa o bandeja vista cenital que se va sirviendo | bodegones, brunch |
| `diario-o-carta-impresa` | el hero es la tapa de un diario, un menú o un ticket de la casa | lugares con historia |
| `ventana-al-local` | la página "entra" por la puerta o ventana del local (zoom, persiana, cortina) | fachada linda |
| `tablero-en-vivo` | lo que hay hoy / ahora ocupa la pantalla como un tablero | venden "hasta agotar stock" |

## Navegación

- Barra clásica (saturada).
- Píldora flotante (Pãozito, Compadre).
- Barra inferior tipo app en el celu, con 3-4 destinos.
- Índice vertical al costado en desktop (números o puntos).
- Nombre solo + menú a pantalla completa también en desktop.
- Pestañas tipo etiqueta que cuelgan del borde superior.
- Barra que no existe en el hero y aparece al pasar la primera pantalla.

## Links y botones

- Píldora rellena + píldora con borde (saturada).
- Rectos de borde duro con sombra desplazada (Bandini, LACADÉ).
- Subrayado que se dibuja; flecha que se estira.
- Sello o estampa redonda como botón principal.
- Etiqueta, ticket o cinta de la marca como botón.
- Botón que se llena con el color al pasar o tocar (relleno desde un lado).
- Texto grande subrayado como acción principal, sin caja.

## Firmas de movimiento

- Máscara de renglón + foto que se descubre (saturada: es la de casi todas).
- Sello: las cosas se estampan (escala + giro corto + tinta).
- Papel: se despliegan, se pasan como hojas, se rasgan.
- Peso: caen y rebotan, se apilan (stickers, productos).
- Luz: se prenden como neón o cartel, parpadeo corto.
- Tinta o trazo: se dibujan a mano (líneas, subrayados, íconos).
- Cámara: zoom lento y paneo, transiciones entre secciones como cortes.
- Giro: platos, sellos y discos que rotan con el scroll.
- Cortina o persiana: las secciones se abren como el local.

## Carta

- **Vidriera** (Pãozito): se ve completa sin scrollear, con la identidad del lugar; no todo producto lleva carrito.
  Es la opción por defecto cuando la carta es corta o el negocio vende pocos productos estrella.
- Pestañas con una sección por vez (la actual del kit): para cartas largas.
- La página `/carta` del QR siempre existe; la carta de la landing puede ser un recorte con lo mejor.

## Ubicación y horarios

La sección "cómo llegar" tiene dos protagonistas y nada más: el **mapa** (grande, con zoom para que se vean
la cuadra y los alrededores) y los **horarios** bien explícitos, con el estado de ahora (abierto o cerrado),
la dirección y los botones de cómo llegar y contacto. **Sin fotos**: las del local ya se mostraron más arriba
y acá sobran y le sacan lugar al mapa. En desktop, mapa y horarios se reparten todo el ancho; en el celu,
horarios arriba y mapa debajo.

**El pin va anclado al local, nunca encima del mapa.** Un pin dibujado sobre el iframe de Google se queda
quieto en el centro: si el visitante arrastra el mapa, el pin lo acompaña y deja de marcar el local (pasó en
Sanabria, Granero, ISOLA, Mailo y Tibuk; corregido en kit 1.24). El mapa se arma con el módulo del kit
(`<div data-kit-mapa data-lat data-lng …>`, ver `docs/INTEGRACION.md` → "Mapa"), con las coordenadas
exactas de la ficha de Google Maps (`!3d<lat>!4d<lng>` en la URL) y el pin de la marca adentro de
`<template data-kit-mapa-pin>`. Si se usa el iframe de Google, va solo, con su propio marcador y nada encima.

## Formularios

Nunca desplegados en la página. Reservas, eventos, encargos y gift cards van como una sección con un buen CTA que
abre el popup. El linter lo avisa (`formulario-desplegado`): hoy pasa en 7 de las 22.
