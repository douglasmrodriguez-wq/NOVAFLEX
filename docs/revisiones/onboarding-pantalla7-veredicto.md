# VEREDICTO revisor-visual — onboarding-pantalla7
Fecha: 2026-12-14 00:00
Screenshot: /tmp/fix-onb-07-v2.png
Usabilidad: 28/40
Craft: 13/20
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: NO LISTA
Top defectos:
1. Tarjeta "Tu sesión de hoy: 10 minutos, a tu ritmo" (#sesionPreview) queda visiblemente más angosta (~280px) que la tarjeta "No necesitas comprar nada" justo arriba, pese a compartir el mismo patrón visual (ícono + texto en card con fondo chip) → quitar `max-width:280px` heredado de `.dato-loading` en el override scoped de pantalla 7 (o `max-width:none`).
2. Hueco vertical entre esas dos tarjetas (~42px de margen declarado, se percibe mayor por el ancho menor de la segunda) rompe el ritmo del resto de la pantalla (15-24px entre otros bloques) → igualar separación entre tarjetas a 16-20px.
3. Heurística 4 (consistencia) y Eje 5 (encaje óptico) caen directamente por los dos puntos anteriores — son el mismo defecto raíz visto desde dos rúbricas distintas.
4. Causa raíz: se reutilizó `.dato-loading` (clase pensada para la pantalla de carga, con su propio `max-width` y `margin-top`) como tarjeta de contenido en pantalla 7, arrastrando propiedades no pensadas para este contexto → crear una clase propia para esta tarjeta en vez de heredar un componente con semántica distinta evitaría que vuelvan a filtrarse estos valores en rondas futuras.
5. (Positivo, no defecto) Los 5 fixes de la ronda anterior sí quedaron corregidos: radios unificados a 16px, gap superior resuelto, tap feedback en chips verdes, tamaños de texto unificados a 14px, y la tarjeta de foto opcional ahora se lee correctamente subordinada (ícono 30px gris, sin fondo de tarjeta).
