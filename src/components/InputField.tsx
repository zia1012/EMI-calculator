import { useId, type CSSProperties } from 'react';

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  error?: string;
  minLabel: string;
  maxLabel: string;
}

export function InputField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
  error,
  minLabel,
  maxLabel,
}: InputFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const numeric = Number(value);
  const sliderValue = Number.isFinite(numeric) ? Math.min(Math.max(numeric, min), max) : min;
  const fill = ((sliderValue - min) / (max - min)) * 100;

  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      <div className="field__head">
        <label htmlFor={id}>{label}</label>
        <div className="field__input">
          {prefix && <span className="field__affix">{prefix}</span>}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
          />
          {suffix && <span className="field__affix">{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        className="field__slider"
        aria-label={`${label} slider`}
        min={min}
        max={max}
        step={step}
        value={sliderValue}
        style={{ '--fill': `${fill}%` } as CSSProperties}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="field__range">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
      {error && (
        <p id={errorId} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
