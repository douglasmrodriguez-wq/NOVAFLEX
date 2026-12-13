// Emails transaccionales de Novaflex, enviados con Resend.
// Copy exacto tomado de docs/copy/emails.md (derivado de FICHA-AVATAR.md) y de la
// convención de 18-VENTA-HOTMART.md ("EMAILS CON RESEND"). Lo llama solo el webhook de
// Hotmart (api/webhooks/hotmart.js) — nunca el navegador del cliente.
//
// ⚠️ Mientras Novaflex no tenga un dominio propio verificado en Resend, estos envíos
// fallarán para cualquier correo que no sea el del dueño de la cuenta de Resend (el modo
// de prueba de Resend solo entrega a esa dirección). Es una limitación real documentada en
// docs/sistema/46-EMAIL-DELIVERABILITY.md — no un bug de este archivo.

import { Resend } from 'resend';

const RESEND_API_KEY = process.env.RESEND_API_KEY;
// Debe salir del dominio propio verificado, nunca de un genérico (@gmail, @resend.dev en
// producción real) — ver 46-EMAIL-DELIVERABILITY.md. Formato: "Novaflex <hola@tudominio.com>".
const FROM = process.env.RESEND_FROM_EMAIL;

const AZUL = '#0A5CE8';
const AZUL_OSCURO = '#004AC3';

// El nombre viene del comprador (Hotmart), nunca de este mismo sistema — se limpia antes
// de ponerlo en el HTML del correo, igual que ya se hace en admin.html (RECOMENDADO,
// auditoría 2026-12-12).
function escapar(texto) {
  return String(texto).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function resendClient() {
  if (!RESEND_API_KEY) throw new Error('FALTA RESEND_API_KEY — no se puede enviar correo.');
  if (!FROM) throw new Error('FALTA RESEND_FROM_EMAIL — no se puede enviar correo.');
  return new Resend(RESEND_API_KEY);
}

function envoltorio(contenidoHtml) {
  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:480px;margin:0 auto;padding:32px 20px;color:#1a2233;">
      <div style="font-weight:800;font-size:20px;color:${AZUL};margin-bottom:24px;">Novaflex</div>
      ${contenidoHtml}
      <p style="margin-top:32px;font-size:13px;color:#6b7280;">¿Dudas? Responde este mismo correo, con gusto te ayudamos.</p>
    </div>
  `;
}

function botonCTA(texto, url) {
  return `<p style="margin:24px 0;"><a href="${url}" style="background:linear-gradient(180deg,${AZUL},${AZUL_OSCURO});color:#fff;padding:14px 28px;border-radius:12px;text-decoration:none;font-weight:600;display:inline-block;">${texto} →</a></p>`;
}

/**
 * Pago confirmado + acceso listo — un solo correo (fusiona sendWelcomeEmail y
 * sendPaymentConfirmedEmail, tal como recomienda docs/copy/emails.md "NOTA TÉCNICA").
 * Se envía en PURCHASE_APPROVED/PURCHASE_COMPLETE, con el magic link ya generado.
 */
export async function sendPaymentConfirmedEmail({ email, nombre, plan, monto, frecuencia, fechaProximoCobro, accessLink }) {
  const resend = resendClient();
  const nombrePila = escapar(nombre || 'hola');
  await resend.emails.send({
    from: FROM,
    to: email,
    subject: 'Recibimos tu pago — tu plan de Novaflex ya está activo',
    html: envoltorio(`
      <h1 style="font-size:20px;">¡Hola ${nombrePila}! 👋</h1>
      <p>Tu pago quedó confirmado. Así queda tu plan:</p>
      <p style="line-height:1.9;">
        ✅ Plan: <b>${plan}</b> (${monto} — ${frecuencia})<br>
        ✅ Próximo cobro: <b>${fechaProximoCobro || 'según tu plan'}</b><br>
        ✅ Tu acceso a Novaflex ya está activo
      </p>
      ${botonCTA('Entrar a Novaflex', accessLink)}
      <p>Recuerda: tienes 7 días de garantía desde hoy. Si en cualquier momento Novaflex no es para ti, te devolvemos tu dinero sin vueltas — solo responde a este correo.</p>
    `),
  });
}

/** Cancelación — tono empático, sin magic link (no es un correo de acceso). */
export async function sendCancellationEmail({ email, nombre, accesoHasta }) {
  const resend = resendClient();
  const nombrePila = escapar(nombre || 'hola');
  await resend.emails.send({
    from: FROM,
    to: email,
    subject: 'Tu suscripción a Novaflex fue cancelada',
    html: envoltorio(`
      <h1 style="font-size:20px;">Hola ${nombrePila}</h1>
      <p>Confirmamos que cancelaste tu suscripción a Novaflex. No te preocupes: seguirás teniendo acceso completo${accesoHasta ? ` hasta el <b>${accesoHasta}</b>` : ' hasta el final del periodo que ya pagaste'}, y no se te cobrará de nuevo.</p>
      <p>Si cancelaste por algo que podemos mejorar, respóndenos — nos encantaría escucharte. Y si cambias de parecer, tu cuenta te está esperando.</p>
    `),
  });
}

/** Pago fallido (dunning) — aviso durante el periodo de gracia, con link para actualizar el método. */
export async function sendPaymentFailedEmail({ email, nombre, updatePaymentLink, graciaHasta }) {
  const resend = resendClient();
  const nombrePila = escapar(nombre || 'hola');
  await resend.emails.send({
    from: FROM,
    to: email,
    subject: 'No pudimos procesar tu pago de Novaflex',
    html: envoltorio(`
      <h1 style="font-size:20px;">Hola ${nombrePila}</h1>
      <p>Intentamos cobrar tu plan de Novaflex y no se pudo procesar. Tu acceso sigue activo${graciaHasta ? ` hasta el <b>${graciaHasta}</b>` : ' por unos días más'} mientras lo resuelves — no perderás tu progreso.</p>
      ${updatePaymentLink ? botonCTA('Actualizar mi método de pago', updatePaymentLink) : ''}
      <p>Si esto fue un error de tu banco o tarjeta, suele resolverse solo con intentarlo de nuevo desde ahí.</p>
    `),
  });
}
