# Backend Supabase — Pulso Nayarit

Todo el backend del módulo vive en estas migraciones SQL. No hay lógica de negocio fuera de Postgres: la unicidad, el append-only y la cadena de hashes son propiedades de la base de datos, verificables leyendo este directorio.

## Estado del despliegue

| | |
|---|---|
| **Proyecto** | `Rutepro` (`gizfikiwsjylemdrpvkx`, org ConectaX) |
| **URL** | `https://gizfikiwsjylemdrpvkx.supabase.co` |
| **Aislamiento** | Todas las tablas/funciones llevan prefijo `pulso_`; no tocan nada del proyecto anfitrión |

> ⚠️ **Hospedaje temporal:** el plan gratuito permite 2 proyectos activos y ambos están ocupados. El módulo se desplegó en `Rutepro` con aislamiento por prefijo. Para moverlo a un proyecto dedicado basta aplicar estas mismas migraciones al proyecto nuevo y actualizar `SUPABASE_URL`/`SUPABASE_KEY` en `frontend/app.js` (y el dominio en la CSP de `index.html`).

## Migraciones

| Archivo | Contenido |
|---|---|
| `0001_pulso_ledger.sql` | Tablas (`polls`, `votes`, `ledger`), RLS, triggers de encadenado y de inmutabilidad, RPC `pulso_cast_vote`, vistas públicas (`results`, `heatmap` con k-anonimato), Realtime |
| `0002_seed_demo.sql` | Consulta de demostración + votos de prueba emitidos vía la RPC real. **No usar en producción.** |
| `0003_hardening.sql` | Funciones internas fuera de la API REST |
| `0004_identidad_verificada.sql` | El voto exige cuenta confirmada (`auth.uid()`), rechaza sesiones anónimas y guarda la participación aparte del voto. **Pendiente de aplicar en el proyecto desplegado.** |

Al aplicar `0004`, publicar a la vez el frontend nuevo: el anterior llama a una
boleta que deja de existir. En Supabase → Authentication, activar *Confirm
email*, agregar la URL del sitio a *Redirect URLs*, incluir `{{ .Token }}` en
las plantillas de correo si se quiere código además de enlace, y configurar un
SMTP propio (el de cortesía envía muy pocos correos por hora).

## Verificación de la cadena (auditoría externa)

Cualquiera puede recomputar el ledger con esta consulta — es la misma que se ejecutó al desplegar (resultado: 42/42 hashes válidos, 42/42 encadenado válido):

```sql
with check_chain as (
  select
    seq, vote_hash, prev_hash,
    lag(vote_hash) over (order by seq) as expected_prev,
    encode(extensions.digest(
      poll_id::text || '|' || choice || '|' || cp || '|'
      || to_char(ts_bucket at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')
      || '|' || prev_hash, 'sha256'), 'hex') as recomputed
  from public.pulso_ledger
)
select
  count(*)                                                            as total_registros,
  count(*) filter (where vote_hash = recomputed)                      as hashes_validos,
  count(*) filter (where prev_hash = coalesce(expected_prev, repeat('0',64))) as encadenado_valido
from check_chain;
```

Sin acceso SQL, el ledger completo se descarga como JSON desde el botón "Ver Datos Crudos" del dashboard (o vía la API REST pública de la tabla `pulso_ledger`) y la cadena se recomputa con cualquier implementación de SHA-256.

## Pruebas negativas ejecutadas en el despliegue (antes de `0004`)

Ambas fallaron como se diseñó:

- **Voto duplicado** (mismo `device_hash`, misma consulta) → `este dispositivo ya emitió su voto en esta consulta`
- **`UPDATE` sobre el ledger** con conexión administrativa → `pulso: registro append-only — UPDATE no permitido`

## Roadmap del backend

- [ ] Proyecto Supabase dedicado (al liberar un slot del plan o subir de plan)
- [ ] Verificación por SMS o credencial oficial (un correo es fácil de duplicar)
- [ ] Export batch periódico del ledger a Storage (JSON/CSV firmados)
- [ ] Espejos externos del ledger para descentralizar la auditoría
