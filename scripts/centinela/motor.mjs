// Centinela ORBE — motor determinista de seguridad (hermano de Lente ORBE).
// Lente ORBE verifica DATOS; Centinela verifica SEGURIDAD.
// No es IA: misma entrada, misma salida. Solo lee y reporta; la decisión es
// humana. Nunca imprime el valor de un secreto ni de un dato personal.
//
// analizar(archivos) recibe un Map ruta -> texto y devuelve hallazgos con la
// misma forma que Lente ORBE: {rule, severity, entity, found, expected,
// evidence, suggestedAction} más {capa, archivo, linea, huella}.
import { createHash } from 'node:crypto';

export const VERSION = '0.2.0';

const lineaDe = (texto, i) => texto.slice(0, i).split('\n').length;
const esPrueba = (ruta) => /(^|\/)(tests?-?[^/]*|__tests__)\/|\.test\.\w+$/.test(ruta);

function hallazgo(capa, rule, severity, archivo, linea, entity, found, expected, evidence, suggestedAction) {
  // La huella no lleva número de línea: mover código no crea un hallazgo nuevo.
  const huella = createHash('sha256').update([rule, archivo, entity].join('|')).digest('hex').slice(0, 16);
  return { capa, rule, severity, archivo, linea, entity, found, expected, evidence, suggestedAction, huella };
}

// Blanquea comentarios // y /* */ respetando cadenas y conservando posiciones.
export function sinComentarios(t) {
  let out = '';
  let comilla = null;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (comilla) {
      out += c;
      if (c === '\\' && i + 1 < t.length) out += t[++i];
      else if (c === comilla || (c === '\n' && comilla !== '`')) comilla = null;
    } else if (c === '"' || c === "'" || c === '`') {
      comilla = c;
      out += c;
    } else if (c === '/' && (t[i + 1] === '/' || t[i + 1] === '*')) {
      const bloque = t[i + 1] === '*';
      let fin = t.indexOf(bloque ? '*/' : '\n', i + 2);
      fin = fin === -1 ? t.length : fin + (bloque ? 2 : 0);
      out += t.slice(i, fin).replace(/[^\n]/g, ' ');
      i = fin - 1;
    } else out += c;
  }
  return out;
}

function cierre(t, i) {
  const pares = { '(': ')', '{': '}', '[': ']' };
  const abre = t[i];
  let n = 0;
  let comilla = null;
  for (let j = i; j < t.length; j++) {
    const c = t[j];
    if (comilla) {
      if (c === '\\') j++;
      else if (c === comilla) comilla = null;
    } else if (c === '"' || c === "'" || c === '`') comilla = c;
    else if (c === abre) n++;
    else if (c === pares[abre] && --n === 0) return j;
  }
  return t.length - 1;
}

// ---------------------------------------------------------------- Secretos
const SECRETOS = [
  ['Llave de Google', /AIza[0-9A-Za-z_-]{35}/g],
  ['Llave secreta de Stripe', /\b(?:sk|rk)_(?:live|test)_[0-9A-Za-z]{16,}/g],
  ['Secreto de webhook de Stripe', /\bwhsec_[0-9A-Za-z]{24,}/g],
  ['Token de GitHub', /\b(?:gh[pousr]_[0-9A-Za-z]{36,}|github_pat_[0-9A-Za-z_]{50,})/g],
  ['Llave de AWS', /\bAKIA[0-9A-Z]{16}\b/g],
  ['Llave de Anthropic u OpenAI', /\bsk-(?:ant|proj)-[0-9A-Za-z_-]{20,}/g],
  ['Llave secreta de Supabase', /\bsb_secret_[0-9A-Za-z_-]{20,}/g],
  ['Llave de ElevenLabs', /\bsk_[0-9a-f]{48}\b/g],
  ['Token de Netlify', /\bnfp_[0-9A-Za-z]{30,}/g],
  ['Token de Slack', /\bxox[abprs]-[0-9A-Za-z-]{10,}/g],
  ['Llave privada', /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----/g],
  ['Código ORBE de dependencia, autor o moderación',
    /\b(?:DEP-[A-Z]+-[0-9A-HJKMNP-TV-Z]{5}-[0-9A-HJKMNP-TV-Z]{5}|AUT-(?:[0-9A-HJKMNP-TV-Z]{5}-){3}[0-9A-HJKMNP-TV-Z]|MOD-[0-9A-HJKMNP-TV-Z]{16})\b/g],
];

