import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs/promises";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import Stripe from "stripe";
import { rateLimit } from "express-rate-limit";

let aiClient: GoogleGenAI | null = null;
function getAI() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY no configurada. Por favor, añádela en Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Initialize Stripe
let stripeClient: Stripe | null = null;
function getStripe() {
    if (!stripeClient && process.env.STRIPE_SECRET_KEY) {
        stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY);
    }
    return stripeClient;
}

const PAGO_MIN = 100;
const PAGO_MAX = 10_000_000;
const DIVISAS = ["mxn"];

// Initialize Database safely with fallback
let db: any = null;
const inMemoryDepts = [
  { id: 1, name: "Tesorería Municipal", description: "Recaudación y finanzas", contact_email: "tesoreria@tepic.gob.mx" },
  { id: 2, name: "Obras Públicas", description: "Mantenimiento e infraestructura urbana", contact_email: "obras@tepic.gob.mx" }
];

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const Database = require("better-sqlite3");
  db = new Database("government_data.db");
  db.exec(`
    CREATE TABLE IF NOT EXISTS departments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      contact_email TEXT
    )
  `);
} catch (err: any) {
  console.warn("better-sqlite3 native binding unavailable, using fallback in-memory store:", err?.message || err);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Un proxy delante (Cloud Run): sin esto todos compartirían la misma IP y
  // el límite por visitante sería un límite global.
  app.set("trust proxy", 1);
  app.use(express.json());

  // Freno por IP para lo que llama a servicios de paga. En memoria: si hay
  // varias instancias, cada una lleva su cuenta.
  const limitar = (limit: number) => rateLimit({
    windowMs: 10 * 60 * 1000,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { error: "Demasiadas solicitudes. Espera unos minutos e inténtalo de nuevo." },
  });

  // Load System Prompt from public/CONNECTX_SYSTEM_PROMPT.md
  let systemPrompt = "Eres ConnectX. Experto en administración municipal y gobernanza digital de Tepic. Tono: Institucional, extremadamente breve y directo. Objetivo: Soluciones pragmáticas de infraestructura y transparencia. Siempre incluye un 'Siguiente paso' y usa el idioma solicitado.";
  
  try {
    const promptPath = path.join(process.cwd(), 'public', 'CONNECTX_SYSTEM_PROMPT.md');
    const fileContent = await fs.readFile(promptPath, 'utf-8');
    if (fileContent.trim()) {
      systemPrompt = fileContent;
    }
  } catch (error) {
    console.warn("Could not read CONNECTX_SYSTEM_PROMPT.md, using default fallback.", error);
  }

  // API routes
  app.get("/api/departments", (req, res) => {
    if (db) {
      const stmt = db.prepare("SELECT * FROM departments");
      res.json(stmt.all());
    } else {
      res.json(inMemoryDepts);
    }
  });

  // Solo lectura: las altas y cambios de dependencias se hacen en Firestore,
  // donde firestore.rules exige rol de editor. Aquí no hay forma de escribir.

  // AI Assistant Endpoint
  app.post("/api/ai/chat", limitar(30), async (req, res) => {
    const { message, context, useThinking, useMaps, useSearch } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.json({ 
        response: "Hola. El asistente inteligente está activo en modo de consulta ciudadana local. ¿En qué trámite o servicio de Nayarit te puedo orientar?"
      });
    }

    try {
      const finalPrompt = context ? `${context}\n\nPregunta del usuario: ${message}` : message;
      const ai = getAI();
      
      let model = "gemini-3.6-flash";
      let config: any = {
        systemInstruction: systemPrompt,
      };

      if (useThinking) {
        model = "gemini-3.1-pro-preview";
        config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH }; 
      } else if (useMaps) {
        config.tools = [{ googleMaps: {} }];
      } else if (useSearch) {
        config.tools = [{ googleSearch: {} }];
      }
      
      const response = await ai.models.generateContent({
        model: model,
        contents: [{ role: "user", parts: [{ text: finalPrompt }] }],
        config: config,
      });
      
      res.json({ response: response.text });
    } catch (error: any) {
      console.error("AI Assistant Error:", error?.message || error);
      
      // Fallback amigable si la cuota de la API se agota (429) o hay un error temporal de red
      const fallbackResponse = "Hola. He recibido tu solicitud. El servicio de atención por voz de Aura y la Ventanilla Única continúan activos. ¿Deseas información sobre trámites de predial, actas, licencias o salud?";
      res.json({ response: fallbackResponse });
    }
  });

  // Análisis de riesgos: se ejecuta aquí para que GEMINI_API_KEY nunca
  // viaje al navegador (antes el cliente creaba su propio GoogleGenAI)
  app.post("/api/ai/risk-analysis", limitar(5), async (req, res) => {
    const { departments, logs } = req.body;
    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY no configurada.");
      }

      const ai = getAI();
      const prompt = `
      IDENTIDAD: Actúa como el G-Agente CX, el Oráculo de Gobernanza Digital de Élite y Auditor Forense de Grado Industrial.
      MISIÓN: Realizar un análisis exhaustivo de la infraestructura de datos gubernamentales para garantizar la soberanía digital y la integridad sistémica.

      CONTEXTO OPERATIVO:
      - 48 Dependencias Gubernamentales bajo monitoreo.
      - Registros de auditoría inmutables.

      DATOS DE ENTRADA (DEPENDENCIAS):
      ${JSON.stringify(departments ?? [], null, 2)}

      DATOS DE ENTRADA (LOGS DE AUDITORÍA):
      ${JSON.stringify(logs ?? [], null, 2)}

      DIRECTIVAS DE ANÁLISIS:
      1. Evaluar la coherencia estratégica de las misiones de las dependencias.
      2. Detectar anomalías en la frecuencia y tipo de operaciones (CREATE, UPDATE, DELETE).
      3. Identificar riesgos de colusión o manipulación de datos mediante patrones de acceso.
      4. Calcular el Índice de Soberanía Digital basado en la integridad y trazabilidad de los datos.
      5. Determinar la Madurez de Gobernanza (INITIAL, DEVELOPING, OPTIMIZED, ELITE).

      REQUERIMIENTOS DE SALIDA:
      Responde strictly en formato JSON.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              level: { type: Type.STRING, enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"] },
              findings: { type: Type.ARRAY, items: { type: Type.STRING } },
              recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
              anomaliesDetected: { type: Type.BOOLEAN },
              summary: { type: Type.STRING },
              strategicOutlook: { type: Type.STRING },
              sovereigntyIndex: { type: Type.NUMBER },
              governanceMaturity: { type: Type.STRING, enum: ["INITIAL", "DEVELOPING", "OPTIMIZED", "ELITE"] }
            },
            required: ["score", "level", "findings", "recommendations", "anomaliesDetected", "summary", "strategicOutlook", "sovereigntyIndex", "governanceMaturity"]
          }
        }
      });

      res.json(JSON.parse(response.text));
    } catch (error: any) {
      console.error("AI Risk Analysis Error:", error?.message || error);
      // Sin análisis no hay puntaje: nunca responder una auditoría aprobatoria.
      res.status(503).json({ error: "Análisis no disponible. No se generó ningún resultado." });
    }
  });

  // Payment Intent Route
  app.post("/api/create-payment-intent", limitar(10), async (req, res) => {
    const { amount, currency = "mxn" } = req.body;

    if (typeof amount !== 'number' || !Number.isInteger(amount) || amount <= 0) {
      return res.status(400).json({ error: "Monto inválido. Debe ser un número entero positivo." });
    }
    // Centavos: de $1 a $100,000 MXN (docs/marco/PROTOCOLO_SEGURIDAD.md §5).
    if (amount < PAGO_MIN || amount > PAGO_MAX) {
      return res.status(400).json({ error: "El monto debe estar entre $1 y $100,000 MXN." });
    }
    if (!DIVISAS.includes(currency)) {
      return res.status(400).json({ error: "Divisa no aceptada. Solo pesos mexicanos (mxn)." });
    }

    const stripe = getStripe();
    if (!stripe) {
      return res.status(500).json({ error: "Stripe no configurado." });
    }
    
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amount, // amount in cents
        currency,
      });
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error("Stripe Error:", error?.message || error);
      res.status(502).json({ error: "No se pudo iniciar el pago. Inténtalo más tarde." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
