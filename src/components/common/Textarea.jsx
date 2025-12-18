import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

const Textarea = forwardRef(
  (
    {
      label,
      error,
      helperText,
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
        
        <textarea
          ref={ref}
          className={cn(
            'textarea textarea-bordered w-full transition-all duration-200',
            'focus:textarea-primary focus:outline-none',
            error && 'textarea-error',
            fullWidth && 'w-full',
            className
          )}
          {...props}
        />
        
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

Textarea.displayName = 'Textarea';

export default Textarea;