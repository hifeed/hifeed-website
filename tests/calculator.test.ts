import { describe, expect, it } from 'vitest';
import { calculateFarmImpact, formatIdr, getHerdBucket, SIMULATOR_LIMITS } from '@/lib/calculator';
import { DEFAULT_CARBON } from '@/lib/mrv/carbon';

describe('Farm ROI & Enteric Methane Simulator (Unit)', () => {
  describe('Positive cases', () => {
    it('calculates monthly/annual IDR savings, labor hours, and enteric methane using real MRV constant', () => {
      const res = calculateFarmImpact({
        herdSize: 20,
        dailyFeedCostIdr: 40_000,
        dailyPrepHours: 4,
      });

      // 20 * 40,000 * 30 * 0.30 = 7,200,000
      expect(res.monthlySavingsIdr).toBe(7_200_000);
      expect(res.annualSavingsIdr).toBe(86_400_000);
      // 4 * 30 * 0.75 = 90 hours/month
      expect(res.monthlyHoursSaved).toBe(90);
      // 20 * 365 * entericReductionPerCattleDay (~0.413 * 20 = 8.26)
      const expectedCo2 = Number((20 * 365 * DEFAULT_CARBON.entericReductionPerCattleDay).toFixed(2));
      expect(res.annualMethaneAvoidedTco2e).toBe(expectedCo2);
      expect(res.herdBucket).toBe('1-20');
    });

    it('formats IDR cleanly in both ID and EN locales', () => {
      expect(formatIdr(7_200_000, 'id')).toBe('Rp 7.200.000');
      expect(formatIdr(7_200_000, 'en')).toBe('Rp 7,200,000');
    });

    it('maps herd buckets accurately across tiers', () => {
      expect(getHerdBucket(10)).toBe('1-20');
      expect(getHerdBucket(50)).toBe('21-100');
      expect(getHerdBucket(250)).toBe('101-500');
      expect(getHerdBucket(1000)).toBe('500+');
    });
  });

  describe('Edge & Negative cases', () => {
    it('clamps zero and negative numbers safely without NaN or negative outputs', () => {
      const res = calculateFarmImpact({
        herdSize: -50,
        dailyFeedCostIdr: 0,
        dailyPrepHours: -4,
      });

      expect(res.herdSize).toBe(SIMULATOR_LIMITS.herdMin);
      expect(res.dailyFeedCostIdr).toBe(SIMULATOR_LIMITS.costMin);
      expect(res.dailyPrepHours).toBe(SIMULATOR_LIMITS.hoursMin);
      expect(res.monthlySavingsIdr).toBeGreaterThan(0);
      expect(res.annualMethaneAvoidedTco2e).toBeGreaterThan(0);
    });

    it('clamps extreme numbers and falls back on NaN/Infinity', () => {
      const extreme = calculateFarmImpact({
        herdSize: 9_999_999,
        dailyFeedCostIdr: 99_999_999,
        dailyPrepHours: 999,
      });
      expect(extreme.herdSize).toBe(SIMULATOR_LIMITS.herdMax);
      expect(extreme.dailyFeedCostIdr).toBe(SIMULATOR_LIMITS.costMax);
      expect(extreme.dailyPrepHours).toBe(SIMULATOR_LIMITS.hoursMax);

      const nanInput = calculateFarmImpact({
        herdSize: Number.NaN,
        dailyFeedCostIdr: Number.POSITIVE_INFINITY,
        dailyPrepHours: Number.NEGATIVE_INFINITY,
      });
      expect(Number.isFinite(nanInput.monthlySavingsIdr)).toBe(true);
      expect(Number.isFinite(nanInput.annualMethaneAvoidedTco2e)).toBe(true);
      expect(formatIdr(Number.NaN, 'id')).toBe('Rp 0');
    });
  });
});
