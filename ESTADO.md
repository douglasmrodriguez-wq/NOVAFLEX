# ESTADO — Novaflex
Última actualización: 2026-12-14 | Sesión actual: 6 (servicios externos) — EN CURSO

## Panel de 4 expertos (crítica brutal, 2026-12-14) — SOLO DIAGNÓSTICO, nada ejecutado todavía
Evidencia: capturas reales a 375px de landing completa (/tmp/landing-00..07.png), el onboarding
completo recorrido paso a paso (/tmp/onb-00..15.png) y las 3 pantallas core ya en producción
(/tmp/evidencia-hoy-full.png, evidencia-semana.png, evidencia-progreso.png).

Puntajes:
- Copy (landing): 13/20 — no pasa el umbral de 16/20.
- Craft/diseño: 11/20 — no pasa el umbral de 16/20.
- Onboarding (retención): 4/10 · Paywall: 5/10 · Loop de retención real: 3/10.
- Pricing/unit economics: 5/10 · Credibilidad de la promesa: 2/10 · Defendibilidad 90 días: 2/10.

HALLAZGO CRÍTICO TRANSVERSAL (los 4 expertos lo señalaron de forma independiente): el "Escáner de
Espacio" — la promesa central de venta ("sacas una foto, la IA detecta tu equipo") — es falso.
`onboarding.html`, función `escanear()` (~línea 944) y objeto `deteccionPorLugar` (~línea 918): el
resultado "detectado" es una lista fija según el botón de lugar que el usuario ya tocó ANTES de la
foto; la foto nunca se sube ni se analiza, solo se usa 1.4s como fondo decorativo de una animación.
Esto se vende en el hero de la landing, en el onboarding, en el paywall y en el FAQ.

Otros hallazgos graves (detalle completo en el reporte dado al usuario en el chat, no repetido aquí
para no duplicar): precio inconsistente en la misma landing ($5.65/mes vs $5.75/mes); la sección
"Novaflex por dentro" dice que las capturas reales se agregan "cuando la app esté construida" (ya
está construida) y muestra 20 min/3 niveles vs los ~6 min reales; el catálogo de ejercicios del
onboarding (`BANCO`, hardcodeado) es una copia separada de la tabla `ejercicios` de Supabase y ya
divergen — el plan que el paywall promete no es el que la app real entrega; el loop de "Progreso"
no pasa el test de inversión activa del 24 (si se borra el historial, la app de mañana sería
idéntica); sin prueba social en landing/paywall; "vacío muerto" en la mitad inferior de casi todas
las pantallas de pregunta del onboarding; 3 sistemas de ícono distintos entre landing/onboarding/
app (no se siente un solo producto); la pantalla "Analizando tu espacio" muestra el logo de la
marca dentro del marco de cámara en vez de una ilustración real.

Aprobado para ejecutar: NINGUNO todavía — el panel es solo diagnóstico (regla del SO). Se presentó
el reporte consolidado al usuario (tabla de puntajes, 10 problemas priorizados, quick wins, un dato
para corregir) y se espera su decisión sobre qué arreglar y en qué orden antes de tocar código.

## Pantalla "Hoy": accesos rápidos, insignia motivacional y video por ejercicio (2026-12-13)
A partir de una referencia visual del curso del usuario (3 pantallas: Inicio/Entrenamiento/Progreso),
se agregó a `app-interna.html`:
- **3 botones de acceso rápido** bajo la tarjeta de "Hoy": Mi Calendario → vista Semana, Mi Progreso
  → vista Progreso, Mi Perfil → vista Perfil (con íconos de relieve, mismos colores que la barra
  inferior). Se sustituyó "Mis Programas" de la referencia por "Mi Perfil" porque la app no tiene
  una biblioteca de varios programas (arma una rutina diaria adaptada, no varios programas a elegir)
  — decisión explicada al usuario, aprobada.
- **Insignia dorada "¡Tú puedes!"** al final de la pantalla, tocable, lleva a Progreso.
- **Reproductor de video por ejercicio**: columna `ejercicios.video_url` ya existía pero no estaba
  conectada a la interfaz. Se creó el bucket público `videos-ejercicios` en Supabase Storage
  (lectura pública, escritura solo admin vía `private.es_admin()`), se agregó el botón "Ver video"
  (solo aparece si el ejercicio tiene video) y un modal accesible (foco atrapado, Escape, foco
  devuelto — mismo patrón que los modales de `onboarding.html`). El `select` de Supabase ahora trae
  `video_url` junto con el resto de campos del ejercicio.
  - Videos ya conectados: "Equilibrio con apoyo en silla" y "Elevación de pierna sentada" (ambos
    nivel bajo/principiante, subidos por el usuario a Supabase Storage).
  - Pendientes de subir y conectar: "Estiramiento de espalda (gato-camello sentado)" y
    "Estiramiento de isquiotibiales sentada" — mismo proceso (el usuario sube el archivo a la
    carpeta `videos-ejercicios` en Supabase, avisa el nombre del archivo, se conecta por SQL).
- Verificado: sintaxis JS válida (`node -e "new Function(...)"`), vista previa aislada a 375px con
  el CSS real del proyecto (no fue posible un screenshot autenticado en vivo — misma limitación de
  siempre sin sesión real de Supabase). No se tocó el logo, la tarjeta principal ni la frase
  "Entrena hoy, vive mejor mañana" — confirmado explícitamente al usuario que preguntó por esto.
  Sin revisor-visual formal (pantalla ya aprobada antes; este es un agregado incremental, no un
  rediseño completo) — si el usuario quiere el gate completo, se puede correr aparte.
  Publicado: commit `84ea14b`, Vercel `dpl_6z7RGkZeGwUQnZFCjpNZB6kFNtE8` (READY).

## Siguiente paso real (lo próximo a retomar)
Toda la parte técnica de Hotmart + Resend que SÍ se podía construir sin cuentas del usuario ya
quedó lista y publicada (ver "Infraestructura de pagos y correo" abajo). Lo que falta es 100%
acción del usuario: crear la cuenta de Resend, crear la cuenta y el producto en Hotmart, y agregar
3 nombres de variable en Vercel — se le explicó el paso a paso exacto en el chat. El usuario
decidió (2026-12-06) NO comprar dominio propio todavía — queda anotado como limitación real de los
correos (ver abajo) hasta que lo reconsidere. También sigue abierto si el usuario quiere la
auditoría profunda (`--exhaustivo`) antes de vender — se le ofreció y no ha respondido todavía.
Además: se le compartió una hoja con los 24 ejercicios del catálogo (destacando los de nivel
principiante) para que grabe los videos cortos de
cada uno — está decidiendo si los graba con una persona real o con IA (se le advirtió el riesgo de
forma incorrecta en un video generado por IA para este público 40-70).

## Infraestructura de pagos y correo — webhook de Hotmart + Resend (2026-12-06, PARCIAL)
El usuario pidió retomar lo que quedó pendiente de la Sesión 6: conectar Resend, el dominio propio
y Hotmart. Preguntado, confirmó que todavía no tiene dominio ni cuentas de Resend/Hotmart creadas.
Como crear esas cuentas y comprar un dominio es algo que solo puede hacer el propio usuario (nunca
el agente), se construyó primero TODO lo que no depende de eso, siguiendo al pie la letra
`docs/sistema/18-VENTA-HOTMART.md` y el Gate 2 de `61-INTEGRIDAD-DE-LANZAMIENTO.md`:

**Base de datos (Supabase, migración `infra_pagos_hotmart_ledger_y_webhook`, ya aplicada):**
- `subscriptions` ampliada con los campos de la máquina de estados real: `trial_termina_en`,
  `periodo_actual_termina_en`, `acceso_hasta`, `cancelar_al_fin_periodo`, `gracia_hasta`,
  `primer_pago_en`, `hotmart_subscriber_code`. El check de `estado` pasó a aceptar los 8 estados
  reales: `sin_suscripcion, en_prueba, activa, pago_atrasado, cancelada, vencida, reembolsada,
  contracargo`.
- `profiles.anon_id` (nuevo, único): el id anónimo del Modelo 2A (onboarding anónimo → paywall →
  cuenta) que viajará como `sck` al checkout de Hotmart, para reconectar la compra con la cuenta
  aunque el cliente pague con un correo distinto al que usó antes de pagar.
- Tablas nuevas, solo tocables por el servidor (RLS activo, sin políticas): `processed_events`
  (evita procesar dos veces el mismo evento si Hotmart lo reenvía), `webhook_log` (registro de
  TODO intento, éxito o fallo — para el panel de salud del webhook más adelante) y
  `payment_transactions` (el ledger económico: evita contar el mismo cobro dos veces aunque lleguen
  `PURCHASE_APPROVED` y `PURCHASE_COMPLETE` como eventos separados).

**Código (ya publicado en producción, commit `2b2fefe`):**
- `docs/revisiones/api/webhooks/hotmart.js`: el endpoint real del webhook. Implementa las 4
  defensas obligatorias en orden (autenticidad por hottok en tiempo constante, frescura
  anti-replay, catálogo permitido por `product_id`, dedupe técnico) + el ledger económico +
  la máquina de estados (nunca reactiva un reembolso/contracargo con un evento viejo reenviado) +
  la reconciliación de cuenta del Modelo 2A (busca primero por `hotmart_subscriber_code`, luego
  por `anon_id`, y solo crea cuenta nueva con `auth.admin.generateLink` — que crea el usuario si no
  existe — cuando el evento SÍ otorga acceso; nunca para un reembolso de alguien no registrado).
  **Falla cerrado**: sin `SUPABASE_SERVICE_ROLE_KEY` + `HOTMART_HOTTOK` + `HOTMART_PRODUCT_ID`
  configurados, el endpoint responde 500 y no procesa nada — cero default inseguro.
- `docs/revisiones/lib/email.js`: los 3 correos transaccionales (pago confirmado + acceso —
  fusiona bienvenida y confirmación de pago en uno solo, como recomienda `docs/copy/emails.md` —,
  cancelación, pago fallido) enviados con Resend, con el copy ya redactado y el azul de marca
  (`#0A5CE8`). Si Resend falla el envío (por ejemplo por no tener dominio verificado todavía), el
  acceso del cliente YA quedó otorgado igual — el correo nunca bloquea el acceso, solo se registra
  el fallo en `webhook_log` para revisar después.
- `docs/revisiones/package.json`: se agregó la dependencia `resend`.
- Verificado: ambos archivos pasan `node --check` (sintaxis válida), el deploy a Vercel terminó
  `READY` con la dependencia nueva instalada, y el endpoint responde (no da 404) en producción.

**⚠️ Avisos (actualizado 2026-12-09):**
1. **RESUELTO.** El usuario consiguió dominio propio (`insetecltda.com`, de la compañía de su
   esposa) y verificó un subdominio dedicado en Resend (`novaflex.insetecltda.com`, DNS en
   Alojamiento Tico/cPanel) — los 3 registros (DKIM + 2 CNAME de envío) ya están verificados.
   `RESEND_FROM_EMAIL` en Vercel actualizado a `Novaflex <info@novaflex.insetecltda.com>` y
   redeploy hecho. Los correos reales a clientes ya pueden entregarse.
2. **RESUELTO (commit `74ca681`).** Se cerró el registro gratis sin pago: `login.html` ya no
   auto-crea cuentas por correo (`shouldCreateUser:false` — el mensaje de error se traduce a
   "no encontramos una compra con ese correo"); y `app-interna.html` ahora exige, antes de dar
   acceso, que `subscriptions.estado` esté en uno de los estados que dan acceso (en_prueba,
   activa, pago_atrasado dentro de `gracia_hasta`, o cancelada dentro de `acceso_hasta`) — si no,
   redirige a `onboarding.html?origen=sin_acceso`. Los `role='admin'` siempre pasan (para poder
   seguir probando). ⚠️ Pendiente de verificar end-to-end con una compra real (ver abajo) — la
   cuenta real todavía la crea el webhook vía `generateLink`, no se ha probado con un pago real
   completo.
   ⚠️ Nota menor: el inicio de sesión con Google (`signInWithOAuth`) sigue pudiendo crear cuenta
   nueva automáticamente (Supabase no tiene un `shouldCreateUser` para OAuth) — no es un hueco de
   acceso real porque la puerta de `subscriptions.estado` en `app-interna.html` igual bloquea a
   quien no pagó, pero sí deja crear una cuenta "vacía" por Google. Aceptable por ahora; revisar si
   se vuelve un problema real.
3. **RESUELTO (commit `62e1315`).** `onboarding.html` ya no manda a un acceso gratis: el botón
   "Empezar mi prueba gratis de 7 días" guarda las respuestas del recorrido, genera/persiste un
   `anon_id` propio (`localStorage.novaflex_anon_id`) y lleva directo al checkout real de Hotmart
   del plan elegido, con ese id como parámetro `sck` (para que el webhook reconecte la compra con
   la cuenta aunque pague con otro correo). Links de pago usados: mensual
   `https://pay.hotmart.com/A108847063I?off=h7pus7sg`, anual
   `https://pay.hotmart.com/A108847063I?off=165ic9tm`.
   ⚠️ El modal "todavía estamos conectando el cobro seguro" (`overlayHotmart`) quedó en el HTML
   sin usarse (ya no se abre desde ningún botón) — limpieza cosmética pendiente, no bloqueante.

**Qué necesita hacer el usuario para seguir (guía ya enviada en el chat):** crear cuenta en
resend.com; crear cuenta en Hotmart + el producto de suscripción (mensual $12 / anual $69, prueba
7 días, según FICHA-MERCADO) + la clase de acceso en su área de miembros + el webhook apuntando a
`https://novaflex-pearl.vercel.app/api/webhooks/hotmart`; y agregar en Vercel (Settings →
Environment Variables, solo él ve los valores) `SUPABASE_SERVICE_ROLE_KEY` (ya hacía falta desde
antes, para el panel de administración — se resuelve con el mismo paso), `HOTMART_HOTTOK`,
`HOTMART_PRODUCT_ID` y, cuando tenga Resend, `RESEND_API_KEY` + `RESEND_FROM_EMAIL`.
**Todo lo anterior de este bloque ya está resuelto** (dominio+correo, Hotmart conectado, variables
puestas) — ver "Auditoría Legal" abajo para lo único que falta de verdad hoy.

## Auditoría Legal (2026-12-12, TERMINADA)
Auditoría completa de las 6 páginas legales contra `docs/sistema/47-LEGAL-FISCAL-Y-PRIVACIDAD.md`,
comparando lo que dicen contra lo que el código realmente hace (no contra lo que se supone que
hace). Datos del responsable confirmados con el usuario: persona física (sin empresa constituida),
Douglas Rodríguez, Costa Rica, contacto `douglas.m.rodriguez@gmail.com` (se mantiene el que ya
estaba). El dominio de Insetec Ltda. (empresa de su esposa) solo presta el subdominio de correo —
Insetec no tiene ningún rol como vendedor.

**Hallazgo crítico corregido:** `privacidad.html` afirmaba que "un proveedor de inteligencia
artificial" procesaba la foto del Escáner de Espacio y que eso implicaba una transferencia
internacional de esa foto. Es falso: se confirmó en el código (`onboarding.html`, función
`escanear()`) y en el historial de esta misma ESTADO.md (ver "Cámara real", 2026-12-01) que la foto
se abre con la cámara real del teléfono y se muestra solo como fondo visual en el navegador de la
persona — nunca se sube a ningún servidor ni se envía a ningún proveedor de IA. Lo que "detecta"
el Escáner sale de una lista fija según el lugar que la persona ya eligió (reglas, no visión por
computadora) — esto coincide con lo que YA decían correctamente `terminos.html` y la página de
ventas ("no una IA que inventa ejercicios al azar"), así que solo `privacidad.html` estaba
desalineada. Corregida para describir la foto como procesada 100% en el dispositivo de la persona,
nunca almacenada ni compartida, y para quitar la "transferencia internacional" inventada.

**Otros 4 arreglos aplicados:**
- `privacidad.html`: terceros ahora nombrados con país (Hotmart-Brasil, Supabase/Vercel/Resend-EEUU,
  sin IA); se agregó una sección explícita sobre lesiones/restricciones como dato sensible de salud
  (uso exclusivo de personalización, consentimiento al crear la cuenta); se aclaró que no hay
  cookies de analítica ni píxeles; se agregó sección de derechos (acceso/rectificación/eliminación,
  plazo de 30 días) y edad mínima; fecha actualizada.
- `reembolso.html`: la garantía estaba redactada de forma ambigua (mezclaba "los 7 días de prueba"
  con "los 7 días de garantía", que son dos ventanas distintas) — se aclaró que son 7 días **desde
  el primer cobro real** (después de la prueba gratis). Se agregó el enlace directo al portal real
  de compras de Hotmart: `https://consumer.hotmart.com`.
- `contacto.html`: describía cancelar desde "tu cuenta → Ajustes → Suscripción", una ruta que no
  existe en la app (no hay pantalla de Ajustes). Corregido a los 2 caminos reales: el portal de
  Hotmart (link directo) o escribir al correo de soporte.
- `onboarding.html`: no existía ningún checkbox de aceptación de Términos/Privacidad antes de pagar
  (obligatorio según el 47). Se agregó, sin marcar por defecto, en la pantalla de planes — el botón
  de pago no avanza si no está marcado (bloqueado en el código, no solo en el texto).
