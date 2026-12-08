/**
 * REGISTRO CANÓNICO DE SILLAS DEL PARLAMENTO
 * ------------------------------------------
 * Fuente única de verdad sobre qué proveedor y qué modelo ocupa cada silla
 * del Parlamento de las Sillas (docs/PARLAMENTO_PROMPT.md) y cómo se reparten
 * las 15 sillas del Gabinete (docs/agentes/GABINETE_ESPECIALISTAS.md).
 *
 * Reglas de uso:
 * - Si un documento o componente contradice este archivo, manda este archivo.
 * - Al cambiar un modelo: actualiza `modeloId`, `verificadoEl` y `fuente`, y
 *   después las tablas de los dos documentos de arriba. La prueba
 *   src/data/__tests__/parlamentoSillas.test.ts falla si las tablas quedan atrás.
 * - Cambiar la COMPOSICIÓN (agregar o quitar sillas) requiere acta firmada
 *   (Regla 4). Mientras no haya acta, la silla nueva va con estado 'propuesta'.
 * - Ninguna API key vive aquí. Solo el NOMBRE de la variable de entorno del servidor.
 */

export type EstadoSilla = 'vigente' | 'propuesta';
export type ModoIntervencion = 'api_servidor' | 'pull_request';

export interface SillaParlamento {
  /** Código de la silla en actas y mensajes (TIPO/DE/PARA). */
  codigo: string;
  /** Nombre corto para la interfaz. */
  nombre: string;
  proveedor: string;
  /** Id exacto del modelo en la API del proveedor. null si la silla no usa API. */
  modeloId: string | null;
  /** Nombre legible del modelo para la interfaz. */
  modeloNombre: string;
  modo: ModoIntervencion;
  /** Variable de entorno del servidor con la credencial (nunca el valor). */
  envKey: string | null;
  /** Papel de la silla en la deliberación. */
  rol: string;
  estado: EstadoSilla;
  /** Acta que incorporó la silla, o la que falta firmar. */
  acta: string;
  /** Sillas del Gabinete asignadas (patrón E# mod 5). Vacío si no participa. */
  sillasGabinete: string[];
  /** Fecha (AAAA-MM-DD) en que se verificó el modeloId en la página oficial. */
  verificadoEl: string;
  /** Página oficial donde se verificó el modeloId. */
  fuente: string;
  /** Supuestos o pendientes que una persona debe confirmar. */
  nota?: string;
}

export const REGISTRO_VERSION = '2026-12-08';

