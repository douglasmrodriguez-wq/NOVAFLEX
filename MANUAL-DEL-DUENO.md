# Manual del dueño — Novaflex

Guía en simple de cómo está armado tu negocio y qué hacer en las situaciones más comunes. No
necesitas saber programar para usar este manual — es para ti, Douglas.

## 1. Dónde vive cada cosa

| Qué es | Dónde está |
|---|---|
| El código de tu app | GitHub, cuenta `douglasmrodriguez-wq`, repositorio `NOVAFLEX` |
| Tu app publicada (lo que ve la gente) | `https://novaflex-pearl.vercel.app` (se actualiza solo cada vez que se sube un cambio al código) |
| La base de datos (usuarios, ejercicios, suscripciones) | Supabase, proyecto `fpbidpilycaxpkupsdhc` |
| Los cobros y suscripciones | Hotmart |
| Los correos que le llegan a tus clientes | Resend, usando tu dominio `novaflex.insetecltda.com` |
| El panel donde ves tu negocio | `https://novaflex-pearl.vercel.app/admin.html` (entras con tu correo, `douglas.m.rodriguez@gmail.com`) |

## 2. Tus cuentas y claves (nunca compartas los valores reales, solo los nombres)

Las claves reales viven en Vercel → tu proyecto → Settings → Environment Variables. Ahí están
guardadas estas 5:
- `SUPABASE_SERVICE_ROLE_KEY` — la llave maestra de tu base de datos. Si alguna vez se expone
  por accidente (por ejemplo, la pegaste en un chat o un correo), hay que **regenerarla de
  inmediato** en el panel de Supabase (Settings → API) y volver a pegar la nueva en Vercel.
- `HOTMART_HOTTOK` — la firma que confirma que un aviso de pago viene de verdad de Hotmart.
- `HOTMART_PRODUCT_ID` — el número de tu producto en Hotmart (para que el aviso de pago no se
  confunda con el de otro producto).
- `RESEND_API_KEY` — para enviar los correos automáticos.
- `RESEND_FROM_EMAIL` — la dirección desde la que salen esos correos.

**Regla de oro:** ninguna de estas 5 claves debe aparecer nunca en el código, en un chat, ni en
una captura de pantalla. Solo viven en Vercel.

## 3. Cómo revisar que todo esté funcionando (sin tocar nada)

1. Entra a `admin.html` con tu correo de dueño.
2. Mira la tarjeta de ventas/suscripciones — ahí ves cuántas personas están activas, en prueba,
   o con problemas de pago.
3. Si algo no cuadra con lo que esperas, avísame describiendo qué viste — yo reviso el detalle
   técnico.

## 4. Qué hacer si...

- **Alguien dice que no le llegó el correo de bienvenida o de pago:** revisa primero en Resend
  (resend.com, con tu cuenta) si el envío falló. Si falló, el acceso del cliente ya se dio igual
  (el correo nunca bloquea el acceso) — solo faltó el aviso.
- **Alguien pide cancelar:** se cancela desde el portal de Hotmart (`https://consumer.hotmart.com`)
  — ahí mismo lo puede hacer el cliente, o tú por él si te lo pide. El acceso a la app se mantiene
  hasta el final del período que ya pagó, nunca se corta de inmediato.
- **Alguien pide un reembolso:** la garantía son 7 días desde su primer cobro real (no desde que
  empezó la prueba gratis). Se gestiona también desde el portal de Hotmart.
- **Quieres subir un video de un ejercicio nuevo:** avísame el nombre del archivo que subiste a
  Supabase Storage (carpeta `videos-ejercicios`) y yo lo conecto al ejercicio correcto.
- **Quieres cambiar el precio:** nunca se cambia solo en un lugar — avísame y lo coordinamos entre
  Hotmart, la página de ventas y la pantalla de planes, para que no queden desactualizados entre sí.
- **Algo se ve roto en la app:** mándame una captura de pantalla (o cuéntame qué pasó) — ese es el
  método que ya hemos usado varias veces y funciona bien.

## 5. Qué NO puedo hacer yo por ti (requieren que tú entres con tu cuenta)

- Crear o cambiar cuentas de Resend, Hotmart, Supabase o Vercel.
- Pegar una clave nueva en Vercel.
- Configurar el período de reembolso o la ventana de prueba dentro del panel de Hotmart.
- Cualquier cosa que cueste dinero (comprar un dominio, subir de plan en algún servicio).

## 6. Estado de salud del negocio (resumen, se actualiza con cada auditoría)

Ver `ESTADO.md` en la raíz del proyecto — ahí está el historial completo de todo lo construido,
cada bug encontrado y corregido, y la lista de lo que falta. Es la memoria completa del proyecto.