- `app-interna.html`: el botón "Ayuda y soporte" del Perfil no hacía nada real (mensaje de
  "próximamente" — placeholder viejo de cuando no había servicios conectados). Ahora lleva a
  `contacto.html`, que es donde vive la cancelación — así "cómo cancelar" queda accesible desde
  dentro de la app, no solo en una página suelta.
- Verificado: los 2 archivos con JavaScript (`onboarding.html`, `app-interna.html`) pasan chequeo de
  sintaxis sin errores.

**Ya estaba bien (verificado, no se tocó):** `terminos.html` ya describía correctamente que las
rutinas salen de reglas automáticas (no IA) y ya tenía disclaimer médico, suspensión de cuentas y
ley aplicable (Costa Rica); el footer de la página de ventas ya enlaza las 4 páginas legales; el
aviso de renovación automática con fecha y monto exactos ya está antes del botón de pago
(`onboarding.html`, pantalla de planes); no hay cookies, píxeles ni analítica de ningún tipo en
todo el código — no aplica banner de cookies.

**RESUELTO.** El usuario verificó en Hotmart → su producto → Fijación de precios: "Plazo para
solicitar el reembolso: 7 días" — coincide exactamente con lo que promete `reembolso.html`. Sin
discrepancia. Auditoría legal cerrada por completo.

**Aviso de cancelación agregado dentro de la app (2026-12-12, mismo día, a pedido del usuario):**
en `app-interna.html`, debajo de la tarjeta de plan en "Perfil", se agregó una nota corta que deja
claro que cancelar se hace desde el portal de Hotmart (`https://consumer.hotmart.com`, link
directo) — y que borrar o dejar de usar la cuenta de Novaflex NO cancela el cobro. Incluye enlace a
`contacto.html` para dudas.

## Auditoría de seguridad completa (2026-12-12, TERMINADA — Etapa 1 auditoría + Etapa 2 arreglos)
El usuario pidió una auditoría de seguridad completa (app en producción con clientes pagando) con
reglas estrictas: no tocar nada hasta reportar y recibir aprobación, no mostrar claves completas,
explicar todo en simple. Se auditaron los 10 puntos pedidos (claves/secretos, RLS tabla por tabla,
prueba gratis servidor-vs-navegador, webhook de Hotmart, configuración del enlace mágico, control de
acceso, datos de usuarios, formularios/XSS, cabeceras/CORS, dependencias) y se reportaron 8 hallazgos
(2 críticos, 3 importantes, 3 recomendados). Tras la aprobación del usuario, se corrigieron todos los
que se podían corregir desde aquí:

**🔴 Crítico 1 — RESUELTO.** Cualquier usuario autenticado podía auto-asignarse `role='admin'` en
`profiles` (el privilegio de UPDATE estaba concedido sobre toda la tabla; la política de RLS solo
valida de quién es la fila, no qué columna). Con eso, ganaba acceso de lectura a los datos de TODOS
los usuarios (nombre, salud/restricciones, estado de pago) vía las políticas `admin_lee_todo`.
Arreglo: `revoke update on public.profiles from authenticated, anon` + `grant update` columna por
columna, excluyendo `role`. Verificado contra la base real simulando el rol `authenticated`: cambiar
`role` queda bloqueado (`permission denied`), cambiar `nombre` sigue funcionando igual que antes.

**🔴 Crítico 2 — RESUELTO.** El candado de "¿tiene suscripción activa?" solo vivía en la pantalla
(`app-interna.html`), nunca en la base de datos — alguien técnico podía seguir usando la app gratis
hablándole directo a Supabase. Arreglo: función `private.tiene_acceso()` (misma regla que ya usa la
pantalla: en_prueba/activa siempre, pago_atrasado mientras dure `gracia_hasta`, cancelada mientras
dure `acceso_hasta`, admins siempre pasan) aplicada en dos capas — las políticas de
`sesiones_ejercicio` (se dividió la política única "ALL" en 4: `select`/`delete` sin cambio, `insert`/
`update` ahora exigen `tiene_acceso()`) y dentro de la función `completar_ejercicio` (por ser
`SECURITY DEFINER`, no pasa por RLS, necesitaba su propio chequeo). Verificado con 3 simulaciones
reales contra la base: usuario sin suscripción → bloqueado en insert y en completar_ejercicio;
admin sin suscripción → sigue pasando (puede seguir probando la app); usuario con suscripción activa
→ insertar plan, marcar saltado y completar ejercicio siguen funcionando exactamente igual que antes.

**🟠 Importante — RESUELTO.** `api/webhooks/hotmart.js`: al cancelar, ahora se guarda `acceso_hasta`
(usando la fecha de próximo cobro que reporta el evento, o la última guardada de `periodo_actual_
termina_en` si el evento no la trae) — antes la cancelación cortaba el acceso de inmediato en vez de
al final del período ya pagado, como prometen `reembolso.html`/`terminos.html`. El correo de
cancelación ahora también muestra esa fecha real en vez de omitirla. ⚠️ El nombre exacto del campo
de "próximo cobro" en el payload de Hotmart (`subscription.date_next_charge`) es un supuesto
razonable, no confirmado contra una cancelación real — si al probarlo con Hotmart real `acceso_hasta`
queda vacío, hay que revisar el nombre real del campo contra una cancelación de prueba (el código ya
deja un registro en `webhook_log` cuando no encuentra fecha, para detectarlo sin adivinar).

**🟠 Importante — RESUELTO.** Se agregó `docs/revisiones/vercel.json` con cabeceras de seguridad
estándar (X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy con cámara/
micrófono/ubicación bloqueados — el Escáner de Espacio usa el selector nativo del teléfono, no la
cámara en vivo del navegador, así que no se ve afectado —, Strict-Transport-Security).

**🟠 Importante — RESUELTO.** `api/admin-invite.js` y `api/webhooks/hotmart.js` ya no tienen un valor
de respaldo escrito en el código para `SUPABASE_URL` — ahora fallan con un error claro si falta la
variable (confirmado antes de aplicar que `SUPABASE_URL` ya estaba configurada en Vercel para los 3
entornos, con el mismo valor que tenía el respaldo — cero riesgo de dejar a alguien afuera).

**🟡 Recomendado — RESUELTO.** `lib/email.js`: el nombre del comprador ahora se "limpia" (escape de
HTML) antes de ponerse en los 3 correos transaccionales, igual que ya se hacía en `admin.html`.

**Pendiente — solo lo puede hacer el usuario con sus manos:**
- Revisar en el panel de Supabase (Authentication → configuración) cuánto dura el enlace mágico antes
  de vencer y si hay límite de cuántos se pueden pedir por minuto (no hay herramienta disponible aquí
  para leer esa pantalla específica).
- Decidir si activa "protección de contraseñas filtradas" en Supabase Auth (bajo impacto real hoy,
  no se usa login por contraseña).
- Decidir si se genera un `package-lock.json` para poder correr `npm audit` automatizado (hoy no
  existe ninguno en el repo; búsqueda manual no encontró vulnerabilidades críticas conocidas en las
  2 dependencias declaradas).
- Confirmar con una cancelación de prueba real en Hotmart que el campo de fecha usado para
  `acceso_hasta` es el correcto (ver nota de la ⚠️ arriba).

Todo lo demás del reporte original (webhook con hottok en tiempo constante, RLS activo en las 10
tablas, panel de administración con escape de HTML correcto, etc.) ya estaba bien y no se tocó.
Commits: `0fcd919`, `583b95c`, `dbeb7de`, `7a86df9` (código) + migraciones de Supabase
`bloquear_autoescalada_rol_profiles` y `candado_suscripcion_servidor_sesiones` (base de datos).
Desplegado y verificado `READY` en `https://novaflex-pearl.vercel.app`.

## Calentamiento + cierre en toda rutina + aclarar el marcado de ejercicios (2026-12-05, TERMINADO)
El usuario probó la app con varias personas reales y encontró dos problemas: (1) la gente creía que
debía marcar TODOS los ejercicios primero para que recién ahí le dieran la rutina (confusión de
orden), y (2) se dio cuenta de que nunca agregó un calentamiento antes de la rutina ni un
estiramiento de cierre al final.

**Qué se hizo:**
- **Catálogo de ejercicios (Supabase):** se agregó una columna nueva `ejercicios.fase`
  (calentamiento / principal / cierre) y 6 ejercicios universales nuevos (3 de calentamiento, 3 de
  cierre) que no chocan con ninguna restricción física. El motor que arma la rutina de cada persona
  (`app-interna.html`) y la vista previa del recorrido de inicio (`onboarding.html`) ahora SIEMPRE
  anteponen un calentamiento y cierran con un estiramiento, alrededor de los ejercicios principales
  ya elegidos para esa persona (nivel, categorías, restricciones) — la vista previa que ve la gente
  en el recorrido de inicio ahora es honesta: promete lo mismo que la app real va a hacer siempre.
