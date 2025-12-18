import { forwardRef } from 'react';
import { HiSearch, HiX } from 'react-icons/hi';
import { cn } from '../../utils/cn';

const SearchInput = forwardRef(
  (
    {
      value,
      onChange,
      onClear,
      placeholder = 'Search...',
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div className={cn('relative', className)}>
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50">
          <HiSearch className="w-5 h-5" />
        </div>

        <input
          ref={ref}
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="input input-bordered w-full pl-10 pr-10 focus:input-primary"
          {...props}
        />

        {value && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content transition-colors"
          >
            <HiX className="w-5 h-5" />
          </button>
        )}
      </div>
    );
  }
);

SearchInput.displayName = 'SearchInput';

export default SearchInput;