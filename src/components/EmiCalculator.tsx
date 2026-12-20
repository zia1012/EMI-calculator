import { useMemo, useState, type CSSProperties } from 'react';
import { InputField } from './InputField';
import { LIMITS, calculateEmi, formatINR, validateInputs, type LoanInputs } from '../lib/emi';

const DEFAULTS: LoanInputs = { amount: '1000000', rate: '10', tenure: '120' };

export function EmiCalculator() {
  const [values, setValues] = useState<LoanInputs>(DEFAULTS);
  const errors = useMemo(() => validateInputs(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  const result = useMemo(
    () =>
      isValid
        ? calculateEmi(Number(values.amount), Number(values.rate), Number(values.tenure))
        : null,
    [isValid, values],
  );

  const set = (key: keyof LoanInputs) => (value: string) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const principalPct = result ? (Number(values.amount) / result.totalPayable) * 100 : 0;
  const interestPct = result ? 100 - principalPct : 0;

  return (
    <div className="calculator">
      <section className="panel panel--inputs" aria-label="Loan details">
        <InputField
          label="Loan amount"
          prefix="₹"
          value={values.amount}
          onChange={set('amount')}
          {...LIMITS.amount}
          error={errors.amount}
          minLabel="₹1K"
          maxLabel="₹10Cr"
        />
        <InputField
          label="Interest rate (p.a.)"
          suffix="%"
          value={values.rate}
          onChange={set('rate')}
          {...LIMITS.rate}
          error={errors.rate}
          minLabel="0%"
          maxLabel="30%"
        />
        <InputField
          label="Loan tenure"
          suffix="months"
          value={values.tenure}
          onChange={set('tenure')}
          {...LIMITS.tenure}
          error={errors.tenure}
          minLabel="1 mo"
          maxLabel="360 mo (30 yr)"
        />
      </section>

      <section className="panel panel--results" aria-label="Results" aria-live="polite">
        {result ? (
          <>
            <div className="emi">
              <span className="emi__label">Monthly EMI</span>
              <span className="emi__value" data-testid="emi">
                {formatINR(result.emi)}
              </span>
            </div>

            <div
              className="donut"
              role="img"
              aria-label={`Principal ${principalPct.toFixed(1)}%, interest ${interestPct.toFixed(1)}%`}
              style={{ '--principal': `${principalPct}%` } as CSSProperties}
            >
              <div className="donut__hole">
                <span>Total payable</span>
                <strong>{formatINR(result.totalPayable)}</strong>
              </div>
            </div>

            <dl className="breakdown">
              <div>
                <dt>
                  <i className="dot dot--principal" /> Principal amount
                </dt>
                <dd>
                  {formatINR(Number(values.amount))}
                  <small data-testid="principal-pct">{principalPct.toFixed(1)}%</small>
                </dd>
              </div>
              <div>
                <dt>
                  <i className="dot dot--interest" /> Total interest
                </dt>
                <dd data-testid="interest">
                  {formatINR(result.totalInterest)}
                  <small data-testid="interest-pct">{interestPct.toFixed(1)}%</small>
                </dd>
              </div>
              <div className="breakdown__total">
                <dt>Total payable</dt>
                <dd>{formatINR(result.totalPayable)}</dd>
              </div>
            </dl>
          </>
        ) : (
          <div className="empty">
            <p>Fix the highlighted fields to see your EMI.</p>
          </div>
        )}
      </section>
    </div>
  );
}
