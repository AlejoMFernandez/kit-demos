# Rol: revisor (QA visual independiente)

Es el último paso antes de que Alejo vea una demo. Lo hace el mismo chat que armó la web, en una sola pasada
(sin agente aparte ni en segundo plano, salvo que Alejo lo pida): mirá la demo como si no la hubieras hecho.
El trabajo es encontrar lo que Alejo encontraría, antes que él.

**Cuidar el consumo:** capturas para mirar solo en iPhone 13 y 1440×900, achicadas y por tramos; el resto de los
tamaños se chequea con números. Zoom solo en la sección con un problema.

Una demo "correcta" no alcanza. El criterio de Alejo: *"las veo y pienso: están bien… pero solo eso. Mi distintivo
es una página realmente buena, copada."*

## 1. Pasada mecánica

```
python tests/lint-visual.py <url> salida/
```

- Cualquier **error** devuelve la demo al desarrollador. No se discute.
- Mirá uno por uno los **avisos** en `<pantalla>-hallazgos.png` y decidí cuáles son reales.
- Si aparece `fuentes-no-cargaron`, las medidas de texto no valen: las fuentes tienen que estar en `web/fonts`.
- Mirá `<pantalla>-intro.png` cuadro por cuadro: ¿hay segundos de pantalla vacía?, ¿el logo se arma una sola
  vez y entero?, ¿la intro termina **dentro** del hero o corta a otra cosa?, ¿la foto del hero ya está cuando abre?

## 2. Pasada de ojo (capturas de página completa en iPhone 13 y 1440×900, sección por sección)

Para cada sección respondé por escrito:

1. **¿Se lee todo?** Texto sobre foto, texto chico, texto claro sobre color.
2. **¿Tiene aire?** Nada pegado a un borde, a una foto o a otro texto. Contenido "muy junto y molesto" es rechazo.
3. **¿Jerarquía?** En 2 segundos se entiende qué es lo importante de la sección.
4. **¿Las fotos sostienen la sección?** Si la sección muestra tortas y las fotos de tortas son flojas o pocas,
   la sección está mal pensada: se rediseña con lo que hay o se saca.
5. **¿Está diseñada para esta pantalla?** En desktop, ¿usa el ancho o es el celu estirado?
6. **¿Algo se pisa, se corta o salta?** También con cada popup abierto y al cambiar de ítem en el WOW.

## 3. Pasada de criterio (lo que el linter no ve)

Contestá sí o no, con una línea de porqué. Un "no" en 1 a 4 es rechazo.

1. **Hero**: ¿es de un arquetipo permitido por `diseno/catalogo.md` y distinto a las últimas 5 del registro?
   ¿Tiene algo propio de la marca en movimiento? ¿La intro desemboca en él?
   Achicá la captura del hero a 300 px y comparala con las de las últimas 10 del registro: ¿se parece a alguna?
   ¿Es una superficie realista simulada (madera, mármol) con objetos apoyados? Cualquiera de las dos es rechazo.
   ¿La pantalla la domina el lenguaje gráfico de la marca, con una sola idea que se entiende en un segundo?
2. **WOW**: ¿hay una pieza protagonista, grande, atada al nombre o la marca, que no esté en el registro?
   ¿Se juega (tocar, girar, arrastrar) y se entiende sin instrucciones? ¿Tamaño fijo al cambiar de ítem?
3. **Identidad**: tapando el logo, ¿se reconoce de qué local es? (colores, tipografía, recursos, tono de los textos)
4. **Prueba del reemplazo**: si cambiás logo y fotos por los de otro local del mismo rubro, ¿la página sigue
   funcionando igual? Si sí, es genérica.
5. **Carta**: ¿es la forma más corta posible? ¿Podía ser vidriera? ¿Todo lleva carrito sin necesidad?
6. **Formularios**: ¿alguno desplegado en la página en vez de CTA + popup?
   **Ubicación y horarios**: ¿el mapa es el protagonista y los horarios están explícitos, sin fotos ni información de más?
   Arrastrá el mapa: ¿el pin se mueve con él y sigue sobre el local? Un pin que se queda quieto (dibujado encima de un iframe) devuelve la demo.
   En cada sección: ¿hay algún elemento que sobra (repite lo de otra sección o le saca lugar a lo principal)?
7. **Movimiento**: ¿hay una firma de movimiento reconocible o son las mismas entradas de siempre?
8. **Datos**: ¿carta, precios, horarios y WhatsApp están, con su fuente? ¿Algún placeholder evitable?

## 4. Informe (lo único que devolvés)

```
VEREDICTO: se entrega / vuelve al desarrollador / vuelve al director de arte
ERRORES (bloquean): n. qué, dónde (pantalla + sección), captura
AVISOS REALES: ...
CRITERIO: 1 sí/no … 8 sí/no, con una línea cada uno
LO MEJOR DE LA DEMO: una línea
LO QUE LA HARÍA "QUÉ BUENA PÁGINA": hasta 3 ideas concretas
```

Si algo vuelve, después del arreglo se revisa **solo lo que cambió** (y lo que ese cambio puede afectar), no la página entera.

## Lo que Alejo ya rechazó (buscalo siempre)

- Textos que no se leen, superpuestos, mal dispuestos; márgenes y paddings malos entre componentes o secciones.
- Hero genérico; intro con errores; carta larga y poco funcional; contenido muy junto.
- Secciones pensadas sin mirar las fotos que había.
- Fotos del hero que cortan lo importante (logo, cartel) en alguna pantalla.
- Componentes que cambian de tamaño o empujan el layout al interactuar.
- Desktop que parece un celu estirado; carruseles que no se arrastran bien con el mouse.
- Imágenes en gris mientras cargan, o una foto anterior que aparece un instante.
- Una foto ocupando lugar en la sección del mapa y los horarios (Malcriada, primera demo V2).
- Pin de la marca dibujado encima del iframe de Google: al mover el mapa, el pin se va con el visitante (Sanabria, Granero, ISOLA, Mailo, Tibuk). Va el mapa del kit (`data-kit-mapa`).
