# VEREDICTO revisor-visual — progreso
Fecha: 2026-11-26 00:00
Screenshot: docs/revisiones/app-progreso-375.png
Usabilidad: 32/40
Craft: 13/20
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: NO LISTA

Detalle usabilidad: h1:3 h2:4 h3:3 h4:4 h5:3 h6:4 h7:2 h8:2 h9:4 h10:3
Detalle craft: jerarquía:3 profundidad:3 identidad:3 movimiento:3 encaje:1

Top defectos:
1. [Tarjeta "Sesiones por semana", borde derecho, ~y=600-660px] El trazo SVG decorativo (.progreso-firma, right:-18px) se escapa del contorno redondeado de la tarjeta y queda visible sobre el fondo gris de la pantalla, pese a que el contenedor tiene overflow:hidden inline — rotura visible de encaje óptico → investigar por qué el overflow no recorta (z-index/stacking del hijo absoluto) y recortarlo realmente, o mover el origen del trazo dentro del padding visible de la tarjeta.
2. [Debajo de "Compartir tu racha" hasta la barra de navegación, ~300-350px de alto] Vacío muerto sin ningún contenido ni cierre visual antes del nav inferior — contradice la regla de "cero vacío muerto / pantalla llena de valor" → agregar otro bloque de valor (tendencia mensual, historial de rachas, comparación con mes anterior) o recentrar verticalmente el contenido existente.
3. [Botón "Compartir tu racha"] Visualmente es un segundo CTA con el mismo peso que una acción real (borde, texto azul, ícono), pero al tocarlo solo muestra un toast "se activa cuando conectemos esa función" (verificado en renderProgreso()) — un control que aparenta funcionar y no hace nada real daña la confianza → marcarlo "Próximamente" explícito o quitarlo hasta conectar la función real.
4. [Último hito de la lista, "10 sesiones completadas"] La animación de celebración `hitoGlow` está atada a `.hito-fila:last-child` (posición en el DOM), no al hito que realmente se logró más recientemente (dato) — si el orden de SEED.hitos cambia, la celebración cae sobre el logro equivocado → disparar el glow por un campo explícito del dato (ej. `h.reciente === true`), no por posición.
5. [Flechas de navegación de semana en "Sesiones por semana"] El cambio de periodo redibuja las barras al instante sin transición de salida/entrada (h7 flexibilidad y eje de movimiento verificados en renderBarras(): innerHTML se reemplaza de golpe) — se siente un salto brusco en vez de una transición cuidada → agregar un breve fade/crossfade entre periodos.
