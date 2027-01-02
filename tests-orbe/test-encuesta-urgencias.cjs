// node tests-orbe/test-encuesta-urgencias.cjs — store en memoria, sin red.
'use strict';
const assert = require('assert');
const path = require('path');
const FN = path.join(__dirname, '..', 'netlify', 'functions');
const storeLib = require(path.join(FN, 'lib', 'store'));
const codes = require(path.join(FN, 'lib', 'codes'));
const { handler } = require(path.join(FN, 'encuesta-urgencias'));

process.env.ORBE_CODE_PEPPER = 'pepper-de-prueba';
process.env.ORBE_ALLOWED_ORIGINS = 'https://sitio.test';
const MOD = codes.newModCode();
process.env.ORBE_MOD_CODE_HASH = codes.hashCode(MOD);

const mem = new Map();
storeLib.setStoreOverride({
  get: async (k, o) => (mem.has(k) ? (o && o.type === 'json' ? JSON.parse(mem.get(k)) : mem.get(k)) : null),
  set: async (k, v) => void mem.set(k, v),
  list: async ({ prefix }) => ({ blobs: [...mem.keys()].filter((k) => k.startsWith(prefix)).map((key) => ({ key })) }),
  delete: async (k) => void mem.delete(k),
});
const call = async (httpMethod, body, h, ip) => {
  const r = await handler({ httpMethod, headers: { 'x-forwarded-for': ip || '1.1.1.1', ...h }, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) }, {});
  return { s: r.statusCode, j: JSON.parse(r.body) };
};
const filas = () => [...mem].filter(([k]) => k.startsWith('encuesta/')).map(([, v]) => JSON.parse(v));
const ok = { rol: 'Enfermería', estado: 'Nayarit', papeles: ['CURP', 'INE'], copias: 8, falta: 'alergias', qr: 'Sí', traba: 'copias' };

(async () => {
  assert.equal((await call('POST', { ...ok, rol: 'x' })).s, 400);
  assert.equal((await call('POST', 'no-json')).s, 400);
  assert.equal((await call('POST', 'null')).s, 400);
  assert.equal((await call('POST', { ...ok, traba: 'a'.repeat(9000) })).s, 413);
  assert.equal((await call('POST', ok, { origin: 'https://otro.test' })).s, 403);
  assert.equal((await call('POST', ok, { origin: 'https://otro.test', host: 'previa.test' })).s, 403);
  assert.equal((await call('PUT', ok)).s, 405);
  assert.equal(filas().length, 0);

  assert.equal((await call('POST', { ...ok, extra: 'x', copias: 99, estado: '<b>', papeles: ['CURP', 'CURP', '<b>'], falta: 'CURP AAAA000101HNTBBB09, 311 000 00 00, a@b.mx' }, { origin: 'https://sitio.test' })).s, 201);
  const f = filas()[0];
  assert.deepEqual(Object.keys(f).sort(), ['copias', 'estado', 'falta', 'fecha', 'papeles', 'qr', 'rol', 'traba']);
  assert.equal(f.copias, null);
  assert.equal(f.estado, null);
  assert.deepEqual(f.papeles, ['CURP']);
  assert.match(f.fecha, /^\d{4}-\d\d-\d\d$/);
  assert.ok(!/AAAA|311|@/.test(f.falta), f.falta);

  let g = await call('GET');
  assert.deepEqual([g.j.total, g.j.resumen, g.j.respuestas], [1, undefined, undefined]);
  for (let i = 0; i < 9; i++) assert.equal((await call('POST', { ...ok, copias: i })).s, 201);
  g = await call('GET');
  assert.equal(g.j.total, 10);
  assert.equal(g.j.resumen.papeles.CURP, 10);
  assert.equal(g.j.resumen.copias.mediana, 4);
  assert.equal(g.j.respuestas, undefined);
  assert.equal((await call('GET', undefined, { authorization: 'Bearer MOD-MALO' })).s, 401);
  assert.equal((await call('GET', undefined, { authorization: 'Bearer ' + MOD })).j.respuestas.length, 10);

  assert.equal((await call('POST', ok, { origin: 'https://previa.test', host: 'previa.test' }, '3.3.3.3')).s, 201);

  let s;
  for (let i = 0; i < 31; i++) s = (await call('POST', ok, {}, '2.2.2.2')).s;
  assert.equal(s, 429);
  assert.ok(![...mem].some(([k, v]) => /2\.2\.2\.2/.test(k + v)), 'IP en claro');
  console.log('Encuesta de urgencias: todo pasó');
})().catch((e) => { console.error(e); process.exit(1); });
