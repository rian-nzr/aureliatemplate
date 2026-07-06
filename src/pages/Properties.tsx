import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, RefreshCw, Grid, MapPin, DollarSign, Home as HomeIcon, BedDouble } from 'lucide-react';
import { properties, Property } from '../data/mockData';
import { PropertyCard } from '../components/PropertyCard';

export const Properties: React.FC = () => {
  const routerLocation = useLocation();

  // Initial filters state
  const [filters, setFilters] = useState({
    search: '',
    location: 'Any',
    priceRange: 'Any',
    type: 'Any',
    beds: 'Any',
    status: 'Any'
  });

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(properties);

  // Check if we came from the home page search bar
  useEffect(() => {
    if (routerLocation.state && routerLocation.state.filters) {
      const homeFilters = routerLocation.state.filters;
      setFilters(prev => ({
        ...prev,
        location: homeFilters.location || 'Any',
        priceRange: homeFilters.priceRange || 'Any',
        type: homeFilters.type || 'Any'
      }));
    }
  }, [routerLocation.state]);

  // Handle filter logic
  useEffect(() => {
    let result = properties;

    // Search bar (text search in title, description, or location)
    if (filters.search) {
      const query = filters.search.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query) || 
        p.location.toLowerCase().includes(query)
      );
    }

    // Location filter
    if (filters.location !== 'Any') {
      result = result.filter(p => p.city.toLowerCase().includes(filters.location.toLowerCase()) || p.location.toLowerCase().includes(filters.location.toLowerCase()));
    }

    // Type filter
    if (filters.type !== 'Any') {
      result = result.filter(p => p.type.toLowerCase() === filters.type.toLowerCase());
    }

    // Beds filter
    if (filters.beds !== 'Any') {
      const minBeds = parseInt(filters.beds, 10);
      result = result.filter(p => p.beds >= minBeds);
    }

    // Status filter (Sale vs Rent)
    if (filters.status !== 'Any') {
      result = result.filter(p => p.status.toLowerCase() === filters.status.toLowerCase());
    }

    // Price range filter
    if (filters.priceRange !== 'Any') {
      if (filters.priceRange === 'under-5m') {
        result = result.filter(p => p.price < 5000000);
      } else if (filters.priceRange === '5m-10m') {
        result = result.filter(p => p.price >= 5000000 && p.price <= 10000000);
      } else if (filters.priceRange === '10m-plus') {
        result = result.filter(p => p.price > 10000000);
      }
    }

    setFilteredProperties(result);
  }, [filters]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      location: 'Any',
      priceRange: 'Any',
      type: 'Any',
      beds: 'Any',
      status: 'Any'
    });
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20">
      
      {/* HEADER HERO */}
      <div className="bg-slate-950 text-white py-16 md:py-20 relative overflow-hidden mb-12">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/30 via-transparent to-transparent z-0" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px] opacity-5 z-0" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <span className="text-amber-400 text-xs uppercase tracking-[0.4em] font-semibold mb-3 block">
            Exclusive Register
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-light tracking-wide mb-4">
            Our Exceptional <span className="italic font-normal text-amber-100">Properties</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-400 font-light tracking-wide max-w-xl mx-auto leading-relaxed">
            Explore our curated register of ultra-luxury villas, penthouses, mansions, and estates. Filter by location, price, and specifications.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* SEARCH AND FILTER PANEL */}
        <div className="bg-white border border-slate-200/60 p-5 rounded-sm shadow-xs mb-10">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            
            {/* Text Search Bar */}
            <div className="relative w-full lg:flex-grow">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search by title, location, or keywords..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-slate-950 text-sm pl-10 pr-4 py-3 rounded-sm focus:outline-none focus:border-amber-500/50 transition-all duration-300 placeholder:text-slate-400"
              />
            </div>

            {/* Quick Filters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
              
              {/* Location */}
              <div className="relative bg-slate-50 border border-slate-200 rounded-sm px-3 py-2 flex flex-col justify-center">
                <span className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-0.5 flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5 text-amber-500" /> Location
                </span>
                <select
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  className="bg-transparent text-slate-900 text-xs focus:outline-none cursor-pointer w-full font-medium"
                >
                  <option value="Any">Any Location</option>
                  <option value="Los Angeles">Los Angeles, CA</option>
                  <option value="New York">New York, NY</option>
                  <option value="Greenwich">Greenwich, CT</option>
                  <option value="Aspen">Aspen, CO</option>
                </select>
              </div>

              {/* Price */}
              <div className="relative bg-slate-50 border border-slate-200 rounded-sm px-3 py-2 flex flex-col justify-center">
                <span className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-0.5 flex items-center gap-1">
                  <DollarSign className="w-2.5 h-2.5 text-amber-500" /> Price
                </span>
                <select
                  value={filters.priceRange}
                  onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                  className="bg-transparent text-slate-900 text-xs focus:outline-none cursor-pointer w-full font-medium"
                >
                  <option value="Any">Any Price</option>
                  <option value="under-5m">Under $5M</option>
                  <option value="5m-10m">$5M - $10M</option>
                  <option value="10m-plus">$10M+</option>
                </select>
              </div>

              {/* Type */}
              <div className="relative bg-slate-50 border border-slate-200 rounded-sm px-3 py-2 flex flex-col justify-center">
                <span className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-0.5 flex items-center gap-1">
                  <HomeIcon className="w-2.5 h-2.5 text-amber-500" /> Type
                </span>
                <select
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="bg-transparent text-slate-900 text-xs focus:outline-none cursor-pointer w-full font-medium"
                >
                  <option value="Any">Any Type</option>
                  <option value="Villa">Villa</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Mansion">Mansion</option>
                  <option value="Estate">Estate</option>
                  <option value="Chalet">Chalet</option>
                </select>
              </div>

              {/* Advanced Button */}
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className={`h-full border text-xs uppercase tracking-wider font-semibold rounded-sm flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer ${
                  showAdvanced 
                    ? 'bg-slate-950 border-slate-950 text-amber-400' 
                    : 'bg-white border-slate-200 text-slate-700 hover:border-amber-500/50 hover:text-amber-600'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>

            </div>
          </div>

          {/* ADVANCED FILTERS DRAWER */}
          <AnimatePresence>
            {showAdvanced && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 mt-5 border-t border-slate-100">
                  
                  {/* Beds / Rooms */}
                  <div className="relative bg-slate-50 border border-slate-200 rounded-sm px-3 py-2 flex flex-col justify-center">
                    <span className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-0.5 flex items-center gap-1">
                      <BedDouble className="w-2.5 h-2.5 text-amber-500" /> Minimum Bedrooms
                    </span>
                    <select
                      value={filters.beds}
                      onChange={(e) => handleFilterChange('beds', e.target.value)}
                      className="bg-transparent text-slate-900 text-xs focus:outline-none cursor-pointer w-full font-medium"
                    >
                      <option value="Any">Any Bedrooms</option>
                      <option value="4">4+ Bedrooms</option>
                      <option value="5">5+ Bedrooms</option>
                      <option value="6">6+ Bedrooms</option>
                    </select>
                  </div>

                  {/* Status (Sale vs Rent) */}
                  <div className="relative bg-slate-50 border border-slate-200 rounded-sm px-3 py-2 flex flex-col justify-center">
                    <span className="text-[8px] uppercase tracking-widest text-slate-400 font-bold mb-0.5 flex items-center gap-1">
                      <Grid className="w-2.5 h-2.5 text-amber-500" /> Acquisition Status
                    </span>
                    <select
                      value={filters.status}
                      onChange={(e) => handleFilterChange('status', e.target.value)}
                      className="bg-transparent text-slate-900 text-xs focus:outline-none cursor-pointer w-full font-medium"
                    >
                      <option value="Any">Buy or Rent</option>
                      <option value="Sale">For Sale Only</option>
                      <option value="Rent">For Rent Only</option>
                    </select>
                  </div>

                  {/* Reset Filters Button */}
                  <div className="flex items-end">
                    <button
                      onClick={handleResetFilters}
                      className="w-full h-[42px] border border-dashed border-amber-500/40 hover:border-amber-500 text-slate-700 hover:text-amber-600 text-xs uppercase tracking-wider font-semibold rounded-sm flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Reset All Filters
                    </button>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RESULTS BAR */}
        <div className="flex justify-between items-center text-xs text-slate-500 mb-6 font-light">
          <p>Showing <strong className="font-semibold text-slate-800">{filteredProperties.length}</strong> luxurious {filteredProperties.length === 1 ? 'property' : 'properties'}</p>
          {Object.values(filters).some(val => val !== 'Any' && val !== '') && (
            <button 
              onClick={handleResetFilters}
              className="text-amber-600 hover:text-amber-700 underline font-medium cursor-pointer"
            >
              Clear active filters
            </button>
          )}
        </div>

        {/* PROPERTIES GRID */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property, idx) => (
                <motion.div
                  key={property.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <PropertyCard property={property} index={idx} />
                </motion.div>
              ))
            ) : (
              <motion.div
                key="no-results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="col-span-full py-16 text-center bg-white border border-slate-100 rounded-sm shadow-xs flex flex-col items-center justify-center p-8"
              >
                <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-serif text-slate-950 mb-2">No Properties Match Your Search</h3>
                <p className="text-xs text-slate-500 font-light max-w-md mb-6 leading-relaxed">
                  We currently do not have any listings matching those exact specifications in our public register. Please try widening your filters or contact our concierge for off-market listings.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-3 bg-slate-950 text-amber-400 text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 hover:bg-slate-900 rounded-sm cursor-pointer"
                >
                  Reset Search Criteria
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
};
