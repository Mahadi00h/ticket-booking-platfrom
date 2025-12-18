import { useMemo } from 'react';
import { cn } from '../../utils/cn';
import { getPasswordStrength } from '../../utils/validators';

const PasswordStrength = ({ password }) => {
  const strength = useMemo(() => getPasswordStrength(password), [password]);

  if (!password) return null;

  const getBarWidth = () => {
    switch (strength.label) {
      case 'Weak':
        return 'w-1/4';
      case 'Fair':
        return 'w-2/4';
      case 'Good':
        return 'w-3/4';
      case 'Strong':
        return 'w-full';
      default:
        return 'w-0';
    }
  };

  const getBarColor = () => {
    switch (strength.color) {
      case 'error':
        return 'bg-error';
      case 'warning':
        return 'bg-warning';
      case 'info':
        return 'bg-info';
      case 'success':
        return 'bg-success';
      default:
        return 'bg-base-300';
    }
  };

  return (
    <div className="mt-2 space-y-1">
      {/* Progress Bar */}
      <div className="h-1.5 bg-base-300 rounded-full overflow-hidden">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-300',
            getBarWidth(),
            getBarColor()
          )}
        />
      </div>

      {/* Label */}
      <div className="flex items-center justify-between text-xs">
        <span className="text-base-content/60">Password strength:</span>
        <span
          className={cn(
            'font-medium',
            strength.color === 'error' && 'text-error',
            strength.color === 'warning' && 'text-warning',
            strength.color === 'info' && 'text-info',
            strength.color === 'success' && 'text-success'
          )}
        >
          {strength.label}
        </span>
      </div>

      {/* Requirements */}
      <div className="pt-1 space-y-1">
        <PasswordRequirement
          met={password.length >= 6}
          text="At least 6 characters"
        />
        <PasswordRequirement
          met={/[A-Z]/.test(password)}
          text="One uppercase letter"
        />
        <PasswordRequirement
          met={/[a-z]/.test(password)}
          text="One lowercase letter"
        />
      </div>
    </div>
  );
};

const PasswordRequirement = ({ met, text }) => (
  <div className="flex items-center gap-2 text-xs">
    <div
      className={cn(
        'w-4 h-4 rounded-full flex items-center justify-center',
        met ? 'bg-success/20 text-success' : 'bg-base-300 text-base-content/40'
      )}
    >
      {met ? (
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      )}
    </div>
    <span className={cn(met ? 'text-success' : 'text-base-content/50')}>
      {text}
    </span>
  </div>
);

export default PasswordStrength;