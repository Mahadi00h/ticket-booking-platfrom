import { useState, useRef } from 'react';
import { HiChevronDown, HiCheck } from 'react-icons/hi';
import { useOutsideClick } from '../../../hooks';
import { formatUserRole } from '../../../utils/formatters';
import { cn } from '../../../utils/cn';

const RoleSelector = ({
  currentRole,
  userId,
  onRoleChange,
  isLoading = false,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useOutsideClick(() => setIsOpen(false));

  const roles = ['user', 'vendor', 'admin'];

  const handleRoleSelect = (role) => {
    if (role !== currentRole) {
      onRoleChange(userId, role);
    }
    setIsOpen(false);
  };

  const currentRoleInfo = formatUserRole(currentRole);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => !disabled && !isLoading && setIsOpen(!isOpen)}
        disabled={disabled || isLoading}
        className={cn(
          'flex items-center gap-2 px-3 py-1.5 rounded-lg border border-base-300 text-sm',
          'hover:bg-base-200 transition-colors',
          'disabled:opacity-50 disabled:cursor-not-allowed'
        )}
      >
        <span className="capitalize">{currentRole}</span>
        <HiChevronDown className={cn(
          'w-4 h-4 transition-transform',
          isOpen && 'rotate-180'
        )} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-32 bg-base-100 border border-base-300 rounded-lg shadow-lg z-50 py-1">
          {roles.map((role) => (
            <button
              key={role}
              onClick={() => handleRoleSelect(role)}
              className={cn(
                'flex items-center justify-between w-full px-3 py-2 text-sm text-left',
                'hover:bg-base-200 transition-colors',
                role === currentRole && 'text-primary font-medium'
              )}
            >
              <span className="capitalize">{role}</span>
              {role === currentRole && (
                <HiCheck className="w-4 h-4 text-primary" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default RoleSelector;