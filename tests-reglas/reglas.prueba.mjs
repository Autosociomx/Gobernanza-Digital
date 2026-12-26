// Pruebas de firestore.rules y storage.rules contra el emulador oficial.
// Uso: npm run test:reglas
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, beforeEach, test } from 'node:test';
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';
import {
  addDoc, collection, deleteDoc, doc, getDoc, getDocs, increment, query, serverTimestamp, setDoc, Timestamp, updateDoc, where, writeBatch,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';

const CURP = 'XEXX010101HNEXXXA4'; // CURP genérica de extranjeros, no es de una persona
const CURP_FAM = 'XEXX010101MNEXXXA8';
const URL_OK = 'https://firebasestorage.googleapis.com/v0/b/x/o/y';
const BASE = JSON.parse(readFileSync('firebase.json', 'utf8')).firestore[0].database;
let env;
const db = (uid) => (uid ? env.authenticatedContext(uid) : env.unauthenticatedContext()).firestore();
const archivos = (uid) => env.authenticatedContext(uid).storage();

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-gobernanza',
    firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 },
    // La librería de pruebas solo escribe en "(default)"; en producción se usa la base con nombre.
    storage: { rules: readFileSync('storage.rules', 'utf8').replaceAll(BASE, '(default)'), host: '127.0.0.1', port: 9199 },
  });
});
after(() => env.cleanup());
beforeEach(async () => {
  await env.clearFirestore();
  await env.clearStorage();
  await env.withSecurityRulesDisabled(async (c) => {
    const d = c.firestore();
    const usuario = (id, role) => setDoc(doc(d, 'users', id), { name: id, email: `${id}@ejemplo.mx`, role, registrationVerified: false });
    await Promise.all([
      usuario('atacante', 'citizen'), usuario('editora', 'editor'), usuario('admin', 'admin'),
      setDoc(doc(d, 'perfiles_salud', CURP), { curp: CURP, nombre: 'Paciente', registradoPorRol: 'paciente', uidVinculado: 'paciente', registradoPorUid: 'paciente', consentimientoActivo: true, creadoEn: new Date() }),
      setDoc(doc(d, 'perfiles_salud', CURP, 'consultas', 'c1'), { resumen: 'x', atendidoPorRol: 'paciente', fecha: new Date() }),
      setDoc(doc(d, 'perfiles_salud', CURP_FAM), { curp: CURP_FAM, nombre: 'Abuela', registradoPorRol: 'familiar', registradoPorUid: 'familiar', creadoEn: new Date() }),
      setDoc(doc(d, 'personal_salud', 'COD-ACTIVO'), { activo: true }),
      setDoc(doc(d, 'personal_salud', 'COD-BAJA'), { activo: false }),
      setDoc(doc(d, 'tramites', 't1'), { uid: 'ciudadana', folio: 1 }),
      setDoc(doc(d, 'departments', 'd1'), { name: 'Tesorería', description: 'x', contact_email: 'a@ejemplo.mx', updatedAt: new Date() }),
      setDoc(doc(d, 'neighborhood_networks', 'n1'), { name: 'Red' }),
      setDoc(doc(d, 'puntos', 'ciudadana'), { total: 600 }),
      setDoc(doc(d, 'forum_threads', 'h1'), { title: 't', content: 'c', authorId: 'ciudadana', authorName: 'C', category: 'GENERAL', createdAt: new Date(), commentCount: 0 }),
      setDoc(doc(d, 'auditorias_ciudadanas', 'a1'), { uid: 'ANONIMO' }),
      setDoc(doc(d, 'infrastructure', 'i1'), { name: 'Puente' }),
    ]);
  });
});
const abrirSesion = (uid, codigo) => setDoc(doc(db(uid), 'personal_sesiones', uid), { codigo, creadoEn: serverTimestamp() });
const consulta = (atendidoPorRol) => ({ resumen: 'r', nivelTriage: null, atendidoPorRol, fecha: serverTimestamp() });
const perfilNuevo = (curp, rol, uid, extra = {}) => ({ curp, nombre: 'N', registradoPorRol: rol, registradoPorUid: uid, consentimientoActivo: true, creadoEn: serverTimestamp(), ...extra });
const CURP_NUEVA = 'XAXX010101HNEXXXA0';

