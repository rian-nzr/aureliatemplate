import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, BedDouble, Bath, Square, ChevronRight } from 'lucide-react';
import { Property } from '../data/mockData';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, index = 0 }) => {
  // Format price
  const formatPrice = (price: number, status: 'Sale' | 'Rent') => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
    
    return status === 'Rent' ? `${formatted} / mo` : formatted;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white border border-slate-100 rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[4/3] bg-slate-100">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Dark Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

        {/* Status Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className={`px-3 py-1 text-[10px] tracking-wider uppercase font-semibold rounded-sm ${
            property.status === 'Sale'
              ? 'bg-slate-950 text-amber-400 border border-amber-500/30'
              : 'bg-amber-500 text-slate-950 font-bold'
          }`}>
            For {property.status}
          </span>
        </div>

        {/* Price Tag overlay on bottom left */}
        <div className="absolute bottom-4 left-4 z-10">
          <span className="text-lg md:text-xl font-serif text-white font-semibold drop-shadow-md">
            {formatPrice(property.price, property.status)}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Type & City */}
        <div className="flex justify-between items-center text-[10px] tracking-widest uppercase text-amber-600 font-semibold mb-2">
          <span>{property.type}</span>
          <span className="text-slate-400 font-normal">{property.city}</span>
        </div>

        {/* Title */}
        <h3 className="text-base md:text-lg font-serif text-slate-900 group-hover:text-amber-600 transition-colors duration-300 mb-2 line-clamp-1">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-start gap-1.5 text-xs text-slate-500 mb-5 flex-grow">
          <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
          <span className="line-clamp-1 font-light">{property.location}</span>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-slate-100 text-slate-600 text-xs mb-5">
          <div className="flex items-center gap-1.5 justify-center">
            <BedDouble className="w-4 h-4 text-slate-400" />
            <span className="font-light"><strong className="font-semibold text-slate-800">{property.beds}</strong> Beds</span>
          </div>
          <div className="flex items-center gap-1.5 justify-center border-l border-r border-slate-100">
            <Bath className="w-4 h-4 text-slate-400" />
            <span className="font-light"><strong className="font-semibold text-slate-800">{property.baths}</strong> Baths</span>
          </div>
          <div className="flex items-center gap-1.5 justify-center">
            <Square className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-light"><strong className="font-semibold text-slate-800">{property.sqft.toLocaleString()}</strong> Sqft</span>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          to={`/property/${property.id}`}
          className="w-full flex items-center justify-between py-2 text-xs uppercase tracking-[0.2em] font-semibold text-slate-900 group-hover:text-amber-600 transition-all duration-300"
        >
          <span>View Masterpiece</span>
          <div className="flex items-center gap-1">
            <span className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-[10px] text-amber-600">Explore</span>
            <ChevronRight className="w-4 h-4 text-amber-500 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </Link>
      </div>
    </motion.div>
  );
};
