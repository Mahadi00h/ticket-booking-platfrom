import { useState, useRef } from 'react';
import { HiChevronDown } from 'react-icons/hi';
import { cn } from '../../utils/cn';
import { useOutsideClick } from '../../hooks';

const Dropdown = ({
  trigger,
  children,
  align = 'left',
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useOutsideClick(() => setIsOpen(false));

  const alignments = {
    left: 'left-0',
    right: 'right-0',
    center: 'left-1/2 -translate-x-1/2',
  };

  return (
    <div ref={dropdownRef} className={cn('relative inline-block', className)}>
      <div onClick={() => setIsOpen(!isOpen)}>{trigger}</div>

      {isOpen && (
        <div
          className={cn(
            'absolute z-50 mt-2 min-w-[200px] bg-base-100 rounded-lg shadow-lg border border-base-300 py-1 animate-slide-down',
            alignments[align]
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
};

const DropdownItem = ({ children, onClick, className, disabled = false }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={cn(
      'w-full px-4 py-2 text-left text-sm text-base-content hover:bg-base-200 transition-colors',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      className
    )}
  >
    {children}
  </button>
);

const DropdownDivider = () => (
  <div className="my-1 border-t border-base-300" />
);

Dropdown.Item = DropdownItem;
Dropdown.Divider = DropdownDivider;

export default Dropdown;