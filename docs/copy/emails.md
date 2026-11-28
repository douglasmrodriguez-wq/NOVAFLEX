# Copy marcado — Emails transaccionales Novaflex

> Trazabilidad: cada pieza se deriva de FICHA-AVATAR.md (Marta, 52) — tuteo, "a tu ritmo", "sin lastimarte", cero jerga ("premium"/"checkout"/"suscripción" se evitan o se traducen). Mismo patrón técnico que `docs/sistema/18-VENTA-HOTMART.md` (Resend, `resend.emails.send` en `lib/email.ts`).

> ⚠️ Pieza nueva (no existía en 18): la ficha de 18 define `sendWelcomeEmail` (bienvenida + acceso), `sendCancellationEmail` (cancelación empática) y `sendPaymentFailedEmail` (pago fallido) — ninguno confirma explícitamente "ya recibimos tu pago" con el detalle del cobro. Este archivo agrega ese email como **`sendPaymentConfirmedEmail`**, pedido explícito del usuario ("que se confirme al usuario por correo cuando se haya recibido su pago"). Se dispara en el mismo webhook de Hotmart, en el evento de compra aprobada — junto a (o en reemplazo de, ver nota técnica abajo) `sendWelcomeEmail`.

## PAGO CONFIRMADO (`sendPaymentConfirmedEmail`)

- Cuándo se envía: al recibir el evento `PURCHASE_APPROVED` (o equivalente) del webhook de Hotmart — el mismo momento donde hoy dispara `sendWelcomeEmail`.
- Asunto: `Recibimos tu pago — tu plan de Novaflex ya está activo`
- Cuerpo:

```
¡Hola {{nombre}}! 👋

Tu pago quedó confirmado. Así queda tu plan:

✅ Plan: {{plan}} ({{monto}} — {{frecuencia}})
✅ Próximo cobro: {{fecha_proximo_cobro}}
✅ Tu acceso a Novaflex ya está activo

[Entrar a Novaflex →]  (botón con el magic link — sin contraseña)

Recuerda: tienes 7 días de garantía desde hoy. Si en cualquier momento Novaflex
no es para ti, te devolvemos tu dinero sin vueltas — solo responde a este correo.

¿Dudas sobre tu cobro o tu plan? Responde este correo, con gusto te ayudamos.
```

- Reglas de copy aplicadas: confirma el hecho concreto (pago recibido) ANTES de pedir ninguna acción — elimina la ansiedad "¿de verdad se procesó?" que el propio avatar mostró en el dolor #1 (miedo a perder el progreso/quedar en el aire tras pagar, Fuente 2). Monto y fecha de próximo cobro explícitos (misma lógica de transparencia que la Línea de Tiempo del paywall) — nunca un cobro "sorpresa". Garantía repetida aquí (no solo en el paywall) porque es el momento de mayor ansiedad post-compra.
- Lenguaje vetado evitado: nada de "suscripción premium activada", "checkout exitoso" ni jerga de pasarela de pago.

## NOTA TÉCNICA PARA SESIÓN 6 (servicios externos) — no se construye ahora

Esta es una pieza de **copy**, no de infraestructura: el webhook de Hotmart, la cuenta de Resend y el envío real de correos no existen todavía en este prototipo (pertenecen a la fase de "servicios externos" de la SECUENCIA MAESTRA, después de login y app interna). Cuando se construya esa fase:

1. Decidir si `sendPaymentConfirmedEmail` reemplaza a `sendWelcomeEmail` (fusionando confirmación de pago + acceso en un solo correo, como está redactado arriba) o si se mandan los dos por separado — fusionarlos es lo recomendado para no saturar la bandeja del usuario con 2 correos casi simultáneos.
2. Dispatch vía el mismo `dispatchEmailForEvent(event, email, name)` ya documentado en 18, agregando este tipo de evento.
3. Variables a resolver en el webhook: `{{plan}}`, `{{monto}}`, `{{frecuencia}}` y `{{fecha_proximo_cobro}}` vienen del payload de Hotmart (no se inventan ni se hardcodean).
