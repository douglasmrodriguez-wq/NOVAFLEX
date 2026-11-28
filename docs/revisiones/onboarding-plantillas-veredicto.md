# VEREDICTO revisor-visual — onboarding-pregunta-unica
Fecha: 2026-11-25 08:28 (UTC-6)
Screenshot: docs/revisiones/onboarding-pregunta-unica-375.png
Usabilidad: 37/40
Craft: 16/20
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: LISTA
Top defectos:
1. [esquina sup. derecha, marca de agua] Fuera de la aurora ya no se diluye, pero aislada sigue leyéndose como mancha/gota abstracta y no como el símbolo "S" del mini-logo de la topbar → añadir un trazo o borde sutil que repita la curvatura exacta del símbolo, no solo bajar opacidad.
2. [chips de selección única] El auto-avance a los 320ms tras tocar una chip no da margen para corregir un toque accidental antes de navegar (la única salida es "Atrás") → subir el delay a ~450-500ms o mostrar un estado de confirmación breve antes de avanzar.
3. [layout general] El contenido queda centrado verticalmente dejando bandas vacías simétricas arriba y abajo (hero-ico a ~90px del topbar, y espacio equivalente bajo el último chip) — ya no es el vacío de 250px de rondas previas, pero sigue leyéndose como "isla flotante" más que pantalla llena.

