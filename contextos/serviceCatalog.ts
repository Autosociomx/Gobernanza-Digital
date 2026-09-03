import type { ServiceDescriptor } from './contracts';
import { PUBLIC_WORKS_REPORT_SEMANTIC_CONTRACT } from '../shared/semantic/contracts/publicWorksReport';
import { TREASURY_PAYMENT_ORIENTATION_SEMANTIC_CONTRACT } from '../shared/semantic/contracts/treasuryPaymentOrientation';

const SEMANTIC = PUBLIC_WORKS_REPORT_SEMANTIC_CONTRACT;
const TREASURY_SEMANTIC = TREASURY_PAYMENT_ORIENTATION_SEMANTIC_CONTRACT;

export const PUBLIC_WORKS_REPORT_SERVICE: ServiceDescriptor = {
  id: 'mx.nay.tepic.public-works.report',
  version: '0.2.0',
  title: 'Reporte ciudadano de bache o luminaria',
  description: 'Vertical slice de laboratorio para reportes de infraestructura urbana de bajo riesgo.',
  intentNames: [SEMANTIC.intentName],
  purpose: SEMANTIC.purpose,
  semanticContractId: SEMANTIC.id,
  semanticContractVersion: SEMANTIC.version,
  semanticRegistryVersion: SEMANTIC.registryVersion,
  riskLevel: SEMANTIC.riskLevel,
  adapterId: 'lab.public-works-report.v1',
  executionMode: 'LAB_MOCK',
  allowedJurisdictions: [
    jurisdictionCode(
      SEMANTIC.jurisdiction.country,
      SEMANTIC.jurisdiction.state,
      SEMANTIC.jurisdiction.municipality,
    ),
  ],
  requiredFields: SEMANTIC.slots
    .filter((slot) => slot.required)
    .map((slot) => slot.path),
  allowedSubjects: SEMANTIC.subjects.map((subject) => subject.runtimeValue),
};

export const TREASURY_PAYMENT_ORIENTATION_SERVICE: ServiceDescriptor = {
  id: 'mx.nay.tepic.treasury.payment-orientation',
  version: '0.1.0',
  title: 'Orientación de pago de predial o agua',
  description:
    'Vertical slice de laboratorio para orientar al ciudadano sobre el pago de predial o agua. No procesa pagos reales.',
  intentNames: [TREASURY_SEMANTIC.intentName],
  purpose: TREASURY_SEMANTIC.purpose,
  semanticContractId: TREASURY_SEMANTIC.id,
  semanticContractVersion: TREASURY_SEMANTIC.version,
  semanticRegistryVersion: TREASURY_SEMANTIC.registryVersion,
  riskLevel: TREASURY_SEMANTIC.riskLevel,
  adapterId: 'lab.treasury-payment-orientation.v1',
  executionMode: 'LAB_MOCK',
  allowedJurisdictions: [
    jurisdictionCode(
      TREASURY_SEMANTIC.jurisdiction.country,
      TREASURY_SEMANTIC.jurisdiction.state,
      TREASURY_SEMANTIC.jurisdiction.municipality,
    ),
  ],
  requiredFields: TREASURY_SEMANTIC.slots
    .filter((slot) => slot.required)
    .map((slot) => slot.path),
  allowedSubjects: TREASURY_SEMANTIC.subjects.map((subject) => subject.runtimeValue),
};

const SERVICES: readonly ServiceDescriptor[] = [
  PUBLIC_WORKS_REPORT_SERVICE,
  TREASURY_PAYMENT_ORIENTATION_SERVICE,
];

export function getRegisteredServices(): readonly ServiceDescriptor[] {
  return SERVICES;
}

export function findServiceForIntent(intentName: string): ServiceDescriptor | undefined {
  return SERVICES.find((service) => service.intentNames.includes(intentName));
}

export function jurisdictionCode(country: string, state: string, municipality: string): string {
  return [country, state, municipality]
    .map((part) => part.trim().toUpperCase().replace(/\s+/g, '-'))
    .join('-');
}
