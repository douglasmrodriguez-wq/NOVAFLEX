// Webhook de Hotmart — el único punto donde el dinero real se convierte en acceso real.
// Implementa el pipeline obligatorio de docs/sistema/18-VENTA-HOTMART.md
// ("SEGURIDAD DEL WEBHOOK DE HOTMART") y el Gate 2 de 61-INTEGRIDAD-DE-LANZAMIENTO.md:
//
//   autenticidad -> frescura -> catálogo permitido -> dedupe técnico -> ledger económico
//   -> transición de estado -> cuenta + email -> marcar procesado
//
// Regla de oro: NUNCA confiar en el payload sin validar. Cualquiera puede hacer
// POST a esta URL fingiendo ser Hotmart — lo único que separa una compra real de un
// ataque es el hottok verificado en tiempo constante.
//
// ⚠️ NOMBRES DE EVENTOS (verificar en TU panel antes de depender de ellos en producción):
// Herramientas → Webhook en app.hotmart.com muestra el catálogo real de tu cuenta. Los
// nombres de abajo son los documentados por Hotmart al momento de escribir esto; si tu
// cuenta usa otros, ajustar el mapa EVENTO_A_ESTADO (no el resto del archivo).
//
// ⚠️ EVENTO DE INICIO DE TRIAL (placeholder — verificar con una compra sandbox real):
// es plausible que Hotmart mande PURCHASE_APPROVED con valor 0 al iniciar la prueba, en vez
// de un evento propio. Si es así, detectarlo por "amount_minor === 0" antes de aplicar el
// mapa de abajo (si no, el trial se cuenta como pago real y la métrica prueba->pago queda
// rota en silencio). Ver el mini-procedimiento de 5 pasos en 18-VENTA-HOTMART.md.
//
// CÓMO SE ENCUENTRA LA CUENTA (18, Modelo 2A + mitigación del email distinto):
//   1) por subscriptions.hotmart_subscriber_code  (match principal para eventos de un
//      suscriptor que YA existe — cancelación, reembolso, pago atrasado, cambio de plan)
//   2) si no, por profiles.anon_id (el "sck" del onboarding — cubre el caso de dos eventos
//      tempranos del MISMO suscriptor antes de que el paso 1 tenga con qué matchear)
//   3) si ninguno matchea y el evento SÍ otorga acceso (trial/compra), se crea la cuenta con
//      auth.admin.generateLink (que crea el usuario si no existe y devuelve el magic link
//      en el mismo llamado — no hay un listUsers-por-email confiable en supabase-js, así
//      que no se inventa uno).
//   4) si ninguno matchea y el evento NO otorga acceso (reembolso/cancelación de alguien que
//      no tenemos registrado), no se crea ninguna cuenta — se registra y se sale.

import { createClient } from '@supabase/supabase-js';
import crypto from 'node:crypto';
import { sendPaymentConfirmedEmail, sendCancellationEmail, sendPaymentFailedEmail } from '../../lib/email.js';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
// Allowlist de catálogo (Gate 2.3): el product_id de TU producto de suscripción en Hotmart.
// Es un dato público del producto, no un secreto — se guarda igual como env var para poder
// cambiarlo sin tocar código si el producto se recrea.
const PRODUCTO_PERMITIDO = process.env.HOTMART_PRODUCT_ID;
const HOTTOK = process.env.HOTMART_HOTTOK;

const REPLAY_WINDOW_MS = 5 * 60 * 1000;

const TRIAL_START_EVENT = 'SUBSCRIPTION_TRIAL_START'; // (verificar contra tu panel)
const EVENTO_A_ESTADO = {
  [TRIAL_START_EVENT]: 'en_prueba',
  PURCHASE_APPROVED: 'activa',
  PURCHASE_COMPLETE: 'activa',
  PURCHASE_DELAYED: 'pago_atrasado',
  SUBSCRIPTION_CANCELLATION: 'cancelada',
  PURCHASE_EXPIRED: 'vencida',
  PURCHASE_REFUNDED: 'reembolsada',
  PURCHASE_CHARGEBACK: 'contracargo',
};
const CAMBIO_DE_PLAN_EVENTO = 'SWITCH_PLAN';
const ESTADOS_TERMINALES_NEGATIVOS = ['reembolsada', 'contracargo'];
const ACCESO_COMPLETO = ['en_prueba', 'activa'];

