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
