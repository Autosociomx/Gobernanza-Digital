import { SEMANTIC_REGISTRY_VERSION, type SemanticContract } from '../types';

export const TREASURY_PAYMENT_ORIENTATION_SEMANTIC_CONTRACT: SemanticContract = {
  id: 'mx.nay.tepic.treasury.payment-orientation.semantic',
  version: '0.1.0',
  registryVersion: SEMANTIC_REGISTRY_VERSION,
  status: 'ACTIVE',
  domain: 'treasury_payment_orientation',
  intentName: 'orient_treasury_payment',
  purpose: 'orient_treasury_payment',
  riskLevel: 'MEDIUM',
  jurisdiction: { country: 'MX', state: 'NAY', municipality: 'TEPIC' },
  subjects: [
    {
      id: 'property_tax',
      label: 'predial',
      runtimeValue: 'predial',
      patterns: ['\\b(predial|impuesto\\s+predial)\\b'],
    },
    {
      id: 'water_bill',
      label: 'agua',
      runtimeValue: 'agua',
      patterns: [
        '\\b(recibo\\s+de\\s+agua|servicio\\s+de\\s+agua|pago\\s+de\\s+agua|adeudo\\s+de\\s+agua|agua\\s+potable|siapa)\\b',
        '\\bagua\\b',
      ],
    },
  ],
  speechActs: [
    {
      act: 'INFORMATION_REQUEST',
      route: 'CHAT',
      confidence: 0.96,
      reasonCodes: ['INFORMATIONAL_SPEECH_ACT', 'NO_EXECUTION_IMPLIED'],
      patterns: [
        '\\bcomo\\s+(puedo\\s+)?pag(ar|o)\\b',
        '\\bdonde\\s+(puedo\\s+)?pag(ar|o)\\b',
        '\\bcuanto\\s+(debo|tengo\\s+que\\s+pagar|cuesta)\\b',
        '\\bque\\s+(necesito|requisitos?)\\b',
        '\\bquiero\\s+saber\\b',
        '\\bme\\s+puedes\\s+decir\\b',
        '\\bcual\\s+es\\s+el\\s+proceso\\b',
      ],
    },
    {
      act: 'ACTION_REQUEST',
      route: 'CONTEXTOS',
      confidence: 0.97,
      reasonCodes: ['EXPLICIT_ACTION_REQUEST', 'SEMANTIC_SUBJECT_DETECTED'],
      patterns: [
        '\\bquiero\\s+pagar\\b',
        '\\bnecesito\\s+pagar\\b',
        '\\bvengo\\s+a\\s+pagar\\b',
        '\\bquiero\\s+hacer\\s+un\\s+pago\\b',
        '\\brealizar\\s+(un\\s+)?pago\\b',
        '\\bpaga(r)?\\s+(mi|el|la)?\\s*(predial|agua|recibo)\\b',
      ],
    },
  ],
  slots: [
    { path: 'intent.subject', required: true, source: 'utterance' },
    { path: 'data.description', required: true, source: 'utterance' },
  ],
  deixis: {
    unresolvedLocationPatterns: [],
    locationConnectorPatterns: [],
  },
  confirmations: {
    affirmativePatterns: [
      '^si\\b',
      '^adelante\\b',
      '^confirmo\\b',
      '^hazlo\\b',
      '^de\\s+acuerdo\\b',
    ],
    negativePatterns: [
      '^no$',
      '^no\\s+gracias$',
      '^no\\s+por\\s+favor$',
      '\\bcancel(?:a|ar|alo)\\b',
      '\\bmejor\\s+no\\b',
      '\\bpero\\s+no\\b',
      '\\bno\\s+quiero\\b',
    ],
  },
  citizenMessages: {
    confirmAction:
      'Detecté una posible solicitud de pago de {subject}, pero no me pediste ejecutarlo. ¿Quieres que prepare una orientación de pago de laboratorio?',
    askIntent:
      'Entendí que hablas de {subject}, pero no tu intención. ¿Quieres información o quieres que prepare una orientación de pago de laboratorio?',
    informational:
      'Esto parece una consulta informativa sobre {subject}. No ejecuté ninguna acción; para montos y pago real consulta el canal oficial de Tesorería.',
    executed:
      'Preparé una orientación de pago de laboratorio.{refClause} Esto no es un pago real ni genera un cargo: para pagar de verdad, consulta tu monto y usa el canal oficial de Tesorería o el portal correspondiente.',
  },
};
