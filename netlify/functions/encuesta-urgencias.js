// /.netlify/functions/encuesta-urgencias
// Encuesta anónima de marIA para personal de urgencias.
// POST { rol, estado, papeles[], copias|null, falta, qr, traba }
//   Solo opciones cerradas y dos textos cortos; de los textos se tachan
//   CURP, correos y teléfonos. Con la respuesta se guarda la fecha (sin
//   hora) y NADA de IP; el límite contra abuso cuenta aparte (lib/rate).
// GET  Totales. Con menos de MIN_PUBLICO respuestas solo se dice cuántas
//   van. Los textos libres y el detalle exigen el código de moderación
//   (Authorization: Bearer).
'use strict';

const crypto = require('crypto');
const util = require('./lib/util');
const storeLib = require('./lib/store');
const codes = require('./lib/codes');
const rate = require('./lib/rate');
const security = require('./lib/security');
const { withHandler, rateLimitResponse } = require('./lib/handler');

const PREFIX = 'encuesta/urgencias/';
const MIN_PUBLICO = 10;
const MAX_COPIAS = 15; // 15 significa «15 o más»
const MAX_TEXTO = 200;
const HORA = 60 * 60 * 1000;

const ROLES = ['Enfermería', 'Médico', 'Practicante o interno', 'Trabajo social o admisión', 'Otro'];
const PAPELES = ['CURP', 'INE', 'Comprobante de domicilio', 'Carnet o afiliación', 'Credencial de Salud', 'Acta de nacimiento', 'Ninguno si es urgencia'];
const QR = ['Sí', 'Tal vez', 'No'];
const ESTADOS = ['Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México', 'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas', 'Prefiero no decir'];

function limpiar(texto) {
  return util
    .cleanText(texto, 1000)
    .replace(/[A-Z]{4}\d{6}[HMX][A-Z]{5}[A-Z0-9]\d/gi, '[dato quitado]')
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[dato quitado]')
    .replace(/\+?\d(?:[\s().-]*\d){7,}/g, '[dato quitado]')
    .slice(0, MAX_TEXTO);
}

function contar(filas, campo, opciones) {
  const out = {};
  for (const o of opciones) out[o] = 0;
  for (const f of filas) for (const v of [].concat(f[campo] || [])) if (v in out) out[v] += 1;
  return out;
}

function resumir(filas) {
  const copias = filas.map((f) => f.copias).filter((n) => typeof n === 'number').sort((a, b) => a - b);
  const m = copias.length >> 1;
  return {
    rol: contar(filas, 'rol', ROLES),
    estado: contar(filas, 'estado', ESTADOS),
    papeles: contar(filas, 'papeles', PAPELES),
    qr: contar(filas, 'qr', QR),
    copias: {
      respuestas: copias.length,
      mediana: copias.length ? (copias.length % 2 ? copias[m] : (copias[m - 1] + copias[m]) / 2) : null,
      maximo: copias.length ? copias[copias.length - 1] : null,
    },
  };
}

// La página y la función viven en el mismo sitio: se acepta el Origin que
// coincide con el Host, también en las versiones de prueba de Netlify.
function mismoSitio(event) {
  const h = event.headers || {};
  const origen = h.origin || h.Origin;
  const host = h.host || h.Host;
  return Boolean(host) && origen === 'https://' + host;
}

async function leerTodas(store) {
  const { blobs } = await store.list({ prefix: PREFIX });
  const filas = [];
  for (let i = 0; i < (blobs || []).length; i += 25) {
    const lote = blobs.slice(i, i + 25).map((b) => store.get(b.key, { type: 'json' }).catch(() => null));
    filas.push(...(await Promise.all(lote)).filter(Boolean));
  }
  return filas;
}

exports.handler = withHandler(async (event, _context, cors) => {
  const origin = cors.allowedOrigin;
  const store = storeLib.getStore();
  const ip = security.getClientIp(event);

  if (event.httpMethod === 'GET') {
    const limite = await rate.checkRateLimit(store, 'encuesta-ver', ip, 30, 60 * 1000);
    if (!limite.allowed) return rateLimitResponse(limite.retryAfter, origin);
    const token = security.getBearerToken(event);
    if (token) {
      const check = codes.verifyModCode(token);
      if (check.reason === 'config') return util.errorResponse(503, 'Configuración incompleta.', origin);
      if (!check.ok) return util.errorResponse(401, 'El código no es válido.', origin);
    }
    const filas = await leerTodas(store);
    const body = { total: filas.length, minimo: MIN_PUBLICO };
    if (token || filas.length >= MIN_PUBLICO) body.resumen = resumir(filas);
    if (token) body.respuestas = filas;
    return util.okResponse(body, 200, origin, { 'Cache-Control': 'no-store' });
  }

  if (event.httpMethod !== 'POST') return util.errorResponse(405, 'Método no permitido.', origin);
  if (!cors.allowed && !mismoSitio(event)) return util.errorResponse(403, 'Origen no permitido.', origin);

  const parsed = security.requireBody(event, 8 * 1024);
  if (parsed.error) return util.errorResponse(parsed.error.status, 'No se pudo leer tu respuesta.', origin);
  const b = parsed.value;
  if (!b || typeof b !== 'object' || Array.isArray(b)) {
    return util.errorResponse(400, 'No se pudo leer tu respuesta.', origin);
  }
  if (!ROLES.includes(b.rol)) return util.errorResponse(400, 'Falta decir cuál es tu trabajo.', origin);

  const conCopias = Number.isInteger(b.copias) && b.copias >= 0 && b.copias <= MAX_COPIAS;
  const fila = {
    rol: b.rol,
    estado: ESTADOS.includes(b.estado) ? b.estado : null,
    papeles: Array.isArray(b.papeles) ? PAPELES.filter((p) => b.papeles.includes(p)) : [],
    copias: conCopias ? b.copias : null,
    falta: limpiar(b.falta),
    qr: QR.includes(b.qr) ? b.qr : null,
    traba: limpiar(b.traba),
    fecha: new Date().toISOString().slice(0, 10),
  };

  // Tope amplio: en un hospital muchas personas comparten la misma IP.
  const limite = await rate.checkRateLimit(store, 'encuesta', ip, 30, HORA);
  if (!limite.allowed) return rateLimitResponse(limite.retryAfter, origin);

  await store.set(PREFIX + crypto.randomUUID() + '.json', JSON.stringify(fila), { contentType: 'application/json' });
  return util.okResponse({}, 201, origin);
});
