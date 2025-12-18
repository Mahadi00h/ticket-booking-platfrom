import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiLocationMarker, HiSwitchHorizontal, HiSearch } from 'react-icons/hi';
import { Button } from '../common';
import { locationNames } from '../../data/locations';
import { transportTypeOptions } from '../../data/transportTypes';
import { cn } from '../../utils/cn';

const SearchBox = ({ className }) => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    transportType: '',
  });

  const handleSwapLocations = () => {
    setSearchData((prev) => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchData.from) params.set('from', searchData.from);
    if (searchData.to) params.set('to', searchData.to);
    if (searchData.transportType) params.set('type', searchData.transportType);
    navigate(`/tickets?${params.toString()}`);
  };

  return (
    <div className={cn('bg-base-100 rounded-xl shadow-lg p-4 md:p-6', className)}>
      <form onSubmit={handleSearch}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          {/* From */}
          <div className="md:col-span-3">
            <label className="block text-sm font-medium text-base-content mb-1.5">
              From
            </label>
            <div className="relative">
              <HiLocationMarker className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
              <select
                value={searchData.from}
                onChange={(e) =>
                  setSearchData((prev) => ({ ...prev, from: e.target.value }))
                }
                className="select select-bordered w-full pl-10"
              >
                <option value="">Select departure</option>
                {locationNames.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Swap */}
          <div className="hidden md:flex md:col-span-1 justify-center">
            <button
              type="button"
              onClick={handleSwapLocations}
              className="p-2 rounded-full bg-base-200 hover:bg-primary hover:text-white transition-colors"
            >
              <HiSwitchHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* To */}
          <div className="md:col-span-3">
            <label className="block text-sm font-medium text-base-content mb-1.5">
              To
            </label>
            <div className="relative">
              <HiLocationMarker className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary" />
              <select
                value={searchData.to}
                onChange={(e) =>
                  setSearchData((prev) => ({ ...prev, to: e.target.value }))
                }
                className="select select-bordered w-full pl-10"
              >
                <option value="">Select destination</option>
                {locationNames.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Transport Type */}
          <div className="md:col-span-3">
            <label className="block text-sm font-medium text-base-content mb-1.5">
              Transport Type
            </label>
            <select
              value={searchData.transportType}
              onChange={(e) =>
                setSearchData((prev) => ({ ...prev, transportType: e.target.value }))
              }
              className="select select-bordered w-full"
            >
              <option value="">All Types</option>
              {transportTypeOptions.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Search */}
          <div className="md:col-span-2">
            <Button
              type="submit"
              variant="primary"
              fullWidth
              leftIcon={<HiSearch className="w-5 h-5" />}
            >
              Search
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SearchBox;