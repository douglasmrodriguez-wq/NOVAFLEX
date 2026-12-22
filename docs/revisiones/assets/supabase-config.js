// Config pública de Supabase para Novaflex.
// La URL y la clave publicable (anon/publishable) están diseñadas para vivir en el
// navegador — están protegidas por las políticas RLS del proyecto, nunca por el secreto
// de esta clave. NUNCA poner aquí la service_role key.
window.NOVAFLEX_SUPABASE_URL = 'https://fpbidpilycaxpkupsdhc.supabase.co';
window.NOVAFLEX_SUPABASE_KEY = 'sb_publishable_ctVCG95l5RmvZWXNQbsx2w_PPjB62Ie';

window.novaflexClient = window.supabase.createClient(
  window.NOVAFLEX_SUPABASE_URL,
  window.NOVAFLEX_SUPABASE_KEY
);

// Medición real del embudo (36-ANALITICA-Y-EVENTOS.md). La landing, el recorrido de
// inicio y la app ya llaman a estas 2 funciones en los puntos correctos — hasta hoy
// (2026-12-22) no hacían nada porque nunca se habían definido aquí, así que el panel de
// administración (admin.html) siempre mostraba el embudo vacío aunque hubiera tráfico
// real. Nunca deben romper la pantalla si fallan: son "mejor esfuerzo", nunca bloquean.

// Para eventos de ANTES de tener cuenta (ver landing, iniciar/terminar el recorrido):
// se guardan sin dueño (user_id null) — así lo permite la política de la tabla.
window.novaflexTrack = function(nombre, payload){
  try{
    if(!window.novaflexClient) return;
    window.novaflexClient.from('eventos').insert({
      user_id: null,
      nombre: nombre,
      payload: payload || {}
    });
  } catch(e){}
};

// Para el evento "una sola vez por cuenta" (hoy solo app_abierta, la primera vez que
// alguien entra ya con sesión real). No hay forma de preguntarle a la base de datos "¿ya
// se guardó antes?" desde el navegador (por diseño, solo el panel de administración puede
// leer esta tabla) — se usa una marca en este mismo dispositivo para no duplicarlo. Si la
// misma persona entra por primera vez desde dos dispositivos distintos, podría guardarse
// dos veces; aceptable para esta métrica (no afecta dinero ni acceso).
window.novaflexTrackUnaVez = function(nombre, payload, userId){
  try{
    if(!window.novaflexClient || !userId) return;
    var clave = 'novaflex_evt_' + nombre + '_' + userId;
    if(window.localStorage && window.localStorage.getItem(clave)) return;
    window.novaflexClient.from('eventos').insert({
      user_id: userId,
      nombre: nombre,
      payload: payload || {}
    });
    if(window.localStorage) window.localStorage.setItem(clave, '1');
  } catch(e){}
};
