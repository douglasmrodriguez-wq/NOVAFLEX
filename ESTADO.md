# ESTADO — Novaflex
Última actualización: 2026-11-11 | Sesión actual: 1

⏸️ CHECKPOINT — Última acción completada: "regla nunca" confirmada por el usuario / Siguiente acción exacta: preguntar referencias visuales (B4), luego presentar Plan Maestro (B5)

## Qué es esta app (3 líneas máximo)
Rutinas de fuerza, movilidad y elasticidad para personas de 45-65 años, adaptadas a sus lesiones/cirugías y al entorno disponible (el usuario toma una foto de dónde está y de lo que tiene a mano). 3 niveles, calendario semanal flexible, gamificación de constancia sin culpa. Monetización: suscripción mensual/anual.

## Promesa central
"Ayudo a personas de 45 a 65 años a mantenerse activas y sin dolores corporales sin necesidad de pisar un gimnasio tradicional ni sentir culpa si un día no pueden entrenar."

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

## Estrategia de monetización (decisión del SO — DECIDE-INFORMA-AVANZA)
- Modelo: Onboarding-first anónimo → primera rutina generada (foto → rutina) → paywall → login/auth.
  Mezcla patrón C (Fitness: foto→resultado inmediato como primera victoria, trial + anual) con el TONO de B (Bienestar: sin presión, sin culpa, sin urgencia agresiva) porque así lo exige el avatar.
- Precio propuesto: $12/mes · $69/año (dentro del benchmark, pendiente ajuste con FICHA-MERCADO en Sesión 1 avanzada).
- Trial: 7 días (patrón fitness de tiempo-a-valor corto, ya que la primera victoria es inmediata).

## Secuencia maestra de construcción (NO saltar)
- Estado de la secuencia: Validación completada → sigue Constitución del Producto (B3) → referencias visuales (B4) → Plan Maestro (B5)
- Ruta aprobada: `/` → `/onboarding` → `/paywall` → `/login` → `/app` (pendiente confirmar tras B3)

## Decisiones técnicas
- (pendientes — se definen en Sesión 1 avanzada: framework, modelo de datos, auth, arquitectura IA)

## Constitución del Producto (B3)
- Primera victoria (<5 min): el usuario toma una foto de su espacio → en segundos ve su rutina de hoy lista para empezar (fricción mínima, patrón Cal AI/fitness).
- MVP — 3-5 funciones núcleo:
  1. Foto del entorno → rutina generada (ejercicios + alternativas según equipo/espacio).
  2. Perfil de limitaciones (lesiones/cirugías/dolores) que ajusta automáticamente cada ejercicio.
  3. 3 niveles (principiante/intermedio/avanzado) + duración elegible (10 min / 30 min).
  4. Calendario semanal flexible + racha sin culpa (retomar sin "empezar de cero").
- Qué NO construir todavía (V2): comunidad/social, integración con wearables, entrenador en vivo, nutrición — no son del loop central y se agregan solo con evidencia de uso.
- "Regla nunca" (dada por el usuario): (1) nunca presionar con culpa (nada de "llevas 3 días sin entrenar" en tono de regaño), (2) nunca sugerir un ejercicio sin que el usuario haya confirmado antes sus lesiones/dolores.

## Qué falta
- Referencias visuales (B4) — preguntar al usuario.
- Plan Maestro completo (B5).
