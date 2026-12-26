import { describe, expect, it } from 'vitest';
import { analizar, buscarSecretos, curpValida, revisarReglas, semaforo } from './motor.mjs';

const reglas = (cuerpo) => revisarReglas('firestore.rules', `
service cloud.firestore { match /databases/{database}/documents {
  function sesion() { return request.auth != null; }
  function dueno(id) { return sesion() && request.auth.uid == id; }
  ${cuerpo}
} }`).map((h) => h.rule);
const reglasDe = (ruta, texto) => analizar(new Map([[ruta, texto]])).filter((h) => h.archivo === ruta).map((h) => h.rule);

describe('reglas de Firestore', () => {
  it('acepta dueño guardado y negación por defecto', () => {
    expect(reglas('match /tramites/{t} { allow read, update: if sesion() && resource.data.uid == request.auth.uid; }')).toEqual([]);
    expect(reglas('match /{d=**} { allow read, write: if false; }')).toEqual([]);
    expect(reglas('match /users/{id} { allow read, write: if dueno(id); }')).toEqual([]);
  });
  it('detecta escritura con solo tener sesión', () => {
    expect(reglas('match /redes/{r} { allow update: if sesion(); }')).toEqual(['escritura_sin_dueno']);
  });
  it('detecta al que se declara dueño en los datos que envía, solo en update', () => {
    const cond = 'if sesion() && request.auth.uid == request.resource.data.uid;';
    expect(reglas(`match /tramites/{t} { allow update: ${cond} }`)).toEqual(['escritura_sin_dueno']);
    expect(reglas(`match /tramites/{t} { allow create: ${cond} }`)).toEqual([]);
  });
  it('basta una rama abierta de un || o de un ternario', () => {
    expect(reglas(`match /perfiles/{p} { allow update: if dueno(p) || request.resource.data.rol == 'familiar'; }`)).toEqual(['escritura_sin_dueno']);
    expect(reglas(`match /perfiles/{p} { allow update: if request.resource.data.x == 1 ? dueno(p) : sesion(); }`)).toEqual(['escritura_sin_dueno']);
    expect(reglas(`match /perfiles/{p} { allow update: if request.resource.data.x == 1 ? dueno(p) : dueno(p); }`)).toEqual([]);
  });
  it('detecta lectura sensible y saldo autoasignable', () => {
    expect(reglas('match /perfiles_salud/{c} { allow get: if sesion(); }')).toEqual(['lectura_sensible_abierta']);
    expect(reglas('match /puntos/{u} { allow write: if dueno(u); }')).toEqual(['saldo_autoasignable']);
  });
  it('acepta un canje atómico y borrar el saldo propio, no fijarlo', () => {
    expect(reglas('match /puntos/{u} { allow delete: if dueno(u); }')).toEqual([]);
    expect(reglas('match /puntos/{u} { allow update: if dueno(u) && getAfter(/canjes/x).data.cost == 5; }')).toEqual([]);
    expect(reglas('match /puntos/{u} { allow update: if dueno(u) && request.resource.data.total >= 0; }')).toEqual(['saldo_autoasignable']);
  });
  it('un valor comodín junto al uid no identifica a nadie', () => {
    const cond = "allow create: if sesion() && request.resource.data.keys().hasOnly(['uid']) && request.resource.data.uid in ['ANONIMO', request.auth.uid];";
    expect(reglas(`match /citas/{c} { ${cond} }`)).toEqual(['escritura_sin_dueno']);
    expect(reglas(`match /auditorias_ciudadanas/{auditId} { ${cond} }`)).toEqual([]);
  });
  it('el buzón público solo exime crear con campos acotados', () => {
    expect(reglas('match /auditorias_ciudadanas/{auditId} { allow create: if sesion(); }')).toEqual(['escritura_sin_dueno']);
    expect(reglas('match /auditorias_ciudadanas/{auditId} { allow read, update: if sesion(); }')).toEqual(['escritura_sin_dueno', 'lectura_sensible_abierta']);
  });
  it('marcas de confianza: exige comprobarlas, no solo admitirlas', () => {
    const con = (x) => reglas(`match /users/{u} { allow update: if dueno(u) && request.resource.data.keys().hasOnly(['role']) ${x}; }`);
    expect(con('')).toEqual(['privilegio_autoasignable']);
    expect(con("&& !request.resource.data.diff(resource.data).affectedKeys().hasAny(['role'])")).toEqual([]);
    expect(con("&& request.resource.data.diff(resource.data).affectedKeys().hasAny(['role'])")).toEqual(['privilegio_autoasignable']);
    expect(con("&& request.resource.data.get('role', '') == 'citizen'")).toEqual([]);
  });
  it('ignora reglas comentadas', () => {
    expect(reglas('// match /x/{y} { allow write: if true; }')).toEqual([]);
  });
});

