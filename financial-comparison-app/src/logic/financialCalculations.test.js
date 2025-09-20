import { calculateCdReturn, calculateLoanCost } from './financialCalculations';

describe('financialCalculations', () => {
  describe('calculateCdReturn', () => {
    it('should calculate the correct return on investment', () => {
      // 1000 at 5% for 5 years
      expect(calculateCdReturn(1000, 0.05, 5)).toBeCloseTo(1276.28);
    });
  });

  describe('calculateLoanCost', () => {
    it('should calculate the correct total cost of a loan', () => {
      // 1000 at 7% for 5 years with 200 in fees
      expect(calculateLoanCost(1000, 0.07, 5, 200)).toBeCloseTo(1380.05);
    });
  });
});
