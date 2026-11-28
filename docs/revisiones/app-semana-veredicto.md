# VEREDICTO revisor-visual — semana
Fecha: 2026-11-26 00:00
Screenshot: docs/revisiones/app-semana-375.png
Usabilidad: 32/40
Craft: 15/20
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: NO LISTA
Top defectos:
1. [Fila "Tu rutina de hoy" / miércoles 25] Tocar esa fila navega a otra pantalla (vista Hoy); tocar cualquier otra fila solo expande una nota de una línea — y la fila de hoy ni siquiera tiene el chevron que anuncia que "se abre algo", así que no hay pista visual de que su comportamiento es distinto → dale a la fila de hoy un CTA explícito ("Empezar ahora →") en vez de depender de que el usuario adivine qué hace el tap completo.
2. [Nota expandida de cualquier día pendiente, p.ej. jueves 26/viernes 27] Al tocar la fila solo se revela el texto "Si no te viene bien, reprográmala en tu perfil" sin ningún botón o enlace real — es un callejón sin salida: se abre información pero no se puede actuar desde ahí → convierte esa nota en un enlace/botón real a "Reprogramar mi semana", o elimina la expansión y deja la nota siempre visible si es tan corta.
3. [Tarjeta "2 de 5 sesiones", esquina superior derecha] El único detalle ownable real de la pantalla (la curva SVG de firma) se recorta de forma abrupta por el overflow de la tarjeta y queda como el único acento distintivo de toda la vista → ajusta el recorte/posición de la curva y suma un segundo elemento ownable (p.ej. un micro-indicador de progreso semanal) para no depender de un solo detalle.
4. [Entre la tarjeta de insight y la fila "Tu rutina de hoy"] Jerarquía ambigua: el número "2" (28px) del insight compite en peso visual con el resaltado azul + badge "Hoy" de la fila de abajo — al entrecerrar los ojos no es obvio cuál es el foco #1 de la pantalla (¿el resumen semanal o la acción de hoy?) → baja ligeramente el peso del número del insight para que la fila de hoy gane como foco dominante.
5. [Navegación ← → entre semanas] Como los datos son locales, el cambio de semana es instantáneo sin ningún estado de carga; cuando se conecte la carga real de datos (servicios externos) falta verificar que haya un skeleton breve en vez de un salto abrupto → anotar en ESTADO.md como pendiente de la fase de servicios externos y agregar el skeleton antes de esa conexión.
