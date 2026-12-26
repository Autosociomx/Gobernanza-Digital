# Centinela ORBE

Motor de seguridad del ecosistema. Lente ORBE (CodeLens) verifica **datos**;
Centinela verifica **seguridad**. Mismos principios: determinista, local,
gratuito, sin IA, solo lee y reporta. La decisión es humana.

## Qué vigila

| Capa | Qué busca |
|---|---|
| Secretos | Llaves, tokens, códigos ORBE y `.env` versionados; con `--historial`, también en commits pasados |
| Privacidad | CURP con dígito verificador válido dentro del repositorio |
| Reglas | Firestore y Storage: escrituras sin dueño, lecturas sensibles, saldos y privilegios autoasignables |
| Servidor | Rutas sin autenticación, pagos sin tope, resultados inventados al fallar, servicios de paga sin límite |
| Funciones | Netlify: envoltorio, límite de solicitudes, tope de cuerpo y código Bearer |
| Navegador | HTML sin escapar, `eval`, secretos `VITE_`, IA en el cliente, código externo sin integridad |
| Base de datos | Supabase: RLS, políticas abiertas, `security definer`, escritura anónima |
| Perímetro | Cabeceras, CSP y archivos de defensa borrados |
| Automatización | Permisos, inyección y acciones de terceros en GitHub Actions |

## Uso

| Comando | Para qué |
|---|---|
| `npm run centinela` | Reporte completo, en local |
| `npm run centinela -- --historial` | Además revisa todo el historial de git |
| `npm run centinela -- --ci` | Lo que corre en cada PR: falla solo con hallazgos nuevos |
| `npm run centinela -- --aceptar` | Registra el estado actual como deuda conocida |

Semáforo: **ROJO** hay errores · **AMARILLO** solo advertencias · **VERDE** sin hallazgos.

## Reglas de operación

1. **CI en verde no significa semáforo en verde.** CI garantiza que no entró
   nada nuevo; la deuda conocida sigue abierta hasta corregirse.
2. `--aceptar` no corrige. Úsalo tras resolver un hallazgo (para que no pueda
   volver) o por decisión humana explícita sobre uno nuevo.
3. El repositorio es público: no pegar el reporte completo en issues, PR o actas.
4. Nunca se imprime el valor de un secreto ni de una CURP.

## Lo que NO hace

- No garantiza seguridad total. Es análisis estático: encuentra los patrones
  que conoce, no fallas de lógica nuevas.
- No ve lo desplegado. Las reglas de Firestore activas pueden diferir de las
  del repositorio: hay que publicarlas y compararlas en la consola.
- No ejecuta las reglas. Eso lo hace `npm run test:reglas` con intentos de
  ataque reales contra el emulador.
- No bloquea ataques en vivo ni vigila tráfico.
- La única excepción declarada es `/auditorias_ciudadanas` (`BUZONES_PUBLICOS`
  en el motor): acepta denuncias anónimas, pero solo un admin las lee.
- En SQL cuenta la última versión de cada función: una migración aplicada no
  se edita, se corrige con otra.
- La deuda se registra por regla y lugar: si un punto ya conocido empeora,
  CI no lo distingue.
- Las vulnerabilidades de dependencias las cubren `npm audit` y Dependabot.