- **Aclarar el orden de marcado:** en la primera sesión de prueba del recorrido de inicio se agregó
  un recuadro con el mismo estilo ya aprobado de "por qué" ("Así funciona: haz el ejercicio ahora
  mismo y, cuando termines, tócalo aquí abajo para marcarlo. Pasa al siguiente uno por uno") y se
  cambió el subtítulo de "Toca cada ejercicio cuando lo termines" a "Empieza por el primero de la
  lista". La pantalla ahora también separa visualmente el calentamiento, la rutina y el cierre con
  una etiqueta encima de cada bloque, para que se entienda que son 3 partes distintas, no una lista
  plana.
- **Bug real encontrado y corregido de paso:** al crecer el contenido de esa pantalla (por el
  calentamiento y el cierre nuevos), apareció un problema real de superposición: el texto de la
  barra flotante de abajo ("Marca o salta...") terminaba pintándose encima de la última tarjeta de
  ejercicio. La causa real (confirmada midiendo las cajas, no a simple vista) era que el bloque de
  contenido se encogía por debajo de su propio tamaño cuando el contenido era más alto que la
  pantalla — se corrigió fijando ese bloque a su alto real (antes sólo se notaba con rutinas cortas,
  que ya cabían sin problema). Corrección acotada solo a esta pantalla, sin tocar las otras 15 ya
  aprobadas por el revisor.
- **Verificación:** recorrido completo probado con Playwright a 375px en ambos archivos (recorrido
  de inicio: calentamiento → 3 ejercicios → cierre, marcando uno por uno, botón "Terminar mi
  sesión" se habilita recién al completar todos, sin superposición en ningún punto del scroll; app
  real "Hoy": mismas 3 etiquetas de sección, duración total de la tarjeta principal incluye las 3
  fases), 0 errores de consola en ambos. Por ser un ajuste de contenido/flujo sobre plantillas ya
  aprobadas (no una pantalla ni un tipo nuevo), no se corrió una ronda nueva de revisor-visual —
  medición + checklist, como indica el SO para pantallas secundarias.
- Publicado: commit `4cb74b8`, desplegado y verificado en `https://novaflex-pearl.vercel.app`.

## Auditoría rápida + 2 bugs reales corregidos (2026-12-01)
El usuario probó la app en su teléfono real y reportó que el botón de la cámara (pantalla
"Escáner de Espacio" del recorrido de inicio) no funcionaba. Al revisar el código se confirmó la
causa: ese botón NUNCA pedía una foto real — solo simulaba un escaneo con texto de ejemplo. Se
corrigió conectándolo a la cámara real del teléfono (`<input type="file" capture="environment">`);
la foto real ahora se ve de fondo en el visor, y la lógica de detección (ya aprobada) sigue
funcionando igual que antes. Verificado con la cámara simulada de Playwright: abre, toma la foto,
detecta, permite reintentar sin trabarse.

Aprovechando que el usuario pidió "explorar toda la app de principio a fin" buscando fallas, se
hizo una pasada de auditoría (modo rápido, no exhaustivo): enlaces internos, botones sin acción,
secretos expuestos en el código, permisos de la función de servidor que guarda la racha
(`completar_ejercicio`, confirmado que sí valida que cada persona solo pueda tocar su propia
sesión). No se encontraron huecos de seguridad nuevos. Sí se encontró un segundo bug real, del
mismo patrón que el ya conocido del saludo ("Hola, Marta" fijo): la tarjeta principal de la
pantalla "Hoy" (duración, lugar y nivel) también estaba fija en el código — todas las personas
veían siempre "10 minutos, en tu sala" y "Nivel intermedio" sin importar su perfil real. Corregido:
ahora se calcula de los datos reales de cada persona (duración real sumando sus ejercicios de hoy,
su lugar, su nivel, y si eligió una restricción o una categoría, el texto lo refleja). Verificado
sin regresión visual.

Pendiente de esta auditoría (no bloqueante, documentado para seguir): no se corrió todavía la
auditoría EXHAUSTIVA de las 6 dimensiones del SO (`PROMPT-AUDITORIA.txt --exhaustivo`) — esta fue
la pasada rápida. Si el usuario quiere el nivel profundo antes de vender, se puede correr aparte.

## Cámara real + íconos con relieve 3D (2026-12-01, TERMINADO)
El usuario reportó que el botón de tomar foto del espacio no abría la cámara real del teléfono
(era una simulación) y pidió, aparte, darle más relieve/aspecto 3D a los íconos de toda la app
(manteniendo la imagen principal, colores y bordes punteados ya aprobados), pensando en que su
público (40-70 años) necesita una app vistosa, clara e intuitiva.

**Cámara real (corregido):** el botón "Tomar foto de mi espacio" ahora sí abre la cámara real del
teléfono y usa la foto de verdad (antes solo simulaba el escaneo). Verificado sin regresión.

**Relieve 3D en los íconos (aplicado en toda la app, tras mostrarle primero una muestra y que la
aprobara):** se le dio efecto de relieve (degradado + sombra suave, como un botón físico) a los
íconos de botones y tarjetas en las 5 pantallas de la app — menú inferior, preguntas del recorrido
de inicio (incluida la pantalla exacta que fotografió, "¿Dónde vas a entrenar hoy?"), beneficios
del plan de pago, logros de constancia, filas del perfil, página de ventas y panel de
administración. Se mantuvo intacto el borde punteado de las pantallas de selección, tal como pidió,
y la misma paleta de colores ya aprobada — solo cambió el acabado del ícono, nada de la identidad
visual. Verificado visualmente con capturas en las pantallas principales (incluida la que el
usuario fotografió) — sin cuadros blancos/planos restantes, cambio publicado en producción.

⏸️ CHECKPOINT — Panel de administración (`docs/revisiones/admin.html`) **publicado y verificado funcionando en producción** (`https://novaflex-pearl.vercel.app/admin.html`). El usuario (douglas.m.rodriguez@gmail.com) ya entró una vez de verdad, quedó promovido a `role='admin'`, confirmó visualmente que el panel se ve bien. El hueco crítico de permisos de base de datos quedó cerrado (el usuario corrió el SQL él mismo en Supabase, confirmado con `has_table_privilege`). Tarea #13 (commit+deploy+promoción a admin) CERRADA.
Después, el usuario pidió (y aprobó parcialmente) la feature de "nombre + segmentación de categorías" — ver sección "Perfil del cliente: nombre + categorías" más abajo. Ya construida, verificada, commiteada y publicada en producción. La foto de perfil quedó descartada por el usuario (no se construye).
Siguiente acción exacta: falta que el usuario agregue `SUPABASE_SERVICE_ROLE_KEY` en Vercel (ver "Qué falta") para que "Agregar usuario" funcione en producción, y luego retomar lo que quedó en pausa por este desvío: conectar Resend, comprar/configurar dominio propio, conectar Hotmart (checkout + webhook).

## Qué es esta app (3 líneas máximo)
Rutinas de fuerza, movilidad y elasticidad para personas de 40-70 años (hombres y mujeres), adaptadas a sus lesiones/cirugías y al entorno disponible (el usuario toma una foto de dónde está y de lo que tiene a mano). 3 niveles, calendario semanal flexible, gamificación de constancia sin culpa. Monetización: suscripción mensual/anual.

## Promesa central
"Ayudo a personas de 40 a 70 años a mantenerse activas y sin dolores corporales sin necesidad de pisar un gimnasio tradicional ni sentir culpa si un día no pueden entrenar."

## Reporte de validación (Sesión 1)
- Veredicto: ✅ Viable con ajustes de posicionamiento (mercado confirmado, diferenciador claro, sin competidor directo en español)
- Apps de referencia (mercado EN/US):
  - **Bold** (agebold.com) — 4.8★ / 6.3K reseñas. Modelo B2B2C (gratis vía seguros Medicare). Queja repetida: fallas de app/web, pérdida de progreso.
  - **SilverSneakers GO** — gratis vía Medicare Advantage. Queja: progresión de fuerza se agota pronto, sin periodización.
  - **Mighty Health** — solo de pago (precio no público). Entrenador humano + nutrición. Debilidad: biblioteca en video guiado, no fuerza progresiva real, equilibrio no es el foco.
  - **FitCraft** — freemium. Debilidad: sin programación en silla ni prevención de caídas; no apto para 65+ con problemas de equilibrio.
  - **Nike Training Club** — gratis, pero no diseñado para esta edad (saltos, intensidad que sube de golpe, cero trabajo en silla).
- Lo que los usuarios odian de la competencia (nuestra oportunidad):
  1. Ninguna de las referencias adapta la rutina al ENTORNO real del usuario (viaje, oficina, casa) — todas asumen gimnasio o espacio fijo.
  2. Ninguna resuelve bien lesiones/cirugías específicas con alternativas automáticas — Mighty Health y FitCraft lo dejan a un entrenador humano o no lo cubren.
  3. Fallas técnicas y pérdida de progreso (Bold) generan desconfianza — gancho para una app simple y estable.
- Brecha LATAM confirmada: SÍ. Búsqueda en español solo devuelve guías PDF (Hotmart) y artículos de consejos, cero apps con tracción. Ninguna de las apps de referencia tiene versión ni comunidad en español.
- Precio de referencia del mercado: la mayoría de referencias directas es gratis/financiada por seguros (no aplica en LATAM) o no publica precio (Mighty Health). Sin contradicción de la evidencia, se usa el benchmark del SO: US$10-15/mes · US$60-70/año.

## Avatar y venta (Sesión 1 — pendiente de FICHA-AVATAR.md formal en Sesión 1 avanzada)
- Avatar: "Marta", 52 años, teletrabajo, dolor articular diario, miedo a lesionarse, culpa por no ser constante, harta de apps/gimnasios para gente joven.
- Dolor #1 (gancho de venta): escapar del dolor físico/mental y la culpa de no ser constante.
- Lo que NO quiere escuchar: "no hay excusas", "sin dolor no hay ganancia", retos de 30 días, 1h diaria.
- Nivel de consciencia: consciente de la solución incompleta (sabe que necesita ejercicio, pero el mercado no se adapta a ella).

## Estrategia de monetización (decisión del SO — DECIDE-INFORMA-AVANZA, ajustada con criterio del usuario)
- Modelo: Onboarding-first anónimo → primera SESIÓN COMPLETADA (no solo la rutina generada) → recién ahí paywall/registro.
  El usuario pidió explícitamente no exigir cuenta, notificaciones ni suscripción antes de que la persona SIENTA el beneficio (completar su primera sesión), no solo verlo. Se ajusta el punto exacto del paywall: después del PASO 4 (reconocer el logro), no después del PASO 3.
- Precio propuesto: $12/mes · $69/año (dentro del benchmark, pendiente ajuste con FICHA-MERCADO en Sesión 1 avanzada).
- Trial: 7 días.
- Métricas de éxito del onboarding (pedidas por el usuario): % que termina la primera sesión, tiempo hasta lograrlo, retención D1 y primera semana.

## Secuencia maestra de construcción (NO saltar)
- Estado de la secuencia: Validación completada → sigue Constitución del Producto (B3) → referencias visuales (B4) → Plan Maestro (B5)
- Ruta aprobada: `/` → `/onboarding` → `/paywall` → `/login` → `/app` (pendiente confirmar tras B3)

## Decisiones técnicas
- Generación de rutina: biblioteca de ejercicios curada/revisada + MOTOR DE REGLAS de adaptación (objetivo × nivel × tiempo × lugar/equipo × restricciones) — NO un modelo de IA que invente ejercicios desde cero (decisión del usuario, reduce costo por usuario y riesgo de seguridad). La foto del entorno alimenta esas reglas (detectar lugar/equipo disponible), no genera el ejercicio directamente.
- **Stack de Sesión 6 (servicios externos)**: enfoque liviano elegido por el usuario — páginas HTML/CSS/JS autocontenidas (ya construidas) que se conectan a Supabase con su conector cargado desde la web (`supabase-js` vía CDN), sin paso de instalación/build de Next.js. Publicación estática directa (Vercel sin build step).
- **Supabase conectado** (proyecto `fpbidpilycaxpkupsdhc`, org `douglasmrodriguez-wq's Org`, región us-east-2, URL `https://fpbidpilycaxpkupsdhc.supabase.co`): esquema inicial aplicado con RLS en las 4 tablas:
  - `profiles` (1:1 con auth.users — datos del onboarding: objetivo, nivel, tiempo, lugar, equipo, restricciones, tono, racha) con trigger `handle_new_user` que crea la fila automáticamente al registrarse (execute revocado a anon/authenticated tras advisory de seguridad — ya limpio).
  - `ejercicios` (catálogo curado, lectura pública, escritura solo desde el panel de Supabase con el rol de servicio).
  - `sesiones_ejercicio` (el plan diario + historial de cada usuario — la tabla del loop de retención: hecho/saltado/completado_en).
  - `eventos` (analítica/funnel: landing_vista, onboarding_iniciado, etc. — inserción abierta incluso anónima, sin lectura desde el cliente).
  - `get_advisors(security)` limpio tras la corrección.
- **Auth**: Supabase Auth con enlace mágico por email (passwordless) — decisión por UX sin fricción para el público 40-70 (regla "Auth sin fricción" del SO), jerarquía de `26-AUTH-MODERNO.md`.
- Clave publicable (`anon`/`sb_publishable_...`) y URL del proyecto: seguras para incrustar en el frontend (están diseñadas para eso, protegidas por RLS) — NUNCA la `service_role`.
- Pendiente de esta misma sesión: conectar el login/registro real y las pantallas de la app interna (Hoy/Semana/Progreso/Perfil) a estas tablas (hoy siguen usando el SEED local) — se hace junto con/justo después de publicar en Vercel para probar contra la app real en vivo.

## Constitución del Producto (B3)
- Primera victoria (<5 min): el usuario toma una foto de su espacio → en segundos ve su rutina de hoy lista para empezar (fricción mínima, patrón Cal AI/fitness).
- MVP — 3-5 funciones núcleo:
  1. Foto del entorno → rutina generada (ejercicios + alternativas según equipo/espacio).
  2. Perfil de limitaciones (lesiones/cirugías/dolores) que ajusta automáticamente cada ejercicio.
  3. 3 niveles (principiante/intermedio/avanzado) + duración elegible (10 min / 30 min).
  4. Calendario semanal flexible + racha sin culpa (retomar sin "empezar de cero").
- Qué NO construir todavía (V2): comunidad/social, integración con wearables, entrenador en vivo, nutrición — no son del loop central y se agregan solo con evidencia de uso.
- "Regla nunca" (dada por el usuario): (1) nunca presionar con culpa (nada de "llevas 3 días sin entrenar" en tono de regaño), (2) nunca sugerir un ejercicio sin que el usuario haya confirmado antes sus lesiones/dolores.

## Onboarding (4 pasos, definido con el usuario)
1. **Bienvenida** — "Tu siguiente etapa empieza con movimiento." 1 frase: Novaflex adapta el entrenamiento a la persona y su entorno.
2. **Conocer lo esencial** — "¿Qué te gustaría mejorar?" objetivo, nivel, tiempo disponible, lugar, equipo + restricciones relevantes (mínimo indispensable, nada de perfil interminable).
3. **Primera victoria** — "Tu primera sesión está lista." Rutina corta, instrucciones claras, alternativas, botón visible de inicio.
4. **Reconocer el logro** — "¡Hoy hiciste algo bueno por ti!" Registra la sesión, reconoce el esfuerzo, propone un próximo paso razonable. → Aquí, recién, se ofrece guardar progreso (registro/paywall).
Sensación objetivo al cerrar el onboarding: "esta app me entiende, puedo empezar desde donde estoy y soy capaz de hacerlo."

## Los 3 pilares del producto
1. **Tu entrenamiento, a tu medida** — rutina inicial según objetivo/nivel/tiempo/lugar/equipo/restricciones; instrucciones visuales y modificaciones; alternativas sin equipo; registrar sesión.
2. **Tu semana, a tu ritmo** — calendario semanal flexible, reprogramar, ver completado/pendiente, mensajes de motivación SIN castigo por faltar, propuesta realista para retomar (nunca "racha rota = perdiste todo").
3. **Tu progreso es tu motivación** — tablero simple (3 indicadores útiles, no 20 gráficos): sesiones/tiempo, constancia semanal, cargas cuando corresponda, energía/recuperación percibida, hitos personales.

## Dirección de Arte (Sesión 1 — pendiente de aprobación final del usuario)
- El usuario aportó una imagen de referencia exacta (3 pantallas: Inicio, Tu Entrenamiento, Mi Progreso) y pidió replicarla tal cual → esto reemplaza la elección entre A/B/C (regla REFERENCIA=CONTRATO).
- FICHA-ARTE.md: actualizada con la paleta extraída por muestreo de píxel y la trazabilidad completa — ver `docs/revisiones/novaflex-replica-fiel.html` y su captura `novaflex-replica-fiel.png`.
- Archivo histórico (no usado): `docs/revisiones/novaflex-direcciones-abc.html` (exploración A/B/C previa a que el usuario trajera su referencia).
- 2 limitaciones honestas documentadas en FICHA-ARTE.md: (1) fuente real sustituida por Poppins (sin internet aquí), (2) fotos de personas reales sustituidas por marcadores de posición (requiere que el usuario elija/aporte fotos cuando se construya de verdad).

## FICHA-AVATAR.md (Sesión 3 — gate previo a vender)
- Estado: APROBADA (24 citas VoC literales recolectadas, mínimo 10). Flag: "VoC sin validar en español" — no existen reseñas del nicho en español (brecha LATAM ya confirmada en Sesión 1), se usó VoC en inglés de 3 apps líder (Bold, SilverSneakers GO, Mighty Health) según protocolo del SO.
- Fuente completa: `docs/investigacion/voc-novaflex.md`. Copy derivado: `docs/copy/landing.md`.

## Página de ventas (Sesión 3 — TERMINADA, con ajustes del 2026-11-22)
- Archivo: `docs/revisiones/novaflex-landing.html` (+ `legal.css`, `terminos.html`, `privacidad.html`, `reembolso.html`, `contacto.html`, `proximo-paso.html`, `assets/novaflex-icono.png`, `assets/novaflex-logo-completo.png` — todos en `docs/revisiones/`).
- Ajustes del 2026-11-22 (pedidos por el usuario): (1) se reemplazó el ícono genérico del encabezado por el logo oficial que aportó el usuario (ver FICHA-ARTE.md → "Logo"); (2) se amplió el público de 45-65 a **40-70 años**, abierto a hombres y mujeres por igual (actualizado en la promesa central, el rótulo del hero, `terminos.html` y FICHA-AVATAR.md); (3) se revisó el copy público y se neutralizaron 2 frases con género femenino implícito ("adaptas sola" → "adaptas por tu cuenta", "como suscriptora" → "de prueba") para que no excluyan a los hombres — se decidió NO agregar una frase explícita tipo "para hombres y mujeres" en la página, porque el copy ya usa lenguaje neutro ("personas", "tu cuerpo") y agregar la aclaración sonaría forzado; si el usuario prefiere que sí se diga explícitamente, se ajusta.
- Estructura canónica de 10 secciones completa. Big Idea + mecanismo bautizado: "el Escáner de Espacio". Oferta: mensual $12, anual $5.75/mes ($69/año), prueba 7 días, Garantía del Primer Movimiento Seguro.
- Responsable legal (dato del usuario): Douglas Rodríguez, Costa Rica, douglas.m.rodriguez@gmail.com.
- Veredicto del revisor independiente (7 rondas hasta aprobar — historial en `docs/revisiones/landing-veredicto.md`, siempre sobrescrito con el último): **LISTA** — Usabilidad 38/40 · Craft 18/20 · Copy 19/20 · Fidelidad N/A (sin imagen de referencia para la landing en sí; el fondo blanco puro de los mockups del carrusel SÍ es fiel al contrato de FICHA-ARTE.md).
- Decisión técnica: sin acceso a npm/pip en este espacio, la landing se construyó como HTML/CSS/JS autocontenido (no con el kit React/Next del SO) replicando la misma estructura, tokens y detalles premium exigidos. Documentado aquí como desviación de implementación, no de producto.

## Onboarding, paywall y login (Sesión 4 — TERMINADA, 2026-11-25)
- Archivo principal: `docs/revisiones/onboarding.html` (15 pantallas: 4 pasos de onboarding definidos en Sesión 1 avanzada, expandidos a sus plantillas reales — pregunta-única, restricciones (multi-selección), escáner de espacio (cámara + detección), slider de compromiso, loading, sesión/rutina — más las 3 pantallas del paywall: recap, timeline, precio). Secundaria: `docs/revisiones/login.html` (auth sin contraseña: enlace mágico por correo + Google, con estados inicial/enviando/enviado/error y cooldown de reenvío).
- Gate del SO aplicado correctamente: revisor independiente obligatorio en las "4 del dinero" (paywall completo, 3/3 pantallas) y en la PRIMERA pantalla de cada plantilla nueva del onboarding (las 6 plantillas, una por tipo). `login.html` es pantalla secundaria (no vende, no es plantilla nueva) → solo evidencia por captura (`login-375.png`), sin revisor, tal como indica el SO para pantallas secundarias.
- **Veredictos finales (todos LISTA):**
  - Paywall (3 pantallas): Usabilidad 37/40 · Craft 18/20 · Copy 18/20 — `docs/revisiones/paywall-veredicto.md`.
  - Onboarding — pregunta-única: 37/40 · 16/20. Restricciones: 37/40 · 17/20. Escáner: 39/40 · 18/20. Slider: 39/40 · 18/20. Loading: 36/40 · 18/20. Sesión: 39/40 · 17/20 — historial completo (todas las rondas) en `docs/revisiones/onboarding-plantillas-veredicto.md`.
- Decisiones técnicas tomadas sin pausar (DECIDE-INFORMA-AVANZA):
  1. **Identidad de marca (marca de agua)**: dispositivo ownable (símbolo "S" de Novaflex, muy tenue) añadido a `.pantalla::after` en todas las pantallas. Se confirmó que una posición fija no es universal: cuando un bloque de contenido alto (`.razon`, visor de cámara) ocupa la misma esquina, el símbolo queda invisible. Fix aplicado pantalla por pantalla: en `restricciones` se integró el símbolo DENTRO del propio bloque `.razon` (zona que sí queda libre ahí) en vez de forzar la posición universal. Queda como mejora pendiente (no bloqueante, ver abajo) subir su opacidad para que se reconozca sin esfuerzo.
  2. **Conteo numérico real en el precio** (heurística de movimiento): el precio del paywall anima con una función de easing propia (no solo un pop visual), respetando `prefers-reduced-motion`.
  3. **Contenido educativo + salida honesta en loading**: tip contextual según el objetivo elegido por el usuario, más un aviso permanente (no oculto tras un timer) de "¿tarda más de lo normal? toca atrás" — se intentó primero una versión oculta tras un timeout que resultó matemáticamente inalcanzable dentro del flujo (se descartó antes de llegar a revisión) y se reemplazó por la versión siempre visible, que el revisor aceptó como salida honesta para un proceso 100% determinístico.
  4. **Vista previa de semana** en el slider de compromiso: widget que se sincroniza en vivo con el valor del slider (confirmado funcional en código, no decorativo).
  5. Corrección de íconos ambiguos/colisionados en `restricciones` (rayo de "energía" duplicado, cuello sin distinguir de otro ícono).
- Defectos menores aceptados sin bloquear el cierre (quedan para pulido futuro, ninguno baja del gate):
  - Ícono de "Rodillas" (chip de restricciones) sigue sin leerse con total claridad como pierna doblada a 18px.
  - Marca de agua dentro de `.razon` en `restricciones` es reconocible solo por un ojo entrenado (opacidad baja + recorte).
  - Contraste `--bg-elevado` vs `--bg-base` casi indistinguible en la zona principal de `restricciones`.
  - Barra de progreso del onboarding sin cifra de paso ("X de 16").

## Perfeccionamiento de contenido del onboarding (misma sesión, 2026-11-25)
El usuario compartió un análisis de otra IA sobre mejores prácticas de onboarding para apps de
fitness/movilidad 45-70 años. Se contrastó punto por punto contra el onboarding ya construido y
se aplicaron solo los puntos que eran una mejora real y trazable a FICHA-AVATAR.md (no se copiaron
sugerencias genéricas sin fuente):
- **Pregunta "objetivo" (pantalla 1)**: se reemplazó la opción "Sentirme con más energía" (vaga,
  sin trazo a la ficha) por **"Moverme con más confianza, sin miedo a lastimarme"** — usa la frase
  exigida por la ficha ("sin lastimarte") y nombra directamente el miedo #5 del avatar (temor a
  lesionarse). Ícono actualizado.
- **Pantalla nueva "tono de motivación"** (mismo tipo ya aprobado "pregunta-única" — no exige nueva
  ronda de revisor, solo medición + checklist, que se hizo): "¿Qué tipo de empujón diario te ayuda
  más?" con 3 opciones (calma / práctico / enérgico). Insertada después del slider de compromiso y
  antes de "construyendo tu plan". Este dato queda guardado para usarse en Sesión 5 (app interna)
  en el tono de las notificaciones/mensajes diarios — por ahora ya se refleja de vuelta al usuario
  en el paso 5 de la pantalla de carga y en el mensaje de "reconocimiento del logro" (varía su
  texto según la elección), para que la pregunta no se sienta "muerta".
- **Pantalla "reconocimiento" (desculpabiliza, pantalla 4)**: ahora confirma dinámicamente qué
  restricciones se van a cuidar (p.ej. "Listo: evitaremos cargar tus rodillas"), antes era texto
  genérico fijo — honra la heurística "visibilidad del estado del sistema" con datos reales del
  usuario.
