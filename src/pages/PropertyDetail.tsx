import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, BedDouble, Bath, Square, ChevronLeft, Calendar, ShieldCheck, Mail, Phone, MessageSquare, Compass, Award, Sparkles } from 'lucide-react';
import { properties, agents, Property, Agent } from '../data/mockData';
import { MapMockup } from '../components/MapMockup';
import { ContactForm } from '../components/ContactForm';
import { PropertyCard } from '../components/PropertyCard';

export const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const propertyId = id ? parseInt(id, 10) : null;
  const property = properties.find((p) => p.id === propertyId);
  
  const [activeImage, setActiveImage] = useState<string>('');

  useEffect(() => {
    if (property) {
      setActiveImage(property.image);
      window.scrollTo(0, 0);
    }
  }, [property]);

  if (!property) {
    return (
      <div className="min-h-screen bg-slate-50 pt-32 pb-20 flex flex-col items-center justify-center px-6">
        <div className="text-center max-w-md bg-white border border-slate-100 p-8 rounded-sm shadow-xl">
          <h2 className="text-2xl font-serif text-slate-900 mb-3">Estate Not Found</h2>
          <p className="text-xs text-slate-500 font-light mb-6 leading-relaxed">
            The exclusive listing you are trying to view may have been acquired, moved to our off-market register, or is temporarily archived.
          </p>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-950 text-amber-400 hover:bg-slate-900 text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 rounded-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            Return to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  // Get agent for this property
  const agent = agents.find((a) => a.id === property.agentId) || agents[0];

  // Get similar properties (same city or same type, excluding current)
  const similarProperties = properties
    .filter((p) => p.id !== property.id && (p.city === property.city || p.type === property.type))
    .slice(0, 3);

  // Format price
  const formatPrice = (price: number, status: 'Sale' | 'Rent') => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
    
    return status === 'Rent' ? `${formatted} / month` : formatted;
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20">
      
      {/* HEADER BREADCRUMB */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between text-xs text-slate-500 font-light border-b border-slate-200/50 mb-8">
        <Link to="/properties" className="flex items-center gap-1 hover:text-amber-600 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Back to Exclusive Portfolio
        </Link>
        <span className="hidden sm:inline-block">
          Portfolio / {property.type} / {property.title}
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* TITLE & LOCATION HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
          <div>
            <div className="flex gap-2.5 items-center mb-2">
              <span className="px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-bold bg-slate-950 text-amber-400 border border-amber-500/20 rounded-sm">
                For {property.status}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-amber-600 font-bold">
                {property.type}
              </span>
            </div>
            <h1 className="text-2xl md:text-4xl font-serif text-slate-900 mb-2">
              {property.title}
            </h1>
            <div className="flex items-center gap-1.5 text-xs md:text-sm text-slate-500 font-light">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
              <span>{property.location}</span>
            </div>
          </div>

          <div className="text-left md:text-right shrink-0">
            <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">
              Asking Price
            </span>
            <span className="text-2xl md:text-3xl font-serif text-slate-900 font-semibold">
              {formatPrice(property.price, property.status)}
            </span>
          </div>
        </div>

        {/* GALLERY GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          
          {/* Main Large Image */}
          <div className="lg:col-span-9 relative aspect-[16/10] bg-slate-100 rounded-sm overflow-hidden border border-slate-200/40 shadow-sm">
            <img
              src={activeImage}
              alt={property.title}
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>

          {/* Thumbnails Sidebar */}
          <div className="lg:col-span-3 flex lg:flex-col gap-4 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
            {property.gallery.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`relative aspect-[4/3] w-24 sm:w-32 lg:w-full shrink-0 bg-slate-100 rounded-sm overflow-hidden border transition-all duration-300 cursor-pointer ${
                  activeImage === img
                    ? 'border-amber-500 shadow-md ring-1 ring-amber-500/30'
                    : 'border-slate-200 hover:border-slate-400 opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${property.title} Detail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

        </div>

        {/* CORE SPECS BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-t border-b border-slate-200/60 text-slate-700 mb-12">
          <div className="flex items-center gap-3 justify-center md:border-r border-slate-200/60">
            <div className="w-10 h-10 bg-slate-100 flex items-center justify-center rounded-sm text-slate-500">
              <BedDouble className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="block text-[9px] uppercase tracking-widest text-slate-400">Bedrooms</span>
              <span className="text-sm font-semibold text-slate-900">{property.beds} Bedrooms</span>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:border-r border-slate-200/60">
            <div className="w-10 h-10 bg-slate-100 flex items-center justify-center rounded-sm text-slate-500">
              <Bath className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="block text-[9px] uppercase tracking-widest text-slate-400">Bathrooms</span>
              <span className="text-sm font-semibold text-slate-900">{property.baths} Bathrooms</span>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:border-r border-slate-200/60">
            <div className="w-10 h-10 bg-slate-100 flex items-center justify-center rounded-sm text-slate-500">
              <Square className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-[9px] uppercase tracking-widest text-slate-400">Total Area</span>
              <span className="text-sm font-semibold text-slate-900">{property.sqft.toLocaleString()} Sq Ft</span>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center">
            <div className="w-10 h-10 bg-slate-100 flex items-center justify-center rounded-sm text-slate-500">
              <Compass className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="block text-[9px] uppercase tracking-widest text-slate-400">Property Type</span>
              <span className="text-sm font-semibold text-slate-900">{property.type}</span>
            </div>
          </div>
        </div>

        {/* MAIN DETAIL SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Left: Description & Amenities & Map */}
          <div className="lg:col-span-8 flex flex-col gap-10">
            
            {/* Description */}
            <div className="bg-white border border-slate-150 p-6 md:p-8 rounded-sm shadow-xs">
              <h2 className="text-xl font-serif text-slate-900 mb-4 pb-3 border-b border-slate-100">
                The Architectural Concept
              </h2>
              <p className="text-sm text-slate-600 font-light leading-relaxed mb-4">
                {property.description}
              </p>
              <p className="text-sm text-slate-600 font-light leading-relaxed">
                Every square foot of this property has been carefully considered to maximize natural light, privacy, and aesthetic value. From the custom structural steel framing to the highly curated smart home interfaces, the estate embodies the ultimate marriage of architectural luxury and modern residential engineering.
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-white border border-slate-150 p-6 md:p-8 rounded-sm shadow-xs">
              <h2 className="text-xl font-serif text-slate-900 mb-6 pb-3 border-b border-slate-100 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                Exclusive Amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs text-slate-700">
                    <div className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                    <span className="font-light">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location & Map */}
            <div className="flex flex-col gap-4">
              <div>
                <h2 className="text-xl font-serif text-slate-900 mb-2">
                  Prime Location & Surroundings
                </h2>
                <p className="text-xs text-slate-500 font-light leading-relaxed">
                  Situated in one of the most private and highly secured enclaves, providing immediate access to elite leisure clubs, fine dining, and boutique retail.
                </p>
              </div>
              <MapMockup
                lat={property.coordinates.lat}
                lng={property.coordinates.lng}
                address={property.location}
                title={property.title}
              />
            </div>

          </div>

          {/* Right: Contact Card & Agent Profile */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            
            {/* Agent Highlight Card */}
            <div className="bg-white border border-slate-150 p-6 rounded-sm shadow-xs text-center flex flex-col items-center">
              <div className="w-24 h-24 rounded-full overflow-hidden border border-slate-200 mb-4 shadow-sm">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-amber-600 font-bold mb-1">
                Listing Agent
              </span>
              <h3 className="text-lg font-serif text-slate-900 mb-0.5">
                {agent.name}
              </h3>
              <p className="text-xs text-slate-400 font-light mb-4">
                {agent.role}
              </p>
              
              <div className="w-full border-t border-b border-slate-100 py-3 mb-4 flex flex-col gap-2 text-xs text-slate-600 font-light">
                <div className="flex justify-between">
                  <span>Experience:</span>
                  <strong className="font-semibold text-slate-800">{agent.experience.split(' in ')[0]}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Sales Volume:</span>
                  <strong className="font-semibold text-slate-800">{agent.sales.split(' Career ')[0]}</strong>
                </div>
              </div>

              {/* Direct Contact Buttons */}
              <div className="flex gap-2 w-full">
                <a
                  href={`mailto:${agent.email}?subject=Inquiry: ${property.title}`}
                  className="flex-1 py-2.5 border border-slate-200 hover:border-amber-500 text-slate-700 hover:text-amber-600 text-xs uppercase tracking-wider font-semibold rounded-sm transition-all duration-300 flex items-center justify-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email
                </a>
                <a
                  href={`https://wa.me/${agent.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs uppercase tracking-wider font-semibold rounded-sm transition-all duration-300 flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Booking & Inquiry Form */}
            <ContactForm agent={agent} propertyName={property.title} />

            {/* Discretion Guarantee */}
            <div className="bg-slate-950 border border-slate-900 p-5 rounded-sm flex gap-4 items-start">
              <ShieldCheck className="w-8 h-8 text-amber-500 shrink-0" />
              <div>
                <h4 className="text-xs uppercase tracking-wider text-white font-bold mb-1">Confidentiality Assured</h4>
                <p className="text-[10px] text-slate-400 font-light leading-relaxed">
                  All inquiries are protected by our strict institutional non-disclosure protocol. Your identity, details, and financial parameters remain entirely confidential.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* SIMILAR PROPERTIES */}
        {similarProperties.length > 0 && (
          <div className="border-t border-slate-200/60 pt-16">
            <div className="mb-10">
              <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
                Curated Recommendations
              </span>
              <h2 className="text-2xl md:text-3xl font-serif text-slate-900">
                Similar Masterpieces
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {similarProperties.map((prop, idx) => (
                <PropertyCard key={prop.id} property={prop} index={idx} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
