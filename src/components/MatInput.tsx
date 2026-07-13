import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  useId,
  useRef,
  useState,
} from 'react';
import './MatInput.scss';

interface MatInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'children'> {
  label: string;
  error?: string | null;
  hint?: ReactNode;
  suffix?: ReactNode;
  containerClassName?: string;
}

export const MatInput = forwardRef<HTMLInputElement, MatInputProps>(function MatInput(
  {
    label,
    error,
    hint,
    suffix,
    containerClassName,
    value,
    defaultValue,
    onFocus,
    onBlur,
    onChange,
    type,
    ...rest
  },
  ref
) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const innerRef = useRef<HTMLInputElement | null>(null);

  // Support both controlled (Controller) and uncontrolled (register) usage:
  // when no `value`/`onChange` are supplied we operate uncontrolled and
  // observe the DOM input to keep the floating-label state accurate.
  const isControlled = value !== undefined;
  const [hasUncontrolledValue, setHasUncontrolledValue] = useState(
    () => defaultValue !== undefined && String(defaultValue).length > 0
  );
  const hasValue = isControlled
    ? value !== null && String(value).length > 0
    : hasUncontrolledValue;
  const floating = focused || hasValue;
  const isDate = type === 'date';
  const emptyDate = isDate && !hasValue;

  const wrapperClass = [
    'mat-form-field',
    floating ? 'mat-form-field--floating' : '',
    error ? 'mat-form-field--error' : '',
    focused ? 'mat-form-field--focused' : '',
    emptyDate ? 'mat-form-field--empty-datetime' : '',
    containerClassName ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const setRefs = (el: HTMLInputElement | null) => {
    innerRef.current = el;
    if (typeof ref === 'function') ref(el);
    else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = el;
  };

  return (
    <div className={wrapperClass}>
      <label
        htmlFor={id}
        className={`mat-label ${floating ? 'mat-label--floating' : ''}`}
      >
        {label}
      </label>
      <div className="mat-input-row">
        <input
          {...rest}
          id={id}
          ref={setRefs}
          type={type}
          {...(isControlled
            ? { value: value ?? '' }
            : defaultValue !== undefined
            ? { defaultValue }
            : {})}
          className={`mat-input ${rest.className ?? ''}`}
          onChange={(e) => {
            if (!isControlled) setHasUncontrolledValue(e.target.value.length > 0);
            onChange?.(e);
          }}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            if (!isControlled) setHasUncontrolledValue(e.target.value.length > 0);
            onBlur?.(e);
          }}
        />
        {suffix && <span className="mat-input-suffix">{suffix}</span>}
      </div>
      <div className="mat-input-underline" />
      {(hint || error) && (
        <div className="mat-input-footer">
          {hint && <span className="hint-text">{hint}</span>}
          {error && <span className="error">{error}</span>}
        </div>
      )}
    </div>
  );
});
