# VEREDICTO revisor-visual — admin (round 4)
Fecha: 2026-11-29 22:24
Screenshot: /tmp/claude-0/-home-claude/5841a807-0ff5-52c3-bc36-963a7406c9c8/scratchpad/admin-preview/admin-375-v4.png
Usabilidad: 28/40
Craft: 14/20
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: NO LISTA
Top defectos:
1. [borde superior de color por categoría + hairline degradé, EJE 3 identidad] el borde superior de 3px genérico (Stripe/Linear/Mercury) sigue intacto Y ahora coexiste con el nuevo hairline degradé bajo el chip de ícono — dos dispositivos de borde/acento compitiendo en la misma tarjeta, y el genérico (más grande y arriba) sigue dominando la lectura. El hairline no resuelve el defecto top de la ronda 3 porque no reemplaza al dispositivo señalado, solo se agrega junto a él. Fix: quitar el borde superior de color y dejar el hairline como único indicador de categoría.
2. [pantalla completa, heurística 8 estético/minimalista] persisten ~7 bloques de texto itálico gris "Sin datos todavía"/"Pendiente de conectar" repetidos con el mismo tratamiento visual en el primer scroll (Ingresos, Suscripciones, Cancelaciones, Retención, Últimas cuentas, Acción principal, Embudo) — era exactamente el defecto #3 de la ronda 3 ("sensación de panel vacío persiste por la monotonía visual") y no se tocó en esta ronda. No es un problema de datos faltantes (honesto y correcto) sino de que todos los bloques vacíos usan el mismo párrafo itálico sin variación, lo que un usuario cualquiera nota al hacer scroll.
3. [hairline bajo cada chip de ícono, EJE 3 identidad] en la práctica el hairline de 2px de alto × 26px de ancho es casi imperceptible junto a un chip de ícono de 34px y una etiqueta en mayúsculas — a simple vista se lee como una línea decorativa suelta, no como una firma de marca reconocible. Fix: engrosarlo a 3px y extenderlo a ~40-48px para que compita visualmente con el resto de los elementos de la tarjeta.
4. [EJE 2 profundidad] el tercer nivel "hundido" nuevo solo se aplicó a 3 tablas de detalle (últimas cuentas, eventos, errores) — el resto de las ~20 tarjetas de métricas de la pantalla sigue en 2 niveles (fondo base + tarjeta blanca con sombra mínima), incluida la nota de fórmula dentro de cada tarjeta. Fix: aplicar `.panel-hundido` también a las notas/fórmulas dentro de las tarjetas de métricas, no solo a las tablas de detalle.
5. [heurística 7 flexibilidad] fuera de Enter-para-enviar en el modal, no hay ningún atajo o acción masiva en las tablas (ordenar columnas, exportar, filtrar) en un panel que el dueño va a revisar seguido. Fix: agregar orden por columna en la tabla de "Últimas cuentas creadas" como mínimo.
