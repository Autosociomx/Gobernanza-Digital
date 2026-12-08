import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SILLAS_PARLAMENTO } from '../parlamentoSillas';

// Las tablas de los documentos copian el registro canónico. Si alguien cambia
// un modelo en src/data/parlamentoSillas.ts y olvida los documentos, esta
// prueba falla y dice qué falta.
const raiz = resolve(__dirname, '../../..');
const leer = (ruta: string) => readFileSync(resolve(raiz, ruta), 'utf8');

describe('registro canónico de sillas', () => {
  it('no repite códigos de silla', () => {
    const codigos = SILLAS_PARLAMENTO.map((s) => s.codigo);
    expect(new Set(codigos).size).toBe(codigos.length);
  });

  it('cada silla con API declara modelo y variable de entorno', () => {
    for (const s of SILLAS_PARLAMENTO.filter((x) => x.modo === 'api_servidor')) {
      expect(s.modeloId, s.codigo).toBeTruthy();
      expect(s.envKey, s.codigo).toMatch(/^[A-Z_]+_API_KEY$/);
      expect(s.verificadoEl, s.codigo).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('el Gabinete conserva 15 sillas sin duplicados', () => {
    const gabinete = SILLAS_PARLAMENTO.flatMap((s) => s.sillasGabinete);
    expect(gabinete).toHaveLength(15);
    expect(new Set(gabinete).size).toBe(15);
  });

  for (const doc of ['docs/PARLAMENTO_PROMPT.md', 'docs/agentes/GABINETE_ESPECIALISTAS.md']) {
    it(`${doc} cita el registro y sus modelos vigentes`, () => {
      const texto = leer(doc);
      expect(texto).toContain('src/data/parlamentoSillas.ts');
      for (const s of SILLAS_PARLAMENTO) {
        if (s.modeloId && (doc.includes('PARLAMENTO') || s.sillasGabinete.length)) {
          expect(texto, `${doc} no menciona ${s.modeloId}`).toContain(s.modeloId);
        }
      }
    });
  }
});