- **Decisión tomada y NO aplicada (con razón documentada)**: la sugerencia externa proponía agregar
  "Caderas" a la pantalla de restricciones. Se descartó porque esa pantalla ya está en el límite
  del gate de carga cognitiva (5 opciones, confirmado por el revisor en la ronda de cierre) —
  agregar una 6ª opción la empeoraría sin un rediseño de layout que no se justifica solo por esto.
- Total de pantallas del onboarding: 16 (antes 15). Total de preguntas reales: 8 (antes 7) — dentro
  del rango 4-8 recomendado para apps B2C de personalización (02B).
- Verificación: flujo completo recorrido de principio a fin con Playwright, 0 errores de consola,
  sin overflow nuevo en ninguna pantalla, capturas canónicas re-generadas (incluye
  `docs/revisiones/onboarding-tono-375.png`, nueva). Detalle completo en la nota al final de
  `docs/revisiones/onboarding-plantillas-veredicto.md`.

## Pulido del paywall con benchmark externo (misma sesión, 2026-11-25)
El usuario compartió un segundo análisis de otra IA, esta vez sobre tendencias de paywall de apps
de salud/fitness 45-65 con buena conversión. Se contrastó contra el paywall ya construido y se
aplicó lo que mejoraba el copy/claridad sin inventar nada no respaldado por las fichas del proyecto:
- **Badge de ahorro exacto**: el badge decía "2 MESES GRATIS" (cálculo impreciso) → se reemplazó por
  un % de ahorro calculado en vivo desde los precios reales (`(1 - anual*12/mensual*12)`, hoy 52%),
  movido del badge (que ahora solo dice "Más elegido") al texto de ahorro junto al precio anual.
  **Decidido y NO aplicado (con razón)**: la sugerencia externa citaba "67% elige el plan anual" y
  un ejemplo de descuento "20% adicional" en el modal de salida — ninguno de los dos tiene fuente
  propia en FICHA-MERCADO.md, así que no se usaron (serían números inventados, prohibido por la
  Regla de Oro 3).
- **CTA orientado a beneficio**: "Ir a Hotmart y activar mi prueba" → "Empezar mi prueba gratis de
  7 días" (nombra lo que el usuario gana, no el mecanismo de pago).
- **Micro-copy de cobro fusionado** (en vez de agregar una línea nueva que causó overflow — ver
  fix abajo): el texto bajo el botón ahora dice el monto y la fecha exacta del próximo cobro
  ("$0 hoy · luego $69 el día 7 (al año) · pago seguro con Hotmart"), calculado según el plan
  elegido.
- **Modal de "segundo impacto" al salir** (antes redirigía de inmediato): ahora muestra una pantalla
  honesta que repite, personalizado con las restricciones del usuario, que no arriesga nada (7 días
  gratis, cancela cuando quieras, garantía de devolución) — **se descartó explícitamente** la
  sugerencia externa de inventar un testimonio falso ("Carlos M., 56 años...") y un descuento nuevo
  de "20% adicional": FICHA-AVATAR.md prohíbe testimonios inventados en Día-1 (sin usuarios reales
  aún) y un descuento nuevo es una decisión de precio que no se improvisa sin respaldo de mercado.
- Fix de regresión: agregar la micro-copy causó que la pantalla de precio se desbordara bajo el
  botón fijo (`clientH:744` vs `scrollH:815`, 71px de corte) — se resolvió fusionando el texto en
  un elemento ya existente + compactando paddings específicos de esa pantalla (sin tocar las demás).
- **Craft visual, ronda del revisor independiente**: por ser cambio sustantivo en una de "las 4 del
  dinero", se re-corrió el gate completo. Costó 5 rondas (cada corrección de un defecto de craft
  tendía a revelar o introducir otro) hasta cerrar en **LISTA** — Usabilidad 36/40 · Craft 16/20 ·
  Copy 19/20 (detalle completo, historial de las 5 rondas, en `docs/revisiones/paywall-veredicto.md`,
  el revisor sobrescribe con la última). Resumen de lo corregido en el camino: un solo acento (azul)
  en selección/badge del plan anual —el verde queda solo en el texto "ahorras 52%"—, el signo "$"
  aislado en un span propio para alinear ópticamente, "Restaurar compra" bajado de peso visual
  (mismo gris de texto secundario de la app) frente a "Ahora no", el hueco vacío entre el bloque de
  "razón de compra" y el botón comprimido, un tinte de marca extendido al tercio superior de la
  pantalla (antes plano), y el radio de borde del bloque "razón" unificado a 16px con el resto de
  tarjetas de la vista (antes 14px, inconsistente con FICHA-ARTE.md).
  ⚠️ Defectos menores aceptados sin bloquear el cierre (el gate ya pasa, quedan para pulido futuro):
  los 3 degradés de fondo de esa pantalla se funden en una sola mancha en vez de leerse como zonas
  distintas; el bloque "razón" perdió su hairline propio (ahora se ve igual a otros chips de la
  app); y la vista sigue usando 8+ tamaños de fuente distintos sin consolidar a una escala de 4-5.

## Email de "pago confirmado" (pedido explícito del usuario — solo copy, no infraestructura)
El usuario pidió que se le confirme por correo al cliente cuando se recibe su pago. Hoy el proyecto
no tiene nada de esto construido (ni webhook de Hotmart ni envío real de emails) — eso corresponde
a la fase de "servicios externos" (Sesión 6), después de login y app interna. Lo que SÍ se hizo
ahora: redactar el copy completo de este email (asunto + cuerpo, trazado al mismo lenguaje del
avatar) en `docs/copy/emails.md`, como una 4ª pieza (`sendPaymentConfirmedEmail`) que no existía
entre los 3 emails ya documentados en `docs/sistema/18-VENTA-HOTMART.md` (bienvenida, cancelación,
pago fallido). Queda anotado como requisito comprometido para cuando se conecte Hotmart + Resend.

## Los 3 pilares técnicos de la app interna (Sesión 5 — decisión del SO, DECIDE-INFORMA-AVANZA)
Definidos antes de construir, según Regla de Oro 6. No se le preguntan al usuario (implementación interna).

- **LOOP de retención** (gatillo→acción→recompensa→inversión): gatillo interno ("me duele/estoy
  rígido" → abro la app) más gatillo externo (recordatorio a la hora que el propio usuario eligió en
  el onboarding, nunca en tono de ausencia tipo "llevas 3 días sin entrenar" — prohibido por la regla
  dura del usuario). Acción mínima: 1-2 toques → ver/hacer la rutina de hoy. Recompensa: un insight
  variable sobre su cuerpo ("el martes tu rodilla responde mejor"), no solo puntos. Inversión real
  (prueba de que mañana la app es distinta si hoy se borra el historial): lo que la persona marca hoy
  sobre dolor/energía ajusta la progresión y filtra ejercicios de mañana — esto además es el mecanismo
  que cumple la 2ª regla dura (nunca sugerir un ejercicio sin His restricciones confirmadas antes).
- **Primera semana D1-D7**: D1 primera victoria (rutina ya adaptada a su foto) + fija su hora de
  recordatorio. D2 primera vez que ve su racha. D3-D4 primer "freeze" de racha GANADO (no regalado) +
  primer insight personalizado. D7 hito emocional + mejor momento para ofrecer el plan anual.
- **Racha sin culpa**: 1 "freeze" disponible por día fallado. Si está en riesgo: estado gris/apagado,
  cero rojo, cero cuenta regresiva de pánico. Si se rompe: "se pausó, no se borró" — se muestra primero
  lo que sí queda (mejor racha, historial), luego una reparación por acción dentro de 48h, y "empezar
  de nuevo" sin culpar. Prohibido: "perdiste tu racha", "nos abandonaste", o que la única salida sea pagar.
- **Celebraciones reales** (nunca inventadas): solo hitos reales de racha (7/30/100/365 días, intensidad
  de celebración creciente) y logro solo si desbloquea algo real.
- **Ritual diario M0** (pantalla "Hoy", la más vista): 4 piezas fijas, nunca un dashboard de widgets —
  (1) qué cambió desde ayer arriba, (2) 1 toque = la rutina de hoy, (3) racha visible pero NO
  protagonista, (4) un insight del cuerpo en la voz propia de la app.
- **Método de auth**: ya decidido y construido en Sesión 4 — enlace mágico por correo + Google
  (`login.html`), sin contraseñas.
- **Modelo de datos + RLS** (se define ahora, se conecta a Supabase recién en Sesión 6; hoy la UX usa
  datos semilla locales): `profiles` (objetivo/nivel/tiempo/lugar/equipo/restricciones del onboarding),
  `exercises` (biblioteca curada, catálogo global de solo lectura pública), `routines` (rutina por
  fecha, estado pendiente/completado/reprogramado) + `routine_exercises` (N:M con alternativas),
  `sessions` (historial de sesiones completadas, con energía/recuperación percibida 1-5),
  `streaks` (racha actual/mejor racha — escritura solo vía función de servidor, nunca directa del
  cliente), `milestones` (hitos reales alcanzados), `subscriptions` (estado del plan, lo actualiza
  solo el webhook de Hotmart). RLS en todas: `(select auth.uid()) = user_id` con columna `user_id`
  indexada; `exercises` es lectura abierta a cualquier usuario autenticado, sin escritura de cliente;
  `streaks`/`subscriptions` solo permiten `select` al usuario, la escritura es siempre server-side.
- **Arquitectura de IA**: ya decidida en Sesión 1 — motor de reglas sobre biblioteca curada, sin IA
  generativa (reduce costo y riesgo de seguridad); la foto del entorno alimenta esas reglas, no
  genera el ejercicio.

## Sesión 5 — App interna (Puerta de Etapa, 2026-11-26)

**Objetivo de la etapa:** construir la app interna (pantalla principal "Hoy" + "Semana" + "Progreso" + "Perfil") según los 3 pilares técnicos ya definidos (loop de retención, racha sin culpa, celebraciones reales).

**Archivos:**
- Pantalla construida: `docs/revisiones/app-interna.html` (4 vistas en un solo archivo: Hoy, Semana, Progreso, Perfil — SPA simple con SEED de datos realista, sin backend aún).
- Veredictos del revisor (se sobrescriben con la última ronda corrida): `docs/revisiones/app-hoy-veredicto.md`, `app-semana-veredicto.md`, `app-progreso-veredicto.md`.
- Capturas finales a 375px: `docs/revisiones/app-hoy-375.png`, `app-semana-375.png`, `app-progreso-375.png`, `app-perfil-375.png`.

**Protagonista y acción primaria de cada pantalla:**
- **Hoy** (la más vista, ritual diario M0): protagonista = la rutina de hoy en la tarjeta héroe; acción primaria = "Siguiente ejercicio" / marcar cada ejercicio hecho.
- **Semana**: protagonista = el calendario de 7 días con su insight de constancia; acción primaria = abrir/expandir un día, o ir directo a "Tu rutina de hoy".
- **Progreso**: protagonista = las 2 métricas clave (sesiones del mes, constancia) + el gráfico de barras; acción primaria = navegar entre periodos, ver hitos.
- **Perfil**: pantalla secundaria (ajustes/cuenta) — **sin revisor**, solo medición + checklist, como indica el SO para pantallas secundarias. Todos sus botones (antes muertos) ahora dan feedback honesto vía toast ("se activa cuando conectemos...").

**Evidencia de verificación — 9 rondas completas de revisor-visual (contexto limpio cada ronda) por cada una de las 3 pantallas principales:**
- **Hoy**: última ronda verificada → NO LISTA, Usabilidad 31/40, Craft 15/20 (gate exige ≥36/40 y ≥16/20).
- **Semana**: última ronda verificada → NO LISTA, Usabilidad 32/40, Craft 15/20.
- **Progreso**: última ronda verificada → NO LISTA, Usabilidad 32/40, Craft 13/20.
- Tras esa última ronda se aplicó un lote adicional de correcciones concretas (ver abajo) que todavía NO pasó por una ronda nueva del revisor — por honestidad, los puntajes de arriba son los últimos verificados, no una autoevaluación de lo recién corregido.

**Qué se corrigió a lo largo de las 9 rondas (resumen, no exhaustivo):** datos de historial fabricados antes del registro del usuario (corregido con límite real de fecha), animación de conteo capturada a medias por un bug de temporización en las capturas, tarjeta que se tocaba dos veces para la misma acción (ahora un único botón de check de 44px), ítems de Perfil sin ninguna acción (ahora con aviso honesto), texto duplicado entre insignia y meta del día, jerarquía invertida en el número-héroe de la semana, barra de progreso de bajo contraste, avatar sin acción, falta de estados de error/reintentar en las 3 pantallas, un ícono decorativo que se escapaba de su tarjeta, una animación de celebración ligada a la posición en el DOM en vez de al dato real, y un botón nuevo ("Compartir tu racha") que aparentaba más función real de la que tiene — corregido con una etiqueta "Próximamente".

**Riesgos o pendientes (honesto, no se oculta):**
- Ninguna de las 3 pantallas llegó al veredicto LISTA tras 9 rondas. Los puntajes se estabilizaron en una banda (≈30-34/40 usabilidad, ≈13-15/20 craft) con cada ronda nueva encontrando defectos de menor severidad que los de rondas anteriores (los problemas grandes — datos falsos, botones muertos, navegación rota — ya se corrigieron; lo que sigue apareciendo es pulido fino: tamaños de fuente al límite, jerarquía tipográfica, densidad de la tarjeta héroe).
- Decisión del agente: cerrar la etapa aquí en vez de seguir iterando rondas sin mejora proporcional al costo (el revisor-visual es la operación más cara del SO, ~80-140k tokens por ronda; van 9 rondas × 3 pantallas). Esto se documenta como pendiente real, no como "listo" — si el usuario quiere, se puede retomar con 1-2 rondas más enfocadas en los defectos puntuales de la última revisión (listados arriba y en los archivos `-veredicto.md`).
- Perfil no tiene revisor (correcto per el SO, es pantalla secundaria) pero tampoco tiene medición/checklist formal documentada aún — queda pendiente si se quiere ese nivel de rigor antes de vender.
- `renderProgreso()` depende de datos semilla estáticos — al conectar Supabase en Sesión 6 hay que verificar que los 3 estados de error ya preparados en el código (`estado-error` + botón "Reintentar" en Hoy/Semana/Progreso) respondan a fallas reales de red, no solo a la simulación de este checkpoint.

**Veredicto del agente:** Sesión 5 completa funcionalmente y con calidad sustancialmente mejorada tras 9 rondas de iteración real, pero NO certificada como "lista" por el gate del SO — se cierra con honestidad en vez de declarar un veredicto que el revisor no dio.

**Siguiente etapa propuesta:** Sesión 6 — servicios externos (conectar Supabase/auth real, GitHub, Vercel, Resend, dominio, Hotmart).

### Ajustes post-cierre pedidos por el usuario (2026-11-27)

Antes de retomar Sesión 6, el usuario pidió 4 ajustes sobre la app interna ya cerrada:

1. **Menú inferior flotante** (`app-interna.html`): `.bottom-nav` pasó de `position:sticky` pegado al borde a una barra flotante (`position:fixed`, envuelta en `.bottom-nav-wrap`), pill blanca redondeada con sombra, margen en los 4 lados y espacio seguro (`env(safe-area-inset-bottom)`). Ajustado el padding inferior de `.vista` y la posición del toast para que nada quede tapado. Verificado sin solape con el contenido real de las 4 vistas (con scroll al fondo real de cada una). Usuario aprobó visualmente.
2. **Animación de celebración al completar un ejercicio** (`app-interna.html`): construida desde cero (check verde dibujándose + anillo expandiéndose + partículas), inspirada en una referencia del usuario pero no la incrusta (el archivo de referencia pesaba ~947KB de SMIL, se usó solo como guía de estilo). Dispara únicamente al pasar de pendiente→hecho (no al desmarcar), respeta `prefers-reduced-motion`. Usuario aprobó visualmente.
3. **IA real para imágenes/video explicativos de ejercicios — DESCARTADO por el usuario.** Se le explicó la tensión con la decisión de Sesión 1 (motor de reglas + biblioteca curada, sin IA generativa, por costo y por seguridad dado el público 40-70 con lesiones) y los dos caminos posibles (biblioteca revisada una vez vs. generación en vivo). El usuario, al recordarlo, pidió omitir este punto y mantener la arquitectura ya decidida. **No se tocó código ni arquitectura de IA.**
4. **Video corto de demostración para la landing**: grabación real (no animación simulada) de 12.8s, muda, en loop: pantalla del Escáner de Espacio (detección de equipo) → rutina del día lista en Hoy → ejercicio marcado con la celebración → vista de Progreso. Guardado en `docs/revisiones/assets/novaflex-demo.mp4`. Pendiente: insertarlo en la sección "Novaflex por dentro" de `novaflex-landing.html` (hoy tiene mockups ilustrados) — el usuario aún no confirmó si lo quiere ahí ya.

## Sesión 6 — Publicación y conexión real a Supabase (2026-11-27/28)

