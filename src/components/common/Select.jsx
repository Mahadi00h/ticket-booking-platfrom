import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

const Select = forwardRef(
  (
    {
      label,
      error,
      helperText,
      options = [],
      placeholder = 'Select an option',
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
        
        <select
          ref={ref}
          className={cn(
            'select select-bordered w-full transition-all duration-200',
            'focus:select-primary focus:outline-none',
            error && 'select-error',
            fullWidth && 'w-full',
            className
          )}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        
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

Select.displayName = 'Select';

export default Select;