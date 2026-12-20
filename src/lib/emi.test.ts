import { describe, expect, it } from 'vitest';
import { calculateEmi, formatINR, validateInputs } from './emi';

const valid = { amount: '1000000', rate: '10', tenure: '120' };

describe('calculateEmi', () => {
  it('matches the standard EMI for ₹10,00,000 at 10% over 120 months', () => {
    const { emi, totalInterest, totalPayable } = calculateEmi(1_000_000, 10, 120);
    expect(emi).toBeCloseTo(13215.07, 2);
    expect(totalPayable).toBeCloseTo(emi * 120, 6);
    expect(totalInterest).toBeCloseTo(totalPayable - 1_000_000, 6);
  });

  it('divides principal evenly at 0% interest', () => {
    const { emi, totalInterest } = calculateEmi(120_000, 0, 12);
    expect(emi).toBe(10_000);
    expect(totalInterest).toBe(0);
  });

  it('handles a single-month loan', () => {
    const { emi } = calculateEmi(100_000, 12, 1);
    expect(emi).toBeCloseTo(101_000, 6);
  });
});

describe('validateInputs', () => {
  it('accepts valid inputs', () => {
    expect(validateInputs(valid)).toEqual({});
  });

  it('requires every field', () => {
    const errors = validateInputs({ amount: '', rate: ' ', tenure: '' });
    expect(errors.amount).toBe('This field is required');
    expect(errors.rate).toBe('This field is required');
    expect(errors.tenure).toBe('This field is required');
  });

  it('rejects non-numeric input', () => {
    expect(validateInputs({ ...valid, amount: 'abc' }).amount).toBe('Enter a valid number');
  });

  it.each([
    ['1000', true],
    ['100000000', true],
    ['999', false],
    ['100000001', false],
    ['-5000', false],
  ])('amount %s valid=%s', (amount, ok) => {
    expect(validateInputs({ ...valid, amount }).amount === undefined).toBe(ok);
  });

  it.each([
    ['0', true],
    ['30', true],
    ['8.5', true],
    ['-0.1', false],
    ['30.1', false],
  ])('rate %s valid=%s', (rate, ok) => {
    expect(validateInputs({ ...valid, rate }).rate === undefined).toBe(ok);
  });

  it.each([
    ['1', true],
    ['360', true],
    ['0', false],
    ['361', false],
  ])('tenure %s valid=%s', (tenure, ok) => {
    expect(validateInputs({ ...valid, tenure }).tenure === undefined).toBe(ok);
  });

  it('rejects a fractional tenure', () => {
    expect(validateInputs({ ...valid, tenure: '12.5' }).tenure).toBe(
      'Tenure must be a whole number of months',
    );
  });
});

describe('formatINR', () => {
  it('uses Indian digit grouping', () => {
    expect(formatINR(1_000_000)).toBe('₹10,00,000');
  });
});
