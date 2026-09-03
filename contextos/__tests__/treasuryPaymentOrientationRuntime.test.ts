import { describe, expect, it } from 'vitest';
import type { IntentEnvelope } from '../contracts';
import { CONTEXTOS_SCHEMA_VERSION } from '../contracts';
import { verifyEvidenceRecord } from '../evidence';
import { createTreasuryPaymentOrientationAdapter } from '../adapters/treasuryPaymentOrientationAdapter';
import { ContextOSRuntime } from '../runtime';
import { TREASURY_PAYMENT_ORIENTATION_SEMANTIC_CONTRACT } from '../../shared/semantic/contracts/treasuryPaymentOrientation';

const FIXED_NOW = new Date('2026-09-03T21:30:00.000Z');
const SEMANTIC = TREASURY_PAYMENT_ORIENTATION_SEMANTIC_CONTRACT;

function makeRuntime() {
  const adapter = createTreasuryPaymentOrientationAdapter({ idFactory: () => 'ticket-001' });
  let evidenceCounter = 0;
  return new ContextOSRuntime({
    adapters: { [adapter.id]: adapter },
    now: () => FIXED_NOW,
    idFactory: () => `evidence-${++evidenceCounter}`,
  });
}

function semanticIntent(subject = 'predial'): IntentEnvelope['intent'] {
  return {
    name: SEMANTIC.intentName,
    subject,
    confidence: 0.98,
    semanticContractId: SEMANTIC.id,
    semanticContractVersion: SEMANTIC.version,
    semanticRegistryVersion: SEMANTIC.registryVersion,
  };
}

function intent(overrides: Partial<IntentEnvelope> = {}): IntentEnvelope {
  const base: IntentEnvelope = {
    schemaVersion: CONTEXTOS_SCHEMA_VERSION,
    requestId: 'req-001',
    occurredAt: '2026-09-03T21:29:00.000Z',
    channel: 'orbe',
    actor: { type: 'citizen', authenticated: false },
    jurisdiction: { country: 'MX', state: 'NAY', municipality: 'Tepic' },
    intent: semanticIntent(),
    purpose: SEMANTIC.purpose,
    data: {
      description: 'Quiero pagar el predial de mi casa.',
    },
  };
  return { ...base, ...overrides };
}

describe('ContextOSRuntime — treasury payment orientation vertical slice', () => {
  it('executes a predial payment orientation in LAB_MOCK mode', async () => {
    const result = await makeRuntime().execute({ intent: intent() });
    expect(result.status).toBe('EXECUTED');
    expect(result.policy.decision).toBe('ALLOW');
    expect(result.execution?.externalReference).toBe('LAB-TESO-ticket-001');
    expect(result.execution?.executionMode).toBe('LAB_MOCK');
    expect(result.execution?.message).toContain('No es un cobro real');
    expect(result.evidence.semantic).toEqual({
      contractId: SEMANTIC.id,
      contractVersion: SEMANTIC.version,
      registryVersion: SEMANTIC.registryVersion,
    });
    expect(verifyEvidenceRecord(result.evidence)).toBe(true);
  });

  it('executes an agua (water bill) payment orientation in LAB_MOCK mode', async () => {
    const result = await makeRuntime().execute({
      intent: intent({
        intent: semanticIntent('agua'),
        data: { description: 'Quiero pagar mi recibo de agua.' },
      }),
    });
    expect(result.status).toBe('EXECUTED');
    expect(result.execution?.externalReference).toBe('LAB-TESO-ticket-001');
  });

  it('never asks for a location: the service does not declare data.location as required', () => {
    expect(
      TREASURY_PAYMENT_ORIENTATION_SEMANTIC_CONTRACT.slots.some((slot) => slot.path === 'data.location'),
    ).toBe(false);
  });

  it('denies ORBE envelopes without complete semantic provenance', async () => {
    const missing = await makeRuntime().execute({
      intent: intent({
        intent: { name: SEMANTIC.intentName, subject: 'predial', confidence: 0.98 },
      }),
    });
    expect(missing.status).toBe('DENIED');
    expect(missing.policy.reasonCodes).toContain('SEMANTIC_CONTRACT_REQUIRED');
  });

  it('blocks unsupported payment subjects before adapter execution', async () => {
    const result = await makeRuntime().execute({
      intent: intent({ intent: semanticIntent('multas') }),
    });
    expect(result.status).toBe('DENIED');
    expect(result.policy.reasonCodes).toContain('SUBJECT_NOT_SUPPORTED');
    expect(result.execution).toBeUndefined();
  });

  it('requires clarification when the description is missing', async () => {
    const result = await makeRuntime().execute({
      intent: intent({ data: { description: '' } }),
    });
    expect(result.status).toBe('NEEDS_INPUT');
    expect(result.policy.requiredFields).toContain('data.description');
    expect(result.execution).toBeUndefined();
  });

  it('does not store raw citizen payload in evidence', async () => {
    const result = await makeRuntime().execute({ intent: intent() });
    const serialized = JSON.stringify(result.evidence);
    expect(serialized).not.toContain('Quiero pagar el predial');
    expect(result.evidence.dataMinimization.rawCitizenPayloadStored).toBe(false);
  });

  it('returns the original result for an identical idempotent retry', async () => {
    const runtime = makeRuntime();
    const first = await runtime.execute({ intent: intent() });
    const retry = await runtime.execute({ intent: intent() });
    expect(retry.status).toBe('EXECUTED');
    expect(retry.execution?.externalReference).toBe(first.execution?.externalReference);
    expect(retry.evidence.evidenceId).toBe(first.evidence.evidenceId);
  });
});
