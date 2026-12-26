/* CodeLens standalone incrustado para archivo único */
// Lente ORBE — módulo standalone (alias: CodeLens)
// Fecha: 2026-11-24. Autor: autosocio (luz verde de Miguel, 24 nov 07:53).
// Estado: EXPERIMENTAL (Fase 0.2). El motor vive en
// codelens-motor-2026-11-10.js (mismo directorio); este archivo es el
// envoltorio standalone que lo expone igual en Node y en navegador, y añade
// runSemaforo(), que traduce los hallazgos del motor a semáforo
// ROJO / AMARILLO / VERDE (la terminal de ORBE, 24 nov 2026).
//
// Uso en Node:
//   const lens = require('./codelens-standalone-2026-11-24.js');
//   lens.runSemaforo({ catalogo: {...}, nodos: [...] });
// Uso en navegador (v06/v07 cargan este archivo con <script src>):
//   window.OrbeCodeLensStandalone.runSemaforo(datos)
// El motor solo lee y reporta: nunca escribe ni corrige datos, no pide ni
// guarda CURP, no toca pagos. La decisión es humana (ADR-0002).

(function (global) {
  'use strict';

  var VERSION = '0.2.0-standalone-2026-11-24';

  var motor = null;
  if (typeof module !== 'undefined' && module.exports) {
    try { motor = require('./codelens-motor-2026-11-10.js'); } catch (e) { motor = null; }
  } else if (typeof window !== 'undefined' && window.OrbeCodeLens) {
    motor = window.OrbeCodeLens;
  }

  // ERROR -> ROJO (bloquea / dato roto), WARNING -> AMARILLO (parcial,
  // revisar), INFO o sin hallazgos -> VERDE (verificado en este chequeo).
  function severityToSemaforo(severity) {
    if (severity === 'ERROR') return 'ROJO';
    if (severity === 'WARNING') return 'AMARILLO';
    return 'VERDE';
  }

  function runSemaforo(input, now) {
    if (!motor) {
      return { motor: 'NO_DISPONIBLE', semaforo: 'ROJO',
        hallazgos: [], nota: 'Motor Lente ORBE no cargado (falta codelens-motor-2026-11-10.js en el mismo directorio).' };
    }
    var result = motor.runAll ? motor.runAll(input || {}, now) : { findings: [] };
    var findings = result.findings || [];
    var worst = 'VERDE';
    findings.forEach(function (f) {
      var s = severityToSemaforo(f.severity);
      if (s === 'ROJO') worst = 'ROJO';
      else if (s === 'AMARILLO' && worst === 'VERDE') worst = 'AMARILLO';
    });
    return {
      motor: motor.version || motor.VERSION || '0.2.0-experimental',
      semaforo: worst,
      totalHallazgos: findings.length,
      rojos: findings.filter(function (f) { return f.severity === 'ERROR'; }).length,
      amarillos: findings.filter(function (f) { return f.severity === 'WARNING'; }).length,
      hallazgos: findings
    };
  }

  var api = {
    VERSION: VERSION,
    motorDisponible: !!motor,
    motor: motor,
    runSemaforo: runSemaforo,
    severityToSemaforo: severityToSemaforo
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.OrbeCodeLensStandalone = api;
  if (typeof global !== 'undefined') global.OrbeCodeLensStandalone = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

