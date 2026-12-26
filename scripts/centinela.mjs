#!/usr/bin/env node
/**
 * Centinela ORBE — vigilancia de seguridad de todo el ecosistema.
 * Hermano de Lente ORBE (CodeLens): aquel verifica datos, este seguridad.
 *
 *   node scripts/centinela.mjs              reporte completo (uso local)
 *   node scripts/centinela.mjs --json       igual, legible por máquina
 *   node scripts/centinela.mjs --historial  además busca secretos en el historial de git
 *   node scripts/centinela.mjs --ci         falla solo con hallazgos NUEVOS y no
 *                                           imprime el detalle de los ya conocidos
 *   node scripts/centinela.mjs --aceptar    registra el estado actual como deuda conocida
 *
 * El repositorio y los registros de CI son públicos: el detalle de los huecos
 * abiertos se consulta en local, nunca se publica.
 * Referencia: docs/marco/CENTINELA.md
 */
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { analizar, buscarSecretos, llavesPermitidas, semaforo, CAPAS, VERSION } from './centinela/motor.mjs';

const args = new Set(process.argv.slice(2));
const conocidas = ['--json', '--historial', '--ci', '--aceptar'];
const rara = [...args].find((a) => !conocidas.includes(a));
if (rara) {
  console.error(`Opción desconocida: ${rara}. Opciones: ${conocidas.join(' ')}`);
  process.exit(2);
}
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 });
process.chdir(git('rev-parse', '--show-toplevel').trim());
const BASE = 'scripts/centinela/linea-base.json';

// Versionados y nuevos aún sin agregar; respeta .gitignore.
const archivos = new Map();
for (const ruta of git('ls-files', '-z', '--cached', '--others', '--exclude-standard').split('\0')) {
  if (!ruta || !existsSync(ruta) || /\.(png|jpe?g|webp|gif|ico|mp[34]|pdf|woff2?|ttf|zip)$/i.test(ruta)) continue;
  archivos.set(ruta, readFileSync(ruta, 'utf8'));
}

async function historial() {
  if (git('rev-parse', '--is-shallow-repository').trim() === 'true') {
    console.error('⚠ Clon parcial: el historial NO está completo. Ejecuta antes: git fetch --unshallow');
  }
  const permitidas = llavesPermitidas(archivos);
  const vistos = new Map();
  const p = spawn('git', ['log', '--all', '-p', '--no-color', '--no-textconv', '--format=%x01%h %ad', '--date=short', '--', '.', ':!package-lock.json']);
  const fin = new Promise((ok, mal) => { p.on('error', mal); p.on('close', (c) => (c ? mal(new Error('git log falló')) : ok())); });
  let commit = '';
  let ruta = '';
  for await (const l of createInterface({ input: p.stdout })) {
    if (l[0] === '\x01') commit = l.slice(1);
    else if (l.startsWith('+++ b/')) ruta = l.slice(6);
    else if (l[0] === '+') for (const s of buscarSecretos(l, permitidas)) vistos.set(s.valor, { tipo: s.tipo, commit, ruta });
  }
  await fin;
  return [...vistos.values()]; // sin el valor
}

const hallazgos = analizar(archivos);

if (args.has('--aceptar')) {
  const huellas = [...new Set(hallazgos.map((h) => h.huella))].sort();
  writeFileSync(BASE, JSON.stringify({
    nota: 'Deuda de seguridad conocida, no aprobada. Solo huellas: el detalle se consulta con node scripts/centinela.mjs',
    huellas,
  }, null, 2) + '\n');
  console.log(`Registradas ${huellas.length} huellas como deuda conocida en ${BASE}. Aceptar no es corregir.`);
  process.exit(0);
}

const base = new Set(existsSync(BASE) ? JSON.parse(readFileSync(BASE, 'utf8')).huellas : []);
const nuevos = hallazgos.filter((h) => !base.has(h.huella));
const presentes = new Set(hallazgos.map((h) => h.huella));
const resueltos = [...base].filter((h) => !presentes.has(h));
const pasado = args.has('--historial') ? await historial() : null;
const color = pasado?.length ? 'ROJO' : semaforo(hallazgos);

if (args.has('--json')) {
  console.log(JSON.stringify({ version: VERSION, semaforo: color, archivos: archivos.size, hallazgos, nuevos: nuevos.length, resueltos: resueltos.length, historial: pasado }, null, 2));
} else {
  const n = (s) => hallazgos.filter((h) => h.severity === s).length;
  console.log(`Centinela ORBE ${VERSION} · ${archivos.size} archivos · semáforo ${color}`);
  console.log(`${n('ERROR')} errores, ${n('WARNING')} advertencias · ${nuevos.length} nuevos · ${resueltos.length} resueltos\n`);
  if (!args.has('--ci')) {
    for (const c of CAPAS) {
      const de = hallazgos.filter((h) => h.capa === c);
      console.log(`  ${semaforo(de).padEnd(9)} ${c} (${de.length})`);
    }
    console.log();
  }
  for (const h of args.has('--ci') ? nuevos : hallazgos) {
    console.log(`[${h.severity}] ${h.rule} — ${h.archivo}:${h.linea} — ${h.entity}\n    Encontrado: ${h.found}. Esperado: ${h.expected}.\n    Evidencia: ${h.evidence}\n    Acción: ${h.suggestedAction}`);
  }
  if (pasado) {
    console.log(`\nHistorial de git: ${pasado.length} secretos distintos`);
    for (const s of pasado) console.log(`  ${s.tipo} — ${s.ruta} — ${s.commit} — rotar si sigue activo`);
  }
  if (resueltos.length) console.log(`\n${resueltos.length} hallazgos conocidos ya no aparecen: ejecuta --aceptar para que no puedan volver.`);
}

// En local sale 1 con cualquier error; en CI solo si hay algo nuevo.
process.exitCode = args.has('--ci') ? Number(nuevos.length > 0) : Number(color === 'ROJO');