// Devuelve [{tipo, indice, valor}]. `valor` es solo para comparar: no se reporta.
export function buscarSecretos(texto, permitidos = new Set()) {
  const res = [];
  for (const [tipo, re] of SECRETOS) {
    for (const m of texto.matchAll(re)) {
      const cuerpo = m[0].replace(/^[A-Za-z]+[-_]/, '');
      if (!permitidos.has(m[0]) && !/^(.)\1+$/.test(cuerpo.replace(/[-_]/g, '')) && !/X{5}/.test(m[0])) {
        res.push({ tipo, indice: m.index, valor: m[0] });
      }
    }
  }
  // Un JWT de Supabase solo es secreto si su rol es service_role.
  for (const m of texto.matchAll(/\beyJ[\w-]+\.(eyJ[\w-]+)\.[\w-]{20,}/g)) {
    try {
      const rol = JSON.parse(Buffer.from(m[1], 'base64url').toString()).role;
      if (rol === 'service_role') res.push({ tipo: 'Llave service_role de Supabase', indice: m.index, valor: m[0] });
    } catch { /* no es un JWT */ }
  }
  return res;
}

// La llave web de Firebase es pública por diseño (docs/CI_OPERATING_MODEL.md).
export function llavesPermitidas(archivos) {
  try {
    return new Set([JSON.parse(archivos.get('firebase-applet-config.json')).apiKey].filter(Boolean));
  } catch { return new Set(); }
}

export function curpValida(c) {
  const abc = '0123456789ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
  const suma = [...c.slice(0, 17)].reduce((s, x, i) => s + abc.indexOf(x) * (18 - i), 0);
  return (10 - (suma % 10)) % 10 === Number(c[17]);
}

function revisarSecretos(archivos) {
  const out = [];
  const permitidas = llavesPermitidas(archivos);
  for (const [ruta, texto] of archivos) {
    if (/(^|\/)\.env(\.|$)/.test(ruta) && !ruta.endsWith('.env.example')) {
      out.push(hallazgo('secretos', 'env_versionado', 'ERROR', ruta, 1, ruta, 'archivo .env versionado',
        'variables solo en el servidor', 'Cualquiera con acceso al repositorio lee el archivo.',
        'Sacarlo del repositorio y rotar todo lo que contenga.'));
    }
    buscarSecretos(texto, permitidas).forEach((s) => {
      // La marca corta distingue dos secretos del mismo tipo sin revelarlos.
      const marca = createHash('sha256').update(s.valor).digest('hex').slice(0, 8);
      out.push(hallazgo('secretos', 'secreto_versionado', 'ERROR', ruta, lineaDe(texto, s.indice), `${s.tipo} #${marca}`,
        `${s.tipo} (valor oculto)`, 'ningún secreto en el repositorio', 'El patrón coincide con una credencial real.',
        'Rotar la credencial primero; borrarla del archivo no basta, queda en el historial.'));
    });
    if (esPrueba(ruta)) continue;
    const curps = [...texto.matchAll(/\b[A-Z][AEIOUX][A-Z]{2}\d{6}[HMX][A-Z]{5}[0-9A-Z]\d\b/g)].filter((m) => curpValida(m[0]));
    if (curps.length) {
      out.push(hallazgo('privacidad', 'curp_en_repositorio', 'WARNING', ruta, lineaDe(texto, curps[0].index), 'CURP',
        `${curps.length} CURP con dígito verificador válido (oculta)`, 'ningún dato personal real en el repositorio',
        'El dígito verificador cuadra: puede ser de una persona real.', 'Reemplazar por una CURP de ejemplo inválida.'));
    }
  }
  return out;
}

// ------------------------------------------------- Reglas de Firebase
// Pregunta central: ¿existe un camino que autorice sin comprobar QUIÉN eres
// respecto del documento? Con sesión anónima, "tener sesión" es "cualquiera".
function partir(expr, op) {
  const partes = [];
  let ini = 0;
  for (let i = 0; i < expr.length; i++) {
    if ('([{'.includes(expr[i]) || expr[i] === '"' || expr[i] === "'") {
      if ('([{'.includes(expr[i])) i = cierre(expr, i);
      else {
        const q = expr[i++];
        while (i < expr.length && expr[i] !== q) i += expr[i] === '\\' ? 2 : 1;
      }
    } else if (expr.startsWith(op, i)) {
      partes.push(expr.slice(ini, i));
      i += op.length - 1;
      ini = i + 1;
    }
  }
  partes.push(expr.slice(ini));
  return partes;
}

