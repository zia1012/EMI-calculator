import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EmiCalculator } from './EmiCalculator';

describe('EmiCalculator', () => {
  it('shows the EMI for the default inputs', () => {
    render(<EmiCalculator />);
    expect(screen.getByTestId('emi')).toHaveTextContent('₹13,215');
    expect(screen.getByTestId('interest')).toHaveTextContent('₹5,85,809');
  });

  it('shows an error and hides results for an invalid amount', async () => {
    render(<EmiCalculator />);
    const amount = screen.getByLabelText('Loan amount');
    await userEvent.clear(amount);
    await userEvent.type(amount, '500');

    expect(screen.getByRole('alert')).toHaveTextContent('between ₹1,000 and ₹10 crore');
    expect(amount).toHaveAttribute('aria-invalid', 'true');
    expect(screen.queryByTestId('emi')).not.toBeInTheDocument();
  });

  it('keeps the slider and number input in sync', () => {
    render(<EmiCalculator />);
    fireEvent.change(screen.getByLabelText('Interest rate (p.a.) slider'), {
      target: { value: '12' },
    });
    expect(screen.getByLabelText('Interest rate (p.a.)')).toHaveValue(12);
  });

  it('chart percentages add up to 100', () => {
    render(<EmiCalculator />);
    const p = parseFloat(screen.getByTestId('principal-pct').textContent ?? '0');
    const i = parseFloat(screen.getByTestId('interest-pct').textContent ?? '0');
    expect(p + i).toBeCloseTo(100, 1);
  });
});
