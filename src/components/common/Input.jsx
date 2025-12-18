import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

const Input = forwardRef(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      fullWidth = true,
      className,
      containerClassName,
      ...props
    },
    ref
  ) => {
    return (
      <div className={cn('form-control', containerClassName)}>
        {label && (
          <label className="label">
            <span className="label-text font-medium">{label}</span>
          </label>
        )}
        
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50">
              {leftIcon}
            </div>
          )}
          
          <input
            ref={ref}
            className={cn(
              'input input-bordered w-full transition-all duration-200',
              'focus:input-primary focus:outline-none',
              leftIcon && 'pl-10',
              rightIcon && 'pr-10',
              error && 'input-error',
              fullWidth && 'w-full',
              className
            )}
            {...props}
          />
          
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50">
              {rightIcon}
            </div>
          )}
        </div>
        
        {(error || helperText) && (
          <label className="label">
            <span className={cn('label-text-alt', error ? 'text-error' : 'text-base-content/60')}>
              {error || helperText}
            </span>
          </label>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;