# VEREDICTO revisor-visual — onboarding-restricciones
Fecha: 2026-11-25 09:10 (UTC-6)
Screenshot: docs/revisiones/onboarding-restricciones-375.png
Usabilidad: 37/40  (detalle: h1:3 h2:4 h3:4 h4:4 h5:4 h6:4 h7:3 h8:3 h9:4 h10:4)
Craft: 17/20  (detalle: jerarquía:3 profundidad:3 identidad:3 movimiento:4 encaje:4)
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: LISTA
Top defectos:
1. [chip "Rodillas", ícono dentro del contenedor 36px] El rediseño (muslo vertical → rodilla rellena → pantorrilla diagonal, stroke 2.5) ya es más grueso, pero a 18px real sigue leyéndose más como un gancho/coma que como una pierna doblada — un usuario cualquiera no lo identifica como "rodillas" sin leer la etiqueta de texto → agrandar el ícono a 20-22px o simplificar el trazo (menos segmentos, ángulo de quiebre más marcado) y validar legibilidad aislada (sin la etiqueta al lado) antes de cerrar.
2. [bloque `.razon`, esquina superior derecha] La marca de agua ya es visible (ya no está oculta por completo), pero a opacity:.16 y recortada por `overflow:hidden` se percibe como una mancha difusa detrás del texto, no como el símbolo de marca — solo un ojo entrenado la reconoce como el ícono de Novaflex → subir opacidad a ~0.22-0.26 o reducir el recorte para que el símbolo se complete lo suficiente para ser reconocible.
3. [fondo de la lista de chips, viewport visible sin scroll] `--bg-elevado` (#f6f8fd) es casi indistinguible de `--bg-base` (#fff) a simple vista — la única profundidad real de la pantalla vive en el `.razon` (sombra interna) y en el degradé decorativo que solo aparece muy abajo (pegado al CTA); la zona de las 5 opciones, que es el contenido principal, se percibe plana → subir el contraste del tinte de `--bg-elevado` o agregar una sombra exterior sutil a `.chip-op` para que se lean como superficie elevada real.
4. [encabezado, barra de progreso] Solo hay una barra delgada de 3px junto al logo, sin cifra de apoyo ("3 de 15") — para una audiencia 40-70 la barra sola es una señal débil de cuánto falta → añadir un texto discreto con el número de paso junto a la barra.
5. [pantalla completa] 5 opciones + caja de advertencia + helper text + CTA está en el límite superior permitido (≤4-5 ítems) y en un viewport real de 375×667 probablemente exige scroll antes de llegar a "Continuar" (el mockup del screenshot se ve más alto que un teléfono real) → confirmar que el degradé de `.cta-fija` deja claro que hay más contenido arriba, o compactar el bloque `.razon` tras la primera lectura.

# VEREDICTO revisor-visual — onboarding-escaner
Fecha: 2026-11-25 08:28 (UTC-6)
Screenshot: docs/revisiones/onboarding-escaner-375.png
Usabilidad: 39/40
Craft: 18/20
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: LISTA
Top defectos:
1. [esquina sup. derecha, marca de agua] El visor de cámara es tan grande que cubre casi toda la zona donde vive la marca de agua, dejando solo un borde visible detrás del encabezado — confirma que el fix de identidad depende del espacio libre de cada plantilla, no es universal como se reportó → mismo fix que restricciones (reposicionar o condicionar por pantalla).
2. [botón "Volver a escanear"] Es un botón de texto plano sin el mismo peso visual que "Continuar con esto" — en una acción tan importante (repetir la captura) un leve subrayado o ícono de refresh ayudaría a diferenciarlo de un simple "cancelar".
3. [pills de detección] Cuando se quita una pill queda tachada en gris pero sigue ocupando el mismo espacio y orden — funciona, pero no hay forma de deshacer el "quitar" salvo volver a escanear entero; un toque para restaurar la pill sería más barato en esfuerzo para el usuario.

# VEREDICTO revisor-visual — onboarding-slider
Fecha: 2026-11-25 08:28 (UTC-6)
Screenshot: docs/revisiones/onboarding-slider-375.png
Usabilidad: 39/40
Craft: 18/20
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: LISTA
Top defectos:
1. [semana-preview, etiquetas de días] "L M M J V S D" repite la M dos veces seguidas (martes/miércoles) sin diferenciación — reconocible para la mayoría, pero un usuario que escanea rápido puede dudar cuál día es cuál → considerar dos letras por día (Lu Ma Mi Ju Vi Sá Do) para esta audiencia.
2. [slider] No hay anuncio por lector de pantalla del valor en vivo más allá del `aria-live` implícito del contenedor (no confirmado en el código que `sliderVal` tenga `aria-live`) — verificar que el cambio de "4" a otro número se anuncie a asistencia por voz.
3. [marca de agua] Visible y legible por estar en zona despejada, pero sigue cortada por el borde derecho (`right:-18px`) — se pierde un cuarto de la forma, lo que dificulta reconocerla como símbolo completo.

# VEREDICTO revisor-visual — onboarding-loading
Fecha: 2026-11-25 08:36 (UTC-6)
Screenshot: docs/revisiones/onboarding-loading-375.png
Usabilidad: 36/40
Craft: 18/20
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: LISTA
Top defectos:
1. [bajo el dato-loading] El aviso de tardanza ("¿Tarda más de lo normal? Toca ← arriba...") reduce el vacío inferior pero no lo elimina — queda todavía una banda de ~130px (css) de puro fondo degradado antes del borde del contenedor; sigue siendo mejorable, aunque ya no es el vacío de 250-280px de la ronda anterior.
2. [pantalla completa, heurística 9] El aviso permanente es una salida honesta y verificada en código (`atras()` limpia los timers con `clearTimeout` y al reentrar a la pantalla 9 el conteo reinicia desde 0% — no es un botón decorativo), pero sigue sin existir un estado de error explícito dentro del propio proceso de carga; para esta pantalla 100% determinística se acepta como suficiente, aunque un timeout real (si tarda más de X segundos, mostrar un error) sería la solución más completa si alguna vez el cómputo deja de ser puramente local.
3. [aviso de tardanza, tipografía] El texto nuevo usa el mismo tamaño/color que el resto de textos de ayuda (13px, --texto-2), lo cual es correcto para no competir con el dato educativo, pero al no tener ningún ícono ni separación visual (borde, fondo) puede leerse como parte del dato educativo de arriba en una lectura rápida — un espaciado o un divisor sutil ayudaría a diferenciarlo como su propio bloque funcional.

# VEREDICTO revisor-visual — onboarding-sesion
Fecha: 2026-11-25 08:28 (UTC-6)
Screenshot: docs/revisiones/onboarding-sesion-375.png
Usabilidad: 39/40
Craft: 17/20
Copy (si vende): N-A
Fidelidad (si hubo referencia): N-A
Veredicto: LISTA
Top defectos:
1. ["No puedo con este"] Es un texto subrayado que visualmente se parece a un hipervínculo hacia otra página/información, pero en realidad es la acción de "saltar este ejercicio" — para una audiencia que puede no estar familiarizada con convenciones de interfaz, esto es ambiguo (heurística 6) → usar un botón con ícono de "saltar" en vez de un link subrayado.
2. [tarjetas de ejercicio] Fondo plano blanco con borde de 1px — comparado con el resto de la app (chips con sombra interna, radios con degradé), estas tarjetas se sienten un poco más planas/menos "craft" que el resto del flujo.
3. [marca de agua] Visible pero parcialmente tapada por el texto "Tu rutina de hoy" al estar tan cerca del título — mismo patrón transversal: el dispositivo de identidad depende de cuánto contenido haya en la franja superior de cada plantilla.

# NOTA — contenido perfeccionado post-gate (2026-11-25, misma sesión)
Tras el cierre de Sesión 4, se analizó un análisis de competencia externo (apps líderes del nicho
45-70 años) y se aplicaron mejoras de CONTENIDO sobre plantillas YA APROBADAS, sin cambiar su
estructura/layout: (1) pregunta-única "objetivo" — se reemplazó la opción "Sentirme con más
energía" (vaga, no trazable a FICHA-AVATAR.md) por "Moverme con más confianza, sin miedo a
lastimarme" (usa la frase requerida "sin lastimarte" y el dolor #5/identidad del avatar: miedo a
lesionarse). (2) Se agregó una pantalla NUEVA, mismo tipo pregunta-única ya aprobado (no es una
plantilla nueva — no requiere ronda de revisor independiente nueva, solo medición + checklist):
"¿Qué tipo de empujón diario te ayuda más?" (calma/práctico/enérgico), que alimenta el tono de los
mensajes diarios de la app interna (Sesión 5) — queda reflejada en vivo en el paso 5 de la pantalla
de loading y en el mensaje de "reconocimiento del logro". (3) La pantalla de "reconocimiento"
(desculpabiliza) ahora muestra una confirmación dinámica de qué restricciones se van a cuidar
(p.ej. "Listo: evitaremos cargar tus rodillas"), antes estática. Medición: sin overflow nuevo
(pantalla tono: clientH=744/scrollH=744, exacta); restricciones queda igual que antes (scrollH 765
vs clientH 744, defecto preexistente ya aceptado por el revisor). Captura nueva:
docs/revisiones/onboarding-tono-375.png. Decisión documentada: NO se agregó "Caderas" a
restricciones (Gemini la sugería) porque esa pantalla ya está en el límite del gate de carga
cognitiva (5 opciones) confirmado por el revisor — agregar una 6ª la empeoraría.
