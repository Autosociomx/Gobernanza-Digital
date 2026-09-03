# 💰 Tesorería Digital

## Qué es

Pago de predial, agua, multas y licencias 100% en línea, con recordatorios
por WhatsApp/correo, líneas de captura y recibos fiscales.

## Estado

**En construcción (parcial)** — existe una orientación de pago de predial/agua en modo
laboratorio (`LAB_MOCK`, sin efectos fiscales reales) enrutada desde ORBE vía
Context.OS: `shared/semantic/contracts/treasuryPaymentOrientation.ts` +
`contextos/adapters/treasuryPaymentOrientationAdapter.ts`. La pasarela de pago
real, la conciliación y la integración con Tesorería siguen sin existir.

## Conexiones

| Con | Qué fluye |
|---|---|
| Servicios Públicos | Reportes con costo (ej. reposición de medidor) generan un pago aquí |
| Trazabilidad de Obras | Pagos a contratistas vs. avance real (control cruzado) |
| Bienestar Social | Validación indirecta de beneficiarios |
| Orbe Central (Aura) | "Págame el predial" desde la conversación |

## Dónde vive

- Visión: `docs/interno/NAYARIT_DIGITAL_V2.md` (§1 Tesorería Digital)

## Cómo editarlo

- Cambiar alcance o integraciones → este archivo + `NAYARIT_DIGITAL_V2.md` §1.
- Al implementar: actualizar Estado aquí y en `../modulos.json`.

## Pendientes

- [ ] Definir pasarela de pagos y conciliación (integración institucional real).
- [ ] Sustituir el adapter `LAB_MOCK` por un adapter institucional cuando exista
  sistema, contrato, autenticación y autoridad verificables (ver
  `contextos/README.md`, sección "Próximo incremento").
- [ ] Ampliar el catálogo de laboratorio a otros conceptos de Tesorería
  (multas, licencias) si se decide extender el mismo patrón.
