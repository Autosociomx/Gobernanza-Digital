import { createPublicWorksReportAdapter } from './adapters/publicWorksReportAdapter';
import { createTreasuryPaymentOrientationAdapter } from './adapters/treasuryPaymentOrientationAdapter';
import { ContextOSRuntime } from './runtime';

export function createLabContextOSRuntime(): ContextOSRuntime {
  const publicWorks = createPublicWorksReportAdapter();
  const treasuryPaymentOrientation = createTreasuryPaymentOrientationAdapter();
  return new ContextOSRuntime({
    adapters: {
      [publicWorks.id]: publicWorks,
      [treasuryPaymentOrientation.id]: treasuryPaymentOrientation,
    },
  });
}
