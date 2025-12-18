import { useState } from 'react';
import { HiFilter, HiX, HiChevronDown } from 'react-icons/hi';
import { Button, Select } from '../common';
import { transportTypeOptions } from '../../data/transportTypes';
import { locationNames } from '../../data/locations';
import { cn } from '../../utils/cn';

const TicketFilters = ({
  filters,
  onFilterChange,
  onClearFilters,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'price_low', label: 'Price: Low to High' },
    { value: 'price_high', label: 'Price: High to Low' },
    { value: 'departure', label: 'Departure Date' },
  ];

  const locationOptions = locationNames.map((loc) => ({
    value: loc,
    label: loc,
  }));

  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value && value !== ''
  );

  return (
    <div className={cn('bg-base-100 rounded-xl border border-base-300 p-4', className)}>
      {/* Mobile Toggle */}
      <div className="flex items-center justify-between lg:hidden mb-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-base-content font-medium"
        >
          <HiFilter className="w-5 h-5" />
          Filters
          {hasActiveFilters && (
            <span className="w-2 h-2 bg-primary rounded-full" />
          )}
          <HiChevronDown
            className={cn(
              'w-4 h-4 transition-transform',
              isOpen && 'rotate-180'
            )}
          />
        </button>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-error hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Filters Content */}
      <div
        className={cn(
          'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4',
          !isOpen && 'hidden lg:grid'
        )}
      >
        {/* From Location */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-1.5">
            From
          </label>
          <select
            value={filters.from || ''}
            onChange={(e) => handleChange('from', e.target.value)}
            className="select select-bordered select-sm w-full"
          >
            <option value="">All Locations</option>
            {locationOptions.map((loc) => (
              <option key={loc.value} value={loc.value}>
                {loc.label}
              </option>
            ))}
          </select>
        </div>

        {/* To Location */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-1.5">
            To
          </label>
          <select
            value={filters.to || ''}
            onChange={(e) => handleChange('to', e.target.value)}
            className="select select-bordered select-sm w-full"
          >
            <option value="">All Locations</option>
            {locationOptions.map((loc) => (
              <option key={loc.value} value={loc.value}>
                {loc.label}
              </option>
            ))}
          </select>
        </div>

        {/* Transport Type */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-1.5">
            Transport Type
          </label>
          <select
            value={filters.transportType || ''}
            onChange={(e) => handleChange('transportType', e.target.value)}
            className="select select-bordered select-sm w-full"
          >
            <option value="">All Types</option>
            {transportTypeOptions.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-1.5">
            Sort By
          </label>
          <select
            value={filters.sort || 'newest'}
            onChange={(e) => handleChange('sort', e.target.value)}
            className="select select-bordered select-sm w-full"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Clear Filters - Desktop */}
        <div className="hidden lg:flex items-end">
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              leftIcon={<HiX className="w-4 h-4" />}
              className="text-error hover:bg-error/10"
            >
              Clear
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketFilters;