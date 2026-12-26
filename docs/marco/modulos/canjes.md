# Canjes

## Qué es
Canje de puntos ciudadanos por beneficios.

## Estado
**Real — conectado a Firestore/API, verificado en el código**

## Conexiones
_Sin conexiones registradas todavía._

## Dónde vive
- Código: `src/components/CanjesView.tsx` — función/componente `CanjesView()`, líneas 1-130


## Cómo editarlo
- Los precios están en dos lugares que deben coincidir: `CanjesView.tsx` y `costoBeneficio()` en `firestore.rules`.
- El canje y el descuento viajan en el mismo lote; las reglas rechazan uno sin el otro. Solo un admin otorga puntos.

## Pendientes
_Ninguno registrado._