function admin() {
  if (!SERVICE_ROLE_KEY) throw new Error('FALTA SUPABASE_SERVICE_ROLE_KEY');
  return createClient(SUPABASE_URL, SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
}

/** Comparación en tiempo constante (anti timing-attack) — nunca usar === / !==. */
function tokenCoincide(recibido, esperado) {
  if (!recibido) return false;
  const a = Buffer.from(String(recibido), 'utf8');
  const b = Buffer.from(String(esperado), 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/** ¿Es legal pasar de `desde` a `hacia`? Bloquea reactivaciones por un evento viejo reenviado. */
function transicionValida(desde, hacia) {
  if (!desde) return true;
  if (ESTADOS_TERMINALES_NEGATIVOS.includes(desde) && ACCESO_COMPLETO.includes(hacia)) return false;
  return true;
}

function hashDe(obj) {
  try { return crypto.createHash('sha256').update(JSON.stringify(obj)).digest('hex'); }
  catch (_e) { return null; }
}

async function registrarLog(sb, { event_id, type, result, detalle }) {
  try {
    await sb.from('webhook_log').insert({
      event_id: event_id || null,
      type: type || null,
      result,
      detalle: detalle ? String(detalle).slice(0, 500) : null,
    });
  } catch (_e) {
    // El log nunca debe tumbar el webhook — si falla, seguimos.
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido.' });
  }

  // --- Fail-secure: sin estas cuatro variables, el webhook no puede operar con seguridad.
  //     (IMPORTANTE, auditoría 2026-12-12: SUPABASE_URL ya no tiene un valor de respaldo
  //     escrito en el código — si falta, se avisa con un error claro en vez de seguir en
  //     silencio apuntando a un proyecto de Supabase que podría ya no ser el correcto). ---
  if (!SUPABASE_URL || !SERVICE_ROLE_KEY || !HOTTOK || !PRODUCTO_PERMITIDO) {
    console.error('[webhook hotmart] falta configuración de entorno (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY / HOTMART_HOTTOK / HOTMART_PRODUCT_ID)');
    return res.status(500).json({ error: 'El servidor no está configurado todavía.' });
  }

  const sb = admin();
  const body = req.body && typeof req.body === 'object' ? req.body : {};

  // --- 1) AUTENTICIDAD — hottok en tiempo constante, sobre HTTPS (Vercel ya fuerza TLS). ---
  const hottokRecibido = req.headers['x-hotmart-hottok'] || body.hottok;
  if (!tokenCoincide(hottokRecibido, HOTTOK)) {
    await registrarLog(sb, { type: body.event, result: 'unauthorized', detalle: 'hottok inválido o ausente' });
    return res.status(401).json({ error: 'No autorizado.' });
  }

  const eventType = body.event;
  const purchase = (body.data && body.data.purchase) || {};
  const subscription = (body.data && body.data.subscription) || {};
  const subscriber = (body.data && body.data.subscriber) || {};
  const buyer = purchase.buyer || (body.data && body.data.buyer) || {};
  const product = (body.data && body.data.product) || {};
  // event_id ESTABLE por evento (nunca algo que cambie entre reintentos como Date.now()).
  const eventId = body.id || purchase.transaction || null;

  if (!eventId || !eventType) {
    await registrarLog(sb, { type: eventType, result: 'error', detalle: 'evento sin id o sin tipo' });
    return res.status(400).json({ error: 'Evento incompleto.' });
  }

  // --- 2) FRESCURA — ventana anti-replay (defensa en profundidad; la idempotencia de abajo
  //        ya frena el reproceso, esto frena el replay con datos de fecha manipulada). ---
  const marcaTiempo = Number(purchase.approved_date || body.creation_date || 0) || null;
  if (marcaTiempo) {
    const edadMs = Date.now() - marcaTiempo;
    if (!(edadMs >= 0 && edadMs <= REPLAY_WINDOW_MS)) {
      await registrarLog(sb, { event_id: eventId, type: eventType, result: 'illegal', detalle: 'fuera de la ventana de frescura' });
      return res.status(400).json({ error: 'Evento expirado.' });
    }
  }

  // --- 3) CATÁLOGO PERMITIDO — ¿es TU producto? (Gate 2.3) ---
  const productId = product.id != null ? String(product.id) : '';
  if (productId !== String(PRODUCTO_PERMITIDO)) {
    await registrarLog(sb, { event_id: eventId, type: eventType, result: 'illegal', detalle: 'product_id ajeno: ' + productId });
    return res.status(400).json({ error: 'Producto no reconocido.' });
  }

  // --- 4) IDEMPOTENCIA TÉCNICA — ¿ya procesamos este event_id? (Hotmart reenvía) ---
  const { data: yaProcesado } = await sb.from('processed_events').select('event_id').eq('event_id', eventId).maybeSingle();
  if (yaProcesado) {
    await registrarLog(sb, { event_id: eventId, type: eventType, result: 'duplicate' });
    return res.status(200).json({ ok: true, duplicate: true });
  }

  const email = (buyer.email || '').toLowerCase().trim();
  const nombreComprador = buyer.name || '';
  // "sck" del Modelo 2A (onboarding anónimo -> checkout).
  // (verificar el campo exacto que tu cuenta de Hotmart usa para devolver el tracking "sck")
  const anonId = purchase.sckId || purchase.src || null;
  const subscriberCode = subscriber.code || null;

  try {
    // --- ENCONTRAR LA CUENTA (ver nota al inicio del archivo: orden de matching). ---
    let userId = null;
    let subActual = null; // fila completa de subscriptions, si ya existe
    if (subscriberCode) {
      const { data } = await sb.from('subscriptions').select('*').eq('hotmart_subscriber_code', subscriberCode).maybeSingle();
      if (data) { userId = data.user_id; subActual = data; }
    }
    if (!userId && anonId) {
      const { data: perfil } = await sb.from('profiles').select('id').eq('anon_id', anonId).maybeSingle();
      if (perfil) {
        userId = perfil.id;
        const { data } = await sb.from('subscriptions').select('*').eq('user_id', userId).maybeSingle();
        subActual = data || null;
      }
    }
    // ¿Esta cuenta YA existía antes de este evento? Lo usamos abajo para decidir si se le
    // aplican las respuestas del recorrido de inicio (lugar, nivel, tiempo, etc.) — solo la
    // primera vez que se crea la cuenta, nunca en un evento posterior (una renovación mensual,
    // por ejemplo), para no pisar preferencias reales que la persona ya haya cambiado dentro
    // de la app con las respuestas de aquel primer recorrido.
    const yaExistiaCuenta = !!userId;

    // --- CAMBIO DE PLAN (mensual<->anual): no transiciona el estado, solo actualiza el plan. ---
    if (eventType === CAMBIO_DE_PLAN_EVENTO) {
      if (userId) {
        await sb.from('subscriptions').update({
          plan: (subscription.plan && subscription.plan.name) || null,
          actualizado_en: new Date().toISOString(),
        }).eq('user_id', userId);
      }
      await registrarLog(sb, { event_id: eventId, type: eventType, result: userId ? 'applied' : 'illegal', detalle: userId ? 'cambio de plan' : 'cambio de plan de suscriptor desconocido' });
      await sb.from('processed_events').insert({ event_id: eventId, event_type: eventType, payload_hash: hashDe(body) });
      return res.status(200).json({ ok: true });
    }

    let nuevoEstado = EVENTO_A_ESTADO[eventType];
    // CONFIRMADO con una compra real (2026-12-19): cuando alguien elige el "Período Gratis",
    // Hotmart NO manda el evento propio que supusimos (TRIAL_START_EVENT) — manda el mismo
    // PURCHASE_APPROVED de una compra normal, pero con el precio en 0. Sin este chequeo, toda
    // prueba gratis quedaba guardada como "activa" (como si ya hubiera pagado) en vez de
    // "en_prueba", y nunca se guardaba la fecha en que termina la prueba — justo la señal de
    // "amount_minor === 0" que ya habíamos anotado como sospecha antes de tener una compra real
    // para confirmarlo.
    if (nuevoEstado === 'activa') {
      const esPrecioCero = !purchase.price || !purchase.price.value || Number(purchase.price.value) === 0;
      const esOfertaConPrueba = !!(purchase.offer && purchase.offer.trial_ends_date);
      if (esPrecioCero || esOfertaConPrueba) nuevoEstado = 'en_prueba';
    }
    if (!nuevoEstado) {
      // Evento que no mapeamos (ej. uno nuevo que Hotmart agregó): se registra, no se rechaza
      // con error — así no perdemos reintentos de eventos que SÍ sabemos manejar.
      await registrarLog(sb, { event_id: eventId, type: eventType, result: 'applied', detalle: 'evento sin mapeo, ignorado' });
      await sb.from('processed_events').insert({ event_id: eventId, event_type: eventType, payload_hash: hashDe(body) });
      return res.status(200).json({ ok: true, ignored: true });
    }
    const esEventoDeAcceso = ACCESO_COMPLETO.includes(nuevoEstado);

    // Evento que NO otorga acceso (reembolso/cancelación/etc.) de alguien que no tenemos
    // registrado: no se crea ninguna cuenta para eso. Se registra para revisión manual.
    if (!userId && !esEventoDeAcceso) {
      await registrarLog(sb, { event_id: eventId, type: eventType, result: 'illegal', detalle: 'evento de un suscriptor no registrado: ' + (email || subscriberCode || 'sin identificar') });
      await sb.from('processed_events').insert({ event_id: eventId, event_type: eventType, payload_hash: hashDe(body) });
      return res.status(200).json({ ok: true, ignored: true });
    }

    // --- TRANSICIÓN LEGAL: nunca reactivar un reembolso/contracargo con un evento viejo. ---
    if (subActual && !transicionValida(subActual.estado, nuevoEstado)) {
      await registrarLog(sb, { event_id: eventId, type: eventType, result: 'illegal', detalle: `transición ilegal ${subActual.estado} -> ${nuevoEstado}` });
      await sb.from('processed_events').insert({ event_id: eventId, event_type: eventType, payload_hash: hashDe(body) });
      return res.status(200).json({ ok: true, ignored: true }); // 200: no queremos que Hotmart reintente esto
    }

    // --- LEDGER ECONÓMICO (Gate 2.4): dedupe por DINERO, separado del dedupe técnico. ---
    const economicKind = eventType === 'PURCHASE_REFUNDED' ? 'refund'
      : eventType === 'PURCHASE_CHARGEBACK' ? 'chargeback'
      : (eventType === 'PURCHASE_APPROVED' || eventType === 'PURCHASE_COMPLETE') ? 'sale'
      : null;
    if (economicKind && purchase.transaction) {
      await sb.from('payment_transactions').upsert({
        provider: 'hotmart',
        transaction_id: purchase.transaction,
        economic_kind: economicKind,
        product_id: productId,
        offer_id: purchase.offer ? purchase.offer.code : null,
        amount_minor: Math.round((purchase.price ? purchase.price.value : 0) * 100),
        currency: (purchase.price && purchase.price.currency_value) || 'USD',
        occurred_at: marcaTiempo ? new Date(marcaTiempo).toISOString() : new Date().toISOString(),
        raw_event_id: eventId,
      }, { onConflict: 'provider,transaction_id,economic_kind', ignoreDuplicates: true });
    }

    // --- PATRÓN A: crear la cuenta + mandar el email ANTES de marcar el evento procesado.
    //     Si esto falla, el evento NO queda procesado -> Hotmart (o un reintento manual)
    //     lo reintenta -> nunca se da el caso "pagó y no entra" silencioso. ---
    let accessLink = null;
    // El email al que de verdad se le manda todo: el de la CUENTA ya existente si la
    // encontramos (nunca el del payload, que podría ser otro si pagó con otro correo — ese
    // es justo el caso que crea cuentas huérfanas, 18-VENTA-HOTMART.md), o si no hay cuenta
    // todavía, el del comprador de este evento.
    let emailDestino = email;
    if (userId) {
      const { data: cuenta } = await sb.auth.admin.getUserById(userId);
      if (cuenta && cuenta.user && cuenta.user.email) emailDestino = cuenta.user.email;
    }

    if (esEventoDeAcceso) {
      if (!emailDestino) {
        await registrarLog(sb, { event_id: eventId, type: eventType, result: 'error', detalle: 'evento de acceso sin email de comprador' });
        return res.status(400).json({ error: 'Evento sin email de comprador.' });
      }
      // generateLink(type: 'magiclink') CREA la cuenta si no existe y devuelve el link en el
      // mismo llamado — no hace falta (ni hay forma confiable en supabase-js de) buscar
      // primero por email. Si `userId` ya estaba resuelto arriba, esto simplemente devuelve
      // esa MISMA cuenta (match por email idéntico) y un link nuevo.
      const { data: linkData, error: errLink } = await sb.auth.admin.generateLink({ type: 'magiclink', email: emailDestino });
      if (errLink) throw errLink;
      userId = linkData.user.id;
      accessLink = linkData.properties ? linkData.properties.action_link : null;

      // Respuestas del recorrido de inicio (lugar, nivel, tiempo disponible, etc.), guardadas
      // en el servidor por el mismo anon_id — solo se aplican la primera vez que esta cuenta se
      // crea (ver yaExistiaCuenta más arriba). Antes esto dependía SOLO de localStorage en el
      // navegador donde la persona entrara después, que casi siempre es otro distinto (el
      // enlace de acceso llega por correo); sin esto, el perfil quedaba en blanco y la app
      // mostraba valores de ejemplo en vez de lo que la persona eligió de verdad.
      let onboardingPrevio = null;
      if (!yaExistiaCuenta && anonId) {
        const { data } = await sb.from('onboarding_respuestas').select('*').eq('anon_id', anonId).maybeSingle();
        onboardingPrevio = data || null;
      }
      await sb.from('profiles').upsert({
        id: userId,
        nombre: nombreComprador || (onboardingPrevio && onboardingPrevio.nombre) || undefined,
        anon_id: anonId || undefined,
        ...(onboardingPrevio ? {
          objetivo: onboardingPrevio.objetivo || undefined,
          categorias: onboardingPrevio.categorias || undefined,
          nivel: onboardingPrevio.nivel || undefined,
          restricciones: onboardingPrevio.restricciones || undefined,
          tiempo_disponible: onboardingPrevio.tiempo_disponible || undefined,
          lugar: onboardingPrevio.lugar || undefined,
          dias_meta: onboardingPrevio.dias_meta || undefined,
          dias_semana: onboardingPrevio.dias_semana || undefined,
          tono: onboardingPrevio.tono || undefined,
        } : {}),
      });
    }

    // Fecha del próximo cobro que reporta Hotmart para este suscriptor. Se guarda en cada
    // pago aprobado para tener de dónde sacar "hasta cuándo ya pagó" el día que cancele
    // (IMPORTANTE, auditoría 2026-12-12: antes una cancelación cortaba el acceso de
    // inmediato en vez de al final del periodo ya pagado, como prometen
    // reembolso.html/terminos.html).
    // CONFIRMADO contra la documentación oficial de Hotmart Developers (2026-12-21): el
    // nombre del campo cambia de lugar según el tipo de evento — en el evento de
    // cancelación (SUBSCRIPTION_CANCELLATION) la fecha viene suelta en "data.date_next_charge"
    // (ni dentro de subscription ni de purchase), mientras que en compra aprobada viene en
    // "purchase.date_next_charge" y en cambio de plan/fecha de cobro viene en
    // "subscription.date_next_charge". Sin este primer chequeo, una cancelación real se
    // quedaba sin encontrar la fecha y recién se usaba el respaldo (la del último pago
    // guardado) o, si tampoco había respaldo, se perdía la fecha del todo.
    const fechaProximoCobro = (body.data && body.data.date_next_charge) || subscription.date_next_charge || purchase.date_next_charge || null;

    let accesoHastaIso = null;
    if (userId) {
      const campos = { user_id: userId, estado: nuevoEstado, actualizado_en: new Date().toISOString() };
      if (nuevoEstado === 'en_prueba') {
        // Preferimos la fecha propia del trial si Hotmart la manda; si no, la fecha de
        // "próximo cobro" del evento ES la fecha en que termina la prueba y empieza el cobro
        // real — confirmado con la compra real: ahí es donde venía la única fecha útil.
        const finPrueba = (purchase.offer && purchase.offer.trial_ends_date) || fechaProximoCobro;
        if (finPrueba) campos.trial_termina_en = new Date(finPrueba).toISOString();
      }
      if (nuevoEstado === 'activa') {
        if (!subActual || subActual.estado !== 'activa') {
          campos.primer_pago_en = new Date().toISOString();
        }
        if (fechaProximoCobro) campos.periodo_actual_termina_en = new Date(fechaProximoCobro).toISOString();
      }
      if (nuevoEstado === 'cancelada') {
        campos.cancelar_al_fin_periodo = true;
        // Prioridad: la fecha que trae ESTE evento; si no viene, la que ya teníamos
        // guardada del último pago confirmado; si tampoco hay nada, no se inventa un
        // plazo — se deja sin fecha y se anota para revisar a mano.
        const fuente = fechaProximoCobro || (subActual && subActual.periodo_actual_termina_en) || null;
        if (fuente) {
          accesoHastaIso = new Date(fuente).toISOString();
          campos.acceso_hasta = accesoHastaIso;
        } else {
          await registrarLog(sb, { event_id: eventId, type: eventType, result: 'applied', detalle: 'cancelación sin fecha de fin de periodo disponible — revisar acceso_hasta a mano, user_id ' + userId });
        }
      }
      if (nuevoEstado === 'pago_atrasado') campos.gracia_hasta = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString();
      if (subscriberCode) campos.hotmart_subscriber_code = subscriberCode;
      if (subscription.plan && subscription.plan.name) campos.plan = subscription.plan.name;
      await sb.from('subscriptions').upsert(campos, { onConflict: 'user_id' });
    }

    // --- EMAIL (Resend) — nunca bloquea el acceso: si falla, el estado ya quedó correcto. ---
    if (userId) {
      try {
        if (nuevoEstado === 'activa' && (!subActual || subActual.estado !== 'activa')) {
          await sendPaymentConfirmedEmail({
            email: emailDestino, nombre: nombreComprador,
            plan: (subscription.plan && subscription.plan.name) || 'Novaflex',
            monto: purchase.price ? `${purchase.price.currency_value} ${purchase.price.value}` : '',
            frecuencia: 'según tu plan', fechaProximoCobro: '', accessLink,
          });
        } else if (nuevoEstado === 'en_prueba' && (!subActual || subActual.estado !== 'en_prueba')) {
          await sendPaymentConfirmedEmail({
            email: emailDestino, nombre: nombreComprador, plan: 'tu prueba gratis de Novaflex',
            monto: '$0', frecuencia: '7 días', fechaProximoCobro: '', accessLink,
          });
        } else if (nuevoEstado === 'cancelada' && emailDestino) {
          const accesoHastaLegible = accesoHastaIso
            ? new Date(accesoHastaIso).toLocaleDateString('es-CR', { year: 'numeric', month: 'long', day: 'numeric' })
            : null;
          await sendCancellationEmail({ email: emailDestino, nombre: nombreComprador, accesoHasta: accesoHastaLegible });
        } else if (nuevoEstado === 'pago_atrasado' && emailDestino) {
          await sendPaymentFailedEmail({ email: emailDestino, nombre: nombreComprador, updatePaymentLink: null, graciaHasta: null });
        }
      } catch (errEmail) {
        console.error('[webhook hotmart] fallo enviando email:', errEmail && errEmail.message);
        await registrarLog(sb, { event_id: eventId, type: eventType, result: 'applied', detalle: 'acceso aplicado, email FALLÓ: ' + (errEmail && errEmail.message) });
      }
    }

    // --- Recién aquí, con todo lo demás ya hecho con éxito: marcar el evento procesado. ---
    await sb.from('processed_events').insert({ event_id: eventId, event_type: eventType, payload_hash: hashDe(body) });
    await registrarLog(sb, { event_id: eventId, type: eventType, result: 'applied' });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[webhook hotmart] error procesando evento:', err && err.message);
    await registrarLog(sb, { event_id: eventId, type: eventType, result: 'error', detalle: err && err.message });
    // 5xx real: Hotmart debe reintentar — nunca devolver 200 cuando de verdad falló.
    return res.status(500).json({ error: 'Error procesando el evento.' });
  }
}
