// Endpoint privado del panel de administración de Novaflex.
// Única acción con privilegios de todo el proyecto: crea una cuenta nueva
// (o reenvía el acceso) usando la clave secreta de Supabase. Por eso TODO lo
// que hace este archivo se verifica aquí mismo, en el servidor — nunca
// confiando en nada que mande el navegador del que llama.
//
// Orden de verificación (09-SEGURIDAD.md / 26-AUTH-MODERNO.md):
//  1) ¿Hay un token de sesión real? (si no, 401)
//  2) ¿Ese token resuelve a un usuario real de Supabase? (si no, 401)
//  3) ¿Ese usuario tiene role='admin' EN LA BASE DE DATOS? (si no, 403 —
//     nunca se confía en un "soy admin" que mande el cliente)
//  4) ¿Está dentro del límite de uso? (si no, 429)
//  5) Recién entonces: crear/invitar al nuevo usuario.

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const SITE_URL = process.env.SITE_URL || 'https://novaflex-pearl.vercel.app';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function admin() {
  return createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido.' });
  }

  if (!SERVICE_ROLE_KEY || !SUPABASE_URL) {
    // No se puede operar sin estas variables — falla cerrado, nunca con un valor de
    // respaldo escrito en el código (IMPORTANTE, auditoría 2026-12-12: un valor fijo aquí
    // podía quedar apuntando en silencio a un proyecto de Supabase viejo si algún día se
    // migra de proyecto y se olvida configurar la variable).
    console.error('[admin-invite] falta SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en el entorno del servidor');
    return res.status(500).json({ error: 'El servidor no está configurado todavía. Avisa al soporte técnico.' });
  }

  // --- 1) Token de sesión del que llama ---
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return res.status(401).json({ error: 'No autorizado.' });
  }

  const sb = admin();

  // --- 2) Resolver el usuario real a partir del token (nunca confiar en un id que mande el cliente) ---
  const { data: userData, error: userErr } = await sb.auth.getUser(token);
  if (userErr || !userData?.user) {
    return res.status(401).json({ error: 'No autorizado.' });
  }
  const caller = userData.user;

  // --- 3) Verificar el rol EN LA BASE DE DATOS (nunca en un claim del cliente) ---
  const { data: perfil, error: perfilErr } = await sb
    .from('profiles')
    .select('role')
    .eq('id', caller.id)
    .maybeSingle();

  if (perfilErr || !perfil || perfil.role !== 'admin') {
    return res.status(403).json({ error: 'No autorizado.' });
  }

  // --- 4) Límite de uso (por si el token de sesión del admin se filtra) ---
  const { data: dentroDelLimite, error: limiteErr } = await sb.rpc('check_rate_limit', {
    p_key: `admin-invite:${caller.id}`,
    p_max: 20,
    p_window_seconds: 3600,
  });
  if (limiteErr || dentroDelLimite !== true) {
    res.setHeader('Retry-After', '60');
    return res.status(429).json({ error: 'Demasiadas solicitudes. Espera un momento e intenta de nuevo.' });
  }

  // --- 5) Validar lo que mandó el formulario ---
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const email = String(body?.email || '').trim().toLowerCase();
  const nombre = String(body?.nombre || '').trim().slice(0, 100);

  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Ese correo no parece válido.' });
  }
  if (!nombre) {
    return res.status(400).json({ error: 'Falta el nombre de la persona.' });
  }

  // --- 6) Crear la cuenta e invitar por correo (el trigger handle_new_user ya
  //     crea su fila en profiles con este nombre, a partir de los metadatos). ---
  const { data: invitado, error: inviteErr } = await sb.auth.admin.inviteUserByEmail(email, {
    data: { nombre, source: 'manual_admin' },
    redirectTo: `${SITE_URL}/app-interna.html`,
  });

  if (inviteErr) {
    // "ya existe" es el caso más común (alguien que compró pero no le llegó el acceso):
    // se informa en simple, sin filtrar detalles internos del error.
    const yaExiste = /already registered|already exists|email_exists/i.test(inviteErr.message || '');
    return res.status(yaExiste ? 409 : 500).json({
      error: yaExiste
        ? 'Ya existe una cuenta con ese correo. Pídele que entre desde la pantalla de acceso con ese mismo correo.'
        : 'No se pudo enviar la invitación. Intenta de nuevo en un momento.',
    });
  }

  return res.status(200).json({
    ok: true,
    mensaje: `Invitación enviada a ${email}.`,
    user_id: invitado?.user?.id || null,
  });
}
