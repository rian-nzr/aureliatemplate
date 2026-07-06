import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, DollarSign, Home as HomeIcon, ShieldCheck, Gem, Compass, Landmark, ArrowRight, Phone, MessageSquare } from 'lucide-react';
import { properties } from '../data/mockData';
import { PropertyCard } from '../components/PropertyCard';
import { TestimonialSlider } from '../components/TestimonialSlider';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  
  // Search state
  const [searchFilters, setSearchFilters] = useState({
    location: 'Any',
    priceRange: 'Any',
    type: 'Any',
  });

  const featuredProperties = properties.filter(p => p.featured);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to properties page with search state
    navigate('/properties', { state: { filters: searchFilters } });
  };

  const handleFilterChange = (key: string, value: string) => {
    setSearchFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center bg-slate-950 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-villa.jpg"
            alt="Luxury Villa"
            className="w-full h-full object-cover opacity-60 animate-scale-slow"
          />
          {/* Elegant Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/40" />
          <div className="absolute inset-0 bg-slate-950/20" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white flex flex-col items-center pt-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-amber-400 text-xs md:text-sm uppercase tracking-[0.4em] font-medium mb-4 block"
          >
            Aurelia Luxury Estates
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-7xl font-serif font-light tracking-wide leading-tight mb-6 max-w-4xl"
          >
            The Pinnacle of <span className="font-normal italic text-amber-100">Extraordinary</span> Living
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-lg text-slate-300 font-light tracking-wide max-w-2xl mb-12 leading-relaxed"
          >
            Curating the world's most architectural masterpieces, private islands, and penthouse estates with absolute discretion.
          </motion.p>

          {/* SEARCH BAR */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full max-w-4xl bg-slate-950/80 border border-slate-800/80 p-4 md:p-6 rounded-sm shadow-2xl backdrop-blur-md"
          >
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              
              {/* Location Selector */}
              <div className="flex flex-col text-left border-b md:border-b-0 md:border-r border-slate-800 pb-3 md:pb-0 md:pr-4">
                <label className="text-[10px] uppercase tracking-widest text-amber-500 font-bold mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3 h-3" />
                  Location
                </label>
                <select
                  value={searchFilters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  className="bg-transparent text-white text-sm font-light focus:outline-none cursor-pointer w-full"
                >
                  <option value="Any" className="bg-slate-950 text-white">Any Location</option>
                  <option value="Los Angeles" className="bg-slate-950 text-white">Los Angeles, CA</option>
                  <option value="New York" className="bg-slate-950 text-white">New York, NY</option>
                  <option value="Greenwich" className="bg-slate-950 text-white">Greenwich, CT</option>
                  <option value="Aspen" className="bg-slate-950 text-white">Aspen, CO</option>
                </select>
              </div>

              {/* Price Range Selector */}
              <div className="flex flex-col text-left border-b md:border-b-0 md:border-r border-slate-800 pb-3 md:pb-0 md:pr-4 md:pl-2">
                <label className="text-[10px] uppercase tracking-widest text-amber-500 font-bold mb-1.5 flex items-center gap-1.5">
                  <DollarSign className="w-3 h-3" />
                  Price Range
                </label>
                <select
                  value={searchFilters.priceRange}
                  onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                  className="bg-transparent text-white text-sm font-light focus:outline-none cursor-pointer w-full"
                >
                  <option value="Any" className="bg-slate-950 text-white">Any Price</option>
                  <option value="under-5m" className="bg-slate-950 text-white">Under $5,000,000</option>
                  <option value="5m-10m" className="bg-slate-950 text-white">$5,000,000 - $10,000,000</option>
                  <option value="10m-plus" className="bg-slate-950 text-white">$10,000,000+</option>
                </select>
              </div>

              {/* Property Type Selector */}
              <div className="flex flex-col text-left border-b md:border-b-0 pb-3 md:pb-0 md:pr-4 md:pl-2">
                <label className="text-[10px] uppercase tracking-widest text-amber-500 font-bold mb-1.5 flex items-center gap-1.5">
                  <HomeIcon className="w-3 h-3" />
                  Property Type
                </label>
                <select
                  value={searchFilters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="bg-transparent text-white text-sm font-light focus:outline-none cursor-pointer w-full"
                >
                  <option value="Any" className="bg-slate-950 text-white">Any Type</option>
                  <option value="Villa" className="bg-slate-950 text-white">Villa</option>
                  <option value="Penthouse" className="bg-slate-950 text-white">Penthouse</option>
                  <option value="Mansion" className="bg-slate-950 text-white">Mansion</option>
                  <option value="Estate" className="bg-slate-950 text-white">Estate</option>
                  <option value="Chalet" className="bg-slate-950 text-white">Chalet</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-12 md:h-14 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 rounded-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer mt-2 md:mt-0"
              >
                <Search className="w-4 h-4" />
                Find Estate
              </button>

            </form>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="text-[9px] uppercase tracking-[0.3em] text-slate-400 font-light">Scroll Explore</span>
          <div className="w-[1px] h-10 bg-slate-800 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-amber-500 animate-scroll-line" />
          </div>
        </div>
      </section>

      {/* INTRODUCTION / ABOUT TEASER */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Beautiful Overlapping Images */}
          <div className="lg:col-span-6 relative h-[450px] md:h-[550px]">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute top-0 left-0 w-4/5 h-[85%] z-10 overflow-hidden border border-white shadow-2xl"
            >
              <img
                src="/images/office.jpg"
                alt="Aurelia Office"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30, y: 30 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute bottom-0 right-0 w-3/5 h-[65%] z-20 overflow-hidden border-4 border-white shadow-2xl"
            >
              <img
                src="/images/agent1.jpg"
                alt="Alexander Vance"
                className="w-full h-full object-cover object-top"
              />
            </motion.div>
            {/* Decorative Gold Frame */}
            <div className="absolute top-8 left-8 right-8 bottom-8 border border-amber-500/20 z-0 pointer-events-none" />
          </div>

          {/* Right: Text Content */}
          <div className="lg:col-span-6 flex flex-col gap-6 lg:pl-6">
            <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-semibold">
              Heritage & Discretion
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 leading-tight">
              A Legacy of <span className="italic font-light">Unrivaled</span> Real Estate Advisory
            </h2>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              At Aurelia Luxury Estates, we do not merely facilitate transactions; we curate lifestyles. Established as a private boutique brokerage, we have quietly represented royal families, tech founders, and industry icons in their search for the extraordinary.
            </p>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              Our bespoke methodology blends deep quantitative market intelligence with an artistic eye for architectural significance. With career sales exceeding $1.4 Billion, our clients enjoy absolute confidentiality and access to the world's most elite off-market properties.
            </p>

            {/* Key Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
              <div>
                <span className="block text-2xl md:text-3xl font-serif text-slate-900 font-medium">$1.4B+</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400">Total Volume</span>
              </div>
              <div>
                <span className="block text-2xl md:text-3xl font-serif text-slate-900 font-medium">15+</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400">Years Active</span>
              </div>
              <div>
                <span className="block text-2xl md:text-3xl font-serif text-slate-900 font-medium">99.4%</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400">Discretion Rate</span>
              </div>
            </div>

            <div className="pt-4 flex gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-slate-950 hover:text-amber-600 transition-colors duration-300"
              >
                Our Philosophy
                <ArrowRight className="w-4 h-4 text-amber-500" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="py-24 bg-slate-100 border-t border-b border-slate-200/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
            <div>
              <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
                Curated Masterpieces
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-slate-900">
                Featured Exclusive Portfolio
              </h2>
            </div>
            <Link
              to="/properties"
              className="px-6 py-3 border border-slate-300 hover:border-amber-500 text-slate-800 hover:text-amber-600 text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 rounded-sm shrink-0 bg-white"
            >
              View Full Register
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, idx) => (
              <PropertyCard key={property.id} property={property} index={idx} />
            ))}
          </div>

        </div>
      </section>

      {/* CORE SERVICES */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
            Bespoke Services
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4">
            Bespoke Advisory Services
          </h2>
          <p className="text-sm text-slate-500 font-light leading-relaxed">
            Our brokerage is structured to provide a comprehensive, 360-degree suite of advisory services for ultra-high-net-worth individuals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Service 1 */}
          <div className="bg-white border border-slate-100 p-8 rounded-sm shadow-xs hover:shadow-lg hover:border-amber-500/20 transition-all duration-300 group">
            <div className="w-12 h-12 bg-slate-950 text-amber-400 flex items-center justify-center rounded-sm mb-6 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-base font-serif text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">
              Acquisition Advisory
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-light">
              We leverage an extensive private network to locate and secure exceptional off-market assets that align perfectly with your architectural and lifestyle requirements.
            </p>
          </div>

          {/* Service 2 */}
          <div className="bg-white border border-slate-100 p-8 rounded-sm shadow-xs hover:shadow-lg hover:border-amber-500/20 transition-all duration-300 group">
            <div className="w-12 h-12 bg-slate-950 text-amber-400 flex items-center justify-center rounded-sm mb-6 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
              <Gem className="w-5 h-5" />
            </div>
            <h3 className="text-base font-serif text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">
              Premium Listing Representation
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-light">
              We engineer world-class marketing campaigns utilizing cinematic video, custom editorial assets, and targeted private placements to reach the world's most elite buyers.
            </p>
          </div>

          {/* Service 3 */}
          <div className="bg-white border border-slate-100 p-8 rounded-sm shadow-xs hover:shadow-lg hover:border-amber-500/20 transition-all duration-300 group">
            <div className="w-12 h-12 bg-slate-950 text-amber-400 flex items-center justify-center rounded-sm mb-6 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-serif text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">
              Private Portfolio Management
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-light">
              Comprehensive real estate wealth advisory, advising on portfolio diversification, global tax-efficient acquisitions, and high-yield premium leasing strategies.
            </p>
          </div>

          {/* Service 4 */}
          <div className="bg-white border border-slate-100 p-8 rounded-sm shadow-xs hover:shadow-lg hover:border-amber-500/20 transition-all duration-300 group">
            <div className="w-12 h-12 bg-slate-950 text-amber-400 flex items-center justify-center rounded-sm mb-6 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
              <Landmark className="w-5 h-5" />
            </div>
            <h3 className="text-base font-serif text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">
              Bespoke Valuation & Diligence
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-light">
              Meticulous property valuation combining advanced quantitative models, historical sales matching, and deep structural and legal architectural due diligence.
            </p>
          </div>

        </div>
      </section>

      {/* PRIVATE CLIENT ADVISORY CALL TO ACTION */}
      <section className="relative py-24 bg-slate-950 text-white overflow-hidden">
        {/* Background Subtle Map Texture */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
          <span className="text-amber-400 text-xs uppercase tracking-[0.3em] font-semibold mb-4">
            Private Register
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-light tracking-wide mb-6">
            Access Our Private <span className="italic font-normal text-amber-100">Off-Market</span> Register
          </h2>
          <p className="text-sm md:text-base text-slate-400 font-light max-w-2xl mb-10 leading-relaxed">
            More than half of our ultra-luxury transactions occur entirely off-market, shielded from the public eye. Register your investment profile to receive notifications of exclusive private listings.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <Link
              to="/contact"
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 rounded-sm shadow-lg shadow-amber-500/10 shrink-0"
            >
              Request Access
            </Link>
            <a
              href="https://wa.me/13105550100"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 bg-transparent border border-slate-800 hover:border-slate-700 text-white text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 rounded-sm flex items-center gap-2 shrink-0"
            >
              <MessageSquare className="w-4 h-4 text-amber-500" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
              Endorsements
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900">
              Client Testimonials
            </h2>
          </div>
          <TestimonialSlider />
        </div>
      </section>

    </div>
  );
};