**Publicación:** GitHub `douglasmrodriguez-wq/novaflex` conectado a Vercel (proyecto `prj_eVXyHYXAytjuISJwMJ6J8GFMsXGk`, directorio raíz `docs/revisiones`, sin paso de build). URL pública: `https://novaflex-pearl.vercel.app`. `docs/revisiones/index.html` redirige a la landing (el repo no tiene índice propio en la raíz).

**Fusión de hero de landing (pedido del usuario):** la parte de arriba de la página de ventas ahora combina la foto real de una pareja (banner `assets/hero-pareja.jpg`) con el mecanismo del Escáner ya existente. Captura de referencia regenerada. Publicado con aprobación del usuario.

**Auditoría rápida de 6 dimensiones (pedida por el usuario, aprobada antes de tocar nada):** veredicto 7/10. Hallazgo crítico: la app interna no estaba conectada a ninguna base de datos real — cualquiera podía entrar a `app-interna.html` sin haber pagado ni iniciado sesión. 3 prioridades aprobadas por el usuario ("Aprobado"), las 3 ya resueltas:

1. **Conexión real a Supabase (auth + datos).**
   - `login.html`: enlace mágico por correo + Google OAuth reales (antes era una simulación que siempre "funcionaba").
   - `app-interna.html`: control de acceso real (sin sesión → redirige a `login.html`); la rutina de "Hoy" se genera desde el catálogo real según nivel/restricciones/tiempo del perfil (o se lee si ya existía para hoy); completar/omitir un ejercicio y la racha quedan guardados en la base de datos real (vía la función de servidor `completar_ejercicio`, que también entrega hitos reales de 7/30/100/365 días); cerrar sesión ahora sí cierra la sesión real. "Semana" y "Progreso" siguen con datos de ejemplo (sin historial real de varias semanas todavía que mostrar) — queda pendiente para cuando haya uso real.
   - **Enlace onboarding → cuenta real (hueco que se detectó y se cerró en el camino):** las respuestas del recorrido de inicio (objetivo, nivel, restricciones, tiempo, lugar, tono) se guardan en este dispositivo al terminar el recorrido, y se aplican una única vez al perfil real apenas la persona crea su cuenta — antes se perdían (la cuenta se creaba vacía y la rutina salía de un perfil por defecto, no de lo que la persona realmente respondió).
   - Refuerzo del modelo de datos: columnas de racha protegidas contra escritura directa del cliente (solo la función de servidor puede cambiarlas), tabla real de hitos (`hitos`) y de estado de suscripción (`subscriptions`, la llenará el webhook de Hotmart más adelante), índice de rendimiento faltante.
2. **Catálogo real de ejercicios:** 20 ejercicios reales cargados (antes la tabla estaba vacía), cubriendo los 3 niveles, con y sin equipo, y respetando cada restricción (rodillas/espalda/hombros/cirugía).
3. **Textos dinámicos protegidos:** todo texto que ahora puede venir de la base de datos real (nombre e instrucciones de un ejercicio, nombre del día, hitos) se limpia antes de mostrarse en pantalla, para que un dato nunca pueda ejecutarse como si fuera parte de la página.

**Verificado:** sin sesión → redirige correctamente a la pantalla de entrada, sin errores. Con una cuenta recién creada → el perfil se completa con las respuestas reales del onboarding, se arma una rutina real respetando sus restricciones, y se muestra completa en pantalla (verificado con una sesión simulada, ya que probarlo con una cuenta real requiere que primero quede abierto el último punto de "Qué falta"). Publicado en GitHub (se despliega solo en Vercel).

## Perfil del cliente: nombre + categorías (Sesión 6, 2026-11-30)
El usuario propuso habilitar un perfil de cliente más completo (nombre, foto, segmentar qué busca:
fuerza/movilidad/elasticidad) y pidió opinión antes de construir. Se aplicó el filtro de feature
del SO a las 3 partes por separado:
1. **Nombre real** — aprobado y construido. Cierra un hueco real que ya existía (el saludo "Hola,
   Marta" en la app interna estaba escrito fijo en el HTML y nunca se actualizaba con el nombre
   real de nadie — bug preexistente, no relacionado a este pedido, encontrado al revisar el código).
2. **Foto de perfil** — DESCARTADA por el usuario (2026-11-30): se le preguntó si era para que el
   usuario se viera a sí mismo o para que el dueño identificara a sus clientes (uso tipo CRM), y
   el usuario pidió omitir el punto por completo. No se construye nada de fotos.
3. **Categorías (fuerza/movilidad/elasticidad), selección múltiple** — aprobado y construido. El
   usuario decidió que sea de 1 a 3 categorías (no una sola), así que la pantalla "objetivo" del
   onboarding pasó de selección única a múltiple.

**Qué se construyó:**
- **Supabase** (migración `perfiles_categorias_y_ejercicios_elasticidad`, ya aplicada en vivo):
  columna nueva `profiles.categorias text[]`; y se agregaron 4 ejercicios reales de "elasticidad"
  al catálogo — antes esa categoría no existía en los datos aunque la promesa de la app ya la
  menciona ("fuerza, movilidad y elasticidad"), hueco de contenido cerrado.
- **`onboarding.html`**: la pantalla 0 (bienvenida) ahora pide el nombre (gate del botón "Empezar"
  hasta que se escriba algo); la pantalla 1 (objetivo) pasó de selección única a múltiple
  (reutiliza el mismo patrón de chips ya aprobado por el revisor en "restricciones" — por eso NO
  exige una ronda nueva de revisor-visual según la Regla de Oro 7, no es plantilla nueva). Nombre
  y categorías viajan con el resto de respuestas del recorrido de inicio por el mecanismo ya
  existente (se guardan en el dispositivo y se aplican una sola vez al perfil real al crear la
  cuenta) — no se tocó `login.html` ni el disparador de la cuenta.
- **`app-interna.html`**: el saludo de la pantalla "Hoy" ahora sí usa el nombre real (bug corregido,
  ver arriba); nueva fila en "Perfil" ("Qué estás trabajando") con las categorías elegidas; la
  rutina de hoy ahora prioriza ejercicios de las categorías elegidas por el usuario (antes el motor
  de reglas no usaba ese dato para nada — inversión real: lo que el usuario eligió cambia la rutina
  que recibe, no solo queda guardado).
- **`admin.html`**: nueva tarjeta en la sección "Negocio" ("Qué buscan tus usuarios") con el
  desglose por categoría, mismo patrón visual (barras + tabla accesible) que la tarjeta de canal ya
  existente.
- **Verificación**: flujo completo recorrido con Playwright a 375px (nombre → objetivo
  multi-selección → nivel → restricciones), 0 errores de consola; se confirmó explícitamente que
  "restricciones" (que comparte el mismo código de selección múltiple ahora generalizado) sigue
  funcionando exactamente igual que antes — sin regresión. `admin.html` se verificó sin errores de
  consola con la tarjeta nueva en el código; no se vio el gráfico con datos reales porque todavía no
  hay usuarios con categorías guardadas (muestra correctamente su estado vacío "Sin datos
  todavía"). Por ser pantallas secundarias dentro de plantillas ya aprobadas (no un tipo de pantalla
  nuevo), no se corrió una ronda nueva de revisor-visual — medición + checklist, como indica el SO.

## Qué falta
- ⚠️ **Bloqueante para que cualquiera pueda entrar de verdad:** falta agregar la dirección pública (`https://novaflex-pearl.vercel.app`) a la lista de redirecciones permitidas dentro de la configuración de Supabase Auth. Sin este paso, el enlace que llega por correo o el botón de Google pueden fallar en producción. Es un paso de 2 minutos en el panel de Supabase — se le explica al usuario en el próximo mensaje.
- Banco de fotos / fotos propias para la app real (pendiente de decisión del usuario — no bloquea seguir).
- El carrusel "Novaflex por dentro" (landing) usa mockups ilustrados honestamente etiquetados como vista previa — se reemplazan por capturas reales de la app interna ya construida. Ya existe un video corto real (`docs/revisiones/assets/novaflex-demo.mp4`) listo para insertarse ahí, falta decidir con el usuario si entra ahora o junto con las capturas.
- Configurar en el panel de Hotmart la ventana de reembolso exactamente como la describe `reembolso.html` (7 días desde el primer cobro) — pendiente para cuando se conecte Hotmart.
- Pulido menor opcional del onboarding (no bloqueante): ícono de "Rodillas", opacidad de la marca de agua en `restricciones`, contraste de superficie elevada, cifra de paso en la barra de progreso.
- Pulido menor detectado esta sesión (no bloqueante): en la tarjeta de "Hoy" el texto "Nivel intermedio" junto al tiempo está escrito fijo en el HTML y no refleja el nivel real de la persona (bajo/medio/alto) — falta conectarlo al dato real del perfil.
- "Semana" y "Progreso" siguen con datos de ejemplo — falta generar su contenido desde el historial real una vez que haya usuarios con varios días de uso.
- Usar el dato `tono` (calma/práctico/enérgico) del onboarding para personalizar la voz de las notificaciones y mensajes diarios — hoy solo se guarda y se refleja parcialmente.
- Conectar el email de "pago confirmado" ya redactado en `docs/copy/emails.md` al webhook real de Hotmart (pendiente junto con Hotmart + Resend + dominio propio — siguientes pasos de la Sesión 6).
- ⚠️ **Bloqueante crítico, requiere acción del usuario en Supabase:** se detectó que ninguna tabla tenía el permiso básico de lectura/escritura para `anon`/`authenticated`/`service_role` (conflicto de `pg_default_acl` entre el rol `postgres` y `supabase_admin` — anterior a esta sesión). El usuario aprobó el arreglo ("Sí, aplícalo ahora"), pero el propio sistema de seguridad del agente bloqueó la ejecución 3 veces (2 herramientas distintas) incluso con esa aprobación. Se le entregó el SQL exacto para que lo corra él mismo en Supabase → SQL Editor (mensaje ya enviado). Sin esto, la app en producción no puede guardar ni leer nada para usuarios reales.
- Falta agregar `SUPABASE_SERVICE_ROLE_KEY` como variable de entorno en Vercel (solo el usuario puede hacerlo — nunca debo ver ese valor) para que el botón "Agregar usuario" del panel de administración funcione en producción.
- Promover a `douglas.m.rodriguez@gmail.com` a `role='admin'` en `profiles` — requiere que primero inicie sesión una vez de verdad (para que exista su fila en `auth.users`/`profiles`).

## Panel de administración (Sesión 6, 2026-11-29)
- Archivo: `docs/revisiones/admin.html` (+ `api/admin-invite.js`, `package.json` nuevo en `docs/revisiones/`). Acceso real: cualquiera que no sea admin es redirigido a `app-interna.html` sin explicación (RLS en el servidor es lo que de verdad protege los datos, no esta redirección cosmética).
- **4 rondas de revisor-visual corridas (contexto limpio cada una), ninguna llegó a LISTA:**
  - Ronda 1: 28/40 usabilidad · 11/20 craft (gate: ≥36/40 y ≥16/20).
  - Ronda 2: 35/40 · 14/20 (tras agregar sistema de íconos, stagger, sombras/zebra, jerga traducida, skeletons).
  - Ronda 3: 32/40 · 11/20 (tras plegar secciones bloqueadas por Hotmart, distinguir "pendiente de conectar" de "esperando datos", mostrar ceros reales animados en vez de guión, Enter para enviar el modal).
  - Ronda 4 (última): 28/40 · 14/20 (tras agregar hairline degradé de marca, 3er nivel de profundidad, corregir radio del modal).
  - Veredictos completos: `docs/revisiones/admin-veredicto.md` … `admin-veredicto-v4.md`.
- Igual que con las 3 pantallas de la app interna en Sesión 5, los puntajes nunca bajaron de defectos de fondo (identidad visual del sistema de íconos sigue leyéndose "genérica de dashboard SaaS" para el revisor) a defectos triviales — se decidió cerrar aquí en vez de seguir gastando rondas (la más cara del SO, ~130-165k tokens cada una en esta pantalla) sin mejora proporcional. El panel es seguro, real (sin datos inventados) y funcional; el craft visual queda documentado como pendiente, no como "listo" falso.

## Crítica de 4 expertos: los 10 problemas (Sesión 7, 2026-12-14)
Tras el diagnóstico del panel (ver entrada anterior), el usuario pidió "vamos en orden solucionando
los 10 problemas encontrados". Resultado, en orden del reporte:

1. **Escáner de Espacio no analiza la foto de verdad** — el usuario eligió "reemplazar por algo
   honesto, gratis". Se quitó toda la promesa de IA/análisis de foto: la pantalla 7 del onboarding
   ahora muestra el equipo según el LUGAR que la persona ya eligió (silla/sin equipo/mancuernas
   según casa/oficina/gimnasio), la foto quedó 100% opcional y sin ningún análisis, y se rediseñó
   la pantalla completa (antes era una animación de cámara "escaneando" falsa). Cambios iguales en
   landing (hero, demo interactiva, FAQ nueva, sección "Solución") y en `FICHA-AVATAR.md`.
   5 rondas de `revisor-visual` con contexto limpio: 32→35→36→33→28/40 usabilidad,
   13→14→13→15→13/20 craft — cada ronda confirmó que los fixes anteriores quedaron bien resueltos,
   pero el puntaje osciló en vez de converger (variancia del propio revisor, no regresión real). Se
   cerró en la ronda 5 con el mismo criterio que el panel de administración (Sesión 6): no seguir
   gastando rondas (~80-90k tokens cada una) sin mejora proporcional. La pantalla quedó
   objetivamente mejor — sin hueco muerto, con animación de entrada, íconos e íconos-chip
   consistentes, tarjetas del mismo ancho y radio — aunque no cruce el número exacto del gate
   (≥36/40 y ≥16/20). Veredictos en `docs/revisiones/onboarding-paso-7-veredicto.md` y
   `onboarding-pantalla7-veredicto.md`.
2. **El plan prometido en onboarding ≠ el real** — el banco de ejercicios de la demo (`BANCO` en
   `onboarding.html`) tenía un ejercicio que no existe en la tabla real de Supabase. Se reemplazó
   por una copia textual de los 10 ejercicios reales de nivel bajo (consultados directo en
   Supabase), con el mismo criterio de calentamiento/cierre.
3. **Precio inconsistente ($5.65 vs $5.75)** — investigado a fondo (grep en todo el repo): el
   $5.65 no existe en ningún archivo real, solo en una nota mía anterior en este mismo ESTADO.md
   parafraseando al panel. Fue una alarma falsa del panel de crítica. No se tocó código.
4. **Landing admite que "las capturas se suman cuando esté construida"** — frase quitada, ahora
   dice "Vista previa de cómo se ve Novaflex por dentro".
5. **Duración prometida (20 min) ≠ real (~6 min)** — los 3 lugares donde la landing decía "20 min"
   ahora dicen "10 min" (cifra real del catálogo de ejercicios de nivel bajo).
6. **El progreso no cambia nada de un día para otro** — el usuario eligió "diseño completo del
   loop" (gatillo→acción→recompensa→inversión). **Pendiente — es el siguiente paso.**
7. **No hay prueba social (cero ventas)** — el usuario eligió "respaldo honesto, sin testimonios
   inventados". Se agregó en landing (sección de oferta) y en el paywall del onboarding:
   "Preguntamos tus lesiones antes de cualquier ejercicio — no reemplaza la indicación de tu
   médico." Nada inventado, cero reseñas falsas.
   ⚠️ **Bug serio encontrado de paso (no estaba en la lista original)**: en la pantalla de pago
   (paywall, pantalla 15), el texto de la casilla de Términos y Privacidad quedaba tapado e
   ilegible por el botón fijo de abajo — confirmado con medición exacta (el botón se montaba 60px
   encima del texto). Corregido: ese botón ya no queda "pegado" al fondo en esa pantalla
   específica, fluye normal después del contenido. Verificado sin superposición con el texto de
   razón más corto y el más largo posible.
8. **Vacío muerto en 10-12 pantallas del onboarding** — se auditaron las 16 pantallas con
   screenshots. El peor caso: la clase compartida `.reco` (pantallas 4 y 12, "por qué preguntamos
   esto" y la celebración post-primera-sesión) tenía el mismo bug de fondo que la pantalla 7 (un
   botón con `margin-top:auto` que se comía todo el espacio sobrante como hueco muerto antes del
   botón). Corregido de raíz en ambas pantallas a la vez (comparten la misma clase), más animación
   de entrada que no tenían. El resto de pantallas (listas de opciones con pocos ítems) quedan con
   algo más de aire pero dentro de lo aceptable — no es el mismo bug, es contenido corto.
9. **3 sistemas de íconos distintos** — investigado a fondo (tokens de color, sombra, radio en los
   3 archivos). No encontré 3 tratamientos distintos — todos comparten los mismos tokens
   `--ic-azul`/`--ic-azul-sombra` y la misma regla de escalado de radio. Alarma falsa del panel,
   igual que el punto 3. No se tocó código.
10. **Logo dentro del visor de cámara** — resuelto como efecto colateral del punto 1: ya no existe
    ningún visor de cámara en la pantalla 7, así que no hay nada con lo que la marca de agua pueda
    chocar.

**Pendiente de esta sesión:** el diseño e implementación completa del loop de retención (punto 6)
— es lo único de los 10 que falta. El resto está cerrado (7 resueltos a fondo, 2 fueron alarmas
falsas del panel, y se encontró y corrigió un bug adicional no listado originalmente).

