# VEREDICTO revisor-visual — admin (round 2)
Fecha: 2026-11-29 00:00
Screenshot: /tmp/claude-0/-home-claude/5841a807-0ff5-52c3-bc36-963a7406c9c8/scratchpad/admin-preview/admin-375-v2.png
Usabilidad: 35/40
Craft: 14/20
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: NO LISTA
Top defectos:
1. [pantalla completa] 6 secciones apiladas con ~15 tarjetas "Sin datos todavía" repetidas generan un scroll excesivo antes de llegar a Errores → agrupar las secciones sin actividad bajo un bloque plegable "Aún sin actividad" y dejar expandidas solo Ventas/Usuarios.
2. [sistema de íconos, EJE 3 craft] chip redondeado + SVG translúcido es el patrón genérico de cualquier dashboard SaaS (Stripe/Linear/Mercury), no hay dispositivo realmente ownable → sumar un trazo/ilustración propia o textura de firma en el header, no solo el set de outlines estándar.
3. [modal "Agregar usuario", heurística 7] solo Escape cierra el modal; no hay atajo de teclado para enviar (Enter) → permitir Enter en los campos para disparar "Enviar acceso".
4. [tarjetas vacías en toda la pantalla, EJE 1 craft] las ~15 tarjetas "Sin datos todavía" en cursiva gris se ven casi idénticas entre sí, sin distinguir "bloqueado por falta de integración" (ventas/ganancia) de "esperando datos normales" (usuarios/errores) → diferenciar con tono/ícono.
5. [hero numbers en estado vacío, EJE 4 craft] el guión "—" sustituye al número héroe, así que el conteo animado nunca es observable en el estado real de la app → usar un placeholder consistente con la tipografía hero en vez de un guión plano.
