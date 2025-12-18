import { useState, useEffect } from 'react';
import { HiSearch, HiX } from 'react-icons/hi';
import { useDebounce } from '../../hooks';
import { cn } from '../../utils/cn';

const TicketSearch = ({ onSearch, placeholder = 'Search tickets...', className }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    onSearch(debouncedSearch);
  }, [debouncedSearch, onSearch]);

  const handleClear = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <div className={cn('relative', className)}>
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50">
        <HiSearch className="w-5 h-5" />
      </div>

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder={placeholder}
        className="input input-bordered w-full pl-10 pr-10"
      />

      {searchTerm && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content transition-colors"
        >
          <HiX className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default TicketSearch;