test('salud: nadie ajeno lee, se adueña ni escribe en un expediente', async () => {
  const d = db('atacante');
  const p = doc(d, 'perfiles_salud', CURP);
  await assertFails(getDoc(p));
  for (const registradoPorRol of ['familiar', 'paciente']) await assertFails(updateDoc(p, { uidVinculado: 'atacante', registradoPorRol }));
  await assertFails(updateDoc(p, { telefono: '1' }));
  await assertFails(updateDoc(p, { consentimientoActivo: false }));
  await assertFails(getDocs(collection(p, 'consultas')));
  for (const rol of ['paciente', 'familiar', 'practicante']) await assertFails(addDoc(collection(p, 'consultas'), consulta(rol)));
  await assertFails(addDoc(collection(p, 'consultas'), { ...consulta('practicante'), codigoPersonal: 'COD-ACTIVO' }));
});
test('salud: el paciente usa su propio expediente', async () => {
  const d = db('paciente');
  const p = doc(d, 'perfiles_salud', CURP);
  await assertSucceeds(getDoc(p));
  await assertSucceeds(updateDoc(p, { telefono: '3110000000' }));
  await assertSucceeds(updateDoc(p, { consentimientoActivo: false }));
  await assertFails(updateDoc(p, { uidVinculado: 'otro' }));
  await assertSucceeds(addDoc(collection(p, 'consultas'), consulta('paciente')));
  await assertFails(addDoc(collection(p, 'consultas'), consulta('practicante')));
  await assertSucceeds(getDocs(collection(p, 'consultas')));
  const documento = { tipo: 'otro', urlArchivo: URL_OK, subidoPorRol: 'paciente', fecha: serverTimestamp() };
  await assertSucceeds(addDoc(collection(p, 'documentos'), documento));
  await assertFails(addDoc(collection(p, 'documentos'), { ...documento, urlArchivo: 'javascript:alert(1)' }));
});
test('salud: alta de perfil por paciente y por familiar', async () => {
  await assertFails(setDoc(doc(db(), 'perfiles_salud', CURP_NUEVA), perfilNuevo(CURP_NUEVA, 'familiar', 'x')));
  await assertSucceeds(setDoc(doc(db('nuevo'), 'perfiles_salud', CURP_NUEVA), perfilNuevo(CURP_NUEVA, 'paciente', 'nuevo', { uidVinculado: 'nuevo' })));
  await assertFails(setDoc(doc(db('atacante'), 'perfiles_salud', CURP), perfilNuevo(CURP, 'familiar', 'atacante')));
  const f = db('familiar');
  await assertSucceeds(getDoc(doc(f, 'perfiles_salud', CURP_FAM)));
  await assertSucceeds(addDoc(collection(f, 'perfiles_salud', CURP_FAM, 'consultas'), consulta('familiar')));
  await assertFails(updateDoc(doc(f, 'perfiles_salud', CURP_FAM), { uidVinculado: 'familiar' }));
});
test('salud: el personal necesita sesión con código activo y no puede releer', async () => {
  await assertFails(abrirSesion('p1', 'COD-BAJA'));
  await assertFails(abrirSesion('p1', 'INVENTADO'));
  await assertFails(setDoc(doc(db('p1'), 'personal_sesiones', 'otro'), { codigo: 'COD-ACTIVO', creadoEn: serverTimestamp() }));
  await assertFails(setDoc(doc(db('p1'), 'perfiles_salud', CURP_NUEVA), perfilNuevo(CURP_NUEVA, 'practicante', 'p1')));
  await assertSucceeds(abrirSesion('p1', 'COD-ACTIVO'));
  await assertFails(getDoc(doc(db('p1'), 'personal_sesiones', 'p1')));
  await assertFails(getDoc(doc(db('p1'), 'personal_salud', 'COD-ACTIVO')));
  await assertSucceeds(setDoc(doc(db('p1'), 'perfiles_salud', CURP_NUEVA), perfilNuevo(CURP_NUEVA, 'practicante', 'p1')));
  await assertSucceeds(addDoc(collection(db('p1'), 'perfiles_salud', CURP, 'consultas'), consulta('practicante')));
  await assertFails(getDocs(collection(db('p1'), 'perfiles_salud', CURP, 'consultas')));
  await env.withSecurityRulesDisabled((c) => updateDoc(doc(c.firestore(), 'personal_salud', 'COD-ACTIVO'), { activo: false }));
  await assertFails(addDoc(collection(db('p1'), 'perfiles_salud', CURP, 'consultas'), consulta('practicante')));
});
test('salud: la sesión de personal caduca a las 12 horas', async () => {
  await env.withSecurityRulesDisabled((c) => setDoc(doc(c.firestore(), 'personal_sesiones', 'p2'), { codigo: 'COD-ACTIVO', creadoEn: Timestamp.fromMillis(Date.now() - 13 * 3600e3) }));
  await assertFails(addDoc(collection(db('p2'), 'perfiles_salud', CURP, 'consultas'), consulta('practicante')));
});
test('salud: el personal editor consulta y deja bitácora', async () => {
  const p = doc(db('editora'), 'perfiles_salud', CURP);
  await assertSucceeds(getDoc(p));
  await assertSucceeds(addDoc(collection(p, 'accesos'), { quien: 'E', autorizado: true, fecha: serverTimestamp() }));
  await assertFails(addDoc(collection(p, 'accesos'), { quien: 'E', autorizado: false, fecha: serverTimestamp() }));
  await assertFails(getDocs(collection(p, 'accesos')));
});
test('citas: solo a nombre propio o de quien se registró; la cola es del personal', async () => {
  const cita = (curp, creadoPorRol) => ({ curp, nombrePaciente: 'N', especialidad: 'General', fechaSolicitada: '2027-01-10', estado: 'solicitada', creadoPorRol, creadoEn: serverTimestamp() });
  for (const rol of ['paciente', 'familiar', 'promotor']) await assertFails(addDoc(collection(db('atacante'), 'citas_salud'), cita(CURP, rol)));
  const c = await assertSucceeds(addDoc(collection(db('paciente'), 'citas_salud'), cita(CURP, 'paciente')));
  await assertSucceeds(addDoc(collection(db('familiar'), 'citas_salud'), cita(CURP_FAM, 'familiar')));
  await assertSucceeds(getDocs(query(collection(db('paciente'), 'citas_salud'), where('curp', '==', CURP))));
  await assertFails(getDocs(collection(db('atacante'), 'citas_salud')));
  await assertSucceeds(getDocs(collection(db('editora'), 'citas_salud')));
  await assertSucceeds(updateDoc(doc(db('editora'), 'citas_salud', c.id), { estado: 'confirmada' }));
});
test('trámites: no se pueden robar ni regalar', async () => {
  await assertFails(updateDoc(doc(db('atacante'), 'tramites', 't1'), { uid: 'atacante' }));
  await assertFails(updateDoc(doc(db('ciudadana'), 'tramites', 't1'), { uid: 'atacante' }));
  await assertSucceeds(updateDoc(doc(db('ciudadana'), 'tramites', 't1'), { folio: 2 }));
  await assertSucceeds(addDoc(collection(db('ciudadana'), 'tramites'), { uid: 'ciudadana' }));
});
test('usuarios: nadie se verifica ni se asciende solo; sí edita y borra su cuenta', async () => {
  const u = doc(db('atacante'), 'users', 'atacante');
  for (const x of [{ registrationVerified: true }, { verifiedBy: 'yo' }, { role: 'admin' }]) await assertFails(updateDoc(u, x));
  await assertFails(setDoc(doc(db('n'), 'users', 'n'), { name: 'n', email: 'n@ejemplo.mx', role: 'citizen', registrationVerified: true }));
  await assertSucceeds(setDoc(doc(db('n'), 'users', 'n'), { name: 'n', email: 'n@ejemplo.mx', role: 'citizen', registrationVerified: false }));
  await assertSucceeds(updateDoc(u, { phone: '311' }));
  await assertSucceeds(updateDoc(doc(db('admin'), 'users', 'atacante'), { registrationVerified: true, verifiedBy: 'admin' }));
  await assertFails(deleteDoc(doc(db('atacante'), 'users', 'editora')));
  await assertSucceeds(deleteDoc(u));
});
test('puntos: solo bajan con un canje pagado al precio del catálogo', async () => {
  const d = db('ciudadana');
  const canje = (lote, id, { beneficioId = 'b1', cost = 500, resta = cost } = {}) => {
    lote.set(doc(d, 'canjes', 'ciudadana', 'lista', id), { beneficioId, label: 'x', cost, code: `CANJE-${id}`, createdAt: serverTimestamp() });
    lote.update(doc(d, 'puntos', 'ciudadana'), { total: increment(-resta), ultimoCanje: id });
    return lote;
  };
  const puntos = doc(d, 'puntos', 'ciudadana');
  await assertFails(updateDoc(puntos, { total: 99999 }));
  await assertFails(updateDoc(puntos, { total: 100 }));
  await assertFails(setDoc(doc(db('atacante'), 'puntos', 'atacante'), { total: 5 }));
  await assertFails(setDoc(doc(d, 'canjes', 'ciudadana', 'lista', 'z'), { beneficioId: 'b1', label: 'x', cost: 500, code: 'CANJE-z', createdAt: serverTimestamp() }));
  await assertFails(canje(writeBatch(d), 'a', { cost: 1 }).commit());
  await assertFails(canje(writeBatch(d), 'a', { resta: 1 }).commit());
  await assertFails(canje(writeBatch(d), 'a', { beneficioId: 'b2', cost: 750 }).commit()); // saldo insuficiente
  await assertSucceeds(canje(writeBatch(d), 'a').commit());
  await assertFails(canje(writeBatch(d), 'b').commit());
  await assertSucceeds(updateDoc(doc(db('admin'), 'puntos', 'ciudadana'), { total: 900 }));
  await assertFails(canje(writeBatch(d), 'a').commit()); // mismo canje dos veces
});
test('datos oficiales: solo personal editor', async () => {
  const dep = { name: 'T', description: 'x', contact_email: 'b@ejemplo.mx', updatedAt: serverTimestamp() };
  await assertFails(updateDoc(doc(db('atacante'), 'departments', 'd1'), dep));
  await assertFails(addDoc(collection(db('atacante'), 'departments'), dep));
  await assertSucceeds(updateDoc(doc(db('editora'), 'departments', 'd1'), dep));
  await assertFails(updateDoc(doc(db('atacante'), 'neighborhood_networks', 'n1'), { name: 'Hackeada' }));
  await assertSucceeds(addDoc(collection(db('editora'), 'neighborhood_networks'), { name: 'R', colony: 'C', leaderId: 'l', leaderName: 'L', createdAt: serverTimestamp() }));
  const obra = { iun: 'NAY-ROA-2026-101', name: 'V', type: 'ROAD', status: 'OPTIMAL', departmentId: 'd', location: { lat: 21, lng: -104 }, metrics: { integrityScore: 90 } };
  await assertFails(setDoc(doc(db('atacante'), 'infrastructure', 'i1'), obra));
  await assertSucceeds(addDoc(collection(db('editora'), 'infrastructure'), obra));
});
test('auditorías ciudadanas: cualquiera denuncia, solo un admin lee', async () => {
  const a = (uid, x = {}) => ({ uid, dependencia: 'Tesorería', tramite: '', calificacion: 1, tiempoEspera: '', intentoCorrupcion: true, comentarios: '', timestamp: serverTimestamp(), estado: 'recibido', folioAuditoria: 'MS-1', ...x });
  const col = (u) => collection(db(u), 'auditorias_ciudadanas');
  await assertSucceeds(addDoc(col('ciudadana'), a('ANONIMO')));
  await assertSucceeds(addDoc(col('ciudadana'), a('ciudadana')));
  await assertFails(addDoc(col('atacante'), a('ciudadana')));
  await assertFails(addDoc(col('atacante'), a('ANONIMO', { calificacion: 50 })));
  await assertFails(getDocs(col('atacante')));
  await assertSucceeds(getDocs(col('admin')));
});
test('foro: el contador solo sube junto con un comentario propio', async () => {
  const d = db('vecina');
  const h = doc(d, 'forum_threads', 'h1');
  await assertFails(updateDoc(h, { commentCount: 999 }));
  await assertFails(updateDoc(h, { commentCount: 1, ultimoComentario: 'k' }));
  const lote = writeBatch(d);
  lote.set(doc(h, 'comments', 'k'), { threadId: 'h1', content: 'hola', authorId: 'vecina', authorName: 'V', createdAt: serverTimestamp() });
  lote.update(h, { commentCount: increment(1), ultimoComentario: 'k' });
  await assertSucceeds(lote.commit());
});
test('las reglas de Storage apuntan a la base donde viven los datos', () => {
  const reglas = readFileSync('storage.rules', 'utf8');
  for (const [, base] of reglas.matchAll(/databases\/([^/]+)\//g)) assert.equal(base, BASE);
});
test('archivos de salud: sin intrusos, sin sobrescritura', async () => {
  const pdf = new Uint8Array([37, 80, 68, 70]);
  const sube = (uid, ruta, meta = {}) => uploadBytes(ref(archivos(uid), ruta), pdf, { contentType: 'application/pdf', customMetadata: { subidoPor: uid }, ...meta });
  const ruta = `salud/${CURP}/estudio.pdf`;
  await assertFails(sube('atacante', ruta));
  await assertSucceeds(sube('paciente', ruta));
  await assertFails(sube('paciente', ruta));
  await assertFails(getDownloadURL(ref(archivos('atacante'), ruta)));
  await assertSucceeds(getDownloadURL(ref(archivos('paciente'), ruta)));
  await assertFails(sube('paciente', `salud/${CURP}/x.svg`, { contentType: 'image/svg+xml' }));
  await assertSucceeds(abrirSesion('p1', 'COD-ACTIVO'));
  await assertSucceeds(sube('p1', `salud/${CURP}/lab.pdf`));
  await assertSucceeds(getDownloadURL(ref(archivos('p1'), `salud/${CURP}/lab.pdf`)));
  await assertFails(getDownloadURL(ref(archivos('p1'), ruta)));
});