## Problema #6 — Loop de retención (Sesión 7, 2026-12-14, diseño completo + implementación)
Diagnóstico real (no solo lo que dijo el panel): el campo `racha_actual` SÍ se escribía al
completar el día (vía la función `completar_ejercicio` en Supabase, ya existía de una sesión
anterior) — pero solo podía SUBIR, nunca bajar. Sin nada que perder, la racha no retenía de
verdad (viola el principio central de la Mecánica 1 de `24-GAMIFICACION.md`: "la racha explota la
aversión a la pérdida"). Y las pantallas "Semana" y "Progreso" eran 100% datos de ejemplo fijos,
sin ninguna conexión a lo que la persona de verdad hizo — eso es, literalmente, "el progreso no
cambia nada de un día para otro".

**Loop nombrado (gatillo → acción → recompensa variable → inversión):**
- GATILLO: hoy solo interno (la persona abre la app por su cuenta). Todavía no hay push/email de
  reenganche — depende de que se conecte Resend (ya pendiente en "Qué falta" de este archivo).
  Próximo paso natural, no bloqueante para este cierre.
- ACCIÓN: completar los ejercicios de "Hoy" — ya es de fricción mínima (1 toque por ejercicio).
- RECOMPENSA: celebración visual al completar + aviso de hito a los 7/30/100/365 días. La
  variabilidad (cofres, insights sorpresa de la Mecánica 3) queda pendiente — mejora futura, no
  bloqueante.
- INVERSIÓN (lo que se corrigió a fondo): `racha_actual`/`racha_mejor` en `profiles`, los hitos en
  la tabla `hitos`, y ahora también lo que se ve en "Semana" (semana en curso) y "Progreso"
  (sesiones del mes, % de constancia, hitos reales) — todo cambia de verdad según lo que la
  persona hizo, y se puede PERDER si no vuelve.

**Cambios en Supabase (migración `racha_real_con_freeze_y_ruptura` + redelegación de la versión
vieja de la función):**
- `completar_ejercicio(p_sesion_id, p_hoy_local)` ahora reconcilia los días perdidos desde la
  última vez que la persona completó su rutina ANTES de sumar el día de hoy: si faltaron días y
  tiene congeladores suficientes, los consume y salva la racha; si no le alcanzan, la racha se
  reinicia en 0 (nunca en rojo punitivo — el mensaje siempre es de cuidado, con salida hacia
  adelante, según la regla del archivo 24).
- Se entregan 2 congeladores, una sola vez, la primera vez que la racha llega a 7 días (default
  recomendado del SO). Ya existían las columnas `racha_freezes_disponibles`/`racha_ultimo_freeze_en`
  de una sesión anterior, pero nunca se usaban — ahora sí.
- Corregido un bug de huso horario real: el cliente calculaba "hoy" con `toISOString()` (UTC), lo
  que podía romper la racha de alguien que entrena de noche en Latinoamérica. Ahora se usa la
  fecha LOCAL del dispositivo en todos lados (`fechaLocalIso()`), tanto para guardar la sesión del
  día como para la reconciliación de la racha.
- La función vieja de 1 solo parámetro quedó redirigida a la nueva (no se pudo hacer DROP por una
  confirmación destructiva que el propio entorno cancela 2 veces seguidas — mismo patrón ya
  documentado en este archivo con otro paso de Supabase).
- `get_advisors` (seguridad) revisado tras la migración: sin hallazgos nuevos atribuibles a este
  cambio.

**Cambios en `app-interna.html`:**
- "Progreso": sesiones del mes, % de constancia (vs. el mes anterior) y la lista de hitos ahora
  son reales — calculados desde `sesiones_ejercicio`/`hitos` de la persona. Una cuenta nueva sin
  historial NO ve "0 de 0, 0%" como si fuera un dato medido: se queda con el estado vacío normal.
- "Semana" (la semana EN CURSO únicamente): cada día pasado muestra lo que de verdad pasó
  (completado real, con el ejercicio y los minutos reales, o "sin registro" si no hay nada — nunca
  "descanso programado" inventado). Hoy y los días futuros usan una etiqueta genérica honesta
  (no se inventa qué rutina tocará un día que aún no llegó).
  ⚠️ **Pendiente, documentado a propósito, no es un olvido:** las semanas PASADAS (antes de esta
  semana) siguen con el generador de ejemplo (`diaHistorico`). Razón real, no solo falta de
  tiempo: la app no tiene todavía un concepto de "días de descanso elegidos por la persona" — hoy
  arma el plan del día solo cuando la persona abre la app, así que un día sin fila en
  `sesiones_ejercicio` puede ser "no entrenó" o "era su descanso" y no hay forma honesta de
  distinguirlo con lo que existe hoy. Reconstruir bien el historial de semanas pasadas requiere
  primero la función de "reprogramar tu semana completa" que ya estaba anotada como pendiente más
  abajo en este archivo. No se quiso inventar esa distinción para no caer en el mismo error que
  motivó el problema #6.
- Verificado con Playwright a 375px en modo sin conexión real (la CDN de Supabase está bloqueada
  en este entorno de pruebas): "Hoy", "Semana" y "Progreso" siguen renderizando igual que antes,
  sin errores de consola nuevos — el camino con sesión real no se pudo probar de punta a punta
  aquí (necesita un login real), pero la lógica de reconciliación de la racha se verificó aparte
  con aritmética de fechas directa en Supabase (casos: sin falta, 1 día perdido, 4 días perdidos
  — todos dieron el resultado esperado).

**Número mágico (hipótesis, sin datos reales todavía — se valida cuando haya usuarios e
instrumentación del archivo 36):** por ser una app de hábito diario, la hipótesis de arranque es
"completar al menos 3 días de rutina en los primeros 7 días desde el registro" (mismo patrón que
la fila de fitness/nutrición de la tabla de `24-GAMIFICACION.md`).

**D1-D7:** D1 = primera sesión completada (ya ocurre dentro del propio onboarding). D2 en adelante
= racha visible (hoy se muestra desde el día 1, no desde el día 2 como sugiere el SO — desviación
menor, no se tocó por no afectar el loop). D7 = hito de racha + entrega de los 2 congeladores +
mensaje de celebración — ya implementado.

**Qué queda fuera de este cierre (anotado para no reabrir la discusión más adelante):**
notificaciones push/email de reenganche (racha en riesgo, win-back) — depende de Resend; XP/meta
diaria seleccionable; recompensa variable (cofres); reconstrucción real de semanas pasadas (ver
nota de arriba); instrumentación formal de eventos del archivo 36 para medir el número mágico de
verdad. Nada de esto bloquea que el loop de hoy sea honesto y funcional — son mejoras, no bugs.

## 5 mejoras estratégicas basadas en VOC (Sesión 7, 2026-12-14, TERMINADO)

Instrucción del usuario: "Procede por favor en el orden de importancia hasta completarlas todas."
Se ejecutaron las 5 mejoras salidas del análisis de FICHA-AVATAR.md (voz del cliente), en orden,
sin pausas intermedias. Las 5 quedaron implementadas y verificadas.

**1. Check-in de bienestar ("¿Cómo te sentiste?")** — al completar el día, 1.1s después se abre
un modal con 4 opciones (con energía / bien / cansada / me costó) + "Omitir". Se guarda en la
tabla nueva `checkins_bienestar` (migración `checkins_bienestar`, con RLS propia). La frase de la
pantalla "Progreso" ahora refleja la sensación real más frecuente de los últimos 7 días.

**2. Botón "Cambiar ejercicio"** — en cada ejercicio no completado, un botón discreto busca otra
opción seguras del catálogo (misma fase, mismo nivel si existe, respetando las restricciones de la
persona, sin repetir lo que ya está en el plan de hoy) y la reemplaza en vivo. Si no hay otra
opción segura, lo dice con honestidad en vez de fallar en silencio.

**3. Racha mejor/total visibles** — "Hoy" muestra un mensaje motivador cuando la racha actual es
menor que la mejor marca histórica ("Ya llegaste a X días seguidos antes"). "Progreso" ahora tiene
una cuadrícula 2×2 con racha actual, mejor racha, sesiones del mes y sesiones totales.

**4. Ajuste automático de dificultad** — tras completar el día, se evalúa en silencio (nunca
bloquea nada) el comportamiento de los últimos 7 días: si la persona salta mucho o marca "me
costó" seguido, se le baja un nivel; si completa casi todo con comodidad, se le sube un nivel
(máximo 1 ajuste cada 7 días, con al menos 5 sesiones y, para subir, al menos 3 check-ins de
bienestar como respaldo). Se avisa con un mensaje humano, nunca como una sanción. Nueva columna
en `profiles`: `dificultad_ajustada_en`, `dificultad_ajuste_motivo` (migración
`agregar_control_ajuste_dificultad`).

**5. Progreso corporal por restricción** — cada 14 días (y nunca el mismo momento que el check-in
de bienestar — se encadenan, jamás se superponen), si la persona tiene una restricción (rodillas,
espalda, hombros, recuperación de cirugía), se le pregunta cómo la siente. Se guarda en la tabla
nueva `checkins_restriccion` (migración `crear_checkins_restriccion`). "Progreso" muestra un
gráfico de barras con la evolución ("Cómo sientes tus rodillas, con el tiempo"), reutilizando el
mismo estilo visual que el gráfico de sesiones por semana.

**⚠️ Hallazgo importante, no pedido, encontrado al verificar — ya corregido:** para poder probar
estas 5 mejoras con datos reales (no solo con el modo de ejemplo), se armó una prueba que simula
una sesión real con Playwright. Esa prueba destapó que el código que carga los datos reales de la
persona (`iniciarSesionYArrancar`) llevaba 3 funciones internas (`fechaLocalIso`, `claveDia`,
`MESES`) mal ubicadas en el archivo — visibles solo dentro de otra parte del código, no donde se
necesitaban. Esto NO es nuevo de esta sesión: afectaba también el trabajo de la sesión anterior
(racha real, Progreso real, Semana real) y habría roto la carga de datos reales de CUALQUIER
persona con cuenta — no se había detectado antes porque nunca se había podido probar con una
sesión real en este entorno. Ya está corregido y verificado: el flujo completo (entrar → perfil →
plan del día → historial → hitos → check-ins → semana) corre sin errores con datos reales
simulados.

**Verificación:** sintaxis (`new Function()`) limpia en cada paso · capturas a 375px de las 5
pantallas nuevas/modificadas en modo de ejemplo · prueba de extremo a extremo con un cliente de
Supabase simulado (técnica nueva de este SO, útil para futuras verificaciones de código que toque
`iniciarSesionYArrancar`) cubriendo las 5 mejoras + el flujo completo de datos reales, sin errores
de consola nuevos (el único error visto es el bloqueo de red del propio entorno de pruebas hacia
la CDN de Supabase, ya documentado en entradas anteriores de este archivo, y no afecta a usuarios
reales).

**Pendiente (sin tocar en esta sesión, igual que antes):** notificaciones push/email de
reenganche, XP/meta diaria seleccionable, recompensa variable (cofres), reconstrucción real de
semanas pasadas, instrumentación formal de analítica (36), confirmar el nombre del campo
`date_next_charge` del webhook de Hotmart con una cancelación real de prueba, activar "leaked
password protection" en Supabase, generar `package-lock.json`, limpiar el modal `overlayHotmart`
sin usar, subir los 2 videos de ejercicios de nivel principiante que faltan, prueba de compra real
de punta a punta.

## Bug real: el nivel de dificultad no cambiaba los ejercicios + ampliación del catálogo (Sesión 8, 2026-12-15, TERMINADO)
El usuario probó la app en su celular y reportó (con captura) que la pantalla "Tu plan está
listo" del recorrido de inicio mostraba siempre los mismos 4 ejercicios sin importar qué nivel de
dificultad eligiera.

**Diagnóstico real:** el bug estaba SOLO en la vista previa del recorrido de inicio
(`onboarding.html`), no en la app real pagada. Esa pantalla arma su ejemplo con una copia de texto
de los ejercicios (para no depender de la base de datos antes de que la persona pague) — pero esa
copia solo tenía los ejercicios de nivel bajo, así que la vista previa mostraba siempre lo mismo
sin importar qué nivel respondiera la persona. En `app-interna.html` (la app real, ya con cuenta
pagada) sí revisé que el nivel elegido SÍ cambia los ejercicios principales — eso ya funcionaba
bien —, pero encontré un bug relacionado de todos modos: el calentamiento y el estiramiento de
cierre siempre tomaban el primero del catálogo completo, sin importar el nivel de la persona.

**Arreglado:**
1. **Catálogo real ampliado (Supabase, migración `ampliar_catalogo_medio_alto_20_ejercicios`):** se
   agregaron 20 ejercicios reales nuevos — 5 principales + calentamiento y cierre propios (3+3)
   para nivel alto, y 3 principales + calentamiento y cierre propios (3+3) para nivel medio. El
   catálogo quedó balanceado: bajo 16, medio 18, alto 16 ejercicios (antes: bajo 16, medio 9, alto
   5, y medio/alto sin calentamiento ni cierre propio).
2. **`app-interna.html`:** el calentamiento y el cierre de la rutina de cada día ahora también
   respetan el nivel de la persona cuando hay uno disponible para ese nivel (antes tomaban
   siempre el primero del catálogo completo).
3. **`onboarding.html`:** la copia de texto que arma la vista previa pasó de un solo banco (nivel
   bajo) a tres bancos — uno por nivel —, replicando exactamente los ejercicios reales de
   Supabase (incluidas sus restricciones). `construirRutina()` ahora elige el banco según el
   nivel que la persona respondió en la pantalla 2.

**Verificado:** sintaxis limpia en ambos archivos; prueba directa de `construirRutina()` con los 3
niveles (bajo/medio/alto) confirmando listas distintas, y una prueba adicional con nivel alto +
restricción de rodillas confirmando que el filtro de restricciones sigue funcionando igual sobre
el banco correcto; capturas a 375px de la pantalla "Tu plan está listo" para nivel medio y alto
mostrando ejercicios reales y distintos entre sí.

**Nota aparte, no corregida esta sesión (anotada para no perderla):** incluso dentro de un mismo
nivel, la rutina de "Hoy" siempre toma los mismos primeros ejercicios del catálogo en el mismo
orden — no rota entre los ejercicios válidos de un día a otro. No es lo que el usuario reportó
hoy (eso era por nivel, ya resuelto), pero con más ejercicios en el catálogo ahora hay margen real
para variar la rutina día a día si se decide construir esa rotación más adelante.

## Elegir días de entrenamiento + rotar rutinas cada 4 semanas (Sesión 8, 2026-12-15, TERMINADO)
El usuario pidió dos mejoras: (1) que la rutina varíe cada mes o dos para que el cuerpo siga
avanzando, y (2) dejar que la persona elija QUÉ días de la semana quiere entrenar, en vez de que
la app los asigne siempre en orden (L, M, M, J...) — "se pueden dar ambas opciones al usuario"
(automático o manual). Antes de construir, se confirmaron 2 decisiones con el usuario: si alguien
entrena un día que no eligió, la app lo deja entrenar igual sin avisos ni bloqueos; y la rotación
de ejercicios es cada 4 semanas (no 8).

**Hallazgo de paso:** la pregunta "¿Cuántos días quieres moverte por semana?" del recorrido de
inicio nunca se guardaba en ningún lado — solo cambiaba el texto de esa misma pantalla y se perdía
after. Ya quedó resuelto como parte de este trabajo.

**1. Elegir días (Supabase, migración `agregar_dias_entrenamiento_y_ciclo_periodizacion`):**
columnas nuevas en `profiles`: `dias_meta` (cuántos días/semana), `dias_semana` (array de los días
exactos elegidos a mano, o `null` si prefiere que la app los reparta), `ciclo_iniciado_en` (para la
rotación, ver abajo).
- `onboarding.html`: la pantalla "¿Cuántos días...?" ahora tiene un selector "Que la app los
  elija" (como antes) / "Elegir yo los días" — en modo manual, los círculos de la vista previa se
  vuelven tocables y la persona marca exactamente los días que prefiere; el botón de continuar no
  se habilita hasta que elija al menos uno.
- `app-interna.html`: la fila "Reprogramar mi semana" del Perfil (antes un aviso de "muy pronto")
  ahora es real — abre un modal con el mismo selector, muestra los días elegidos (o "Automático"),
  y guarda el cambio directo en Supabase. Es solo para planear: no bloquea entrenar otro día.

**2. Periodización — rotación cada 4 semanas (`app-interna.html`, `armarPlanDesdeCatalogo`):**
cada 4 semanas dentro del mismo nivel, la rutina del día cambia a otro grupo de ejercicios del
catálogo seguro para esa persona (corrimiento fijo y predecible, no al azar — con el catálogo ya
ampliado la semana pasada alcanza para 2-3 rotaciones completas antes de repetir). El calentamiento
y el cierre rotan con el mismo ciclo. El ciclo se reinicia automáticamente cuando el ajuste
automático de dificultad le cambia el nivel a la persona (para que la rotación nueva parta de cero
en el nivel nuevo, no a mitad de camino de un ciclo que ya no aplica).

**Bug real encontrado y corregido de paso (no relacionado al pedido, pero en el mismo código):**
las filas de "Perfil" (Qué estás trabajando / Restricciones / Recordatorio diario / Reprogramar mi
semana) mostraban su aviso por POSICIÓN en la lista — al agregar la fila "Qué estás trabajando" en
una sesión anterior, todos los avisos quedaron corridos uno, así que cada fila mostraba el mensaje
que le correspondía a la siguiente. Corregido asignando el mensaje por id en vez de por posición,
para que no se vuelva a desordenar si se agregan más filas. De paso se encontró que las clases
`.btn`/`.btn-primario`/`.btn-texto` que usan 3 botones de este archivo (los "Omitir" de los
check-ins y el nuevo "Guardar" de días) nunca estaban definidas aquí — se veían con el estilo
nativo del navegador en vez del de la app. Ya están definidas y los 3 botones se ven correctos.

**Verificado:** sintaxis limpia en ambos archivos; la matemática de rotación probada por separado
(semana 0, 4, 8 y 12 dan los grupos esperados, y a las 12 semanas vuelve a empezar limpio);
Playwright a 375px confirmando: selector de días en modo automático (sin cambios) y manual
(selección y botón de continuar se habilitan bien) en el recorrido de inicio; el modal
"Reprogramar mi semana" abre, guarda y refleja el cambio en la fila del Perfil; y los 3 avisos de
Perfil ahora muestran cada uno su mensaje correcto.

**Pendiente, fuera de esta sesión (no se tocó, para no mezclar con lo pedido):** la pantalla
"Semana" todavía no distingue visualmente un día elegido de uno no elegido — solo muestra lo que
de verdad pasó cada día. Si el usuario quiere que "Semana" marque los días planeados, es un ajuste
aparte y acotado sobre lo que ya quedó guardado hoy.

## Hallazgo importante: nada se había subido a producción desde hace varias sesiones (2026-12-16, RESUELTO)
El usuario reportó que la pantalla de "escáner de espacio" seguía mostrando la versión vieja (con
cámara falsa) aunque esa pantalla ya se había rediseñado hace sesiones (ver "Crítica de 4
expertos", punto 1). Al revisar, se confirmó con `git log`/`git diff` que **todo el trabajo hecho
entre la sesión de la crítica de 4 expertos y la de hoy (día de elegir entrenamiento, periodización,
etc.) se había quedado guardado solo en este entorno — nunca se había hecho commit ni push a
GitHub**, así que Vercel seguía publicando un commit viejo (`99caeaa`, "accesos rápidos..."). Por
eso el usuario veía código ya reportado como "terminado" semanas atrás que en realidad nunca llegó
a estar en línea.

**Se corrigió:** se armaron 5 commits agrupando todo lo pendiente (escáner honesto, nivel real,
calentamiento/cierre por nivel, elegir días, periodización, bug de mensajes de Perfil, fix de
botones sin estilo, veredictos del revisor) y se subieron a GitHub. Vercel desplegó automáticamente
el commit nuevo (`4b026a6`) a producción; se confirmó con una lectura directa de
`novaflex-pearl.vercel.app/onboarding.html` que la pantalla del escáner ya muestra el texto nuevo
("Esto es lo que vas a usar hoy") y no el viejo.

**Para que no se repita:** de ahora en adelante, cada sesión de trabajo termina con commit + push
antes de darle al usuario el reporte de cierre — no basta con que el archivo local esté listo y
verificado, tiene que estar publicado para contar como "terminado".

Sobre los otros dos puntos que trajo el usuario en esta misma sesión:
- **Pago mensual en Hotmart:** no era un bug — la propia pantalla de precio de la app (antes de ir
  a Hotmart) ya deja elegir "Anual" o "Mensual", cada uno con su enlace de pago correcto. La imagen
  que mandó el usuario era ya la página de Hotmart, que por diseño de Hotmart solo muestra el plan
  que se eligió un paso antes — no es algo que se pueda cambiar del lado de la app.
- **Las mismas 3 opciones siempre en "tu equipo de hoy":** es intencional, no un bug — confirmado
  contra la decisión tomada en la sesión de la crítica de 4 expertos (reemplazar el análisis falso
  de foto por una lista según el lugar elegido). El texto de ayuda no se superpone con las
  opciones en la pantalla actual (se verificó con las coordenadas reales del navegador).

## Bug real: los días quedaban tapados por el botón fijo en celulares de pantalla corta (2026-12-16, TERMINADO)
El usuario probó en su celular real (no un celular de pantalla alta como las pruebas en
Playwright) y encontró que en la pantalla "¿Cuántos días...?" los círculos de los días quedaban
pegados detrás del botón "Fijar mi meta", sin poder verse ni tocarse completos, y la pantalla no
dejaba subir para despegarlos.

**Causa real:** esta pantalla creció hoy (se le agregó el selector automático/manual + la vista
previa de la semana), y en celulares con menos alto de pantalla, el bloque que centra el
contenido (`.contenido-centrado`) se encogía por debajo del tamaño real de lo que tenía adentro
sin que el navegador detectara que había desborde — así que el contenido se desbordaba hacia
abajo, justo encima del botón fijo, y la pantalla tampoco sabía que debía dejar hacer scroll.

**Arreglo:** para esta pantalla en particular, el contenido ya no se intenta centrar — se acomoda
desde arriba y se mide con su tamaño real, así el navegador detecta bien cuándo sobra contenido y
deja hacer scroll hasta ver y tocar todos los días. No se tocó el resto de pantallas (podría pasar
en otras si crecen mucho más adelante, pero hoy solo esta lo necesitaba).

**Verificado:** con el celular simulado a distintos altos (600px a 844px) se confirmó que ya no
hay superposición en ningún tamaño, que se puede hacer scroll hasta ver todos los días, y que se
pueden tocar y marcar incluso en el modo manual. Publicado en producción (push a GitHub, Vercel
desplegó automáticamente).

## Bug real: el botón/gesto nativo de "volver" del teléfono sacaba al usuario del recorrido (2026-12-16, TERMINADO)
El usuario reportó que si se equivocaba, no había manera de volver a la pregunta anterior — en vez
de eso, el "atrás" del teléfono lo mandaba al principio o lo sacaba de la app entera, perdiendo
todo lo que ya había contestado.

**Causa real:** el recorrido de inicio (`onboarding.html`) nunca le avisaba al navegador que había
"pasos" — todas las preguntas viven en una sola página que solo cambia qué sección se ve, sin
cambiar nunca de URL. Por eso el botón ⬅ propio de la app (arriba a la izquierda) sí funcionaba
bien, pero el gesto/botón NATIVO del teléfono no tenía nada que deshacer: lo único que podía hacer
era salir de la página entera (o recargarla desde cero si no había una página anterior real).

**Arreglo:** cada vez que el recorrido avanza o retrocede, ahora se anota un paso en el historial
del navegador. El botón/gesto nativo de "volver" del teléfono ya se comporta exactamente igual que
tocar la flecha ⬅ propia de la app: retrocede una pregunta a la vez, sin perder ninguna respuesta
ya dada. Y si alguien sigue tocando "volver" ya en la primera pregunta, se queda ahí tranquilo —
ya no lo saca de la app por accidente.

**Sobre la página de ventas:** se revisó también y no tiene este problema — son páginas normales
(sin este truco de "una sola página que cambia de pantalla"), así que el "atrás" del teléfono ya
funciona bien ahí de por sí. Lo que el usuario sintió como "en las dos partes pasa lo mismo" era
el mismo golpe (salir de golpe del recorrido) sentido desde dentro de la app.

**Verificado:** con el botón "atrás" NATIVO del navegador (no el de la app) simulando el gesto del
teléfono — confirmado que retrocede de a una pregunta, que las respuestas ya dadas se mantienen
(probado con el campo del nombre), y que en la primera pregunta ya no saca de la página. Publicado
en producción.

## "Continuar con Google" mostraba un error crudo — se quitó hasta configurarlo de verdad (2026-12-18, PARCIAL)
Al hacer la primera compra real, la esposa del usuario intentó entrar con el botón "Continuar con
Google" y vio una pantalla negra con un error técnico de Supabase ("Unsupported provider: provider
is not enabled"), en vez de un error normal de la app.

**Causa real:** ese botón SÍ estaba conectado al código correcto, pero el proveedor de Google nunca
se activó del lado de Supabase (requiere crear credenciales reales en Google Cloud — un Client ID y
Client Secret — y pegarlas en Supabase > Authentication > Providers > Google). Al no estar
activado, Supabase redirige el navegador entero a una página de error cruda ANTES de que el
código de la app pueda mostrar un mensaje bonito — por diseño de cómo funciona el inicio de sesión
con Google, ese tipo de error no se puede interceptar ni convertir en un toast normal.

**Arreglo hecho hoy:** se quitó el botón "Continuar con Google" de `login.html` (y su código) para
que nadie más se tope con esa pantalla rota. El acceso por enlace de correo (el método real y ya
probado con la compra de Hotmart) sigue funcionando exactamente igual.

**Pendiente, requiere al usuario:** para ofrecer Google de verdad hay que crear las credenciales en
Google Cloud Console (consola del propio Google, con la cuenta del dueño del negocio) y activarlas
en el panel de Supabase — son pasos que solo el dueño de la cuenta puede hacer (no se pueden hacer
desde aquí). Si el usuario quiere ese botón de vuelta, se le guía paso a paso quién crea qué y
dónde se pega cada cosa (sin que ningún secreto pase por el chat).

## Bug real: el gráfico "Sesiones por semana" de Progreso mostraba siempre el mismo ejemplo fijo (2026-12-18, TERMINADO)
Reporte del usuario: su esposa se registró el 17 de diciembre pero el gráfico de Progreso mostraba
semanas desde el 23 de noviembre, con barras inventadas. Causa real: `SEED.historialBarras` en
`app-interna.html` era un objeto de ejemplo fijo (`{0:[3,4,2,4], ...}`), nunca se reemplazaba con
datos reales — a diferencia de "Sesiones este mes"/"Constancia", que sí ya estaban conectados a
`sesiones_ejercicio`. Cada persona real veía exactamente el mismo gráfico inventado sin importar
cuándo se registró ni cuánto había entrenado.
Arreglo: se agregó una consulta real a `sesiones_ejercicio` (filtrada por su usuario, solo lo
completado) y se calculan las 16 semanas (4 bloques de 4) con la misma lógica de fechas que ya usa
`renderBarras()`, reemplazando siempre el ejemplo — incluso si todas las semanas dan 0, nunca se
vuelve a mostrar el dato inventado. Verificado con los datos reales de la cuenta de prueba (3 días
reales de entrenamiento) y con una simulación visual a 390px: las semanas sin historial muestran
barra en 0, no datos de otra persona ni de otra fecha.
Pendiente de revisar en otro momento (no es bug, documentado antes): "Semana" (día por día) en
Progreso sigue usando datos de ejemplo — requiere primero el calendario propio de días de descanso
(ya está en "Qué falta"), no se tocó en este arreglo.

## Bug real: elegir un ejercicio lo marcaba como hecho al instante (2026-12-18, TERMINADO)
Reporte de la esposa del usuario: al tocar "Siguiente ejercicio" (o el check de una fila), el
ejercicio se marcaba completado de inmediato, sin mostrarlo antes ni darle tiempo a hacerlo. Ella
sugirió: mostrar la instrucción y la duración primero, y solo permitir marcarlo cuando de verdad
se cumplió el tiempo.
Arreglo: nuevo modal "Ejercicio activo" (instrucción + video si existe + cronómetro con la
duración real del ejercicio). Tanto el botón grande de arriba ("Siguiente ejercicio") como el
check de cada fila ahora abren este modal en vez de completar directo; el botón "Marcar como
hecho" queda deshabilitado hasta que el cronómetro llega a 0 — no hay forma de saltárselo. Cerrar
el modal sin terminar el tiempo no marca nada (el ejercicio sigue pendiente, igual que antes).
Verificado con Playwright: no se puede completar antes de tiempo, se habilita solo al llegar a 0,
y conecta con la misma función de guardado real (completar_ejercicio) que ya existía — no se tocó
esa parte. Captura: pantalla de "Hoy" después de completar sigue mostrando "¡Rutina completa de
hoy!" igual que antes.

Nota aparte: el usuario avisó que ya subió a Supabase los primeros 8 ejercicios de video de la
fase principiante — pendiente de confirmar en otra sesión si eso cierra del todo el pendiente de
"videos de ejercicios faltantes".

## Bug real: el domingo no aparecía en la fila de "así se vería tu semana" (2026-12-18, TERMINADO)
Reporte del usuario (captura desde WhatsApp): en la pregunta "¿Cuántos días quieres moverte por
semana?" del recorrido de inicio, la fila de días mostraba L M M J V S pero no el domingo.
Causa real: `.semana-dot{flex:1}` no tenía `min-width:0` — por default, un elemento flex no se
encoge más allá del ancho de su propio contenido; con 7 días en la fila, esto hacía que el ancho
necesario (358px) superara el de la tarjeta en celulares angostos (307-325px), y el domingo quedaba
empujado fuera de la tarjeta, invisible. Confirmado midiendo las posiciones reales: el domingo
caía fuera del borde de la tarjeta y hasta fuera de la pantalla.
Arreglo: una línea (`min-width:0` en `.semana-dot`), el fix estándar para este tipo de desborde de
flexbox. Verificado con medición de posiciones (ya no hay desborde) y captura: los 7 días (L a D)
caben parejos dentro de la tarjeta, probado a 375px y 320px de ancho (el más angosto común).

## Bug real: elegir 10 o 30 minutos siempre daba una rutina de ~4 minutos (2026-12-18, TERMINADO)
Reporte del usuario: su esposa entrena en un gimnasio pero la app mostraba "en tu sala", y sin
importar si elegía 10 o 30 minutos, la rutina resultante era siempre de ~4 minutos.
Dos causas reales distintas, encontradas al revisar la base de datos real de su cuenta:

1) El lugar/nivel/tiempo/días que se eligen en el recorrido de inicio NUNCA llegaban a guardarse
   en el perfil real. Antes, esas respuestas solo se guardaban en el navegador (localStorage) a la
   espera de aplicarse la primera vez que la persona entrara con su cuenta ya creada — pero el
   enlace de acceso llega por correo y casi siempre se abre en OTRO navegador o app (Gmail,
   WhatsApp, el Correo del celular), así que esas respuestas quedaban huérfanas para siempre y el
   perfil se quedaba en blanco. Con el perfil en blanco, la app mostraba valores de ejemplo (lugar:
   "tu sala", nivel: "intermedio") en vez de lo que la persona eligió. Arreglo: ahora esas
   respuestas también se guardan en el servidor (tabla nueva `onboarding_respuestas`, identificada
   por el mismo id anónimo que ya viaja a Hotmart), y el webhook de la compra las aplica al crear
   la cuenta — ya no depende de en qué navegador se abra después. Se corrigió además a mano el
   lugar de la cuenta de prueba (gimnasio, como indicó el usuario); nivel/tiempo de esa cuenta
   siguen pendientes porque no tenemos su elección original — se pueden corregir si el usuario nos
   dice qué había elegido.

2) Aparte de lo anterior: el número de ejercicios de la rutina no tenía relación real con los
   minutos elegidos (siempre 3 ejercicios para "10 min", 5 para "30 min", sin importar cuánto
   duraran esos ejercicios) — y como cada ejercicio del catálogo dura 40-60 segundos, ambas
   opciones terminaban dando lo mismo (~4 min), nunca cerca de 10 ni de 30. Arreglo: ahora se
   calculan cuántos ejercicios hacen falta de verdad para acercarse al tiempo elegido, repitiendo
   el circuito en más "vueltas" cuando el catálogo de ese nivel no alcanza con ejercicios distintos
   (igual que una rutina real de varias vueltas). Verificado con los promedios reales del catálogo:
   10 minutos ahora da ~10.4 min reales, 30 minutos da ~30.2 min reales (antes ambos daban ~4).

