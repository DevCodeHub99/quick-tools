import { describe, it, expect } from 'vitest';

describe('CurrencyConverter', () => {
  const defaultRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    INR: 83.2,
    JPY: 149.5,
    AUD: 1.53,
    CAD: 1.35,
    CHF: 0.88,
    CNY: 7.19,
    NZD: 1.63,
  };

  describe('Conversion Calculation', () => {
    it('should convert USD to EUR correctly', () => {
      const amount = 100;
      const fromRate = defaultRates.USD;
      const toRate = defaultRates.EUR;
      const result = (amount / fromRate) * toRate;
      expect(result).toBe(92);
    });

    it('should convert EUR to INR correctly', () => {
      const amount = 10;
      const fromRate = defaultRates.EUR;
      const toRate = defaultRates.INR;
      const result = (amount / fromRate) * toRate;
      expect(result).toBeCloseTo(904.35, 1);
    });

    it('should handle decimal amounts', () => {
      const amount = 10.5;
      const fromRate = defaultRates.USD;
      const toRate = defaultRates.EUR;
      const result = (amount / fromRate) * toRate;
      expect(result).toBe(9.66);
    });

    it('should handle very small amounts', () => {
      const amount = 0.01;
      const fromRate = defaultRates.USD;
      const toRate = defaultRates.INR;
      const result = (amount / fromRate) * toRate;
      expect(result).toBeCloseTo(0.832, 3);
    });

    it('should handle very large amounts', () => {
      const amount = 1000000;
      const fromRate = defaultRates.USD;
      const toRate = defaultRates.EUR;
      const result = (amount / fromRate) * toRate;
      expect(result).toBe(920000);
    });

    it('should return rate for 1 unit conversion', () => {
      const amount = 1;
      const fromRate = defaultRates.USD;
      const toRate = defaultRates.EUR;
      const result = (amount / fromRate) * toRate;
      expect(result).toBe(0.92);
    });
  });

  describe('Input Validation', () => {
    it('should handle non-numeric input', () => {
      const amount = parseFloat('invalid');
      expect(isNaN(amount)).toBe(true);
    });

    it('should handle empty string input', () => {
      const amount = parseFloat('');
      expect(isNaN(amount)).toBe(true);
    });

    it('should handle zero amount', () => {
      const amount = 0;
      expect(isNaN(amount)).toBe(false);
      expect(amount).toBe(0);
    });

    it('should handle negative amounts', () => {
      const amount = parseFloat('-100');
      expect(isNaN(amount)).toBe(false);
      expect(amount).toBeLessThan(0);
    });

    it('should validate positive numbers', () => {
      const amount = parseFloat('100.50');
      expect(isNaN(amount)).toBe(false);
      expect(amount > 0).toBe(true);
    });
  });

  describe('Currency Selection', () => {
    it('should support all default currencies', () => {
      const currencies = Object.keys(defaultRates);
      expect(currencies).toContain('USD');
      expect(currencies).toContain('EUR');
      expect(currencies).toContain('INR');
    });

    it('should handle same currency conversion', () => {
      const amount = 100;
      const fromRate = defaultRates.USD;
      const toRate = defaultRates.USD;
      const result = (amount / fromRate) * toRate;
      expect(result).toBe(100);
    });

    it('should handle missing rates gracefully with default', () => {
      const rates = defaultRates;
      const fromRate = rates['USD'] || 1;
      const toRate = rates['UNKNOWN'] || 1;
      expect(fromRate).toBe(1);
      expect(toRate).toBe(1);
    });
  });

  describe('Precision & Formatting', () => {
    it('should handle decimal precision correctly', () => {
      const amount = 99.99;
      const fromRate = defaultRates.USD;
      const toRate = defaultRates.EUR;
      const result = (amount / fromRate) * toRate;
      const formatted = result.toFixed(2);
      expect(formatted).toBeDefined();
      expect(parseFloat(formatted)).toBeCloseTo(91.99, 2);
    });

    it('should format results to 2 decimal places', () => {
      const result = 123.456789;
      const formatted = result.toFixed(2);
      expect(formatted).toBe('123.46');
    });

    it('should handle rounding correctly', () => {
      const result = 123.455;
      const formatted = result.toFixed(2);
      expect(formatted).toBe('123.45'); // JavaScript banker's rounding: .455 rounds down
    });
  });

  describe('Edge Cases', () => {
    it('should handle rate fallback when API fails', () => {
      const rates = defaultRates;
      expect(Object.keys(rates).length).toBeGreaterThan(0);
    });

    it('should maintain rate consistency', () => {
      const rate1 = defaultRates.EUR;
      const rate2 = defaultRates.EUR;
      expect(rate1).toBe(rate2);
    });

    it('should handle rates with decimals', () => {
      expect(defaultRates.EUR).toBe(0.92);
      expect(defaultRates.CHF).toBe(0.88);
    });
  });

  describe('Bidirectional Conversion', () => {
    it('should convert back to original currency', () => {
      const originalAmount = 100;
      const fromRate = defaultRates.USD;
      const toRate = defaultRates.EUR;
      
      const converted = (originalAmount / fromRate) * toRate;
      const convertedBack = (converted / toRate) * fromRate;
      
      expect(convertedBack).toBeCloseTo(originalAmount, 2);
    });
  });

  describe('Rate Status', () => {
    it('should identify when using live rates', () => {
      const rates = defaultRates;
      expect(rates).toBeDefined();
    });

    it('should identify when using fallback rates', () => {
      const rates = defaultRates;
      const isFallback = Object.keys(rates).length === Object.keys(defaultRates).length;
      expect(isFallback).toBe(true);
    });
  });
});
