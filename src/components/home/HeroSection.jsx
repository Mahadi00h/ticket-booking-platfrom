import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiLocationMarker, HiSwitchHorizontal, HiSearch } from 'react-icons/hi';
import { FaBus, FaTrain, FaShip, FaPlane } from 'react-icons/fa';
import { Button, Select } from '../common';
import { locationNames } from '../../data/locations';
import { cn } from '../../utils/cn';

const HeroSection = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    transportType: '',
  });

  const transportTypes = [
    { id: 'bus', name: 'Bus', icon: FaBus },
    { id: 'train', name: 'Train', icon: FaTrain },
    { id: 'launch', name: 'Launch', icon: FaShip },
    { id: 'plane', name: 'Plane', icon: FaPlane },
  ];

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

  const locationOptions = locationNames.map((loc) => ({
    value: loc,
    label: loc,
  }));

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary-focus/90" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10 lg:mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-black text-sm mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Trusted by 50,000+ travelers
          </div>

          {/* Heading */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black font-heading leading-tight mb-4">
            Book Your Journey <br className="hidden sm:block" />
            <span className="text-black">With Confidence</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-black max-w-2xl mx-auto">
            Find and book bus, train, launch & flight tickets at the best prices.
            Travel smarter with TicketBari.
          </p>
        </div>

        {/* Search Box */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-base-100 rounded-2xl shadow-2xl p-4 md:p-6">
            {/* Transport Type Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {transportTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() =>
                    setSearchData((prev) => ({ ...prev, transportType: type.id }))
                  }
                  className={cn(
                    'flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200',
                    searchData.transportType === type.id
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-base-200 text-base-content hover:bg-base-300'
                  )}
                >
                  <type.icon className="w-4 h-4" />
                  {type.name}
                </button>
              ))}
            </div>

            {/* Search Form */}
            <form onSubmit={handleSearch}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                {/* From Location */}
                <div className="md:col-span-4">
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
                      {locationOptions.map((loc) => (
                        <option key={loc.value} value={loc.value}>
                          {loc.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Swap Button */}
                <div className="hidden md:flex md:col-span-1 justify-center">
                  <button
                    type="button"
                    onClick={handleSwapLocations}
                    className="p-2 rounded-full bg-base-200 hover:bg-primary hover:text-white transition-colors"
                  >
                    <HiSwitchHorizontal className="w-5 h-5" />
                  </button>
                </div>

                {/* To Location */}
                <div className="md:col-span-4">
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
                      {locationOptions.map((loc) => (
                        <option key={loc.value} value={loc.value}>
                          {loc.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Search Button */}
                <div className="md:col-span-3">
                  <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    size="lg"
                    leftIcon={<HiSearch className="w-5 h-5" />}
                  >
                    Search Tickets
                  </Button>
                </div>
              </div>
            </form>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-8 text-black">
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold">500+</p>
              <p className="text-sm text-black/70">Routes</p>
            </div>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold">100+</p>
              <p className="text-sm text-black/70">Operators</p>
            </div>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold">50K+</p>
              <p className="text-sm text-black/70">Happy Travelers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold">24/7</p>
              <p className="text-sm text-black/70">Support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            className="fill-base-100"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;