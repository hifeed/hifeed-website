export interface SimulatorInput {
  herdSize: number;
  dailyFeedCostIdr: number;
  dailyPrepHours: number;
}

export interface SimulatorResult {
  herdSize: number;
  dailyFeedCostIdr: number;
  dailyPrepHours: number;
  /** Estimated monthly feed cost savings in IDR (30% target reduction). */
  monthlySavingsIdr: number;
  /** Estimated annual feed cost savings in IDR. */
  annualSavingsIdr: number;
  /** Estimated labor hours freed per month (~75% prep elimination). */
  monthlyHoursSaved: number;
  /** Estimated 50 kg sacks needed per month (baseline 3 kg/head/day). */
  monthlySacks50kg: number;
  /** Anonymous herd size bucket for PII-free analytics. */
  herdBucket: '1-20' | '21-100' | '101-500' | '500+';
}

export const SIMULATOR_LIMITS = {
  herdMin: 1,
  herdMax: 5000,
  costMin: 10_000,
  costMax: 150_000,
  hoursMin: 0.5,
  hoursMax: 16,
  costSavingsRate: 0.30,
  laborSavingsRate: 0.75,
  dailyKgPerHead: 3,
  sackWeightKg: 50,
} as const;

function clampFinite(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

export function getHerdBucket(herdSize: number): SimulatorResult['herdBucket'] {
  const safe = clampFinite(Math.round(herdSize), SIMULATOR_LIMITS.herdMin, SIMULATOR_LIMITS.herdMax, 20);
  if (safe <= 20) return '1-20';
  if (safe <= 100) return '21-100';
  if (safe <= 500) return '101-500';
  return '500+';
}

export function calculateFarmImpact(input: SimulatorInput): SimulatorResult {
  const herdSize = Math.round(
    clampFinite(input.herdSize, SIMULATOR_LIMITS.herdMin, SIMULATOR_LIMITS.herdMax, 20),
  );
  const dailyFeedCostIdr = Math.round(
    clampFinite(input.dailyFeedCostIdr, SIMULATOR_LIMITS.costMin, SIMULATOR_LIMITS.costMax, 35_000),
  );
  const dailyPrepHours =
    Math.round(
      clampFinite(input.dailyPrepHours, SIMULATOR_LIMITS.hoursMin, SIMULATOR_LIMITS.hoursMax, 4) * 2,
    ) / 2;

  const monthlyBaselineCost = herdSize * dailyFeedCostIdr * 30;
  const monthlySavingsIdr = Math.round(monthlyBaselineCost * SIMULATOR_LIMITS.costSavingsRate);
  const annualSavingsIdr = monthlySavingsIdr * 12;
  const monthlyHoursSaved = Math.round(dailyPrepHours * 30 * SIMULATOR_LIMITS.laborSavingsRate);
  const monthlySacks50kg = Math.max(
    1,
    Math.ceil((herdSize * SIMULATOR_LIMITS.dailyKgPerHead * 30) / SIMULATOR_LIMITS.sackWeightKg),
  );

  return {
    herdSize,
    dailyFeedCostIdr,
    dailyPrepHours,
    monthlySavingsIdr,
    annualSavingsIdr,
    monthlyHoursSaved,
    monthlySacks50kg,
    herdBucket: getHerdBucket(herdSize),
  };
}

export function formatIdr(amount: number, locale: 'en' | 'id'): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  const formatted = new Intl.NumberFormat(locale === 'id' ? 'id-ID' : 'en-US').format(safe);
  return `Rp ${formatted}`;
}
