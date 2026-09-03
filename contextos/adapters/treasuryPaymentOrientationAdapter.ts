import type { ExecutionRequest, ExecutionResult } from '../contracts';
import type { ServiceAdapter } from './types';

export interface TreasuryPaymentOrientationAdapterOptions {
  idFactory?: () => string;
}

export function createTreasuryPaymentOrientationAdapter(
  options: TreasuryPaymentOrientationAdapterOptions = {},
): ServiceAdapter {
  const idFactory = options.idFactory ?? (() => crypto.randomUUID());

  return {
    id: 'lab.treasury-payment-orientation.v1',
    async execute(request: ExecutionRequest): Promise<ExecutionResult> {
      if (request.service.executionMode !== 'LAB_MOCK') {
        return {
          status: 'REJECTED',
          adapterId: this.id,
          executionMode: request.service.executionMode,
          resultCode: 'NON_LAB_MODE_BLOCKED',
          message: 'Este adapter sólo puede operar en modo de laboratorio.',
        };
      }

      const subject = request.intent.intent.subject?.trim().toLowerCase();
      if (!subject) {
        return {
          status: 'REJECTED',
          adapterId: this.id,
          executionMode: 'LAB_MOCK',
          resultCode: 'SUBJECT_REQUIRED',
          message: 'El laboratorio requiere identificar predial o agua.',
        };
      }
      if (!['predial', 'agua'].includes(subject)) {
        return {
          status: 'REJECTED',
          adapterId: this.id,
          executionMode: 'LAB_MOCK',
          resultCode: 'SUBJECT_NOT_SUPPORTED',
          message: 'El laboratorio v0.1 de Tesorería sólo admite predial o agua.',
        };
      }

      return {
        status: 'ACCEPTED',
        adapterId: this.id,
        executionMode: 'LAB_MOCK',
        externalReference: `LAB-TESO-${idFactory()}`,
        resultCode: 'LAB_PAYMENT_ORIENTATION_ACCEPTED',
        message:
          'Orientación de pago aceptada en laboratorio. No es un cobro real: no se procesó ningún pago ni se generó un adeudo.',
      };
    },
  };
}
