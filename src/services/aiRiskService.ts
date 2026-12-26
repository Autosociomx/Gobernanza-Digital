import { Department, AuditLog } from "./departmentService";

// El análisis corre en el servidor (/api/ai/risk-analysis): la llave de
// Gemini nunca se envía al navegador. Antes este módulo creaba su propio
// cliente GoogleGenAI con process.env.GEMINI_API_KEY inyectada al bundle.

export interface RiskAnalysisResult {
  score: number;
  level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  findings: string[];
  recommendations: string[];
  anomaliesDetected: boolean;
  summary: string;
  strategicOutlook: string;
  sovereigntyIndex: number;
  governanceMaturity: 'INITIAL' | 'DEVELOPING' | 'OPTIMIZED' | 'ELITE';
}

export const analyzeRisksWithAI = async (
  departments: Department[],
  logs: AuditLog[]
): Promise<RiskAnalysisResult> => {
  // Si el análisis falla se propaga el error: un resultado de relleno
  // (aunque diga "riesgo bajo, puntaje 0") se leería como una auditoría real.
  const response = await fetch('/api/ai/risk-analysis', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ departments, logs }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || `Error ${response.status} en el análisis de riesgos`);
  }

  return await response.json();
};
