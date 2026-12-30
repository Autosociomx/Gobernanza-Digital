# SOATM · Sistema Operativo de Atención de Trámites Mexicanos

Prototipo ciudadano **independiente**, con Tepic, Nayarit, como piloto. No tiene adopción, convenio ni endoso de la Agencia de Transformación Digital y Telecomunicaciones (ATDT), de ningún ayuntamiento ni del gobierno estatal.

## Qué es cada cosa

| Nombre | Qué es |
|---|---|
| **SOATM** | El sistema: portal de trámites, medición de digitalización municipal y orientación ciudadana. |
| **marIA** | Su cara pública: la asistente que orienta al ciudadano. |
| **Orbe Central** | El mapa de módulos del código ([`docs/orbe/`](./docs/orbe/README.md)). |
| **ORBE** | Nombre anterior del sistema. Sigue en rutas, folios, identificadores y documentos antiguos. |

## Qué contiene la entrega

1. **Rating de digitalización municipal** (datos abiertos en CSV, con diccionario, metadatos, metodología y declaración de sesgos). Corte del **30 de diciembre de 2026, 12:35 UTC**: 902 registros calificados (901 municipios y 1 gobierno estatal), 221 por verificar y 1 con clase en disputa, en 24 entidades. No cubre todos los municipios del país y el barrido continúa.
2. **Anexo técnico** (diseño propuesto frente a la Plataforma Nacional de Datos Abiertos; no acredita cumplimiento).
3. **Catálogo DCAT** de los archivos.

Los archivos de la entrega no se guardan en este repositorio y se comparten aparte. No se han publicado en datos.gob.mx ni presentado a ninguna institución.

## Qué hay en este repositorio

| Ruta | Contenido | Estado |
|---|---|---|
| `public/orbe/` | Aplicación de marIA en un solo HTML, con reportes por folio | Demostración |
| `src/`, `server.ts` | Portal ciudadano y tablero municipal | Demostración: parte de las cifras y pantallas son simuladas |
| [`docs/plataforma/`](./docs/plataforma/README.md) | Documentación de producto, con el estado de cada componente | Borrador |
| [`docs/marco/`](./docs/marco/GLOSARIO_OFICIAL.md) | Glosario, marco legal y gobernanza | Con citas por verificar señaladas |
| [`pulso-nayarit/`](./pulso-nayarit/README.md) | Auditoría cívica con libro mayor | Prototipo aparte |
| [`docs/marco/soberania-digital-infantil/`](./docs/marco/soberania-digital-infantil/README.md) | Propuesta de identidad digital infantil | Propuesta |
| `docs/interno/` | Material de trabajo interno; no forma parte de la entrega | — |

## Probar

```bash
npm ci && npm run dev      # portal en modo local
npm run lint && npm test && node scripts/verificar-regresiones.mjs
```

## Licencia

- **Código:** AGPL-3.0 ([`LICENSE`](./LICENSE)).
- **Contenido y datos:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Las bibliotecas de terceros (por ejemplo, `public/orbe/vendor/`) conservan su propia licencia.
