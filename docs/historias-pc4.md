# Historias de usuario nuevas · PC4

Cierran el ciclo de cada actor del modelo de negocio (ver stakeholders del Informe PC2).

## HU-24 · Canjear mis eco-créditos
**Como** ciudadana (Lucía), **quiero** cambiar mis eco-créditos por descuentos, productos o donaciones, **para** sentir que reciclar me trae un beneficio concreto. *(Must · RF-32)*

- **CA1.** Dado que tengo saldo suficiente, cuando canjeo una recompensa y confirmo, entonces se descuentan los créditos y recibo un código `RC-XXXX-XXXX`.
- **CA2.** Dado que no tengo saldo suficiente, cuando veo la recompensa, entonces la app me dice cuántos créditos me faltan y no me deja canjear.
- **CA3.** Dado que canjeé algo, cuando entro a «Mis canjes», entonces veo el código y si ya lo usé.

Código: `reciapp-backend/app/api/v1/pc4.py` (canjear), `reciapp-frontend/src/pages/Canje.jsx`. Pruebas: `test_canje_descuenta_y_entrega_codigo`, `test_canje_sin_saldo_suficiente`, `test_reciclador_no_canjea`.

## HU-25 · Encontrar un centro de acopio cerca
**Como** ciudadano (Carlos), **quiero** ver en un mapa los centros de acopio cercanos que aceptan mi material, **para** llevarlo yo mismo sin esperar el recojo. *(Should · RF-33)*

- **CA1.** Dado que filtro por un material, cuando veo la lista, entonces solo aparecen centros que lo reciben, ordenados por distancia a mi dirección habitual.
- **CA2.** Dado que elijo un centro, cuando toco «Cómo llegar», entonces se abre la ruta en el mapa.

Código: `pc4.py` (centros_acopio), `src/pages/CentrosAcopio.jsx`. Prueba: `test_centros_filtrados_por_material`.

## HU-26 · Ver mis ganancias como reciclador
**Como** reciclador (Juan), **quiero** ver cuánto gané por cada recojo, por semana y por mes, **para** saber si mi trabajo es rentable y planificar mi ruta. *(Must · RF-34)*

- **CA1.** Dado que el vecino confirmó la entrega, cuando abro Ganancias, entonces veo el recojo con el monto por material y el bono.
- **CA2.** Dado que trabajé varias semanas, cuando veo el gráfico, entonces aparecen las últimas 8 semanas.

Código: `pc4.py` (ganancias), `app/core/precios.py`, `src/pages/Ganancias.jsx`. Prueba: `test_ganancias_del_reciclador`.

## HU-27 · Revisar mis notificaciones
**Como** usuaria (Rosa), **quiero** ver la lista de avisos que recibí, **para** enterarme de lo que pasó aunque no tuviera la app abierta. *(Should · RF-27 complemento)*

- **CA1.** Dado que hay avisos sin leer, cuando veo la barra de navegación, entonces la campana muestra cuántos son.
- **CA2.** Dado que toco un aviso, cuando se abre, entonces queda como leído y voy a la pantalla relacionada.

Código: `app/services/notificaciones.py`, `app/websockets/manager.py`, `src/pages/Notificaciones.jsx`, campana en `src/components/Navbar.jsx`. Prueba: `test_notificaciones_marcar_leidas`.

## HU-28 · Reportar a la municipalidad
**Como** administradora (Valeria), **quiero** ver indicadores reales y descargar los kilos recolectados por material y por zona, **para** reportar a la Municipalidad de Puente Piedra el avance del programa de segregación. *(Should · RF-35)*

- **CA1.** Dado que entro al panel, cuando carga, entonces los indicadores se calculan con los datos reales.
- **CA2.** Dado que elijo un rango de fechas, cuando descargo el reporte, entonces obtengo un CSV que abre en Excel, sin datos personales.

Código: `pc4.py` (resumen, reporte, reporte_csv), `src/pages/AdminHome.jsx`. Prueba: `test_resumen_y_reporte_admin`.

## Complementos (sin historia propia)
- **Recuperar contraseña** (`/recuperar`): completa HU-01. Prueba `test_recuperar_y_restablecer`.
- **Tutorial de primer uso con Recci**: apoya HU-05 y HU-10 (aprendizaje de la app).
- **Términos y privacidad** (`/privacidad`): RNF de privacidad, Ley N.° 29733.