export const SILLAS_PARLAMENTO: SillaParlamento[] = [
  {
    codigo: 'S-GROQ',
    nombre: 'Groq',
    proveedor: 'Groq',
    modeloId: 'llama-3.3-70b-versatile',
    modeloNombre: 'Llama 3.3 70B',
    modo: 'api_servidor',
    envKey: 'GROQ_API_KEY',
    rol: 'Contrapeso de código abierto: velocidad y capa gratuita.',
    estado: 'vigente',
    acta: 'Acta 004',
    sillasGabinete: ['E1', 'E6', 'E11'],
    verificadoEl: '2026-12-08',
    fuente: 'https://console.groq.com/docs/models',
  },
  {
    codigo: 'S-GEMINI',
    nombre: 'Gemini',
    proveedor: 'Google',
    modeloId: 'gemini-3.8-flash',
    modeloNombre: 'Gemini 3.8 Flash',
    modo: 'api_servidor',
    envKey: 'GEMINI_API_KEY',
    rol: 'Silla integrada al servidor actual (server.ts); multimodal.',
    estado: 'vigente',
    acta: 'Acta 004',
    sillasGabinete: ['E2', 'E7', 'E12'],
    verificadoEl: '2026-12-08',
    fuente: 'https://ai.google.dev/gemini-api/docs/models',
    nota:
      'gemini-3.5-flash (id anterior) no existe en la lista oficial. server.ts todavía usa gemini-3.6-flash; alinear en un cambio aparte.',
  },
  {
    codigo: 'S-CLAUDE',
    nombre: 'Claude',
    proveedor: 'Anthropic',
    modeloId: 'claude-haiku-5-5',
    modeloNombre: 'Claude Haiku 5.5',
    modo: 'api_servidor',
    envKey: 'ANTHROPIC_API_KEY',
    rol: 'Revisión de razonamiento y redacción en lenguaje llano.',
    estado: 'vigente',
    acta: 'Acta 004',
    sillasGabinete: ['E3', 'E8', 'E13'],
    verificadoEl: '2026-12-08',
    fuente: 'https://platform.claude.com/docs/en/models/overview',
    nota: 'Se mantiene la gama económica (Haiku). Alternativas de mayor capacidad: claude-sonnet-5-5, claude-opus-5-5.',
  },
  {
    codigo: 'S-KIMI',
    nombre: 'Kimi',
    proveedor: 'Moonshot AI',
    modeloId: 'kimi-k3.1-pro',
    modeloNombre: 'Kimi K3.1 Pro',
    modo: 'api_servidor',
    envKey: 'KIMI_API_KEY',
    rol: 'Diversidad de proveedor fuera de EE. UU.; contexto largo.',
    estado: 'vigente',
    acta: 'Acta 004',
    sillasGabinete: ['E4', 'E9', 'E14'],
    verificadoEl: '2026-12-08',
    fuente: 'https://platform.kimi.ai/docs/models',
    nota: 'kimi-k2 (id anterior) ya no figura en la lista oficial; toda la familia K2 está deprecada.',
  },
  {
    codigo: 'S-JULES',
    nombre: 'Jules',
    proveedor: 'Google',
    modeloId: null,
    modeloNombre: 'Jules (agente asíncrono)',
    modo: 'pull_request',
    envKey: null,
    rol: 'Entrega dictámenes como Pull Request con código verificable.',
    estado: 'vigente',
    acta: 'Acta 004',
    sillasGabinete: ['E5', 'E10', 'E15'],
    verificadoEl: '2026-12-08',
    fuente: 'https://jules.google',
    nota: 'No usa API ni key; no tiene modeloId que verificar.',
  },
  {
    codigo: 'S-GPT',
    nombre: 'GPT',
    proveedor: 'OpenAI',
    modeloId: 'gpt-6-luna',
    modeloNombre: 'GPT-6 Luna',
    modo: 'api_servidor',
    envKey: 'OPENAI_API_KEY',
    rol: 'Sexto proveedor: contraste con el modelo de mayor adopción.',
    estado: 'propuesta',
    acta: 'Pendiente (requiere acta firmada, Regla 4)',
    sillasGabinete: [],
    verificadoEl: '2026-12-08',
    fuente: 'https://developers.openai.com/api/docs/models',
    nota:
      'Supuesto: gama económica (gpt-6-luna) por coherencia con las demás sillas; alternativa equilibrada gpt-6.2-sol. Con 6 sillas el número deja de ser impar: los empates los desempata el voto humano (ya previsto en §3).',
  },
  {
    codigo: 'S-META',
    nombre: 'Muse',
    proveedor: 'Meta',
    modeloId: 'muse-spark-1.3',
    modeloNombre: 'Muse Spark 1.3',
    modo: 'api_servidor',
    envKey: 'META_API_KEY',
    rol: 'Séptimo proveedor: contraste con el ecosistema Meta.',
    estado: 'propuesta',
    acta: 'Pendiente (requiere acta firmada, Regla 4)',
    sillasGabinete: [],
    verificadoEl: '2026-12-08',
    fuente: 'https://dev.meta.ai/models/muse-spark',
    nota:
      'Se elige muse-spark-1.3 y no la variante -contributor, porque esa permite a Meta usar prompts y respuestas para entrenar. La documentación de Meta llama a la key MODEL_API_KEY; aquí se nombra META_API_KEY para no confundirla. Si S-GPT y S-META entran juntas, el Parlamento vuelve a 7 sillas (número impar).',
  },
];

/** Sillas que hoy votan (excluye propuestas sin acta). */
export const SILLAS_VIGENTES = SILLAS_PARLAMENTO.filter((s) => s.estado === 'vigente');
