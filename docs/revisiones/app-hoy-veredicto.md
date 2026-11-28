# VEREDICTO revisor-visual — Hoy (pantalla principal / ritual diario)
Fecha: 2026-11-26 12:25
Screenshot: docs/revisiones/app-hoy-375.png
Usabilidad: 31/40
Craft: 15/20
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: NO LISTA
Top defectos:
1. [Fila "Elevación de pierna" → botón Omitir] Texto a 10.5px, por debajo del piso propio del sistema (11-13px para labels/captions) y el público de la app es 50+ → subir a 11-12px mínimo.
2. [Fila de ejercicio omitida] Al tocar "Omitir" no cambia el label ni el ícono (sigue diciendo "Omitir" con la misma flecha doble) → el usuario no tiene pista de que puede volver a tocarlo para deshacer el salto; falla de control/libertad verificada en el código (fe-saltar solo alterna ej.saltado sin feedback de estado).
3. [Tarjeta héroe azul completa] Demasiados niveles tipográficos compitiendo en una sola card (kicker + racha + título 29px + subtítulo + 2 metadatos + barra + CTA) → al entrecerrar los ojos se leen más de 3 tamaños, la jerarquía pierde nitidez.
4. [Pantalla completa] Usabilidad 31/40 y Craft 15/20 quedan ambos por debajo del gate doble (≥36/40 y ≥16/20) → no declarar lista aunque compile y se vea pulida a primera vista.
5. [CSS global, --radius-card] El token --radius-card:20px se declara pero ninguna tarjeta lo usa (hero, ejercicios, insight, etc. están hardcodeados a 16px) → hoy es consistente de pura casualidad; limpiar el token para no arrastrar deuda de inconsistencia futura.
