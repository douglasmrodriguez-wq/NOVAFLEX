# VEREDICTO revisor-visual — paywall (pantalla PRECIO, data-screen="15")
Fecha: 2026-11-25 00:00
Screenshot: docs/revisiones/paywall-precio-375.png
Usabilidad: 36/40
Craft: 16/20
Copy (si vende): 19/20
Fidelidad (si hubo referencia): N-A
Veredicto: LISTA
Top defectos: 1. [Fondo de toda la vista] Los 3 degradés radiales (líneas ~336-339 de onboarding.html) se funden en una sola mancha de color sin foco distinguible → separar más sus centros o bajar la opacidad de 2 de los 3 para que se perciban como focos de luz independientes, no como un lavado continuo. 2. [Bloque ".razon", debajo de los planes] Su hairline propio sigue desactivado solo en esta pantalla (`.pantalla[data-screen="15"] .razon::before{display:none}`), por lo que el bloque se ve igual a cualquier chip plano de la app → reactivarlo con un hairline propio (color o grosor distinto al de `.planes-mini::before`) en vez de ocultarlo. 3. [Toda la vista] 8+ tamaños de fuente distintos sin consolidar (kicker, h1, subtítulo, precio 24px, h4 13.5px, body 13px, trust/garantía 12px, salida-row 14px/12px) → auditar y bajar a 4-5 tamaños fijos de la escala tipográfica.

---

VEREDICTO: LISTA
USABILIDAD: 36/40  (detalle: h1:3 h2:4 h3:4 h4:3 h5:4 h6:4 h7:3 h8:4 h9:4 h10:3)
CRAFT:      16/20  (detalle: jerarquía:3 profundidad:3 identidad:3 movimiento:4 encaje:3)
COPY:       19/20  (detalle: idea:4 especificidad:4 emoción:3 oferta:4 acción:4)
FIDELIDAD:  N/A (sin referencia)

TOP DEFECTOS (máx 5, ordenados por impacto, cada uno con UBICACIÓN exacta en la
pantalla y FIX concreto en 1 línea):
1. [Fondo de toda la vista, `.pantalla[data-screen="15"]::before`, líneas ~336-339] Los 3 degradés radiales se funden en una mancha de color continua sin foco distinguible, en vez de leerse como 3 fuentes de luz → separar más sus centros (%) o bajar la opacidad de 2 de los 3 para diferenciarlos.
2. [Bloque ".razon" bajo los planes] Su `::before` (hairline propio) está desactivado solo en esta pantalla (`display:none`), volviéndolo visualmente igual a cualquier chip plano de otras pantallas de la app → reactivar un hairline propio para este bloque (no el genérico compartido) en vez de ocultarlo.
3. [Toda la vista] 8+ tamaños de fuente activos sin consolidar (24px precio, 13.5px h4, 13px body, 12px trust/garantía, 14px/12px salida-row, más kicker/h1/subtítulo) → reducir a 4-5 tamaños fijos de la escala.
