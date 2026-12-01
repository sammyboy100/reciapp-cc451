# Estado del prototipo · PC4 (30/11/2026)

## Pantallas: 25 de 25 completas (100 %)

| # | Pantalla | Rol | Estado | Ruta |
|---|---|---|---|---|
| 1–19 | Las 19 pantallas completas de la PC3 | Todos | ✅ | ver `ESTADO-PC3.md` |
| 20 | Panel admin: indicadores **reales** + reporte para la municipalidad | Admin | ✅ (antes parcial) | `/admin` |
| 21 | **Centros de acopio** (mapa, filtro por material, distancia, «Cómo llegar») | Ciudadano | ✅ nueva | `/ciudadano/centros` |
| 22 | **Canje de eco-créditos** (catálogo, confirmación, código, historial) | Ciudadano | ✅ nueva | `/ciudadano/canje` |
| 23 | **Historial de notificaciones** (campana con no leídas) | Todos | ✅ nueva | `/notificaciones` |
| 24 | **Tutorial de primer uso** con Recci (por rol, se puede repetir desde Perfil) | Todos | ✅ nueva | automático al primer ingreso |
| 25 | **Ganancias del reciclador** (hoy, semana, mes, por material, por recojo) | Reciclador | ✅ nueva | `/reciclador/ganancias` |

Además: **recuperar contraseña** con código de 6 dígitos (`/recuperar`), **términos y privacidad** (`/privacidad`, Ley N.° 29733), sección «Gana todo el barrio» en la página de inicio e identidad visual unificada con Recci y los vecinos del pack de marca.

### Actualización: asistente que ejecuta órdenes y tutorial interactivo

- **Reci ejecuta órdenes** (HU-29): el reciclador pide sus pedidos, toma, acepta o rechaza; el vecino ve sus recojos, confirma la entrega, cancela (con confirmación) y canjea eco-créditos (con confirmación). Usa las mismas reglas que los botones (`app/services/operaciones.py`).
- **Tutorial interactivo** (HU-30): Recci camina hasta cada botón, lo señala e ilumina; el botón iluminado se puede usar de verdad.
- **Nuevo endpoint:** `PUT /api/solicitudes/{id}/cancelar` (ciudadano; solo si está pendiente o asignada).
- **Pruebas:** 93 pasan (20 nuevas en `tests/test_asistente_ordenes.py`). La precisión del NLU no cambió: 98,3 % en desarrollo y 80 % en el conjunto de prueba.

### Actualización: funciona sin conexión, sin que el usuario lo note (RF-28)

- Si no hay red, crear una solicitud (formulario o Reci), mensajes de sala, cancelar y confirmar entregas se **guardan en el teléfono** y se envían solos al volver la red: con el evento `online`, al volver a la app y cada 20 s mientras quede algo pendiente (`src/lib/colaOffline.js`).
- **No hay avisos de «sin conexión»:** el pedido guardado se ve en «Mis solicitudes» como cualquier otro («Pendiente») y la pantalla de éxito es la misma. Al enviarse, solo aparece «Tu solicitud ya está con los recicladores de tu zona».
- **Reci responde sin servidor** para programar recojos: entiende material, kilos, día y franja en el propio teléfono (`src/lib/reciSinConexion.js`) y usa la dirección de siempre.
- El service worker (`public/sw.js`, v5) guarda el `index.html` más reciente y las imágenes de Recci, para que la app abra igual sin red.
- Probado de punta a punta en un navegador automático: pedido por chat sin red → aparece en la lista → al volver la red llega al servidor y la cola queda vacía.

## Módulos

| Módulo | PC3 | PC4 | Notas |
|---|---|---|---|
| Autenticación y roles | 100 % | 100 % | + recuperar contraseña (código con hash bcrypt, 15 min, 5 intentos, un solo uso) |
| Solicitudes, asignación y ruteo | 100 % | 100 % | |
| Seguimiento en vivo (WebSocket) | 100 % | 100 % | |
| Evidencias y eco-créditos | 90 % | **100 %** | canje implementado |
| Centros de acopio | 0 % | **100 %** | datos de demostración en `datos_simulados/centros_acopio.json` |
| Ganancias del reciclador | 0 % | **100 %** | precios referenciales en `app/core/precios.py` |
| Notificaciones | 70 % | **90 %** | historial persistente; falta Web Push con servidor (VAPID) para la app cerrada |
| Administración y reportes | 80 % | **100 %** | KPIs reales, reporte por zona y material, CSV |
| Asistente Reci (voz + capa LLM) | 90 % | 90 % | NLU 80 % en el conjunto de prueba (meta 85 %), ver abajo |
| Perfil adaptativo, salas, PWA, accesibilidad | 90–100 % | sin cambios | |
| Evaluación de usabilidad (SUS) | 80 % | 80 % | instrumento listo; faltan pruebas con usuarios reales |

**Avance global estimado: ~95 %.** Lo que falta no es una pantalla:

1. **Web Push con servidor (RF-27, HU-19):** requiere claves VAPID y un servicio que envíe avisos con la app cerrada. Hoy el aviso llega con la app abierta o en segundo plano, y queda guardado en el historial.
2. **Precisión del NLU (RNF-16):** 80 % en el conjunto de prueba. Los 4 errores (seguimiento ×2, cancelar, disponibles) no se corrigieron a propósito: ajustar las reglas con frases del conjunto de prueba invalidaría la medición. Para subirla hay que agregar ejemplos nuevos al conjunto de desarrollo y medir con un conjunto de prueba nuevo.
3. **Pruebas con usuarios reales (RNF-15):** SUS ≥ 75 y tasa de éxito ≥ 90 %. Es trabajo de campo del equipo.
4. **Revisión manual con lector de pantalla** (NVDA/TalkBack).

## Pruebas automáticas

`pytest -q` → **93 pruebas pasan** (73 de la primera parte de la PC4 + 20 del asistente que ejecuta órdenes), de ellas 9 nuevas en `tests/test_pc4.py` (canje, saldo insuficiente, rol, centros por material, ganancias, notificaciones, resumen y reporte admin con CSV, recuperar y restablecer contraseña).

## Nuevos endpoints

| Método | Ruta | Rol |
|---|---|---|
| GET | `/api/recompensas` | Todos (saldo + catálogo) |
| GET / POST | `/api/canjes` | Ciudadano |
| GET | `/api/centros-acopio?material=` | Público |
| GET | `/api/reciclador/ganancias` | Reciclador |
| GET | `/api/notificaciones` · PUT `/leer-todas` · PUT `/{id}/leida` | Todos |
| GET | `/api/admin/resumen` · `/api/admin/reporte` · `/api/admin/reporte.csv` | Admin |
| POST | `/auth/recuperar` · `/auth/restablecer` | Público |

Las tablas nuevas (`canjes`, `notificaciones`, `codigos_recuperacion`) se crean solas al iniciar; `python -m app.seed` completa el historial de notificaciones también en bases que ya tenían datos (por ejemplo, el volumen de Docker de la PC3).