describe('secretos', () => {
  // Armados en partes para que este archivo no contenga ningún patrón.
  const google = 'AI' + 'za' + 'Sy0123456789abcdefghijKLMNOPQRSTUVW';
  it('detecta sin revelar el valor', () => {
    const h = analizar(new Map([['a.txt', `k=${google}`]])).filter((x) => x.rule === 'secreto_versionado');
    expect(h).toHaveLength(1);
    expect(JSON.stringify(h)).not.toContain(google);
  });
  it('permite solo la llave web declarada de Firebase', () => {
    const cfg = ['firebase-applet-config.json', JSON.stringify({ apiKey: google })];
    expect(analizar(new Map([cfg])).some((x) => x.rule === 'secreto_versionado')).toBe(false);
  });
  it('distingue service_role de anon', () => {
    const jwt = (role) => ['eyJhbGciOiJIUzI1NiJ9', Buffer.from(JSON.stringify({ role })).toString('base64url'), 'x'.repeat(30)].join('.');
    expect(buscarSecretos(jwt('service_role'))).toHaveLength(1);
    expect(buscarSecretos(jwt('anon'))).toHaveLength(0);
  });
  it('verifica el dígito de la CURP', () => {
    expect(curpValida('XEXX010101HNEXXXA4')).toBe(true);
    expect(curpValida('XEXX010101HNEXXXA5')).toBe(false);
  });
});

describe('otras capas', () => {
  it('servidor: ruta abierta, auditoría inventada y pago sin tope', () => {
    const s = (r) => `import e from "express";\n${r}`;
    expect(reglasDe('server.ts', s('app.delete("/x", (q, r) => { borrar(q); });'))).toEqual(['ruta_sin_autenticacion']);
    expect(reglasDe('server.ts', s('app.delete("/x", async (q, r) => { await verifyIdToken(q); borrar(q); });'))).toEqual([]);
    expect(reglasDe('server.ts', s('app.post("/ia", (q, r) => { try { ai.generateContent() } catch (e) { r.json({ score: 95 }) } });'))).toContain('verde_falso');
    expect(reglasDe('server.ts', s('app.post("/p", (q, r) => { paymentIntents.create({ amount }) });'))).toContain('pago_sin_tope');
  });
  it('funciones: exige envoltorio, límite, tope y código', () => {
    expect(reglasDe('netlify/functions/x.js', "exports.handler = async (e) => { if (e.httpMethod !== 'POST') return; };").sort())
      .toEqual(['funcion_sin_autenticacion', 'funcion_sin_envoltorio', 'funcion_sin_limite', 'funcion_sin_tope_cuerpo']);
  });
  it('SQL: RLS puede activarse en otra migración', () => {
    const a = ['m/1.sql', 'create table public.t (id int);'];
    expect(analizar(new Map([a])).some((h) => h.rule === 'tabla_sin_rls')).toBe(true);
    expect(analizar(new Map([a, ['m/2.sql', 'alter table public.t enable row level security;']])).some((h) => h.rule === 'tabla_sin_rls')).toBe(false);
  });
  it('SQL: cuenta la última versión de una función', () => {
    const f = (cuerpo) => `create function public.voto() returns int language sql security definer set search_path = '' as $$ ${cuerpo} $$;`;
    const abierta = ['m/1.sql', `${f('insert into v values (1)')} grant execute on function public.voto to anon;`];
    const regla = (...m) => analizar(new Map(m)).filter((h) => h.rule === 'escritura_anonima_por_funcion').map((h) => h.archivo);
    expect(regla(abierta)).toEqual(['m/1.sql']);
    expect(regla(abierta, ['m/2.sql', `drop function public.voto(); ${f('insert into v values (auth.uid())')} grant execute on function public.voto to authenticated;`])).toEqual([]);
    expect(regla(abierta, ['m/2.sql', `drop function public.voto(); ${f('insert into v values (2)')} grant execute on function public.voto to anon;`])).toEqual(['m/2.sql']);
  });
  it('navegador: distingue dato escapado de crudo', () => {
    expect(reglasDe('src/a.ts', 'x.innerHTML = `<b>${dato}</b>`;')).toEqual(['html_sin_escapar']);
    expect(reglasDe('src/a.ts', 'x.innerHTML = `<b>${esc(dato)}</b>`;')).toEqual([]);
  });
  it('workflows: inyección y permisos', () => {
    expect(reglasDe('.github/workflows/a.yml', 'run: echo ${{ github.event.issue.title }}').sort()).toEqual(['workflow_inyectable', 'workflow_sin_permisos']);
  });
  it('avisa si borran una defensa', () => {
    const h = analizar(new Map());
    expect(h.every((x) => x.rule === 'defensa_borrada')).toBe(true);
    expect(semaforo(h)).toBe('ROJO');
    expect(semaforo([])).toBe('VERDE');
  });
});