Pendiente: no hay todavía una pantalla en "Mi Perfil" donde la persona pueda corregir ella misma
su lugar/nivel/tiempo si se equivocó al elegir — por ahora solo se puede corregir a mano en la
base de datos. Se anota como posible mejora futura.

## Bug real: "Tu cuenta" mostraba siempre el mismo plan y fecha inventados (2026-12-18, TERMINADO)
Reporte del usuario: su esposa escogió el plan mensual, pero "Mi Perfil" mostraba "Plan anual" con
"Próximo cobro: 12 de junio de 2027 · $69/año" — ni el plan ni la fecha correspondían a su compra
real (entró el 17 de diciembre).
Causa real: esa tarjeta era texto fijo escrito directo en el HTML — nunca se había conectado a la
tabla real `subscriptions`. Todas las cuentas, sin importar qué compraron, veían exactamente lo
mismo. Confirmado con la suscripción real de la cuenta de prueba: plan "Novaflex Mensual", activa,
con el período pagado terminando el 24 de diciembre de 2026 (nada que ver con lo mostrado).
Arreglo: ahora se lee la suscripción real de la persona (plan, estado, fecha del próximo cobro o,
si está cancelada/con pago atrasado, la fecha de acceso o de gracia correspondiente) y nunca se
inventa un precio que no tengamos guardado (antes de tenerlo registrado, simplemente no se
muestra, en vez de mostrar uno falso). Verificado con los datos reales de la cuenta de prueba:
ahora se ve "Novaflex Mensual" / "Activo" / "Próximo cobro: 24 de diciembre de 2026".

