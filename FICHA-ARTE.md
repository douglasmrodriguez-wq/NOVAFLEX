# FICHA DE DIRECCIÓN DE ARTE — Novaflex

## Referencia del usuario (CONTRATO)
- ¿Hay imagen(es) de referencia del usuario?: **SÍ** — el usuario adjuntó una imagen con 3 pantallas (Inicio, Tu Entrenamiento, Mi Progreso) generadas por otra IA y pidió textualmente replicarla "tal cual, sin cambiar absolutamente nada, mismos colores y diseño".
- Regla aplicada: REFERENCIA = CONTRATO (16-DIRECCION-DE-ARTE.md) — esta referencia **manda sobre** la capa anti-IA-genérica y sobre el protocolo de exploración A/B/C. No se reinterpreta ni se "mejora": se replica.
- Las 3 direcciones A/B/C propuestas antes (ver `docs/revisiones/novaflex-direcciones-abc.html`) quedan **archivadas como historial**, no descartadas por error — fueron la propuesta correcta en ausencia de referencia; el usuario luego aportó una y esta ficha se actualiza para reflejarla.

## Extracción de la referencia (paleta exacta, por muestreo de píxel)
- Azul primario (logo, botones, pestaña activa, iconos): `#0A5CE8` → degradé a `#004AC3` en botones/hero.
- Fondos tipo "chip"/tarjeta pálidos: `#F2F6FD` (accesos rápidos), `#DBEBF8` (stat row entrenamiento), `#E6EDFE` (checklist).
- Verde éxito (check, barra más alta, ícono sesiones): `#19B24A`.
- Fondo verde pálido (banner motivacional Inicio): `#E3F8E2`; pill "¡Excelente semana!": verde medio `#CDECCD` con texto `#1F6D2B`.
- Naranja (ícono minutos/flama): `#FF7A1A`.
- Amarillo (ícono logros/estrella): `#FFC107`.
- Morado (insignia "Constancia Maestra"): `#6D41DC`.
- Insignias en hexágono (4): azul medio (`#2F6FE0`, corredor), azul marino (`#1E3A6E`, mancuerna), verde (`#3BA35C`, loto), morado (`#6D41DC`, estrella).
- Texto principal `#16213A`, texto secundario `#5B6478`.
- Radios: tarjetas 16-20px, botones 14-16px, pill 999px (igual que la referencia).
- Modo: claro, fondo blanco puro en pantallas 2 y 3, degradé sutil gris en el hero de Inicio.

## Logo (CONTRATO — archivo oficial del usuario, 2026-11-22)
- El usuario aportó el logo oficial de Novaflex (el símbolo azul-verde con forma de "S"/articulación + el nombre en azul debajo) y pidió reemplazar el ícono genérico que se había usado como marcador de posición.
- Archivos guardados: `docs/revisiones/assets/novaflex-icono.png` (solo el símbolo, fondo transparente, para el encabezado y el favicon) y `docs/revisiones/assets/novaflex-logo-completo.png` (símbolo + nombre apilado, fondo transparente, para usos donde se necesite el lockup completo).
- Se usa TAL CUAL, sin recolorear ni rehacer — mismo trato que la referencia visual de pantallas (REFERENCIA=CONTRATO).

## Tipografía
- La referencia usa una geométrica redondeada (look tipo Poppins/Nunito). Se usó **Poppins**, ya instalada en este espacio de trabajo, como la familia más cercana disponible sin conexión a internet.

## Réplica construida
- Archivo: `docs/revisiones/novaflex-replica-fiel.html` · captura: `docs/revisiones/novaflex-replica-fiel.png`.
- Las 3 pantallas de la referencia reconstruidas con el copy de Novaflex ya definido (sesión "Fuerza en Casa", "Sentadilla asistida", stats de progreso, logros, etc.), mismos colores, misma composición, mismos íconos por bloque.
- Test de fidelidad: comparación lado a lado realizada → 0 desvíos de color sin corregir (se corrigieron 2 insignias que habían salido con el color equivocado en el primer intento de muestreo).

## Dos limitaciones honestas (no se pueden resolver en este espacio de trabajo)
1. **Fuentes reales**: sin conexión a internet aquí, se usó Poppins (ya instalada) como reemplazo visual de la fuente redondeada de la referencia. Al construir la app de verdad, se carga la fuente definitiva.
2. **Fotos de personas reales**: la referencia muestra fotos de personas entrenando; aquí no hay forma de buscar/descargar fotos de internet, así que se dejaron marcadores de posición (ilustración/emoji) en esos espacios exactos. Para la versión real hace falta un banco de fotos (stock con licencia, o fotos propias del usuario) — esto sí requiere una decisión/acción del usuario (elegir o aportar las fotos), por eso no se resuelve solo.

## Personalidad compilada
- 3 adjetivos: capaz · confiable · sin culpa (alineado con la energía "accesible/activa" de la referencia, más cercana a la Dirección B que se había propuesto antes).

## Trazabilidad y vetos
- Ruta de diseño: referencia exacta aportada por el usuario (reemplaza la elección A/B/C).
- Archivo histórico A/B/C: `docs/revisiones/novaflex-direcciones-abc.html` (no se usa, queda como registro).
- Réplica fiel: `docs/revisiones/novaflex-replica-fiel.html` + `docs/revisiones/novaflex-replica-fiel.png`.

## Idioma UI: español latino neutro · Fecha de cierre de la ficha: 2026-11-12 · Aprobada por el usuario: SÍ — el usuario confirmó que las 3 imágenes que aportó son el diseño definitivo (no una alternativa) y que debe mantenerse igual en la app real.
