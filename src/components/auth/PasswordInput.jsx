import { useState, forwardRef } from 'react';
import { HiEye, HiEyeOff, HiLockClosed } from 'react-icons/hi';
import { cn } from '../../utils/cn';

const PasswordInput = forwardRef(
  (
    {
      label = 'Password',
      error,
      helperText,
      showStrength = false,
      className,
      containerClassName,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <div className={cn('form-control', containerClassName)}>
        {label && (
          <label className="label">
            <span className="label-text font-medium">{label}</span>
          </label>
        )}

        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50">
            <HiLockClosed className="w-5 h-5" />
          </div>

          <input
            ref={ref}
            type={showPassword ? 'text' : 'password'}
            className={cn(
              'input input-bordered w-full pl-10 pr-10 transition-all duration-200',
              'focus:input-primary focus:outline-none',
              error && 'input-error',
              className
            )}
            {...props}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content transition-colors"
          >
            {showPassword ? (
              <HiEyeOff className="w-5 h-5" />
            ) : (
              <HiEye className="w-5 h-5" />
            )}
          </button>
        </div>

        {(error || helperText) && (
          <label className="label">
            <span
              className={cn(
                'label-text-alt',
                error ? 'text-error' : 'text-base-content/60'
              )}
            >
              {error || helperText}
            </span>
          </label>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';

export default PasswordInput;