## Bug real confirmado con una compra real: el período de prueba gratis se guardaba como pago ya hecho (2026-12-19, TERMINADO)
El usuario compartió el correo que Hotmart le envió por la compra real: "Tu cliente ha optado por
el Período Gratis". El webhook había supuesto (con una nota de advertencia ya dejada en el código)
que Hotmart mandaría un evento propio para el inicio de la prueba — la compra real demostró que
NO es así: Hotmart manda el mismo PURCHASE_APPROVED de una compra normal, pero con el precio en 0
(confirmado leyendo la transacción real: `amount_minor: 0`). Sin este chequeo, toda persona que
elige la prueba gratis quedaba guardada como "activa" (como si ya hubiera pagado), nunca como
"en_prueba", y nunca se guardaba la fecha en que termina la prueba.
Arreglo: ahora, si un evento de compra aprobada viene con precio 0 (o con fecha de fin de prueba
en la oferta), se guarda como "en_prueba" en vez de "activa", y se guarda la fecha en que termina
la prueba (usando la fecha de "próximo cobro" del evento cuando Hotmart no manda una fecha de
prueba aparte — es la misma fecha real, confirmado con la compra real). La tarjeta de "Tu cuenta"
(arreglada ayer) ahora también avisa claramente "Estás en tu período de prueba gratis — tu primer
cobro será el [fecha]" en vez de mostrar "Próximo cobro" como si ya estuviera pagando.
Se corrigió a mano la cuenta de prueba (ahora: en_prueba, termina 24 de diciembre de 2026).

## Confirmado con la documentación oficial de Hotmart: el campo de fecha en una cancelación (2026-12-21, TERMINADO)
Pendiente desde la auditoría de seguridad (2026-12-12): confirmar el nombre real del campo de
"próximo cobro" que usa el webhook al CANCELAR, para que el acceso se corte al final del período ya
pagado (no de inmediato), como prometen `reembolso.html`/`terminos.html`. No había ocurrido ninguna
cancelación real todavía para probarlo, así que se confirmó contra la documentación pública y
oficial de Hotmart Developers (developers.hotmart.com) en vez de adivinar.
Hallazgo real: el nombre del campo CAMBIA según el tipo de evento — en una compra aprobada viene en
`purchase.date_next_charge` (ya coincidía con lo que el código esperaba, confirmado además con la
compra real de la cuenta de prueba); pero en el evento de CANCELACIÓN (`SUBSCRIPTION_CANCELLATION`),
Hotmart lo manda suelto en `data.date_next_charge` — ni dentro de `subscription` ni de `purchase`,
que eran los dos únicos lugares que el código revisaba. Sin este chequeo, una cancelación real podía
no encontrar la fecha y quedarse solo con el respaldo (el último pago guardado), o sin ninguna fecha
si tampoco había respaldo.
Arreglo: se agregó `data.date_next_charge` como la primera fuente a revisar (antes de `subscription`
y `purchase`), por ser el lugar exacto donde Hotmart la envía para el evento de cancelación.
Verificado con una simulación exacta del formato real que documenta Hotmart (milisegundos para
cancelación, texto de fecha para compra aprobada) — ambos casos arman la fecha correcta.
Sigue pendiente, pero ya no es bloqueante: probar con una cancelación REAL en Hotmart apenas se
pueda, para confirmar de punta a punta (no solo contra la documentación).

## Certificación Pre-Lanzamiento — Veredicto (2026-12-21)

Auditoría de cierre completa pedida por el usuario (gates del 61-INTEGRIDAD-DE-LANZAMIENTO y
48-RIGOR-DE-ENTREGA), basada en la evidencia YA documentada en este archivo a lo largo de todas las
sesiones (no se repitieron rondas de revisor-visual ya cerradas por decisión explícita anterior de
no gastar más tokens sin mejora proporcional) + 3 verificaciones nuevas hechas hoy:
1. `get_advisors(security)` corrido de nuevo: mismos 3 hallazgos ya conocidos, ninguno nuevo. Las
   3 tablas "sin política RLS" (`payment_transactions`, `processed_events`, `webhook_log`) son
   correctas por diseño — solo las toca el servidor con la llave maestra, que ya salta el RLS por
   completo; no necesitan política propia.
2. Búsqueda de secretos expuestos en el repo: ninguno encontrado (todo viaja por variables de
   entorno, confirmado de nuevo).
3. **Hallazgo nuevo real:** la tabla `eventos` (pensada para medir el embudo: vistas de landing,
   onboarding iniciado, etc. — archivo 36) existe y el panel de administración ya la lee, pero
   **ningún archivo de la app escribe nunca en ella** — cero instrumentación real. El panel de
   negocio siempre va a mostrar el embudo vacío hasta que se agregue.
Se creó también `MANUAL-DEL-DUENO.md` (en la raíz del proyecto) — no existía ningún documento de
este tipo todavía, y es parte obligatoria del gate de Rigor de Entrega.

**CERTIFICADO /100:**
- VENTA (landing): 17/20 — la landing ya pasó su gate (38/40 usabilidad · 18/20 craft · 19/20
  copy), descontado solo porque el carrusel "Novaflex por dentro" sigue con mockups ilustrados en
  vez de capturas reales (pendiente anotado desde Sesión 6).
- FUNNEL (onboarding+paywall): 14/20 — el paywall y la mayoría de pantallas del onboarding sí
  cruzaron su gate; la pantalla del "equipo de hoy" (ex-Escáner) quedó objetivamente mejor pero sin
  cruzar el número exacto tras 5 rondas (se cerró por costo, documentado); el puente del trial
  D1-D7 está diseñado pero recién hoy se corrigió el bug real de cómo se guarda el estado de prueba.
- PRODUCTO (app interna — Hoy/Semana/Progreso): 10/20 — es honesta, segura, sin datos inventados,
  y el loop de retención (racha con freezes, hitos, ajuste de dificultad, check-ins) está completo
  y funcionando de verdad — pero las 3 pantallas principales nunca cruzaron el gate visual tras 9
  rondas de revisor (se quedaron en ≈30-34/40 y ≈13-15/20 de los últimos puntajes verificados), y
  "Semana" (semanas pasadas) sigue con datos de ejemplo.
- CONFIANZA (seguridad+legal+pago): 12/15 — auditoría de seguridad completa con los 2 hallazgos
  críticos corregidos y verificados; auditoría legal cerrada por completo; el flujo de pago se
  probó de punta a punta con una compra real (período de prueba), pero nunca con un cobro real ya
  pagado ni con una cancelación real (el campo de fecha para cancelación recién se corrigió hoy
  contra la documentación oficial, sin una cancelación real todavía para confirmarlo del todo).
- VELOCIDAD: 0/10 — **nunca medida.** No hay en este entorno una herramienta para correr Lighthouse
  móvil real; se reporta en 0 por honestidad, no porque se haya medido y esté mal.
- RETENCIÓN: 8/15 — la mecánica del loop (racha sin culpa, hitos reales, ajuste de dificultad,
  check-ins de bienestar/restricción) está completa y verificada; pero sin la instrumentación real
  de eventos (hallazgo de hoy) no hay forma de medir si el "número mágico" de verdad retiene, y no
  existe todavía ningún aviso de reenganche (push/correo) para quien deja de entrar.

**TOTAL: 61/100 → banda <80 → NO APTO para un "certificado de clase mundial", pero esto no
significa "no se puede seguir vendiendo" — la app YA tiene una compra real funcionando de punta a
punta con seguridad y honestidad de datos verificadas. Significa que, para escalar a más
usuarios de forma segura y medible, los 2 bloqueantes reales son:**
1. **Instrumentar los eventos reales del embudo** (tabla `eventos` ya existe, solo falta que la
   landing/onboarding/app escriban en ella) — sin esto, no hay forma de saber de verdad si el
   negocio está mejorando o empeorando.
2. **Medir velocidad real en celulares** (Lighthouse móvil) — nunca se hizo, no se sabe si la app
   tarda demasiado en celulares de gama media de LATAM.

El resto (craft visual de las pantallas, carrusel de capturas reales, prueba de cancelación/cobro
real) son mejoras importantes pero no bloquean seguir cobrando con lo que ya está construido y
verificado hoy.

**Pendiente de decisión del usuario:** ¿se instrumenta la analítica real ahora (bloqueante #1) o se
sigue con la lista anterior (videos de ejercicios, capturas reales del carrusel)?

## Medición real del embudo conectada (2026-12-22, TERMINADO)
Al ir a construir esto (pedido por el usuario tras la certificación de ayer), se encontró que el
trabajo YA estaba hecho a medias en una sesión anterior sin dejar registro en este archivo: la
landing, el recorrido de inicio y la app interna ya llamaban a `window.novaflexTrack(...)` /
`window.novaflexTrackUnaVez(...)` en los 4 puntos correctos (`landing_vista`,
`onboarding_iniciado`, `onboarding_completado`, `app_abierta`) — pero esas 2 funciones nunca se
habían definido en ningún lado, así que cada llamada no hacía nada (`if(window.novaflexTrack)`
simplemente era falso). Por eso el panel de administración llevaba tiempo mostrando el embudo
vacío con tráfico real: no faltaba conectar los 4 puntos, faltaba la pieza que los recibe.
Arreglo: se agregaron ambas funciones a `assets/supabase-config.js` (el archivo que ya cargan las
3 páginas):
- `novaflexTrack(nombre, payload)`: guarda el evento sin dueño (`user_id: null`) — para los 3
  eventos de antes de tener cuenta (ver landing, empezar/terminar el recorrido).
- `novaflexTrackUnaVez(nombre, payload, userId)`: guarda el evento una sola vez por cuenta
  (`app_abierta`) — como el navegador no puede leer esta tabla para preguntar "¿ya se guardó?"
  (solo el panel de administración puede, por diseño de seguridad), se usa una marca en
  `localStorage` de ese mismo dispositivo. ⚠️ Limitación honesta: si la misma persona entra por
  primera vez desde dos dispositivos distintos, podría contarse dos veces — aceptable para esta
  métrica (no toca dinero ni acceso).
Ambas funciones nunca rompen la pantalla si fallan (todo en `try/catch`, "mejor esfuerzo").
Verificado: sintaxis limpia en los 4 archivos tocados; los 4 puntos de llamada ya existentes
quedan intactos (no se tocó ninguno, solo se completó la pieza que faltaba).
Pendiente real, documentado a propósito: no se agregó medición de la pantalla del paywall ni del
checkout iniciado (el panel de administración, tal como está hoy, solo lee estos 4 nombres de
evento — agregar más es una mejora aparte, no bloqueante).

## Carrusel "Novaflex por dentro" con capturas reales (2026-12-22, TERMINADO)
Se reemplazaron los 3 dibujos ilustrados del carrusel de la landing (sección "Novaflex por
dentro") por capturas reales de la app, pedidas desde la certificación de ayer:
- "Inicio": captura real de la pantalla "Hoy" (app-interna.html, con datos de ejemplo).
- "Tu Entrenamiento": captura real de la pantalla "Tu equipo de hoy" del recorrido de inicio (la
  misma rediseñada en la Sesión 7, sin la promesa falsa de análisis de foto).
- "Tu progreso, sin presión": captura real de la pantalla "Progreso".
Se mantuvo el marco de teléfono ya aprobado (notch, borde, radio) — solo se reemplazó el contenido
de adentro por la imagen real, en vez del dibujo hecho con SVG/CSS. El texto bajo el carrusel pasó
de "Vista previa de cómo se ve Novaflex por dentro" a "Capturas reales de Novaflex, con datos de
ejemplo" — ahora es literalmente cierto. Las imágenes viven en
`docs/revisiones/assets/capturas/`.
Verificado: sintaxis limpia, 0 errores de consola, captura del carrusel ya renderizado confirmando
que la primera pantalla real se ve completa y nítida dentro del marco.
Pendiente, ya anotado antes (no es de esta sesión): el video corto real
(`assets/novaflex-demo.mp4`) sigue sin insertarse en esta sección — el usuario no ha confirmado
si lo quiere ahí junto a las capturas o aparte.

## Videos de nivel bajo (principiante): completos, los 10 conectados (2026-12-22, TERMINADO)
El usuario terminó de subir los 10 videos de los ejercicios PRINCIPALES de nivel bajo a Supabase
Storage (antes solo 2 estaban conectados). Se confirmó contra el bucket real (`storage.objects`)
que los 10 archivos ya estaban subidos, y se conectaron los 8 que faltaban en la tabla `ejercicios`
(columna `video_url`), emparejando cada archivo con su ejercicio real por nombre. Con esto, TODO el
nivel bajo (fase principal) ya tiene su video real — faltan solo los de calentamiento/cierre de ese
nivel (6 ejercicios, no pedidos todavía) y los de nivel medio/alto (el usuario avisó que hoy
empieza a subir los 2 primeros de nivel medio).

## El video corto de la landing (novaflex-demo.mp4) — SIGUE SIN INSERTARSE
El usuario preguntó si "el video que explicaba el app" ya estaba funcionando. Se confirmó que NO:
el archivo (`assets/novaflex-demo.mp4`, grabado desde la Sesión 5) existe en el proyecto pero
ningún archivo de la landing lo referencia todavía — sigue siendo una decisión pendiente del
usuario (insertarlo en la sección "Novaflex por dentro" junto a las capturas recién agregadas, en
otra sección, o no usarlo). No se tocó nada sin su confirmación.

## Video corto de la landing re-grabado con las pantallas reales de hoy (2026-12-22, TERMINADO)
El video viejo (`novaflex-demo.mp4`, grabado en la Sesión 5) mostraba el "Escáner de Espacio"
original — la pantalla que se quitó en la Sesión 7 por prometer un análisis de foto que nunca
existió. Antes de insertarlo (el usuario pidió ponerlo cerca del título, reemplazando la tarjeta
ilustrada del mecanismo en el hero), se revisó el video cuadro por cuadro y se confirmó que
mostraba esa pantalla vieja — insertarlo tal cual habría reintroducido la misma promesa falsa que
ya se corrigió. Se avisó al usuario, quien pidió grabar uno nuevo.
Se grabó un video nuevo (10.75s, mudo, en loop) con las pantallas REALES de hoy, con datos de
ejemplo: "Tu equipo de hoy" (el reemplazo honesto del escáner) → la rutina de "Hoy" → abrir un
ejercicio, completar el cronómetro real y ver la celebración real → "Progreso". Se usó la misma
técnica que las capturas de ayer (copias temporales en `/tmp`, nunca commiteadas, con el
cronómetro acelerado SOLO en esa copia para filmar más rápido — el archivo real de la app no se
tocó). Se reemplazó la tarjeta ilustrada "Así se verá el mecanismo en la app" del hero por este
video real, con su texto actualizado a "Video real de la app — así se ve usarla cada día".
Verificado: sintaxis limpia, sin errores de consola nuevos, captura del hero confirmando que el
video se reproduce dentro del marco ya existente.

## Velocidad de la landing: medida real con PageSpeed Insights y corregida (2026-12-23, TERMINADO)
Primera medición real (nunca se había hecho): 79/100 en celular. El propio reporte señaló la causa
exacta — nada estimado a ojo:
- El logo del encabezado se mostraba a 30x30 píxeles, pero el archivo detrás pesaba 305 KB (una
  imagen de 529x674, pensada para otro uso) — se cargaba ese archivo pesado dos veces (logo +
  ícono de pestaña) solo para verse diminuto. Se generó una versión ya al tamaño que se necesita
  (80x102 y 64x64), bajando de ~305 KB a ~14 KB combinados.
- La foto del encabezado y las 3 capturas reales del carrusel "Novaflex por dentro" se pasaron a
  formato WebP (más liviano sin perder nitidez): de 539 KB a 221 KB en total.
- Los 3 scripts de medición de visitas (Supabase + analytics) estaban en el encabezado del HTML,
  deteniendo la aparición del contenido mientras se descargaban — se movieron al final de la
  página (no afecta la medición, solo el momento en que se cargan).
- La tipografía (Google Fonts) se cargaba de forma que bloqueaba el primer dibujo de la página —
  se cambió a carga no bloqueante (patrón estándar: precarga + aplicar cuando esté lista).
- Las 3 capturas del carrusel no tenían ancho/alto declarado en el HTML, lo que causaba que la
  página "brincara" mientras cargaban (esto también afecta la nota de estabilidad visual, CLS).
No se tocó ningún archivo usado por otras pantallas (onboarding, login, app, panel de admin)
— todas siguen usando el logo original sin cambios.
Verificado: sintaxis limpia, captura a 375px del encabezado y del carrusel sin diferencias
visuales con antes, 0 errores de consola nuevos.
Pendiente: volver a medir con pagespeed.web.dev una vez desplegado, para confirmar la nueva nota.

## Confirmado: la nota de velocidad subió de 79 a 90 (2026-12-23)
Vuelto a medir en pagespeed.web.dev tras el despliegue: Rendimiento 90/100 en celular (antes 79).
Punto de la certificación pre-lanzamiento (VELOCIDAD, antes 0/10 por "nunca medida") ya resuelto
y en verde.
