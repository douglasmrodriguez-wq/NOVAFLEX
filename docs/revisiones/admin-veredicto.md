# VEREDICTO revisor-visual — admin
Fecha: 2026-11-29 00:00
Screenshot: /tmp/claude-0/-home-claude/5841a807-0ff5-52c3-bc36-963a7406c9c8/scratchpad/admin-preview/admin-375-full.png
Usabilidad: 28/40
Craft: 11/20
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: NO LISTA
Top defectos:
1. Identidad ownable ausente (eje 3 = 1/4): cards sin un solo ícono, textura o tratamiento propio — el kit es intercambiable con cualquier dashboard SaaS genérico → agregar iconografía Lucide por categoría + un tinte de color por sección para dar huella Novaflex.
2. Movimiento incompleto (eje 4 = 2/4, verificado en código): .card anima "entra" sin animation-delay escalonado por índice (nada de stagger real) y heroNumero() nunca cuenta de 0 al valor final → agregar delay por índice de card y una función de count-up para los heroes numéricos.
3. Profundidad plana (eje 2 = 2/4): solo 2 niveles (fondo base + card blanca con borde), sin sombra de elevación ni zona hundida; tabla de usuarios/errores sin zebra → dar a .card un box-shadow sutil y alternar fondo de filas en .tabla.
4. Jerga financiera sin traducir (heurística 2 = 2/4): labels "MRR", "CAC", "LTV", "Ratio LTV:CAC" aparecen crudos sin explicación para un dueño no técnico → añadir una frase simple junto al acrónimo (ej. "LTV — lo que te deja un cliente en total").
5. Feedback de carga por sección ausente (heurística 1 = 2/4, verificado en código): cargarVentasYGanancia/cargarUsuarios/etc. dejan el grid vacío hasta que llega el innerHTML final, sin skeleton intermedio → mostrar un skeleton placeholder por grid mientras la promesa está pendiente.
