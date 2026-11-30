// Analítica mínima de producto (contrato canónico de 36-ANALITICA-Y-EVENTOS.md).
// Este proyecto no usa PostHog: la tabla "eventos" de Supabase ES la fuente de
// verdad (el event_log del backoffice lee de aquí). Un evento nunca debe poder
// romper la pantalla, así que todo error se traga en silencio.
//
// Convención: nombre en snake_case "objeto_accion" (tiempo pasado), payload sin PII
// (nunca email/nombre/teléfono — ver 09-SEGURIDAD.md).
(function () {
  "use strict";

  function track(nombre, payload) {
    try {
      var cliente = window.novaflexClient;
      if (!cliente || !nombre) return;
      cliente.auth.getSession().then(function (r) {
        var uid = (r && r.data && r.data.session && r.data.session.user)
          ? r.data.session.user.id
          : null;
        return cliente.from('eventos').insert({
          user_id: uid,
          nombre: nombre,
          payload: payload || {}
        });
      }).catch(function () { /* un evento perdido no debe afectar a la persona usando la app */ });
    } catch (e) { /* idem */ }
  }

  // Emite un evento como máximo UNA VEZ en la vida de este navegador/cuenta
  // (ej. app_abierta: "primera sesión del usuario"). Se guarda por cuenta
  // (uid) cuando se conoce, o de forma anónima si todavía no hay sesión.
  function trackUnaVez(nombre, payload, uid) {
    try {
      var clave = 'novaflex_evt_' + nombre + '_' + (uid || 'anon');
      if (localStorage.getItem(clave)) return;
      localStorage.setItem(clave, '1');
      track(nombre, payload);
    } catch (e) {
      track(nombre, payload); // si localStorage falla, igual se intenta registrar el evento
    }
  }

  // Registra un error real de cliente en error_log (sección "Errores" del panel
  // de administración). mensaje/contexto nunca deben llevar datos sensibles del
  // usuario (solo texto técnico del error) — ver 09-SEGURIDAD.md.
  function logError(mensaje, contexto, pantalla) {
    try {
      var cliente = window.novaflexClient;
      if (!cliente || !mensaje) return;
      cliente.auth.getSession().then(function (r) {
        var uid = (r && r.data && r.data.session && r.data.session.user)
          ? r.data.session.user.id
          : null;
        return cliente.from('error_log').insert({
          user_id: uid,
          mensaje: String(mensaje).slice(0, 2000),
          contexto: contexto ? String(contexto).slice(0, 2000) : null,
          pantalla: pantalla || null
        });
      }).catch(function () { /* si no se puede registrar el error, no hay nada más que hacer aquí */ });
    } catch (e) { /* idem */ }
  }

  window.novaflexTrack = track;
  window.novaflexTrackUnaVez = trackUnaVez;
  window.novaflexLogError = logError;
})();
