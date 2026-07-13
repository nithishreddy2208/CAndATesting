import { forwardRef, type ButtonHTMLAttributes } from 'react';
import './MatButton.scss';

type Variant = 'primary' | 'secondary';

interface MatButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export const MatButton = forwardRef<HTMLButtonElement, MatButtonProps>(function MatButton(
  { variant = 'primary', className = '', ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      type={rest.type ?? 'button'}
      className={`mat-button mat-button--${variant} ${className}`}
      {...rest}
    />
  );
});
