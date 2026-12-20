export interface EmiResult {
  emi: number;
  totalInterest: number;
  totalPayable: number;
}

export interface LoanInputs {
  amount: string;
  rate: string;
  tenure: string;
}

export type LoanErrors = Partial<Record<keyof LoanInputs, string>>;

export const LIMITS = {
  amount: { min: 1_000, max: 100_000_000, step: 1_000 },
  rate: { min: 0, max: 30, step: 0.1 },
  tenure: { min: 1, max: 360, step: 1 },
} as const;

/**
 * Standard reducing-balance EMI:
 *   EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 * where r is the monthly rate and n is the number of months.
 * At 0% interest the formula divides by zero, so EMI = P / n.
 */
export function calculateEmi(principal: number, annualRate: number, months: number): EmiResult {
  const r = annualRate / 12 / 100;
  const emi =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const totalPayable = emi * months;
  return { emi, totalInterest: totalPayable - principal, totalPayable };
}

function parse(value: string): number | null {
  const trimmed = value.trim();
  if (trimmed === '') return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : NaN;
}

export function validateInputs(values: LoanInputs): LoanErrors {
  const errors: LoanErrors = {};

  const amount = parse(values.amount);
  if (amount === null) errors.amount = 'This field is required';
  else if (Number.isNaN(amount)) errors.amount = 'Enter a valid number';
  else if (amount < LIMITS.amount.min || amount > LIMITS.amount.max)
    errors.amount = 'Enter an amount between ₹1,000 and ₹10 crore';

  const rate = parse(values.rate);
  if (rate === null) errors.rate = 'This field is required';
  else if (Number.isNaN(rate)) errors.rate = 'Enter a valid number';
  else if (rate < LIMITS.rate.min || rate > LIMITS.rate.max)
    errors.rate = 'Rate must be between 0% and 30%';

  const tenure = parse(values.tenure);
  if (tenure === null) errors.tenure = 'This field is required';
  else if (Number.isNaN(tenure)) errors.tenure = 'Enter a valid number';
  else if (!Number.isInteger(tenure)) errors.tenure = 'Tenure must be a whole number of months';
  else if (tenure < LIMITS.tenure.min || tenure > LIMITS.tenure.max)
    errors.tenure = 'Tenure must be 1–360 months';

  return errors;
}

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(value: number): string {
  return inr.format(Math.round(value));
}