function arbol(expr) {
  expr = expr.trim();
  while (expr[0] === '(' && cierre(expr, 0) === expr.length - 1) expr = expr.slice(1, -1).trim();
  const cond = partir(expr, '?');
  if (cond.length > 1) {
    const [si, ...no] = partir(cond.slice(1).join('?'), ':');
    const c = arbol(cond[0]);
    return { o: [{ y: [c, arbol(si)] }, { y: [c, arbol(no.join(':'))] }] };
  }
  const o = partir(expr, '||');
  if (o.length > 1) return { o: o.map(arbol) };
  const y = partir(expr, '&&');
  if (y.length > 1) return { y: y.map(arbol) };
  return { hoja: expr };
}

function expandir(expr, funciones, prof = 0) {
  if (prof > 8) return expr;
  let out = '';
  for (let i = 0; i < expr.length; i++) {
    const m = /^[A-Za-z_]\w*(?=\s*\()/.exec(expr.slice(i));
    const libre = i === 0 || !/[\w.$]/.test(expr[i - 1]);
    if (m && libre && funciones.has(m[0])) {
      const f = funciones.get(m[0]);
      const ab = expr.indexOf('(', i);
      const ce = cierre(expr, ab);
      const args = partir(expr.slice(ab + 1, ce), ',').map((a) => a.trim());
      let cuerpo = f.cuerpo;
      f.params.forEach((p, k) => {
        cuerpo = cuerpo.replace(new RegExp(`(?<![\\w.'"])${p}(?![\\w'"])`, 'g'), () => args[k] ?? p);
      });
      out += `(${expandir(cuerpo, funciones, prof + 1)})`;
      i = ce;
    } else if (m) {
      out += m[0];
      i += m[0].length - 1;
    } else out += expr[i];
  }
  return out;
}

function hojaLigada(h, op) {
  if (/^false$/.test(h)) return true;
  if (/personal_salud\//.test(h)) return true; // credencial validada en el servidor
  if (!/request\.auth\.(uid|token)/.test(h)) return false;
  // `x in ['ANONIMO', request.auth.uid]` admite un valor que no identifica a nadie.
  if (/\bin\s*\[[^\]]*['"][^\]]*\]/.test(h)) return false;
  // En update, comparar solo contra los datos que MANDA el cliente no prueba
  // propiedad: el atacante escribe su propio uid.
  const cliente = /^request\.resource\.data[\w.]*\s*==\s*request\.auth\.uid$|^request\.auth\.uid\s*==\s*request\.resource\.data[\w.]*$/;
  return !(op === 'update' && cliente.test(h));
}
function ligado(n, op) {
  if (n.o) return n.o.every((x) => ligado(x, op));
  if (n.y) return n.y.some((x) => ligado(x, op));
  return hojaLigada(n.hoja, op);
}

// Buzones donde escribir sin identificarse es el propósito. Solo se admite
// `create`, y solo si la regla acota los campos; leer nunca queda exento.
const BUZONES_PUBLICOS = new Set(['/auditorias_ciudadanas/{auditId}']);

const SENSIBLE = /salud|user|usuario|expediente|tramite|perfil|cita|consulta|documento|acceso|pago|puntos|canje|personal|audit/i;
const VALOR = /punto|saldo|credito|canje|recompensa/i;

export function revisarReglas(ruta, original) {
  const out = [];
  const texto = sinComentarios(original);
  const funciones = new Map();
  for (const m of texto.matchAll(/function\s+(\w+)\s*\(([^)]*)\)\s*\{/g)) {
    const ab = m.index + m[0].length - 1;
    const cuerpo = texto.slice(ab + 1, cierre(texto, ab)).replace(/^\s*return\s+/, '').replace(/;\s*$/, '');
    funciones.set(m[1], { params: m[2].split(',').map((p) => p.trim()).filter(Boolean), cuerpo });
  }
  const bloques = [];
  for (const m of texto.matchAll(/match\s+(\/\S+)\s*\{/g)) {
    bloques.push({ path: m[1], ini: m.index, fin: cierre(texto, m.index + m[0].length - 1) });
  }
  for (const m of texto.matchAll(/allow\s+([\w,\s]+?)\s*(?::\s*if\s+([\s\S]*?))?;/g)) {
    const col = bloques.filter((b) => b.ini < m.index && m.index < b.fin)
      .map((b) => b.path).filter((p) => !/\{database\}|\{bucket\}/.test(p)).join('') || '/';
    const expr = expandir(m[2] ?? 'true', funciones).replace(/\s+/g, ' ');
    const a = arbol(expr);
    const linea = lineaDe(texto, m.index);
    const ops = m[1].split(',').map((x) => x.trim())
      .flatMap((x) => (x === 'write' ? ['create', 'update', 'delete'] : x === 'read' ? ['get', 'list'] : [x]));
    // En Storage, escribir siempre puede sobrescribir un archivo existente.
    const escrituras = ops.filter((x) => ['create', 'update', 'delete'].includes(x));
    const buzon = BUZONES_PUBLICOS.has(col) && /hasOnly\(\[/.test(expr) && /request\.auth != null/.test(expr);
    const sueltas = escrituras.filter((x) => !ligado(a, x) && !(x === 'create' && buzon));
    if (sueltas.length) {
      const alta = sueltas.some((x) => x !== 'create') || SENSIBLE.test(col);
      const acotada = /affectedKeys\(\)\s*\.hasOnly/.test(expr) && !sueltas.includes('create') &&
        a.y !== undefined && !SENSIBLE.test(col);
      out.push(hallazgo('reglas', 'escritura_sin_dueno', alta && !acotada ? 'ERROR' : 'WARNING', ruta, linea,
        `${col} [${sueltas.join(',')}]`, 'hay un camino que autoriza sin comprobar dueño ni rol',
        'toda escritura ligada al dueño guardado o a un rol',
        'Basta una sesión (que puede ser anónima) o declararse dueño en los datos enviados.',
        'Exigir resource.data.<dueño> == request.auth.uid o un rol, e impedir cambiar el campo del dueño.'));
    }
    const lecturas = ops.filter((x) => ['get', 'list'].includes(x));
    if (lecturas.length && SENSIBLE.test(col) && !ligado(a, 'get')) {
      out.push(hallazgo('reglas', 'lectura_sensible_abierta', 'ERROR', ruta, linea, `${col} [${lecturas.join(',')}]`,
        'colección sensible legible sin comprobar quién pregunta', 'lectura solo para el titular o un rol autorizado',
        'Conocer o adivinar el identificador basta para leer el documento.',
        'Limitar al titular o a personal con rol; exponer aparte solo lo mínimo.'));
    }
    // Borrar el saldo propio no regala nada; y getAfter() ata el cambio a otro
    // documento del mismo lote (canje y descuento juntos o ninguno).
    if (escrituras.some((x) => x !== 'delete') && VALOR.test(col) && ligado(a, 'update') &&
        /request\.auth\.uid == \w+/.test(expr) && !/getAfter\(/.test(expr)) {
      out.push(hallazgo('reglas', 'saldo_autoasignable', 'ERROR', ruta, linea, col,
        'el propio beneficiario escribe su saldo', 'saldos modificados solo por el servidor',
        'El titular puede fijarse cualquier cantidad desde el navegador.',
        'Dejar lectura al titular y mover la escritura al servidor.'));
    }
    if (escrituras.length) {
      const campos = [...expr.matchAll(/hasOnly\((\[[^\]]*\])/g)].flatMap((x) => [...x[1].matchAll(/'(\w+)'/g)].map((y) => y[1]));
      const libres = [...new Set(campos)].filter((c) => /verified|verificad|isadmin|^role$|^rol$/i.test(c) &&
        // Comprobado por valor, exigido ausente, o vetado entre los campos que cambian.
        !new RegExp(`\\.${c}\\b|\\.get\\('${c}'|!\\s*\\('${c}' in |!request\\.resource\\.data\\.diff\\(resource\\.data\\)\\.affectedKeys\\(\\) ?\\.hasAny\\(\\[[^\\]]*'${c}'`).test(expr));
      if (libres.length) {
        out.push(hallazgo('reglas', 'privilegio_autoasignable', 'ERROR', ruta, linea, `${col} [${ops.join(',')}] ${libres.join(',')}`,
          `el usuario puede escribir: ${libres.join(', ')}`, 'marcas de confianza escritas solo por un rol autorizado',
          'La regla admite el campo pero nunca comprueba su valor.', 'Impedir que el titular cambie ese campo.'));
      }
    }
  }
  return out;
}

// --------------------------------------------------- Servidor y funciones
const AUTENTICA = /verifyIdToken|requireAuth|authenticate|headers\.authorization|getBearerToken|constructEvent/;

function revisarExpress(ruta, original) {
  const out = [];
  const t = sinComentarios(original);
  if (!/from ['"]express['"]|require\(['"]express['"]\)/.test(t)) return out;
  const limite = /express-rate-limit|rateLimit\(/.test(t);
  for (const m of t.matchAll(/\bapp\.(post|put|patch|delete)\(\s*(['"`])([^'"`]+)\2/g)) {
    const cuerpo = t.slice(m.index, cierre(t, m.index + m[0].indexOf('(')) + 1);
    const linea = lineaDe(t, m.index);
    const id = `${m[1].toUpperCase()} ${m[3]}`;
    const costosa = /generateContent|paymentIntents/.test(cuerpo);
    if (!costosa && !AUTENTICA.test(cuerpo)) {
      out.push(hallazgo('servidor', 'ruta_sin_autenticacion', 'ERROR', ruta, linea, id, 'ruta que modifica datos sin pedir identidad',
        'token verificado y rol antes de modificar', 'El manejador no verifica ninguna credencial.',
        'Verificar el token de Firebase y el rol antes de tocar datos.'));
    }
    if (costosa && !limite) {
      out.push(hallazgo('servidor', 'ruta_costosa_sin_limite', 'WARNING', ruta, linea, id, 'llama a un servicio de paga sin límite de uso',
        'límite por IP o por usuario', 'Un script puede agotar la cuota o generar cargos.', 'Agregar límite de solicitudes.'));
    }
    if (/paymentIntents\.create/.test(cuerpo) && (!/amount\s*>=?\s*[\w]/.test(cuerpo) || !/includes\(\s*\w*currency|currency\s*!==/.test(cuerpo))) {
      out.push(hallazgo('servidor', 'pago_sin_tope', 'ERROR', ruta, linea, id, 'monto máximo o divisa sin validar',
        'monto de $1 a $100,000 MXN y divisa en lista blanca', 'PROTOCOLO_SEGURIDAD §5 lo exige y el código no lo cumple.',
        'Validar tope y lista de divisas en el servidor.'));
    }
    const catchs = [...cuerpo.matchAll(/catch\s*(?:\([^)]*\))?\s*\{/g)].map((c) => {
      const ab = c.index + c[0].length - 1;
      return cuerpo.slice(ab, cierre(cuerpo, ab));
    });
    if (catchs.some((c) => /\b(score|sovereigntyIndex)\s*:\s*\d+|level\s*:\s*["']LOW/.test(c))) {
      out.push(hallazgo('servidor', 'verde_falso', 'ERROR', ruta, linea, id, 'al fallar responde una auditoría aprobatoria inventada',
        'al fallar, decir que no hay resultado', 'El bloque catch devuelve puntajes fijos como si se hubiera analizado.',
        'Responder 503 "análisis no disponible", sin puntaje.'));
    }
    if (catchs.some((c) => /\.(json|send)\([^)]*\b(error|err|e)\.(message|stack)/.test(c))) {
      out.push(hallazgo('servidor', 'error_interno_expuesto', 'WARNING', ruta, linea, id, 'devuelve el mensaje interno del error',
        'mensaje genérico', 'Los mensajes internos revelan detalles del sistema.', 'Registrar en el servidor y responder genérico.'));
    }
  }
  return out;
}

// Funciones públicas a propósito: crear un reporte y avisar de un abuso.
const FUNCIONES_PUBLICAS = new Set(['create-report', 'report-abuse']);

function revisarFuncion(ruta, original) {
  const out = [];
  const t = sinComentarios(original);
  if (!/exports\.handler|export\s+(default|const handler)/.test(t)) return out;
  const nombre = ruta.split('/').pop().replace(/\.\w+$/, '');
  const falta = (rule, sev, que, accion) => out.push(hallazgo('funciones', rule, sev, ruta, 1, nombre, `falta ${que}`,
    `${que} en toda función`, 'No se encontró la llamada en el archivo.', accion));
  if (!/withHandler\(/.test(t)) falta('funcion_sin_envoltorio', 'ERROR', 'withHandler (CORS y errores genéricos)', 'Envolver con lib/handler.withHandler.');
  if (!/checkRateLimit\(/.test(t)) falta('funcion_sin_limite', 'ERROR', 'límite de solicitudes', 'Usar lib/rate.checkRateLimit.');
  if (/['"]POST['"]/.test(t)) {
    if (!/requireBody\(/.test(t)) falta('funcion_sin_tope_cuerpo', 'ERROR', 'tope de tamaño del cuerpo', 'Usar lib/security.requireBody.');
    if (!FUNCIONES_PUBLICAS.has(nombre) && !(/getBearerToken\(/.test(t) && /\bverify\w+\(/.test(t))) {
      falta('funcion_sin_autenticacion', 'ERROR', 'verificación del código Bearer', 'Verificar con lib/codes antes de modificar.');
    }
  }
  const verifica = t.search(/\bcodes\.verify\w+\(/);
  const limita = t.search(/checkRateLimit\(/);
  if (verifica !== -1 && limita !== -1 && verifica < limita) {
    out.push(hallazgo('funciones', 'codigo_adivinable_sin_limite', 'WARNING', ruta, lineaDe(t, verifica), nombre,
      'los códigos erróneos no cuentan para el límite', 'límite antes de verificar el código',
      'La verificación ocurre antes que checkRateLimit: se puede probar códigos sin freno.',
      'Mover el límite por IP antes de verificar el código.'));
  }
  return out;
}

// --------------------------------------------------------------- Navegador
function revisarNavegador(ruta, original) {
  const out = [];
  const t = /\.html$/.test(ruta) ? original : sinComentarios(original);
  const agrega = (rule, sev, i, entidad, found, expected, ev, acc) =>
    out.push(hallazgo('navegador', rule, sev, ruta, lineaDe(t, i), entidad, found, expected, ev, acc));
  const crudos = [];
  for (const m of t.matchAll(/(?:\.(?:inner|outer)HTML\s*\+?=|insertAdjacentHTML\(\s*['"]\w+['"]\s*,|__html:)\s*/g)) {
    // Expresión hasta el ; de cierre, saltando plantillas completas.
    let j = m.index + m[0].length;
    const ini = j;
    for (; j < t.length && t[j] !== ';'; j++) {
      if (t[j] === '`' || t[j] === '(') {
        const cerrar = t[j] === '`' ? t.indexOf('`', j + 1) : cierre(t, j);
        j = cerrar === -1 ? t.length : cerrar;
      }
    }
    const inter = [...t.slice(ini, j).matchAll(/\$\{([^}]*)\}/g)].map((x) => x[1].trim())
      .filter((x) => !/^(esc|escapeHtml|DOMPurify\.sanitize|modelosLinea)\(/.test(x) && !/toLocaleString|\?\s*'[^']*'\s*:\s*'[^']*'$/.test(x));
    if (inter.length) crudos.push(m.index);
  }
  if (crudos.length) {
    agrega('html_sin_escapar', 'WARNING', crudos[0], 'innerHTML', `${crudos.length} inserciones de HTML con datos sin escapar`,
      'textContent o esc()', 'Si el dato trae etiquetas, el navegador las ejecuta.', 'Usar textContent o escapar cada valor.');
  }
  const ev = /(?<![\w.])eval\(|\bnew Function\(|document\.write\(/.exec(t);
  if (ev) agrega('codigo_dinamico', 'ERROR', ev.index, 'eval', 'ejecuta texto como código', 'sin eval', 'Convierte un dato en ejecución.', 'Eliminarlo.');
  const vit = /VITE_\w*(SECRET|SERVICE_ROLE|PRIVATE|PASSWORD)\w*/.exec(t);
  if (vit) agrega('secreto_al_navegador', 'ERROR', vit.index, vit[0], 'variable VITE_ con nombre de secreto', 'secretos solo en el servidor', 'Vite copia toda variable VITE_ al navegador.', 'Quitar el prefijo y usarla solo en el servidor.');
  if (ruta.startsWith('src/')) {
    const ia = /new (GoogleGenAI|Anthropic|OpenAI)\(/.exec(t);
    if (ia) agrega('ia_en_navegador', 'ERROR', ia.index, ia[1], 'cliente de IA en el navegador', 'IA solo desde el servidor', 'La llave viajaría al visitante.', 'Llamar a un endpoint del servidor.');
  }
  for (const m of t.matchAll(/<(?:script|link)\b[^>]*(?:src|href)=["'](https?:\/\/([^/"']+)[^"']*)["'][^>]*>/g)) {
    if (/integrity=/.test(m[0]) || /preconnect|dns-prefetch|canonical|alternate/.test(m[0]) || m[2] === 'fonts.googleapis.com') continue;
    agrega('recurso_externo_sin_integridad', 'WARNING', m.index, m[2], `carga código o estilos de ${m[2]} sin verificar`,
      'copia local o atributo integrity', 'Si ese sitio es comprometido, su código corre en la página.', 'Servirlo desde el repositorio o agregar integrity.');
  }
  return out;
}

// ---------------------------------------------------------- SQL (Supabase)
// Recibe todas las migraciones juntas: una posterior puede corregir a otra.
function revisarSql(archivos) {
  const out = [];
  const sql = archivos.map(([ruta, x]) => [ruta, x.replace(/--[^\n]*/g, (c) => ' '.repeat(c.length))]);
  const todo = sql.map((x) => x[1]).join('\n');
  let base = 0; // posición de este archivo dentro de `todo`
  for (const [ruta, t] of sql) {
    const inicio = base;
    base += t.length + 1;
    const agrega = (rule, sev, i, ent, found, expected, ev, acc) =>
      out.push(hallazgo('base_de_datos', rule, sev, ruta, lineaDe(t, i), ent, found, expected, ev, acc));
    for (const m of t.matchAll(/create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?"?(\w+)"?\s*\(/gi)) {
      if (!new RegExp(`alter\\s+table\\s+(?:only\\s+)?(?:public\\.)?"?${m[1]}"?\\s+enable\\s+row\\s+level\\s+security`, 'i').test(todo)) {
        agrega('tabla_sin_rls', 'ERROR', m.index, m[1], 'tabla sin RLS', 'RLS activo en toda tabla', 'Con la llave pública cualquiera lee y escribe.', 'enable row level security y políticas mínimas.');
      }
    }
    for (const m of t.matchAll(/create\s+policy\s+("[^"]+"|\w+)([\s\S]*?);/gi)) {
      if (/for\s+(insert|update|delete|all)\b/i.test(m[2]) && /(using|check)\s*\(\s*true\s*\)/i.test(m[2]) && !/to\s+service_role/i.test(m[2])) {
        agrega('politica_escritura_abierta', 'ERROR', m.index, m[1], 'escritura permitida a todos', 'política ligada a auth.uid()', 'La condición es siempre verdadera.', 'Ligarla al dueño.');
      }
    }
    for (const m of t.matchAll(/create\s+(?:or\s+replace\s+)?function\s+(?:public\.)?(\w+)([\s\S]*?)\bas\s+(\$\w*\$)([\s\S]*?)\3/gi)) {
      // Una migración aplicada no se edita: si otra posterior quita o
      // reemplaza la función, la que cuenta es la última.
      const despues = todo.slice(inicio + m.index + m[0].length);
      if (new RegExp(`(?:drop\\s+function\\s+(?:if\\s+exists\\s+)?|create\\s+(?:or\\s+replace\\s+)?function\\s+)(?:public\\.)?${m[1]}\\b`, 'i').test(despues)) continue;
      const definer = /security\s+definer/i.test(m[2]);
      if (definer && !/set\s+search_path/i.test(m[2]) && !new RegExp(`alter\\s+function[^;]*${m[1]}[^;]*search_path`, 'i').test(todo)) {
        agrega('definer_sin_search_path', 'ERROR', m.index, m[1], 'security definer sin search_path fijo', 'search_path fijo', 'Permite suplantar objetos con permisos elevados.', 'Agregar set search_path.');
      }
      if (definer && /\binsert\s+into|\bupdate\s|\bdelete\s+from/i.test(m[4]) && !/auth\.uid\(\)/i.test(m[4]) &&
          new RegExp(`grant\\s+execute\\s+on\\s+function\\s+(?:public\\.)?${m[1]}\\b[^;]*\\banon\\b`, 'i').test(despues)) {
        agrega('escritura_anonima_por_funcion', 'WARNING', m.index, m[1], 'función pública que escribe sin identidad verificada',
          'identidad comprobada por el servidor', 'Todo identificador lo manda el cliente: puede fabricar los que quiera.',
          'Exigir auth.uid() o un comprobante emitido por el servidor.');
      }
    }
  }
  return out;
}

// ------------------------------------------------- Perímetro y automatización
function revisarNetlify(ruta, t) {
  const out = [];
  const sin = t.replace(/^\s*#.*$/gm, '');
  for (const c of ['X-Frame-Options', 'X-Content-Type-Options', 'Referrer-Policy', 'Strict-Transport-Security', 'Permissions-Policy', 'Content-Security-Policy']) {
    if (!sin.includes(c)) out.push(hallazgo('perimetro', 'cabecera_ausente', 'ERROR', ruta, 1, c, `falta ${c}`, 'todas las cabeceras del protocolo', 'PROTOCOLO_SEGURIDAD §4.', 'Restaurarla en netlify.toml.'));
  }
  const script = /script-src([^;"]*)/.exec(sin);
  for (const [re, nombre] of [[/'unsafe-eval'/, 'unsafe-eval'], [/'unsafe-inline'/, 'unsafe-inline'], [/\s\*(\s|$)/, '*']]) {
    if (script && re.test(script[1])) {
      out.push(hallazgo('perimetro', 'csp_debil', nombre === 'unsafe-inline' ? 'WARNING' : 'ERROR', ruta, lineaDe(t, t.indexOf(script[0])), nombre,
        `script-src permite ${nombre}`, 'solo scripts propios', 'La CSP no frenaría un script inyectado.', 'Mover los scripts en línea a archivos.'));
    }
  }
  return out;
}

function revisarWorkflow(ruta, t) {
  const out = [];
  const agrega = (rule, sev, i, ent, found, expected, acc) => out.push(hallazgo('automatizacion', rule, sev, ruta, lineaDe(t, Math.max(i, 0)), ent,
    found, expected, 'Un workflow comprometido alcanza los secretos del repositorio.', acc));
  if (!/^\s*permissions:/m.test(t)) agrega('workflow_sin_permisos', 'ERROR', 0, 'permissions', 'no limita permisos', 'permissions: contents: read', 'Declarar permisos mínimos.');
  if (/^\s*permissions:\s*write-all/m.test(t)) agrega('workflow_permiso_total', 'ERROR', t.search(/write-all/), 'write-all', 'permiso total', 'permisos mínimos', 'Reducir permisos.');
  if (/pull_request_target/.test(t)) agrega('workflow_pr_externo', 'ERROR', t.search(/pull_request_target/), 'pull_request_target', 'corre con secretos ante PR externos', 'pull_request', 'Usar pull_request.');
  const inj = /\$\{\{\s*github\.(head_ref|event\.(issue|pull_request|comment|review)\.(title|body|head\.ref))/.exec(t);
  if (inj) agrega('workflow_inyectable', 'ERROR', inj.index, inj[1], 'inserta texto de terceros en el workflow', 'pasarlo por env', 'Usar una variable env entre comillas.');
  const sinFijar = [...t.matchAll(/uses:\s*([\w.-]+\/[\w./-]+)@(?![0-9a-f]{40}\b)(\S+)/g)];
  const nombres = [...new Set(sinFijar.map((m) => m[1]))];
  for (const n of nombres.filter((x) => !x.startsWith('actions/'))) {
    agrega('accion_sin_fijar', 'WARNING', t.indexOf(n), n, 'acción de terceros por etiqueta', 'fijada por SHA', 'Fijar al SHA completo.');
  }
  return out;
}

// -------------------------------------------------------------------- Todo
export const CAPAS = ['secretos', 'privacidad', 'reglas', 'servidor', 'funciones', 'navegador', 'base_de_datos', 'perimetro', 'automatizacion'];

// Defensas que no pueden desaparecer en silencio.
const OBLIGATORIOS = ['firestore.rules', 'storage.rules', 'netlify.toml', '.github/workflows/guardia-regresiones.yml', 'scripts/verificar-regresiones.mjs'];

export function analizar(archivos) {
  const out = revisarSecretos(archivos);
  for (const r of OBLIGATORIOS) {
    if (!archivos.has(r)) out.push(hallazgo('perimetro', 'defensa_borrada', 'ERROR', r, 1, r, 'archivo de defensa ausente', 'presente', 'Sin él esa capa queda sin protección.', 'Restaurarlo.'));
  }
  const sql = [];
  for (const [ruta, t] of archivos) {
    if (/^(scripts\/centinela|docs\/)|\/vendor\/|package-lock\.json$/.test(ruta) || esPrueba(ruta)) continue;
    if (/\.rules$/.test(ruta)) out.push(...revisarReglas(ruta, t));
    else if (/^netlify\/functions\/[^/]+\.[cm]?[jt]s$/.test(ruta)) out.push(...revisarFuncion(ruta, t));
    else if (/\.sql$/.test(ruta)) sql.push([ruta, t]);
    else if (/^\.github\/workflows\/.*\.ya?ml$/.test(ruta)) out.push(...revisarWorkflow(ruta, t));
    else if (ruta === 'netlify.toml') out.push(...revisarNetlify(ruta, t));
    else if (/^src\/.*\.[jt]sx?$|\.html$/.test(ruta)) out.push(...revisarNavegador(ruta, t));
    else if (/\.[cm]?[jt]s$/.test(ruta)) out.push(...revisarExpress(ruta, t));
  }
  out.push(...revisarSql(sql));
  const orden = { ERROR: 0, WARNING: 1, INFO: 2 };
  return out.sort((a, b) => orden[a.severity] - orden[b.severity] || a.archivo.localeCompare(b.archivo) || a.linea - b.linea);
}

export function semaforo(hallazgos) {
  if (hallazgos.some((h) => h.severity === 'ERROR')) return 'ROJO';
  return hallazgos.length ? 'AMARILLO' : 'VERDE';
}
